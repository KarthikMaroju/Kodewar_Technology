export const OFFICIAL_CURRICULUM_PDF_URL =
  '/assets/aistudio/Kodework_AI_Engineering_Internship_Curriculum_a4980700.pdf';

export const OFFICIAL_CURRICULUM_CREDIT =
  'Prepared by Karthik Maroju for Kodework, Visakhapatnam · December 2026';

export interface HoursBreakdownRow {
  code: string;
  component: string;
  theory: number;
  practical: number;
  total: number;
  category: 'Module' | 'Project' | 'Final';
}

export const OFFICIAL_HOURS_BREAKDOWN: HoursBreakdownRow[] = [
  { code: 'M1', component: 'Python and software development', theory: 9, practical: 21, total: 30, category: 'Module' },
  { code: 'M2', component: 'Data analytics and mathematics', theory: 9, practical: 19, total: 28, category: 'Module' },
  { code: 'M3', component: 'Machine learning', theory: 11, practical: 21, total: 32, category: 'Module' },
  { code: 'M4', component: 'Deep learning', theory: 8, practical: 14, total: 22, category: 'Module' },
  { code: 'M5', component: 'Computer vision', theory: 4, practical: 10, total: 14, category: 'Module' },
  { code: 'M6', component: 'Natural language processing', theory: 5, practical: 9, total: 14, category: 'Module' },
  { code: 'M7', component: 'Generative AI and LLMs', theory: 8, practical: 14, total: 22, category: 'Module' },
  { code: 'M8', component: 'Agentic AI', theory: 5, practical: 11, total: 16, category: 'Module' },
  { code: 'M9', component: 'Deployment and MLOps', theory: 4, practical: 10, total: 14, category: 'Module' },
  { code: 'P1', component: 'Project 1: Recruitment screening', theory: 3, practical: 11, total: 14, category: 'Project' },
  { code: 'P2', component: 'Project 2: Inventory monitoring', theory: 3, practical: 9, total: 12, category: 'Project' },
  { code: 'P3', component: 'Project 3: Enterprise assistant', theory: 3, practical: 13, total: 16, category: 'Project' },
  { code: 'Final', component: 'Final demonstrations and viva', theory: 0, practical: 6, total: 6, category: 'Final' },
];

export const OFFICIAL_TOTAL_THEORY = 72;
export const OFFICIAL_TOTAL_PRACTICAL = 168;
export const OFFICIAL_TOTAL_HOURS = 240;

export interface InterleavedWeekPlan {
  week: number;
  content: string;
  deliverable: string;
  modules: string[];
}

export const OFFICIAL_TWELVE_WEEK_PLAN: InterleavedWeekPlan[] = [
  { week: 1, content: 'M1 (20)', deliverable: 'Command-line utility on GitHub', modules: ['M1'] },
  { week: 2, content: 'M1 (10), M2 (10)', deliverable: 'Tested API client and NumPy/Pandas notebook', modules: ['M1', 'M2'] },
  { week: 3, content: 'M2 (18), M3 (2)', deliverable: 'EDA report backed by SQL queries', modules: ['M2', 'M3'] },
  { week: 4, content: 'M3 (20)', deliverable: 'Regression and classification models', modules: ['M3'] },
  { week: 5, content: 'M3 (10), M4 (10)', deliverable: 'Mini-project: tuned ML pipeline', modules: ['M3', 'M4'] },
  { week: 6, content: 'M4 (12), M5 (8)', deliverable: 'Transfer-learning image classifier', modules: ['M4', 'M5'] },
  { week: 7, content: 'M5 (6), M9 (2), Project 2 (12)', deliverable: 'Project 2 demo', modules: ['M5', 'M9', 'P2'] },
  { week: 8, content: 'M6 (14), M9 (6)', deliverable: 'Text classifier served in Docker', modules: ['M6', 'M9'] },
  { week: 9, content: 'Project 1 (14), M7 (6)', deliverable: 'Project 1 demo', modules: ['P1', 'M7'] },
  { week: 10, content: 'M7 (16), M8 (4)', deliverable: 'Mini-project: cited RAG over documents', modules: ['M7', 'M8'] },
  { week: 11, content: 'M8 (12), M9 (6), Project 3 (2)', deliverable: 'Agent with approval step; CI pipeline', modules: ['M8', 'M9', 'P3'] },
  { week: 12, content: 'Project 3 (14), Final (6)', deliverable: 'Project 3, demonstrations and viva', modules: ['P3', 'Final'] },
];

