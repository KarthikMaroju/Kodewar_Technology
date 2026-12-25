import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { Request, Response, NextFunction } from 'express';
import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Ephemeral HMAC key fallback when SESSION_SECRET is unset (never hardcoded)
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

const aiApiKey = process.env.GEMINI_API_KEY?.trim() || '';
const ai = aiApiKey
  ? new GoogleGenAI({
      apiKey: aiApiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));

// Security headers (iframe-compatible)
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Simple per-IP sliding-window rate limiter for AI and auth routes
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
function createRateLimiter(maxRequests: number, windowMs: number) {
  return (req: Request, res: Response, next: NextFunction) => {
    const key = `${req.path}:${req.ip || 'unknown'}`;
    const now = Date.now();
    const bucket = rateBuckets.get(key);
    if (!bucket || now > bucket.resetAt) {
      rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }
    if (bucket.count >= maxRequests) {
      return res.status(429).json({
        error: 'Rate limit reached. Please wait briefly before retrying.',
      });
    }
    bucket.count += 1;
    next();
  };
}

// Password hashing & signed demo session tokens
function hashPassword(password: string, salt = crypto.randomBytes(16).toString('hex')): string {
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const [salt, key] = stored.split(':');
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(key, 'hex');
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

interface SessionPayload {
  userId: string;
  email: string;
  role: 'student' | 'mentor' | 'admin';
  isDemo: boolean;
  exp: number;
}

function signToken(payload: SessionPayload): string {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(body).digest('base64url');
  return `${body}.${sig}`;
}

function verifyToken(token: string): SessionPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update(body).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(body, 'base64url').toString('utf-8')) as SessionPayload;
    if (Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

// Demo credential store hashed with scrypt (no plaintext passwords kept)
const registeredUsers = new Map<
  string,
  { id: string; fullName: string; email: string; role: 'student' | 'mentor' | 'admin'; passwordHash: string }
>();

const demoAccounts: Record<'student' | 'mentor' | 'admin', { id: string; fullName: string; email: string }> = {
  student: { id: 'u-student-1', fullName: 'Ananya Rao', email: 'student.demo@kodework.example' },
  mentor: { id: 'u-mentor-1', fullName: 'Arjun Kulkarni', email: 'mentor.demo@kodework.example' },
  admin: { id: 'u-admin-1', fullName: 'Priya Menon', email: 'admin.demo@kodework.example' },
};

const authRateLimit = createRateLimiter(30, 60_000);
const aiRateLimit = createRateLimiter(20, 60_000);

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    aiConfigured: Boolean(ai),
    mode: 'demo-preview',
    timestamp: new Date().toISOString(),
  });
});

// Demo role entry endpoint (clearly isolated to Demo Mode)
const demoLoginSchema = z.object({
  role: z.enum(['student', 'mentor', 'admin']),
});

app.post('/api/auth/demo-login', authRateLimit, (req, res) => {
  const parsed = demoLoginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid demo role requested.' });
  }
  const account = demoAccounts[parsed.data.role];
  const token = signToken({
    userId: account.id,
    email: account.email,
    role: parsed.data.role,
    isDemo: true,
    exp: Date.now() + 8 * 60 * 60 * 1000,
  });
  return res.json({
    token,
    isDemo: true,
    user: {
      ...account,
      role: parsed.data.role,
      active: true,
      joinedAt: '2026-10-05',
    },
  });
});

const registerSchema = z.object({
  fullName: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  password: z.string().min(8).max(128),
});

