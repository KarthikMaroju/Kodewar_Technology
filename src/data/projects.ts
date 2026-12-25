import { IndustryProject } from '../types';

export const INDUSTRY_PROJECTS: IndustryProject[] = [
  {
    id: 'proj-1',
    slug: 'ai-resume-screening-system',
    number: 1,
    title: 'AI-Powered Resume Screening System',
    category: 'NLP and Machine Learning',
    difficulty: 'Intermediate to Advanced',
    image: '/src/assets/images/project_resume_nlp_1798204253393.jpg',
    overview:
      'An explainable recruitment assistant that parses job descriptions and candidate resumes, extracts job-related technical skills, calculates semantic similarity, and highlights evidence-backed gaps strictly for human recruiter review.',
    businessProblem:
      'Recruiters spend substantial hours manually scanning heterogeneous PDF and DOCX resumes to compare candidates against evolving role descriptions, risking missed talent and inconsistent evaluation criteria.',
    proposedSolution:
      'A human-in-the-loop NLP service combining structured skill extraction, sentence-transformer semantic embeddings, explainable match breakdowns, and fairness audits that exclude protected personal attributes.',
    industryUseCase:
      'Technical recruiting teams, campus placement cells, and engineering staffing organizations managing high-volume applicant screening.',
    architectureLayers: [
      { layer: 'Ingestion', component: 'PDF / DOCX Parser', detail: 'Extracts raw text, strips headers/footers, and redacts personal identifiers before scoring.' },
      { layer: 'NLP Core', component: 'Sentence Transformers + Skill Ontology', detail: 'Encodes normalized job and resume sections into dense vectors and extracts canonical skills.' },
      { layer: 'Scoring', component: 'Explainable Match Engine', detail: 'Blends skill coverage and cosine similarity into transparent sub-scores with missing-skill lists.' },
      { layer: 'API & Data', component: 'FastAPI + MySQL', detail: 'Stores role criteria, audit logs, recruiter review overrides, and exported CSV reports.' },
      { layer: 'Review UI', component: 'Recruiter Dashboard', detail: 'Supports side-by-side comparison, human override notes, and fairness distribution monitoring.' },
    ],
    techStack: ['Python', 'Sentence Transformers', 'Scikit-learn', 'FastAPI', 'Streamlit', 'MySQL'],
    functionalRequirements: [
      'PDF and DOCX resume upload with file size and MIME validation',
      'Job description parsing and required vs preferred skill tagging',
      'Semantic similarity scoring with explainable matched/missing skills',
      'Side-by-side candidate comparison view for human reviewers',
      'CSV/PDF summary report export with fairness checklist flags',
      'Mandatory human review sign-off before any hiring decision',
    ],
    datasetRequirements: [
      'Anonymized sample resumes in PDF/DOCX format (minimum 100 synthetic or consented samples)',
      'Structured job description templates across backend, data, and AI engineering tracks',
      'Curated skill ontology mapping aliases (e.g., PyTorch, torch, FastAPI, REST APIs)',
    ],
    milestones: [
      { id: 'p1-m1', title: 'Document parsing & PII redaction pipeline', deliverable: 'Clean text extractor + unit tests', hours: 4 },
      { id: 'p1-m2', title: 'Skill extraction & ontology normalization', deliverable: 'Precision/recall report on sample set', hours: 4 },
      { id: 'p1-m3', title: 'Semantic similarity & match explainability', deliverable: 'Scored API endpoint with gap list', hours: 4 },
      { id: 'p1-m4', title: 'Recruiter dashboard, report export & fairness check', deliverable: 'Deployed UI + bias audit doc', hours: 4 },
    ],
    sourceStructure: `resume-screening-system/
├── app/
│   ├── api/routes.py
│   ├── core/config.py
│   ├── services/parser.py
│   ├── services/skill_extractor.py
│   ├── services/matcher.py
│   └── services/fairness_audit.py
├── ui/streamlit_app.py
├── tests/test_matcher.py
├── data/skill_ontology.json
├── Dockerfile
└── README.md`,
    evaluationMetrics: [
      { metric: 'Skill extraction F1', target: '≥ 0.85', note: 'Measured against manually annotated validation resumes' },
      { metric: 'Precision / Recall', target: 'Balanced', note: 'Prevents discarding qualified candidates on synonym drift' },
      { metric: 'Ranking fairness check', target: 'Zero protected features', note: 'Name, gender, age, and address stripped pre-scoring' },
    ],
    expectedOutput:
      'Explainable candidate comparison cards showing matched skills, missing skills, semantic similarity score, and recruiter decision log.',
    demoWorkflow: [
      'Upload or paste a target job description and candidate profile text',
      'Inspect normalized skills extracted from both documents',
      'Review transparent overlap percentage, semantic score, and missing-skill gaps',
      'Record human review recommendation (Advance / Hold / Request Portfolio)',
    ],
    deploymentNotes:
      'Containerize FastAPI inference service with pinned transformer model cache, restrict file upload size to 5 MB, store parsed artifacts encrypted at rest, and run CI fairness regression checks.',
    guardrails: [
      'Never use protected personal characteristics for candidate ranking',
      'Never automate final hiring or rejection decisions without human review',
      'Strip contact details and demographic indicators before generating match scores',
    ],
  },
  {
    id: 'proj-2',
    slug: 'intelligent-object-detection-inventory',
    number: 2,
    title: 'Intelligent Object Detection and Inventory Monitoring',
    category: 'Computer Vision and Deep Learning',
    difficulty: 'Advanced',
    image: '/src/assets/images/project_vision_inventory_1798204254222.jpg',
    overview:
      'A computer vision pipeline that detects retail and warehouse products across images, uploaded videos, or live camera feeds, counts stock per SKU class, raises low-stock alerts, and tracks detection history over time.',
    businessProblem:
      'Manual shelf audits and warehouse cycle counts are slow, error-prone, and leave retail operators unaware of stockouts until customers encounter empty aisles.',
    proposedSolution:
      'A YOLO-based detection and tracking backend paired with OpenCV preprocessing, configurable confidence thresholds, automated low-stock alerts, and structured inventory export dashboards.',
    industryUseCase:
      'Retail chain shelf auditing, dark-store replenishment monitoring, and warehouse packing verification.',
    architectureLayers: [
      { layer: 'Capture', component: 'OpenCV Video / Image Ingest', detail: 'Normalizes frame size, lighting balance, and sampling cadence for image/video/webcam inputs.' },
      { layer: 'Detection', component: 'YOLO + PyTorch Inference', detail: 'Outputs class labels, bounding boxes, and confidence scores above operator threshold.' },
      { layer: 'Counting', component: 'Tracker & Threshold Engine', detail: 'Deduplicates tracks across video frames and raises low-stock alerts against reorder levels.' },
      { layer: 'Storage', component: 'FastAPI + MySQL', detail: 'Persists timestamped detection sessions, SKU counts, alert logs, and CSV exports.' },
      { layer: 'Analytics', component: 'Operations Dashboard', detail: 'Displays live sample overlays, stock trend charts, and model evaluation metrics.' },
    ],
    techStack: ['Python', 'OpenCV', 'YOLO', 'PyTorch', 'FastAPI', 'Streamlit', 'MySQL'],
    functionalRequirements: [
      'Image upload, video upload, and optional webcam detection modes',
      'Configurable confidence and IoU non-max suppression thresholds',
      'Automated per-class product counting and low-stock alert triggers',
      'Detection session history table and CSV report export',
      'Custom dataset annotation documentation and training script',
      'Clear separation between live model inference and sample demonstration views',
    ],
    datasetRequirements: [
      'Annotated SKU image dataset in YOLO bounding-box format (train/val/test split)',
      'Lighting, occlusion, and shelf-angle augmentation profiles',
      'Per-SKU reorder threshold configuration JSON',
    ],
    milestones: [
      { id: 'p2-m1', title: 'Dataset annotation schema & split verification', deliverable: 'Validated YOLO manifest + class map', hours: 4 },
      { id: 'p2-m2', title: 'Model training & mAP benchmarking', deliverable: 'Weights artifact + PR curve report', hours: 4 },
      { id: 'p2-m3', title: 'Tracking, counting & low-stock alert API', deliverable: 'FastAPI endpoints + alert tests', hours: 4 },
      { id: 'p2-m4', title: 'Dashboard UI, CSV export & deployment guide', deliverable: 'Containerized CV service + README', hours: 4 },
    ],
    sourceStructure: `inventory-vision-system/
├── app/
│   ├── api/inference.py
│   ├── core/thresholds.py
│   ├── vision/detector.py
│   ├── vision/tracker.py
│   └── services/alerts.py
├── training/train_yolo.py
├── training/evaluate_map.py
├── ui/streamlit_app.py
├── tests/test_counting.py
└── Dockerfile`,
    evaluationMetrics: [
      { metric: 'mAP@50', target: '≥ 0.80', note: 'Evaluated on held-out shelf images across varying lighting' },
      { metric: 'Counting accuracy', target: '≥ 92%', note: 'Mean absolute percentage error vs manual ground truth' },
      { metric: 'Inference latency', target: '< 80 ms/frame (GPU)', note: 'Benchmark reported clearly per hardware profile' },
    ],
    expectedOutput:
      'Annotated frame counts, class-level confidence summaries, triggered low-stock alerts, and downloadable CSV inventory snapshot.',
    demoWorkflow: [
      'Select a demonstration shelf scenario and adjust the confidence threshold slider',
      'Observe how low-confidence detections filter out and reorder alerts update',
      'Inspect per-SKU counts, precision/recall trade-offs, and export the CSV report',
    ],
    deploymentNotes:
      'Package PyTorch/OpenCV runtime with GPU or ONNX CPU fallback, validate uploaded video duration/size limits, and log per-frame latency separately from model errors.',
    guardrails: [
      'Clearly label demonstration simulation outputs versus live GPU/ONNX inference',
      'Avoid storing unnecessary human bystander video frames for retail privacy compliance',
      'Surface confidence thresholds explicitly so operators can tune false-alarm rates',
    ],
  },
  {
    id: 'proj-3',
    slug: 'enterprise-agentic-ai-assistant',
    number: 3,
    title: 'Enterprise Agentic AI Assistant',
    category: 'Generative AI, RAG and Agentic AI',
    difficulty: 'Advanced',
    image: '/src/assets/images/project_agentic_rag_1798204253343.jpg',
    overview:
      'A document-aware enterprise assistant combining secure ingestion, vector retrieval with inline citations, conversation memory, controlled tool calling, and mandatory human approval before executing external actions.',
    businessProblem:
      'Employees lose productive time hunting across scattered SOP manuals, technical guides, and policy documents while risking outdated or unverifiable answers from generic ungrounded chatbots.',
    proposedSolution:
      'A LangGraph-orchestrated RAG agent backed by Gemini API, chunked vector retrieval (FAISS/ChromaDB), strict source citations, role-scoped document access, and approval-gated action tools.',
    industryUseCase:
      'Internal engineering knowledge bases, HR policy assistance, IT support triage, and compliance document summarization.',
    architectureLayers: [
      { layer: 'Ingestion', component: 'Secure Document Pipeline', detail: 'Validates PDF/DOCX/TXT uploads, chunks text with overlap, and tags access roles.' },
      { layer: 'Retrieval', component: 'Embeddings + FAISS / ChromaDB', detail: 'Retrieves top-k relevant snippets with source titles and chunk indices.' },
      { layer: 'Orchestration', component: 'LangGraph Agent Core', detail: 'Coordinates query rewriting, RAG retrieval, tool calls, and refusal guards.' },
      { layer: 'Governance', component: 'Human-in-the-Loop Gate', detail: 'Pauses external actions (e.g., ticket creation, email drafts) pending user approval.' },
      { layer: 'Evaluation', component: 'Citation & Faithfulness Suite', detail: 'Tracks retrieval relevance, groundedness, citation accuracy, and latency.' },
    ],
    techStack: ['Python', 'Gemini API', 'LangChain', 'LangGraph', 'FAISS / ChromaDB', 'FastAPI', 'MySQL'],
    functionalRequirements: [
      'PDF, DOCX, and TXT document ingestion with access-control metadata',
      'Semantic chunking, embedding generation, and vector index persistence',
      'Context-aware RAG chat with verbatim inline source citations',
      'Document summarization and bounded multi-turn conversation history',
      'Structured tool calling with human approval gate for external actions',
      'Explicit refusal response when retrieved documents lack supporting facts',
    ],
    datasetRequirements: [
      'Internal policy, onboarding, and engineering runbook documents (TXT/MD/PDF)',
      'Golden evaluation set of 30+ question/answer/source-citation triples',
      'Adversarial prompt set verifying refusal on unsupported or unauthorized queries',
    ],
    milestones: [
      { id: 'p3-m1', title: 'Document loader, chunker & ACL metadata store', deliverable: 'Ingestion script + chunk tests', hours: 4 },
      { id: 'p3-m2', title: 'Vector indexing & citation-backed RAG endpoint', deliverable: 'FastAPI /rag/query endpoint', hours: 4 },
      { id: 'p3-m3', title: 'LangGraph tool calling & approval gate', deliverable: 'State graph + interrupt test', hours: 4 },
      { id: 'p3-m4', title: 'Evaluation dashboard & hallucination checks', deliverable: 'Faithfulness report + deployment docs', hours: 4 },
    ],
    sourceStructure: `enterprise-agentic-assistant/
├── app/
│   ├── api/chat.py
│   ├── api/documents.py
│   ├── ingestion/chunker.py
│   ├── retrieval/vector_store.py
│   ├── agent/graph.py
│   └── agent/tools.py
├── eval/faithfulness_eval.py
├── tests/test_access_control.py
├── Dockerfile
└── README.md`,
    evaluationMetrics: [
      { metric: 'Retrieval relevance', target: 'Recall@5 ≥ 0.85', note: 'Verified against golden QA document pairs' },
      { metric: 'Citation accuracy', target: '≥ 95%', note: 'Every factual claim maps to a valid retrieved snippet' },
      { metric: 'Faithfulness / grounding', target: '≥ 0.90', note: 'Flags unsupported hallucinations automatically' },
    ],
    expectedOutput:
      'Grounded natural-language answer with inline chunk citations, summarization mode, and explicit approval card before any external tool execution.',
    demoWorkflow: [
      'Paste or select sample internal policy/engineering documents in the RAG sandbox',
      'Ask a specific policy or architecture question against the indexed chunks',
      'Inspect the top retrieved snippets, server-side Gemini answer (when API key is set), and source citations',
    ],
    deploymentNotes:
      'Keep Gemini API credentials strictly server-side, isolate uploaded files per tenant/role, enforce per-user rate limits, and audit every tool execution and citation trace.',
    guardrails: [
      'Prevent unauthorized users from retrieving restricted uploaded documents',
      'Require explicit human approval before executing external side-effect tools',
      'Never fabricate citations or claim external API connectivity when unconfigured',
    ],
  },
];