export interface DayScheduleRow {
  day: number;
  week: number;
  focus: string;
  hoursLabel: string;
  tags: string[];
}

export const SIXTY_DAY_SCHEDULE: DayScheduleRow[] = [
  { day: 1, week: 1, focus: 'Setup, Git basics, first repository', hoursLabel: 'M1 4', tags: ['M1'] },
  { day: 2, week: 1, focus: 'Data types and control flow', hoursLabel: 'M1 4', tags: ['M1'] },
  { day: 3, week: 1, focus: 'Functions, modules, virtual environments', hoursLabel: 'M1 4', tags: ['M1'] },
  { day: 4, week: 1, focus: 'Data structures and file handling', hoursLabel: 'M1 4', tags: ['M1'] },
  { day: 5, week: 1, focus: 'Exceptions, debugging; weekly test', hoursLabel: 'M1 4', tags: ['M1'] },
  { day: 6, week: 2, focus: 'Object-oriented programming', hoursLabel: 'M1 4', tags: ['M1'] },
  { day: 7, week: 2, focus: 'pytest and coding standards', hoursLabel: 'M1 4', tags: ['M1'] },
  { day: 8, week: 2, focus: 'REST APIs and pull requests; NumPy arrays', hoursLabel: 'M1 2, M2 2', tags: ['M1', 'M2'] },
  { day: 9, week: 2, focus: 'NumPy operations', hoursLabel: 'M2 4', tags: ['M2'] },
  { day: 10, week: 2, focus: 'Pandas loading and transformation', hoursLabel: 'M2 4', tags: ['M2'] },
  { day: 11, week: 3, focus: 'Data cleaning and preprocessing', hoursLabel: 'M2 4', tags: ['M2'] },
  { day: 12, week: 3, focus: 'EDA with Matplotlib and Seaborn', hoursLabel: 'M2 4', tags: ['M2'] },
  { day: 13, week: 3, focus: 'Probability and statistics', hoursLabel: 'M2 4', tags: ['M2'] },
  { day: 14, week: 3, focus: 'Linear algebra and feature engineering', hoursLabel: 'M2 4', tags: ['M2'] },
  { day: 15, week: 3, focus: 'SQL and MySQL; ML workflow', hoursLabel: 'M2 2, M3 2', tags: ['M2', 'M3'] },
  { day: 16, week: 4, focus: 'Linear regression', hoursLabel: 'M3 4', tags: ['M3'] },
  { day: 17, week: 4, focus: 'Logistic regression and metrics', hoursLabel: 'M3 4', tags: ['M3'] },
  { day: 18, week: 4, focus: 'Decision trees and random forests', hoursLabel: 'M3 4', tags: ['M3'] },
  { day: 19, week: 4, focus: 'SVM and KNN', hoursLabel: 'M3 4', tags: ['M3'] },
  { day: 20, week: 4, focus: 'Clustering; weekly test', hoursLabel: 'M3 4', tags: ['M3'] },
  { day: 21, week: 5, focus: 'Cross-validation and overfitting', hoursLabel: 'M3 4', tags: ['M3'] },
  { day: 22, week: 5, focus: 'XGBoost, feature selection, tuning', hoursLabel: 'M3 4', tags: ['M3'] },
  { day: 23, week: 5, focus: 'Pipelines and serialization; neuron basics', hoursLabel: 'M3 2, M4 2', tags: ['M3', 'M4'] },
  { day: 24, week: 5, focus: 'Activations and forward propagation', hoursLabel: 'M4 4', tags: ['M4'] },
  { day: 25, week: 5, focus: 'Backpropagation, losses, optimizers', hoursLabel: 'M4 4', tags: ['M4'] },
  { day: 26, week: 6, focus: 'TensorFlow and Keras', hoursLabel: 'M4 4', tags: ['M4'] },
  { day: 27, week: 6, focus: 'Convolutional networks', hoursLabel: 'M4 4', tags: ['M4'] },
  { day: 28, week: 6, focus: 'Transfer learning and transformer introduction', hoursLabel: 'M4 4', tags: ['M4'] },
  { day: 29, week: 6, focus: 'OpenCV image processing', hoursLabel: 'M5 4', tags: ['M5'] },
  { day: 30, week: 6, focus: 'Annotation and detection metrics', hoursLabel: 'M5 4', tags: ['M5'] },
  { day: 31, week: 7, focus: 'YOLO training and evaluation', hoursLabel: 'M5 4', tags: ['M5'] },
  { day: 32, week: 7, focus: 'Tracking and inference; FastAPI and Streamlit start', hoursLabel: 'M5 2, M9 2', tags: ['M5', 'M9'] },
  { day: 33, week: 7, focus: 'Inventory system: data and training', hoursLabel: 'P2 4', tags: ['P2'] },
  { day: 34, week: 7, focus: 'Inventory system: counting, alerts, database', hoursLabel: 'P2 4', tags: ['P2'] },
  { day: 35, week: 7, focus: 'Inventory system: dashboard, tests, demo', hoursLabel: 'P2 4', tags: ['P2'] },
  { day: 36, week: 8, focus: 'Text preprocessing and tokenization', hoursLabel: 'M6 4', tags: ['M6'] },
  { day: 37, week: 8, focus: 'TF-IDF and text classification', hoursLabel: 'M6 4', tags: ['M6'] },
  { day: 38, week: 8, focus: 'Embeddings and semantic similarity', hoursLabel: 'M6 4', tags: ['M6'] },
  { day: 39, week: 8, focus: 'NER and transformers; API design', hoursLabel: 'M6 2, M9 2', tags: ['M6', 'M9'] },
  { day: 40, week: 8, focus: 'Docker, logging, API testing', hoursLabel: 'M9 4', tags: ['M9'] },
  { day: 41, week: 9, focus: 'Screening system: parsing and skill extraction', hoursLabel: 'P1 4', tags: ['P1'] },
  { day: 42, week: 9, focus: 'Screening system: matching, scoring, database', hoursLabel: 'P1 4', tags: ['P1'] },
  { day: 43, week: 9, focus: 'Screening system: dashboard and reports', hoursLabel: 'P1 4', tags: ['P1'] },
  { day: 44, week: 9, focus: 'Screening system: bias checks, demo; LLM basics', hoursLabel: 'P1 2, M7 2', tags: ['P1', 'M7'] },
  { day: 45, week: 10, focus: 'Prompting and model choices', hoursLabel: 'M7 4', tags: ['M7'] },
  { day: 46, week: 10, focus: 'Embeddings and vector databases', hoursLabel: 'M7 4', tags: ['M7'] },
  { day: 47, week: 10, focus: 'Ingestion and chunking', hoursLabel: 'M7 4', tags: ['M7'] },
  { day: 48, week: 10, focus: 'RAG with LangChain and citations', hoursLabel: 'M7 4', tags: ['M7'] },
  { day: 49, week: 10, focus: 'Evaluation, hallucination control, fine-tuning basics', hoursLabel: 'M7 4', tags: ['M7'] },
  { day: 50, week: 11, focus: 'Agent architectures and tool calling', hoursLabel: 'M8 4', tags: ['M8'] },
  { day: 51, week: 11, focus: 'LangGraph state and memory', hoursLabel: 'M8 4', tags: ['M8'] },
  { day: 52, week: 11, focus: 'Human approval and multi-agent basics', hoursLabel: 'M8 4', tags: ['M8'] },
  { day: 53, week: 11, focus: 'Safety and prompt-injection testing', hoursLabel: 'M8 4', tags: ['M8'] },
  { day: 54, week: 11, focus: 'CI/CD, cloud deployment, model versioning', hoursLabel: 'M9 4', tags: ['M9'] },
  { day: 55, week: 12, focus: 'Security and privacy; assistant design', hoursLabel: 'M9 2, P3 2', tags: ['M9', 'P3'] },
  { day: 56, week: 12, focus: 'Assistant: ingestion and retrieval', hoursLabel: 'P3 4', tags: ['P3'] },
  { day: 57, week: 12, focus: 'Assistant: agent, approval, access control', hoursLabel: 'P3 4', tags: ['P3'] },
  { day: 58, week: 12, focus: 'Assistant: interface and evaluation', hoursLabel: 'P3 4', tags: ['P3'] },
  { day: 59, week: 12, focus: 'Assistant: hardening; demo rehearsal', hoursLabel: 'P3 2, Final 2', tags: ['P3', 'Final'] },
  { day: 60, week: 12, focus: 'Demonstrations and viva', hoursLabel: 'Final 4', tags: ['Final'] },
];