app.post('/api/auth/register', authRateLimit, (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Provide a valid name, email, and 8+ character password.' });
  }
  const emailKey = parsed.data.email.toLowerCase();
  if (registeredUsers.has(emailKey)) {
    return res.status(409).json({ error: 'An account with this email already exists in this session.' });
  }
  const user = {
    id: `u-reg-${crypto.randomUUID().slice(0, 8)}`,
    fullName: parsed.data.fullName,
    email: emailKey,
    role: 'student' as const,
    passwordHash: hashPassword(parsed.data.password),
  };
  registeredUsers.set(emailKey, user);
  const token = signToken({
    userId: user.id,
    email: user.email,
    role: user.role,
    isDemo: false,
    exp: Date.now() + 8 * 60 * 60 * 1000,
  });
  return res.status(201).json({
    token,
    isDemo: false,
    user: {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      active: true,
      joinedAt: new Date().toISOString().slice(0, 10),
    },
  });
});

const loginSchema = z.object({
  email: z.string().trim().email().max(120),
  password: z.string().min(1).max(128),
});

app.post('/api/auth/login', authRateLimit, (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Please enter a valid email and password.' });
  }
  const emailKey = parsed.data.email.toLowerCase();
  const existing = registeredUsers.get(emailKey);
  if (!existing || !verifyPassword(parsed.data.password, existing.passwordHash)) {
    return res.status(401).json({
      error: 'Invalid credentials. For interview exploration, use one of the clearly labeled Demo Mode role buttons below.',
    });
  }
  const token = signToken({
    userId: existing.id,
    email: existing.email,
    role: existing.role,
    isDemo: false,
    exp: Date.now() + 8 * 60 * 60 * 1000,
  });
  return res.json({
    token,
    isDemo: false,
    user: {
      id: existing.id,
      fullName: existing.fullName,
      email: existing.email,
      role: existing.role,
      active: true,
      joinedAt: new Date().toISOString().slice(0, 10),
    },
  });
});

app.get('/api/auth/me', (req, res) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  const payload = token ? verifyToken(token) : null;
  if (!payload) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  return res.json({ session: payload });
});

// Curriculum context snippets for server-side grounded Q&A
const CURRICULUM_CONTEXT = [
  'Program: Kodework AI Academy, Visakhapatnam. 12 weeks, 60 days, 240 total hours (72h theory / 168h practical).',
  'M1 Python & software dev (9T/21P=30h): Python 3.11+, VS Code, Git, GitHub, pytest, Ruff, Postman; CLI expense tracker with >=8 tests.',
  'M2 Data analytics & math (9T/19P=28h): Jupyter, NumPy, Pandas, Matplotlib, Seaborn, MySQL; EDA report with 5 findings.',
  'M3 Machine learning (11T/21P=32h): Scikit-learn, XGBoost, joblib; compare 3 models with CV.',
  'M4 Deep learning (8T/14P=22h): TensorFlow, Keras, Colab; classifier with learning curves & error analysis.',
  'M5 Computer vision (4T/10P=14h): OpenCV, Ultralytics YOLO (AGPL-3.0 licensing notice), PyTorch, CVAT/Label Studio; P/R/mAP.',
  'M6 NLP (5T/9P=14h): spaCy, NLTK, Scikit-learn, Sentence Transformers, Hugging Face; TF-IDF vs transformer.',
  'M7 Generative AI & LLMs (8T/14P=22h): LangChain, Hugging Face, ChromaDB/FAISS, Gemini API; evaluate RAG on 30 labelled Qs incl. unanswerable.',
  'M8 Agentic AI (5T/11P=16h): LangGraph, LangChain; 2-tool agent with human approval before write action & prompt-injection test.',
  'M9 Deployment & MLOps (4T/10P=14h): FastAPI, Flask, Streamlit, Docker, GitHub Actions, pytest; containerized API with health check.',
  'Projects & Viva: P1 Recruitment screening (3T/11P=14h, Days 41-44), P2 Inventory monitoring (3T/9P=12h, Days 33-35), P3 Enterprise assistant (3T/13P=16h, Days 55-59), Final demos & viva (6P=6h, Days 59-60).',
  'Evaluation Rubric (100 marks): Attendance 5, Technical knowledge 10, Practical lab 10, Weekly assignments 10, Coding standards 5, GitHub activity 5, Project implementation 25 (P1=8, P2=7, P3=10), Model performance 8, Communication 4, Teamwork 3, Project presentation 5, Final technical viva 10.',
  'Rules: Pass >=60 overall, >=50% project impl (12.5/25), >=5/10 viva. Distinction >=80 overall, >=8/10 viva, no late project. Completion = Pass + >=80% attendance + 3 projects + clean conduct. Participation >=60% attendance. 12 certificate types incl. Core, Project, and 6 Skill-Track credentials (>=75% module score).',
].join('\n');