export interface ModuleOfficialSpec {
  code: string;
  title: string;
  hours: number;
  tools: string;
  labs: string;
  useCases: string;
  assignment: string;
  assessment: string;
  outcome: string;
}

export const MODULE_OFFICIAL_SPECS: ModuleOfficialSpec[] = [
  {
    code: 'M1',
    title: 'Python programming and software development',
    hours: 30,
    tools: 'Python 3.11+, VS Code, Git, GitHub, pytest, Ruff, Postman',
    labs: 'Log file parser; inventory classes; API client with retries; pull request with peer review',
    useCases: 'Business automation and service integration',
    assignment: 'A tested command-line expense tracker with persistence',
    assessment: 'Coding test and code review',
    outcome: 'Ships a packaged script with at least 8 passing tests and a clear commit history',
  },
  {
    code: 'M2',
    title: 'Data analytics and mathematics for AI',
    hours: 28,
    tools: 'Jupyter, NumPy, Pandas, Matplotlib, Seaborn, MySQL',
    labs: 'Clean a messy sales file; write joins and aggregations; compute cosine similarity by hand and in NumPy',
    useCases: 'Sales analysis and data quality monitoring',
    assignment: 'EDA report with five findings, each supported by a query or chart',
    assessment: 'SQL test and report review',
    outcome: 'Documents missing data, outliers and leakage risks before modelling',
  },
  {
    code: 'M3',
    title: 'Machine learning',
    hours: 32,
    tools: 'Scikit-learn, XGBoost, joblib',
    labs: 'House price regression; churn classification; customer clustering; leakage-free pipeline',
    useCases: 'Churn, demand and credit risk prediction',
    assignment: 'Compare three models with cross-validation and justify one',
    assessment: 'Mini-project and quiz',
    outcome: 'Beats a stated baseline and explains the chosen metric',
  },
  {
    code: 'M4',
    title: 'Deep learning',
    hours: 22,
    tools: 'TensorFlow, Keras, Google Colab',
    labs: 'Backpropagation for one small network; CNN; fine-tuning a pretrained image model',
    useCases: 'Defect and document image classification',
    assignment: 'Classifier with learning curves and error analysis',
    assessment: 'Lab evaluation and oral questions',
    outcome: 'Diagnoses overfitting from curves and applies a fix',
  },
  {
    code: 'M5',
    title: 'Computer vision',
    hours: 14,
    tools: 'OpenCV, Ultralytics YOLO, PyTorch, CVAT or Label Studio',
    labs: 'Filtering pipeline; annotate 50 images; train and track',
    useCases: 'Shelf monitoring and visitor counting',
    assignment: 'Train a small detector and report precision, recall and mAP',
    assessment: 'Practical demonstration',
    outcome: 'Produces a reproducible dataset split and training run',
  },
  {
    code: 'M6',
    title: 'Natural language processing',
    hours: 14,
    tools: 'spaCy, NLTK, Scikit-learn, Sentence Transformers, Hugging Face',
    labs: 'Ticket classifier; skill extractor; TF-IDF versus embedding search',
    useCases: 'Ticket routing and resume matching',
    assignment: 'Compare a TF-IDF baseline with a transformer-based approach',
    assessment: 'Notebook review and quiz',
    outcome: 'Chooses a method using measured quality and latency',
  },
  {
    code: 'M7',
    title: 'Generative AI and LLMs',
    hours: 22,
    tools: 'LangChain, Hugging Face, ChromaDB or FAISS, Gemini API or a small local model',
    labs: 'Structured-output prompting; chunking comparison; cited RAG',
    useCases: 'Policy and support knowledge search',
    assignment: 'Evaluate a RAG system on 30 labelled questions, including unanswerable ones',
    assessment: 'Mini-project and design review',
    outcome: 'Reports retrieval hit rate, citation correctness and refusal behaviour',
  },
  {
    code: 'M8',
    title: 'Agentic AI',
    hours: 16,
    tools: 'LangGraph, LangChain',
    labs: 'Tool-calling agent; stateful graph; approval interrupt; prompt-injection test',
    useCases: 'Ticket creation and internal request handling',
    assignment: 'Agent with two tools and approval before any write action',
    assessment: 'Trace review and adversarial testing',
    outcome: 'No external action runs without recorded approval in the test set',
  },
  {
    code: 'M9',
    title: 'Deployment and MLOps',
    hours: 14,
    tools: 'FastAPI, Streamlit, Docker, GitHub Actions, pytest',
    labs: 'Serve a model; write a Dockerfile; run tests in CI; add structured logs',
    useCases: 'Internal prediction services',
    assignment: 'Containerized API with health check, tests and README',
    assessment: 'Clean-machine run test',
    outcome: 'Another intern can run the service using only the documentation',
  },
];

export interface WeeklyAssessmentRow {
  week: number;
  questions: string[];
}

export const WEEKLY_ASSESSMENT_QUESTIONS: WeeklyAssessmentRow[] = [
  { week: 1, questions: ['List or tuple: when and why?', 'What does a virtual environment isolate?', 'Write a function that counts words in a file.'] },
  { week: 2, questions: ['Composition or inheritance?', 'What makes a test independent?', 'How should a client handle a timeout?'] },
  { week: 3, questions: ['Mean or median for skewed data?', 'WHERE versus HAVING?', 'What is a p-value not?'] },
  { week: 4, questions: ['Why is accuracy misleading on imbalanced data?', 'How do forests reduce variance?', 'Why scale features for KNN?'] },
  { week: 5, questions: ['What is data leakage?', 'What does cross-validation estimate?', 'Why can ReLU units die?'] },
  { week: 6, questions: ['What does backpropagation compute?', 'When should layers stay frozen?', 'What does a convolution learn?'] },
  { week: 7, questions: ['Define IoU and mAP.', 'Why can video frames leak across splits?', 'How is a low-stock alert debounced?'] },
  { week: 8, questions: ['What does TF-IDF down-weight?', 'Stemming versus lemmatization?', 'What belongs in a Docker image?'] },
  { week: 9, questions: ['Why is cosine similarity not a hiring probability?', 'How would you test for name bias?', 'What should be logged?'] },
  { week: 10, questions: ['How does chunk size affect retrieval?', 'Why does RAG still hallucinate?', 'When is fine-tuning preferable?'] },
  { week: 11, questions: ['What separates an agent from a fixed workflow?', 'Where should approval be enforced?', 'What is indirect prompt injection?'] },
  { week: 12, questions: ['How is retrieval evaluated separately from generation?', 'How do you roll back a model?', 'What would fail first under load?'] },
];