const assistantSchema = z.object({
  message: z.string().trim().min(2).max(2000),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().max(3000),
      }),
    )
    .max(12)
    .optional(),
  mode: z.enum(['explain', 'code', 'project', 'summary']).optional(),
});

app.post('/api/ai/assistant', aiRateLimit, async (req, res) => {
  if (!ai) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY is not configured on the server. Add it in Settings > Secrets to enable live AI tutoring.',
      code: 'AI_NOT_CONFIGURED',
    });
  }
  const parsed = assistantSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Please provide a valid question (2–2000 characters).' });
  }

  const modeHint =
    parsed.data.mode === 'code'
      ? 'Include clean, commented, idiomatic Python code examples.'
      : parsed.data.mode === 'project'
        ? 'Focus on practical system architecture, milestones, evaluation metrics, and safety guardrails.'
        : parsed.data.mode === 'summary'
          ? 'Respond as a concise bulleted lesson revision guide.'
          : 'Explain clearly for an engineering intern with concrete practical intuition.';

  const transcript = (parsed.data.history || [])
    .slice(-6)
    .map((m) => `${m.role === 'user' ? 'Student' : 'Assistant'}: ${m.content}`)
    .join('\n');

  const prompt = transcript
    ? `Recent conversation:\n${transcript}\n\nStudent question: ${parsed.data.message}`
    : parsed.data.message;

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: `You are the technical learning assistant for Kodework AI Academy (Visakhapatnam, India). Stay strictly factual, concise, and curriculum-grounded. ${modeHint}\n\nCurriculum Reference:\n${CURRICULUM_CONTEXT}\n\nDo not invent company statistics or placement guarantees.`,
      input: prompt,
      generation_config: { thinking_level: 'low' },
      store: false,
    });
    const text = interaction.output_text?.trim();
    if (!text) {
      return res.status(502).json({ error: 'The AI service returned an empty response.' });
    }
    return res.json({
      reply: text,
      citations: ['Kodework 12-Week Curriculum Reference'],
      model: 'gemini-helium',
    });
  } catch (err: unknown) {
    console.error('Gemini assistant error:', err instanceof Error ? err.message : 'Unknown error');
    return res.status(502).json({
      error: 'Unable to reach Gemini API right now. Please verify your API key and quota in Settings > Secrets.',
    });
  }
});

const quizGenSchema = z.object({
  topic: z.string().trim().min(2).max(160),
  count: z.number().int().min(3).max(8).default(5),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']).default('Intermediate'),
});

app.post('/api/ai/generate-quiz', aiRateLimit, async (req, res) => {
  if (!ai) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY is not configured on the server. Add it in Settings > Secrets to generate quizzes dynamically.',
      code: 'AI_NOT_CONFIGURED',
    });
  }
  const parsed = quizGenSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Provide a valid topic and question count (3–8).' });
  }
  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction:
        'Generate accurate multiple-choice technical assessment questions for AI Engineering interns. Each question must have exactly 4 distinct options, a 0-based correctIndex, and a concise 1-sentence explanation.',
      input: `Create ${parsed.data.count} ${parsed.data.difficulty} MCQ questions on: ${parsed.data.topic}`,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            questions: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  prompt: { type: 'string' },
                  options: { type: 'array', items: { type: 'string' } },
                  correctIndex: { type: 'integer' },
                  explanation: { type: 'string' },
                },
                required: ['prompt', 'options', 'correctIndex', 'explanation'],
              },
            },
          },
          required: ['questions'],
        },
      },
      store: false,
    });
    const raw = interaction.output_text?.trim() || '{"questions":[]}';
    const data = JSON.parse(raw) as { questions?: unknown[] };
    return res.json({ questions: data.questions ?? [] });
  } catch (err: unknown) {
    console.error('Gemini quiz generation error:', err instanceof Error ? err.message : 'Unknown error');
    return res.status(502).json({
      error: 'Quiz generation failed. Please check API key availability and retry.',
    });
  }
});