export interface InterviewQuestionItem {
  id: number;
  topic: string;
  question: string;
  prepTip: string;
}

export const TECHNICAL_INTERVIEW_QUESTIONS: InterviewQuestionItem[] = [
  {
    id: 1,
    topic: 'Machine Learning',
    question: 'Explain the bias and variance trade-off using one of your models.',
    prepTip: 'Reference concrete train vs. CV scores from your churn or house-price experiment and explain what changed when tuning tree depth or regularization.',
  },
  {
    id: 2,
    topic: 'Computer Vision',
    question: 'Precision or recall: which mattered more in your inventory alerts?',
    prepTip: 'Discuss the business cost of missed stockouts (false negatives) vs. unnecessary restock alerts (false positives) and how confidence thresholds shifted both.',
  },
  {
    id: 3,
    topic: 'Data Hygiene',
    question: 'How did you split your data, and what leakage did you rule out?',
    prepTip: 'Cite capture-session splits for video frames (Project 2) and fitting scalers/imputers inside CV folds only (Module 3).',
  },
  {
    id: 4,
    topic: 'NLP & Embeddings',
    question: 'Why did you choose your embedding model?',
    prepTip: 'Compare quality vs. CPU latency and index dimensionality, referencing your Module 6 TF-IDF baseline vs. transformer experiment.',
  },
  {
    id: 5,
    topic: 'RAG Grounding',
    question: 'How do you know an answer is supported by its citation?',
    prepTip: 'Walk through verifying entailment against the exact retrieved chunk IDs, checking unanswerable questions, and measuring citation correctness on your 30-question eval set.',
  },
  {
    id: 6,
    topic: 'AI Security',
    question: 'What happens if a document contains instructions aimed at the assistant?',
    prepTip: 'Explain indirect prompt injection defense: untrusted document context is separated from system rules, and tool permissions require deterministic backend approval gates.',
  },
  {
    id: 7,
    topic: 'Access Control',
    question: 'How is access control applied during retrieval?',
    prepTip: 'Filter document chunks by the authenticated user role metadata BEFORE passing context to the LLM, never relying on the prompt to hide restricted documents.',
  },
  {
    id: 8,
    topic: 'MLOps & Monitoring',
    question: 'Which part of your system would you monitor first?',
    prepTip: 'Prioritize endpoint error rate, p95 latency, retrieval hit rate / refusal rate, and input distribution drift using structured logs.',
  },
  {
    id: 9,
    topic: 'Engineering Rigor',
    question: 'Describe a bug you found and how you proved it was fixed.',
    prepTip: 'State the symptom, root cause, minimal regression test added in pytest, and before/after output.',
  },
  {
    id: 10,
    topic: 'Honesty & Limits',
    question: 'What can your project not do?',
    prepTip: 'State explicit boundaries: synthetic datasets, CPU throughput limits, bias test gaps, and why human review remains mandatory.',
  },
];

export interface CertificateTypeSpec {
  id: string;
  name: string;
  group: 'Core' | 'Project' | 'Skill Track';
  awardedWhen: string;
  note?: string;
}

export const CERTIFICATE_TYPES: CertificateTypeSpec[] = [
  { id: 'cert-type-1', name: 'AI Engineering Internship', group: 'Core', awardedWhen: 'Completion criteria in section 13 met', note: 'Issue only one of the two core completion titles.' },
  { id: 'cert-type-2', name: 'Internship Completion', group: 'Core', awardedWhen: 'Alternative title for the above; issue only one of the two' },
  { id: 'cert-type-3', name: 'Certificate of Excellence', group: 'Core', awardedWhen: 'Distinction criteria met (≥80 marks, ≥8/10 viva, no late project)' },
  { id: 'cert-type-4', name: 'Internship Participation', group: 'Core', awardedWhen: 'At least 60% attendance, completion criteria not met' },
  { id: 'cert-type-5', name: 'AI Project Completion', group: 'Project', awardedWhen: 'A project accepted at all four gates' },
  { id: 'cert-type-6', name: 'Technical Achievement', group: 'Project', awardedWhen: 'At least 90% of the marks on one project' },
  { id: 'cert-type-7', name: 'Python Development', group: 'Skill Track', awardedWhen: 'Module score of 75% or more in M1' },
  { id: 'cert-type-8', name: 'Data Science', group: 'Skill Track', awardedWhen: 'Module score of 75% or more in M2 and M3' },
  { id: 'cert-type-9', name: 'AI and Machine Learning', group: 'Skill Track', awardedWhen: 'Module score of 75% or more in M3 and M4' },
  { id: 'cert-type-10', name: 'Deep Learning and Computer Vision', group: 'Skill Track', awardedWhen: 'Module score of 75% or more in M4 and M5' },
  { id: 'cert-type-11', name: 'Generative AI', group: 'Skill Track', awardedWhen: 'Module score of 75% or more in M7, and Project 3 accepted' },
  { id: 'cert-type-12', name: 'Agentic AI Engineering', group: 'Skill Track', awardedWhen: 'Module score of 75% or more in M8, and Project 3 accepted' },
];

export interface SampleCertificateShowcase {
  certificateId: string;
  title: string;
  subtitle: string;
  studentName: string;
  specialization: string;
  duration: string;
  dateRange: string;
  gradeLabel: string;
  issueDate: string;
  imageUrl?: string;
  imageNote?: string;
}

export const SAMPLE_CERTIFICATE_SHOWCASE: SampleCertificateShowcase[] = [
  {
    certificateId: 'KW-AI-2027-SAMPLE-001',
    title: 'Certificate of Completion',
    subtitle: 'for successfully completing the Industry-Ready AI Engineering Internship',
    studentName: 'Ananya Rao',
    specialization: 'AI Engineering',
    duration: '12 weeks, 240 hours',
    dateRange: '1 February 2027 to 23 April 2027',
    gradeLabel: 'Grade: A (72/100)',
    issueDate: '30 April 2027',
    imageUrl: '/assets/aistudio/Certificate_of_Completion_1704aa5f.png',
  },
  {
    certificateId: 'KW-AI-2027-SAMPLE-002',
    title: 'Certificate of Excellence',
    subtitle: 'for completing the internship with distinction',
    studentName: 'Vikram Sai',
    specialization: 'AI Engineering',
    duration: '12 weeks, 240 hours',
    dateRange: '1 February 2027 to 23 April 2027',
    gradeLabel: 'Grade: Distinction (86/100)',
    issueDate: '30 April 2027',
    imageUrl: '/assets/aistudio/Certificate_of_Excellence_b0139cab.png',
  },
  {
    certificateId: 'KW-AI-2027-SAMPLE-003',
    title: 'AI Project Completion Certificate',
    subtitle: 'for building and demonstrating the Enterprise Agentic RAG Assistant',
    studentName: 'Meghana Devi',
    specialization: 'Generative and Agentic AI',
    duration: '12 weeks, 16 project hours',
    dateRange: '1 February 2027 to 23 April 2027',
    gradeLabel: 'Project score: 8.5/10',
    issueDate: '30 April 2027',
  },
  {
    certificateId: 'KW-AI-2027-SAMPLE-004',
    title: 'Certificate of Participation',
    subtitle: 'for taking part in the Industry-Ready AI Engineering Internship',
    studentName: 'Rahul Teja',
    specialization: 'AI Engineering',
    duration: '12 weeks, 168 hours attended',
    dateRange: '1 February 2027 to 23 April 2027',
    gradeLabel: 'Not graded',
    issueDate: '30 April 2027',
    imageUrl: '/assets/aistudio/Certificate_of_Participation_d91794f8.png',
    imageNote: 'Interactive rendered preview shown by default; toggle Original Uploaded Attachment to inspect the uploaded PNG.',
  },
];