const ragSchema = z.object({
  documents: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(120),
        content: z.string().trim().min(10).max(8000),
      }),
    )
    .min(1)
    .max(5),
  query: z.string().trim().min(3).max(600),
});

// Simple lexical chunk retrieval for interactive RAG demonstration
function retrieveTopChunks(
  documents: { name: string; content: string }[],
  query: string,
  topK = 3,
): { id: string; source: string; text: string; score: number }[] {
  const stopWords = new Set(['the', 'and', 'for', 'with', 'that', 'this', 'from', 'what', 'how', 'are', 'is', 'in', 'of', 'to', 'a', 'an', 'on']);
  const tokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !stopWords.has(w));

  const chunks: { id: string; source: string; text: string; score: number }[] = [];
  for (const doc of documents) {
    const cleaned = doc.content.replace(/\s+/g, ' ').trim();
    const size = 450;
    const overlap = 90;
    let idx = 0;
    for (let start = 0; start < cleaned.length; start += size - overlap) {
      const slice = cleaned.slice(start, start + size).trim();
      if (!slice) break;
      const lower = slice.toLowerCase();
      let score = 0;
      for (const tok of tokens) {
        if (lower.includes(tok)) score += 1;
      }
      chunks.push({ id: `${doc.name}#c${idx}`, source: doc.name, text: slice, score });
      idx += 1;
      if (start + size >= cleaned.length) break;
    }
  }
  return chunks.sort((a, b) => b.score - a.score).slice(0, topK);
}

app.post('/api/ai/rag-query', aiRateLimit, async (req, res) => {
  const parsed = ragSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Provide at least one document and a valid question.' });
  }
  const retrieved = retrieveTopChunks(parsed.data.documents, parsed.data.query, 3);
  if (!ai) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY is not configured on the server. Retrieved chunks are returned below, and live synthesis activates once the secret is configured.',
      code: 'AI_NOT_CONFIGURED',
      retrievedChunks: retrieved,
    });
  }
  const contextBlock = retrieved
    .map((c) => `[${c.id}] (${c.source}): ${c.text}`)
    .join('\n\n');
  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction:
        'Answer strictly using the provided document chunks. Cite source chunk IDs inline like [filename#c0]. If the chunks do not contain the answer, explicitly say the documents do not contain that information.',
      input: `Retrieved context:\n${contextBlock}\n\nQuestion: ${parsed.data.query}`,
      generation_config: { thinking_level: 'low' },
      store: false,
    });
    return res.json({
      answer: interaction.output_text?.trim() || '',
      retrievedChunks: retrieved,
    });
  } catch (err: unknown) {
    console.error('RAG query error:', err instanceof Error ? err.message : 'Unknown error');
    return res.status(502).json({
      error: 'RAG synthesis failed. Verify GEMINI_API_KEY and quota.',
      retrievedChunks: retrieved,
    });
  }
});

// Unknown API routes return clean JSON 404
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found' });
});

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, '.');
    const resolvedDist = fs.existsSync(path.join(distDir, 'index.html'))
      ? distDir
      : path.resolve(__dirname, 'dist');
    app.use(express.static(resolvedDist));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(resolvedDist, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Kodework AI Academy server listening on http://localhost:${PORT}`);
  });
}

startServer();