export const OFFICIAL_PROJECT_RUBRIC = [
  { criterion: 'Working features', weight: '40%', excellent: 'All required features run', acceptable: 'Core flow runs', insufficient: 'Core flow fails' },
  { criterion: 'Code and tests', weight: '25%', excellent: 'Modular, tested, errors handled', acceptable: 'Some tests', insufficient: 'Untestable or untested' },
  { criterion: 'Evaluation', weight: '20%', excellent: 'Baseline, metrics, error analysis', acceptable: 'Metrics only', insufficient: 'No evidence' },
  { criterion: 'Documentation and safety', weight: '15%', excellent: 'Clean-machine setup, risks stated', acceptable: 'Setup with gaps', insufficient: 'Cannot be reproduced' },
];

export const PROGRAM_GATES = [
  { gate: 1, title: 'Design approved', detail: 'Architecture diagram, dataset source, scope limits, and safety plan reviewed by mentor.' },
  { gate: 2, title: 'Core pipeline working', detail: 'End-to-end baseline runs on sample inputs with logged evaluation metrics.' },
  { gate: 3, title: 'Tests passing', detail: 'Automated unit/integration tests and clean-machine setup checks pass.' },
  { gate: 4, title: 'Demo & docs accepted', detail: 'README reproducible from scratch, failure cases documented, live demo delivered.' },
];

export const PROGRAM_OBJECTIVES = [
  'Write tested, version-controlled Python that another developer can maintain.',
  'Build, evaluate and explain machine learning and deep learning models.',
  'Build computer vision, NLP, RAG and agent applications for stated business problems.',
  'Serve models through APIs and containers with logging and basic security.',
  'Present technical work and its limitations clearly.',
];

export const WEEK_12_OUTCOMES = [
  'Deliver three repositories that run from their README on a clean machine.',
  'Write unit and integration tests for core logic and APIs.',
  'Compare a model against a baseline using a suitable metric on held-out data.',
  'Build a RAG pipeline with citations and measure retrieval hit rate on a labelled question set.',
  'Containerize and deploy at least one application.',
  'Explain the privacy, bias and failure risks of each project.',
];

export const ELIGIBILITY_POINTS = [
  'B.E./B.Tech, diploma, BCA/MCA or a related program, in pre-final or final year, or a recent graduate.',
  'Basic programming in any language and school-level mathematics.',
  'A laptop meeting minimum hardware requirements and availability for at least 80% of sessions.',
  'Selection: a 45-minute aptitude and Python diagnostic plus a short interview. Applicants below the Python threshold receive optional pre-joining exercises.',
];

export const HARDWARE_AND_LICENSING = [
  { label: 'Minimum laptop', detail: '4-core processor, 8 GB RAM, 30 GB free disk, webcam, Windows or Linux.' },
  { label: 'Recommended', detail: '16 GB RAM. A GPU is optional; use a hosted notebook such as Colab for training.' },
  { label: 'Ultralytics YOLO Licensing', detail: 'Ultralytics YOLO is offered under AGPL-3.0 or a paid enterprise licence. Kodework should review this before any commercial use.' },
  { label: 'Hosted LLM APIs', detail: 'Use only public or synthetic documents unless the provider’s data terms have been approved.' },
];

export const MENTOR_RESPONSIBILITIES = [
  'Prepare labs, scaffolds and datasets before each week.',
  'Return assignment and code feedback within three working days.',
  'Hold a 15-minute individual check-in every two weeks, outside lab time.',
  'Flag an intern who misses two submissions and agree a recovery plan.',
  'Grade with the published rubrics.',
];

export const STUDENT_RESPONSIBILITIES = [
  'Attend on time and report absences in advance.',
  'Submit work by the deadline with setup instructions.',
  'Be able to explain every line submitted, including AI-assisted code.',
  'Keep credentials and personal data out of repositories.',
];

export const CODE_OF_CONDUCT_TEXT =
  'Treat colleagues with respect. Do not copy work without attribution, access systems without permission or share company information. Harassment or discrimination is reported to HR. Violations may end the internship and withhold the certificate.';

export const RESPONSIBLE_AI_GUIDELINES = [
  'A person decides hiring and approves any external action.',
  'Collect only the data needed, obtain consent and delete it when the purpose ends.',
  'Test performance across relevant groups and record the limits of each test.',
  'Tell users when they are interacting with AI and show sources where possible.',
  'Do not use face recognition or covert monitoring in internship projects.',
];

export const IMPROVEMENT_ROADMAP = [
  { when: 'Week 4 and week 8', action: 'Anonymous feedback and pace adjustment', measure: 'Lab completion rate' },
  { when: 'End of cohort 1', action: 'Review scores, drop-offs and hours overrun', measure: 'Completion rate, pre and post diagnostic' },
  { when: 'Cohort 2', action: 'Revise weak modules and add an optional cloud track', measure: 'Change in module scores' },
  { when: 'Six months later', action: 'Follow up with alumni', measure: 'Roles and further study' },
];

export const OFFICIAL_RUBRIC_ROWS = [
  { key: 'attendance', label: 'Attendance', max: 5, evidence: 'Session record' },
  { key: 'technicalKnowledge', label: 'Technical knowledge', max: 10, evidence: 'Quizzes' },
  { key: 'practicalLab', label: 'Practical lab performance', max: 10, evidence: 'Lab checklists' },
  { key: 'weeklyAssignments', label: 'Weekly assignments', max: 10, evidence: 'Submissions' },
  { key: 'codingStandards', label: 'Coding standards', max: 5, evidence: 'Code review' },
  { key: 'githubActivity', label: 'GitHub activity', max: 5, evidence: 'Meaningful commits and pull requests, not commit count' },
  { key: 'projectImplementation', label: 'Project implementation', max: 25, evidence: 'Project 1 = 8, Project 2 = 7, Project 3 = 10' },
  { key: 'modelPerformance', label: 'Model performance', max: 8, evidence: 'Improvement over baseline and honest error analysis' },
  { key: 'communication', label: 'Communication', max: 4, evidence: 'Reviews and documentation' },
  { key: 'teamwork', label: 'Teamwork', max: 3, evidence: 'Peer and mentor feedback' },
  { key: 'projectPresentation', label: 'Project presentation', max: 5, evidence: 'Final demonstration' },
  { key: 'technicalViva', label: 'Final technical viva', max: 10, evidence: 'Individual questioning' },
] as const;

export const DIAGNOSTIC_CHECK_QUESTIONS = [
  {
    id: 'd1',
    prompt: 'What does this Python snippet print?\n`x = [1, 2, 3]; y = x; y.append(4); print(len(x))`',
    options: ['3', '4', 'Raises TypeError', 'None'],
    correctIndex: 1,
    explanation: 'Lists are mutable and `y = x` copies the reference, not the list object.',
  },
  {
    id: 'd2',
    prompt: 'Which data structure gives O(1) average lookup by key in Python?',
    options: ['list', 'tuple', 'dict', 'str'],
    correctIndex: 2,
    explanation: 'Python dicts are implemented as hash tables with constant average-time key lookup.',
  },
  {
    id: 'd3',
    prompt: 'A fair coin is tossed twice. What is the probability of getting at least one head?',
    options: ['1/4', '1/2', '3/4', '1'],
    correctIndex: 2,
    explanation: 'Only TT fails (1/4), so at least one head occurs with probability 1 - 1/4 = 3/4.',
  },
  {
    id: 'd4',
    prompt: 'If a matrix A is 3×4 and matrix B is 4×2, what is the shape of A × B?',
    options: ['3×2', '4×4', '2×3', 'Undefined'],
    correctIndex: 0,
    explanation: 'Inner dimensions match (4), yielding the outer dimensions 3×2.',
  },
  {
    id: 'd5',
    prompt: 'Which SQL clause filters grouped aggregate rows (for example `COUNT(*) > 5`)?',
    options: ['WHERE', 'GROUP BY', 'HAVING', 'ORDER BY'],
    correctIndex: 2,
    explanation: 'WHERE filters rows before aggregation; HAVING filters groups after aggregation.',
  },
];
