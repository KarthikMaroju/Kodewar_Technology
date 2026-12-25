import { CurriculumModule, RoadmapWeek } from '../types';

export const CURRICULUM_MODULES: CurriculumModule[] = [
  {
    id: 'mod-1',
    slug: 'python-software-development',
    number: 1,
    title: 'Python Programming and Software Development',
    shortTitle: 'Python Engineering',
    durationHours: 30,
    difficulty: 'Beginner',
    prerequisites: 'Basic programming logic and command-line familiarity',
    overview:
      'Build clean, testable, modular Python applications following industry engineering standards, version control workflows, REST API integration, and automated unit testing.',
    topics: [
      'Python fundamentals',
      'Variables and data types',
      'Conditional statements',
      'Loops',
      'Functions',
      'Modules and packages',
      'Object-oriented programming',
      'Exception handling',
      'File handling',
      'Virtual environments',
      'REST API integration',
      'Git and GitHub',
      'Unit testing',
      'Professional coding standards',
    ],
    objectives: [
      'Structure Python repositories with virtual environments and type annotations',
      'Apply OOP principles, custom exceptions, and context-managed file I/O',
      'Consume external REST APIs defensively with timeouts and retry handling',
      'Write automated pytest unit tests and maintain clean Git commit history',
    ],
    lessons: [
      { id: 'l-1-1', title: 'Core Syntax, Types & Control Flow', durationHours: 4, type: 'Theory', summary: 'Data structures, comprehensions, type hints, and Pythonic idioms.' },
      { id: 'l-1-2', title: 'Modular Functions, Packages & OOP', durationHours: 4, type: 'Theory', summary: 'Classes, dataclasses, encapsulation, and package layout.' },
      { id: 'l-1-3', title: 'Exception Handling, File I/O & Environments', durationHours: 4, type: 'Practical', summary: 'Context managers, JSON/CSV processing, venv, and dependency pinning.' },
      { id: 'l-1-4', title: 'REST API Integration with HTTP Clients', durationHours: 4, type: 'Practical', summary: 'Typed request wrappers, validation, status checks, and pagination.' },
      { id: 'l-1-5', title: 'Git Workflows, PEP 8 & Unit Testing', durationHours: 4, type: 'Practical', summary: 'Branching strategy, pull requests, ruff linting, and pytest suites.' },
    ],
    practicalAssignments: [
      'Student management application',
      'Python REST API application',
      'Automated file processing system',
    ],
    learningOutcome: 'Students can develop, test and maintain modular Python applications.',
    codeExample: {
      title: 'Typed Student Repository with Unit-Testable Service',
      language: 'python',
      caption: 'Uses dataclasses, context-managed JSON persistence, and explicit validation.',
      code: `from dataclasses import dataclass, asdict
from pathlib import Path
import json

@dataclass(frozen=True)
class InternRecord:
    intern_id: str
    full_name: str
    track: str
    attendance_pct: float

class InternStore:
    def __init__(self, file_path: Path) -> None:
        self.file_path = file_path

    def save_all(self, records: list[InternRecord]) -> None:
        payload = [asdict(record) for record in records]
        self.file_path.write_text(json.dumps(payload, indent=2), encoding="utf-8")

    def load_all(self) -> list[InternRecord]:
        if not self.file_path.exists():
            return []
        raw = json.loads(self.file_path.read_text(encoding="utf-8"))
        return [InternRecord(**row) for row in raw]`,
    },
    docs: [
      { label: 'Python 3 Official Documentation', url: 'https://docs.python.org/3/' },
      { label: 'pytest Testing Framework', url: 'https://docs.pytest.org/' },
      { label: 'Pro Git Book', url: 'https://git-scm.com/book/en/v2' },
    ],
    quizModuleId: 'quiz-1',
  },
  {
    id: 'mod-2',
    slug: 'data-analytics-mathematics',
    number: 2,
    title: 'Data Analytics and Mathematics for AI',
    shortTitle: 'Data & Math for AI',
    durationHours: 28,
    difficulty: 'Beginner',
    prerequisites: 'Module 1: Python fundamentals',
    overview:
      'Develop strong quantitative foundations in linear algebra, probability, and descriptive statistics while transforming messy operational datasets using NumPy, Pandas, SQL, and visualization libraries.',
    topics: [
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Seaborn',
      'Data cleaning',
      'Exploratory data analysis',
      'Feature engineering',
      'Probability',
      'Statistics',
      'Linear algebra',
      'SQL',
      'MySQL',
      'Data visualization',
    ],
    objectives: [
      'Execute vectorized matrix operations and transformations using NumPy',
      'Clean missing values, outliers, and duplicates reliably in Pandas',
      'Query relational MySQL schemas using joins, CTEs, and window functions',
      'Connect probability distributions and covariance directly to ML decisions',
    ],
    lessons: [
      { id: 'l-2-1', title: 'Linear Algebra & Probability Intuition', durationHours: 4, type: 'Theory', summary: 'Vectors, dot products, matrix multiplication, Bayes rule, distributions.' },
      { id: 'l-2-2', title: 'Vectorized Computation with NumPy & Pandas', durationHours: 4, type: 'Practical', summary: 'Broadcasting, groupby aggregations, pivot tables, and time series.' },
      { id: 'l-2-3', title: 'Data Cleaning & Feature Engineering', durationHours: 4, type: 'Practical', summary: 'Imputation, encoding, scaling, outlier detection, and leakage checks.' },
      { id: 'l-2-4', title: 'Relational Analytics with SQL & MySQL', durationHours: 4, type: 'Practical', summary: 'Normalized schemas, joins, window functions, and query indexing.' },
      { id: 'l-2-5', title: 'Exploratory Visualization & Reporting', durationHours: 4, type: 'Practical', summary: 'Matplotlib/Seaborn distribution plots, correlation heatmaps, KPI narratives.' },
    ],
    practicalAssignments: [
      'Sales data analysis',
      'Customer behavior analysis',
      'Interactive analytics dashboard',
    ],
    learningOutcome: 'Students can transform raw data into structured, meaningful insights.',
    codeExample: {
      title: 'Leak-Free Customer Cohort Aggregation in Pandas',
      language: 'python',
      caption: 'Computes tenure metrics, handles missing spend, and flags retention segments.',
      code: `import pandas as pd

def build_customer_summary(orders: pd.DataFrame) -> pd.DataFrame:
    cleaned = orders.dropna(subset=["customer_id", "order_date"]).copy()
    cleaned["order_date"] = pd.to_datetime(cleaned["order_date"])
    cleaned["amount"] = cleaned["amount"].fillna(0.0).clip(lower=0.0)

    summary = (
        cleaned.groupby("customer_id", as_index=False)
        .agg(
            total_orders=("order_id", "nunique"),
            total_spend=("amount", "sum"),
            avg_order_value=("amount", "mean"),
            last_order=("order_date", "max"),
        )
    )
    summary["high_value"] = summary["total_spend"] >= summary["total_spend"].quantile(0.75)
    return summary.sort_values("total_spend", ascending=False)`,
    },
    docs: [
      { label: 'NumPy User Guide', url: 'https://numpy.org/doc/stable/user/' },
      { label: 'Pandas Documentation', url: 'https://pandas.pydata.org/docs/' },
      { label: 'MySQL 8.0 Reference Manual', url: 'https://dev.mysql.com/doc/refman/8.0/en/' },
    ],
    quizModuleId: 'quiz-2',
  },
  {
    id: 'mod-3',
    slug: 'machine-learning-engineering',
    number: 3,
    title: 'Machine Learning Engineering',
    shortTitle: 'Machine Learning',
    durationHours: 32,
    difficulty: 'Intermediate',
    prerequisites: 'Modules 1 & 2: Python, Pandas, Statistics, and Linear Algebra',
    overview:
      'Intensive two-week core module covering supervised and unsupervised algorithms, Scikit-learn pipelines, cross-validation, hyperparameter tuning, XGBoost, rigorous evaluation, and model serialization.',
    topics: [
      'Supervised learning',
      'Unsupervised learning',
      'Linear regression',
      'Logistic regression',
      'Decision trees',
      'Random forests',
      'Support vector machines',
      'K-nearest neighbors',
      'K-means clustering',
      'XGBoost',
      'Feature selection',
      'Data preprocessing pipelines',
      'Cross-validation',
      'Hyperparameter tuning',
      'Model evaluation',
      'Model serialization',
    ],
    objectives: [
      'Construct reproducible Scikit-learn ColumnTransformer pipelines',
      'Compare regression, classification, and clustering estimators rigorously',
      'Tune XGBoost and Random Forest models using stratified cross-validation',
      'Serialize validated model artifacts safely for downstream API serving',
    ],
    lessons: [
      { id: 'l-3-1', title: 'Regression, Regularization & Loss Surfaces', durationHours: 6, type: 'Theory', summary: 'Linear, Ridge, Lasso, residuals, and bias-variance trade-offs.' },
      { id: 'l-3-2', title: 'Classification Baselines: Logistic, SVM & KNN', durationHours: 6, type: 'Practical', summary: 'Decision boundaries, class imbalance, precision-recall & ROC-AUC.' },
      { id: 'l-3-3', title: 'Trees, Ensembles & Random Forests', durationHours: 6, type: 'Practical', summary: 'Entropy/Gini splits, bagging, feature importance, overfitting control.' },
      { id: 'l-3-4', title: 'Gradient Boosting with XGBoost', durationHours: 6, type: 'Practical', summary: 'Shrinkage, depth regularization, early stopping, SHAP intuition.' },
      { id: 'l-3-5', title: 'Unsupervised Learning & K-Means Clustering', durationHours: 4, type: 'Practical', summary: 'Elbow method, silhouette analysis, PCA projection, customer segments.' },
      { id: 'l-3-6', title: 'Pipelines, Cross-Validation & Tuning', durationHours: 6, type: 'Practical', summary: 'Grid/Randomized search, nested CV, and preventing target leakage.' },
      { id: 'l-3-7', title: 'Evaluation Reports & Artifact Serialization', durationHours: 6, type: 'Practical', summary: 'Confusion matrices, calibration, joblib packaging, and metadata cards.' },
    ],
    practicalAssignments: [
      'House price prediction',
      'Customer churn prediction',
      'Customer segmentation',
      'End-to-end ML pipeline',
    ],
    learningOutcome: 'Students can train, evaluate and deploy machine learning models.',
    codeExample: {
      title: 'Reproducible Scikit-Learn Churn Pipeline with Stratified CV',
      language: 'python',
      caption: 'Keeps preprocessing strictly inside each fold to prevent data leakage.',
      code: `from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestClassifier
from sklearn.impute import SimpleImputer
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
import joblib

def train_churn_pipeline(X, y, numeric_cols, cat_cols, out_path="churn_model.joblib"):
    pre = ColumnTransformer([
        ("num", Pipeline([("imp", SimpleImputer(strategy="median")), ("sc", StandardScaler())]), numeric_cols),
        ("cat", Pipeline([("imp", SimpleImputer(strategy="most_frequent")), ("oh", OneHotEncoder(handle_unknown="ignore"))]), cat_cols),
    ])
    pipe = Pipeline([
        ("pre", pre),
        ("clf", RandomForestClassifier(n_estimators=300, class_weight="balanced", random_state=42)),
    ])
    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    f1_scores = cross_val_score(pipe, X, y, cv=cv, scoring="f1")
    pipe.fit(X, y)
    joblib.dump(pipe, out_path)
    return float(f1_scores.mean()), float(f1_scores.std())`,
    },
    docs: [
      { label: 'Scikit-Learn User Guide', url: 'https://scikit-learn.org/stable/user_guide.html' },
      { label: 'XGBoost Documentation', url: 'https://xgboost.readthedocs.io/' },
    ],
    quizModuleId: 'quiz-3',
  },
  {
    id: 'mod-4',
    slug: 'deep-learning',
    number: 4,
    title: 'Deep Learning',
    shortTitle: 'Deep Learning',
    durationHours: 22,
    difficulty: 'Intermediate',
    prerequisites: 'Module 3: Machine Learning Engineering',
    overview:
      'Master neural network architecture fundamentals from forward/backward propagation to Convolutional Neural Networks, transfer learning, and attention-based transformer foundations.',
    topics: [
      'Artificial neural networks',
      'Activation functions',
      'Forward propagation',
      'Backpropagation',
      'Loss functions',
      'Optimizers',
      'TensorFlow',
      'Keras',
      'Convolutional neural networks',
      'Transfer learning',
      'Image classification',
      'Transformer fundamentals',
    ],
    objectives: [
      'Implement and regularize feedforward neural networks with Keras/TensorFlow',
      'Diagnose vanishing gradients, overfitting, and learning-rate instability',
      'Fine-tune pretrained CNN backbones using transfer learning workflows',
      'Explain scaled dot-product self-attention and positional encoding basics',
    ],
    lessons: [
      { id: 'l-4-1', title: 'Perceptrons, Activations & Backpropagation', durationHours: 4, type: 'Theory', summary: 'Chain rule intuition, ReLU/GELU/Softmax, AdamW, and gradient clipping.' },
      { id: 'l-4-2', title: 'Regularization & Training Diagnostics', durationHours: 4, type: 'Practical', summary: 'Dropout, batch norm, early stopping, learning-rate schedules.' },
      { id: 'l-4-3', title: 'Convolutional Neural Networks (CNNs)', durationHours: 4, type: 'Practical', summary: 'Filters, receptive fields, pooling, and image classification pipelines.' },
      { id: 'l-4-4', title: 'Transfer Learning with Pretrained Backbones', durationHours: 4, type: 'Practical', summary: 'Freezing base layers, custom heads, augmentation, fine-tuning.' },
      { id: 'l-4-5', title: 'Transformer Architecture Foundations', durationHours: 4, type: 'Theory', summary: 'Queries/keys/values, multi-head attention, residual blocks.' },
    ],
    practicalAssignments: [
      'Image classification',
      'Transfer learning application',
      'Neural network evaluation',
    ],
    learningOutcome: 'Students can build and evaluate deep learning applications.',
    codeExample: {
      title: 'Transfer Learning Image Classifier in Keras',
      language: 'python',
      caption: 'Uses EfficientNetV2B0 as a frozen feature extractor with data augmentation.',
      code: `import tensorflow as tf
from tensorflow.keras import layers, models

def build_classifier(num_classes: int, image_size=(224, 224)):
    base = tf.keras.applications.EfficientNetV2B0(
        include_top=False, weights="imagenet", input_shape=(*image_size, 3)
    )
    base.trainable = False

    inputs = layers.Input(shape=(*image_size, 3))
    x = layers.RandomFlip("horizontal")(inputs)
    x = base(x, training=False)
    x = layers.GlobalAveragePooling2D()(x)
    x = layers.Dropout(0.25)(x)
    outputs = layers.Dense(num_classes, activation="softmax")(x)

    model = models.Model(inputs, outputs)
    model.compile(optimizer="adam", loss="sparse_categorical_crossentropy", metrics=["accuracy"])
    return model`,
    },
    docs: [
      { label: 'TensorFlow Tutorials', url: 'https://www.tensorflow.org/tutorials' },
      { label: 'Keras Developer Guides', url: 'https://keras.io/guides/' },
    ],
    quizModuleId: 'quiz-4',
  },
  {
    id: 'mod-5',
    slug: 'computer-vision',
    number: 5,
    title: 'Computer Vision',
    shortTitle: 'Computer Vision',
    durationHours: 14,
    difficulty: 'Advanced',
    prerequisites: 'Module 4: Deep Learning & CNNs',
    overview:
      'Engineer real-time visual perception systems using OpenCV, YOLO object detection, custom dataset annotation pipelines, multi-object tracking, and quantitative mAP evaluation.',
    topics: [
      'OpenCV',
      'Image processing',
      'Image transformations',
      'Object detection',
      'YOLO',
      'Dataset annotation',
      'Custom model training',
      'Object tracking',
      'Video processing',
      'Real-time inference',
      'Precision and recall',
      'Mean average precision',
    ],
    objectives: [
      'Build preprocessing pipelines for illumination, resizing, and ROI extraction',
      'Annotate, split, and train custom YOLO detectors cleanly',
      'Track detected inventory items across video frames to avoid double-counting',
      'Benchmark precision, recall, mAP@50, mAP@50-95, and FPS latency',
    ],
    lessons: [
      { id: 'l-5-1', title: 'OpenCV Image Operations & Color Spaces', durationHours: 4, type: 'Practical', summary: 'Filtering, thresholding, perspective warps, and histogram equalization.' },
      { id: 'l-5-2', title: 'Object Detection Theory & YOLO Architecture', durationHours: 4, type: 'Theory', summary: 'Anchor-free detection heads, IoU, non-max suppression, and loss terms.' },
      { id: 'l-5-3', title: 'Dataset Annotation & Custom Fine-Tuning', durationHours: 4, type: 'Practical', summary: 'Labeling taxonomy, class balance, YAML manifests, augmentations.' },
      { id: 'l-5-4', title: 'Video Processing & Object Tracking', durationHours: 4, type: 'Practical', summary: 'ByteTrack/centroid IDs, counting lines, frame skipping, edge speed.' },
      { id: 'l-5-5', title: 'Detection Metrics & Error Analysis', durationHours: 4, type: 'Practical', summary: 'Precision-recall curves, mAP@50-95, confusion matrix, failure review.' },
    ],
    practicalAssignments: [
      'Object detection application',
      'Product counting system',
      'Video-based inventory monitoring',
    ],
    learningOutcome: 'Students can develop computer vision solutions using pretrained and custom models.',
    codeExample: {
      title: 'Frame-Level Product Counting with Threshold Filtering',
      language: 'python',
      caption: 'Filters low-confidence boxes and computes per-class stock alerts.',
      code: `from collections import Counter
import cv2

def count_inventory(detections, class_names, min_conf=0.45, low_stock_limit=5):
    counts = Counter()
    for box in detections:
        conf = float(box.conf[0])
        if conf < min_conf:
            continue
        label = class_names[int(box.cls[0])]
        counts[label] += 1

    alerts = {
        item: count for item, count in counts.items() if count < low_stock_limit
    }
    return {"counts": dict(counts), "low_stock_alerts": alerts}`,
    },
    docs: [
      { label: 'OpenCV Documentation', url: 'https://docs.opencv.org/' },
      { label: 'PyTorch Vision Docs', url: 'https://pytorch.org/vision/stable/' },
    ],
    quizModuleId: 'quiz-5',
  },
  {
    id: 'mod-6',
    slug: 'natural-language-processing',
    number: 6,
    title: 'Natural Language Processing',
    shortTitle: 'NLP Engineering',
    durationHours: 14,
    difficulty: 'Intermediate',
    prerequisites: 'Module 3: Machine Learning & Python text handling',
    overview:
      'Construct intelligent text extraction, classification, and semantic search pipelines—from classical TF-IDF baselines to transformer sentence embeddings and fairness-aware skill matching.',
    topics: [
      'Text preprocessing',
      'Tokenization',
      'Stemming',
      'Lemmatization',
      'TF-IDF',
      'Word embeddings',
      'Text classification',
      'Named entity recognition',
      'Semantic similarity',
      'Transformer models',
      'Sentence embeddings',
    ],
    objectives: [
      'Normalize unstructured text cleanly without stripping domain entities',
      'Compare lexical TF-IDF retrieval against dense sentence embeddings',
      'Extract skills and structured entities for explainable matching',
      'Evaluate NLP models while auditing for bias and protected-attribute leakage',
    ],
    lessons: [
      { id: 'l-6-1', title: 'Text Cleaning, Tokenization & Normalization', durationHours: 4, type: 'Theory', summary: 'Subword tokenizers, stop-word trade-offs, stemming vs lemmatization.' },
      { id: 'l-6-2', title: 'TF-IDF & Classical Text Classification', durationHours: 4, type: 'Practical', summary: 'N-grams, sparse matrices, linear classifiers, error analysis.' },
      { id: 'l-6-3', title: 'Word & Sentence Embeddings', durationHours: 4, type: 'Practical', summary: 'Cosine similarity, bi-encoders, semantic clustering and deduplication.' },
      { id: 'l-6-4', title: 'Named Entity Recognition & Skill Extraction', durationHours: 4, type: 'Practical', summary: 'Span extraction, ontology normalization, confidence calibration.' },
      { id: 'l-6-5', title: 'Explainable Document Matching & Fairness', durationHours: 4, type: 'Practical', summary: 'Evidence highlighting, missing-skill gaps, removing protected features.' },
    ],
    practicalAssignments: [
      'Sentiment analysis',
      'Resume skill extraction',
      'Semantic document matching',
    ],
    learningOutcome: 'Students can build intelligent text processing and matching systems.',
    codeExample: {
      title: 'Cosine Similarity Semantic Matching Engine',
      language: 'python',
      caption: 'Ranks documents using normalized dense embeddings with explicit skill overlap.',
      code: `import numpy as np

def cosine_similarity(vec_a: np.ndarray, vec_b: np.ndarray) -> float:
    denom = (np.linalg.norm(vec_a) * np.linalg.norm(vec_b)) + 1e-12
    return float(np.dot(vec_a, vec_b) / denom)

def explain_match(required_skills: set[str], candidate_skills: set[str], sim: float) -> dict:
    matched = sorted(required_skills & candidate_skills)
    missing = sorted(required_skills - candidate_skills)
    coverage = len(matched) / max(len(required_skills), 1)
    return {
        "semantic_score": round(sim, 3),
        "skill_coverage": round(coverage, 3),
        "matched_skills": matched,
        "missing_skills": missing,
    }`,
    },
    docs: [
      { label: 'Hugging Face Transformers', url: 'https://huggingface.co/docs/transformers/' },
      { label: 'Sentence Transformers Docs', url: 'https://www.sbert.net/' },
    ],
    quizModuleId: 'quiz-6',
  },
  {
    id: 'mod-7',
    slug: 'generative-ai-llms',
    number: 7,
    title: 'Generative AI and Large Language Models',
    shortTitle: 'Generative AI & RAG',
    durationHours: 22,
    difficulty: 'Advanced',
    prerequisites: 'Module 6: Natural Language Processing & Embeddings',
    overview:
      'Design grounded, production-grade LLM applications using structured prompt engineering, document ingestion, chunking strategies, vector indexes, Retrieval-Augmented Generation, and hallucination evaluation.',
    topics: [
      'Generative AI fundamentals',
      'Large language models',
      'Transformer architecture',
      'Prompt engineering',
      'Open-source LLMs',
      'Commercial AI APIs',
      'Embeddings',
      'Vector databases',
      'Retrieval-Augmented Generation',
      'Document ingestion',
      'Text chunking',
      'LangChain',
      'FAISS',
      'ChromaDB',
      'LLM evaluation',
      'Hallucination mitigation',
      'Fine-tuning fundamentals',
    ],
    objectives: [
      'Ingest PDF/DOCX/TXT knowledge sources with overlapping semantic chunks',
      'Index embeddings in FAISS or ChromaDB and retrieve top-k cited passages',
      'Enforce grounded citations and refusal behavior when evidence is absent',
      'Measure faithfulness, answer relevance, and citation precision systematically',
    ],
    lessons: [
      { id: 'l-7-1', title: 'LLM Foundations & Prompt Engineering', durationHours: 4, type: 'Theory', summary: 'System instructions, structured JSON output, temperature, context limits.' },
      { id: 'l-7-2', title: 'Document Ingestion & Chunking Strategies', durationHours: 4, type: 'Practical', summary: 'Recursive splitting, metadata headers, overlap tuning, ACL tagging.' },
      { id: 'l-7-3', title: 'Vector Databases: FAISS & ChromaDB', durationHours: 4, type: 'Practical', summary: 'HNSW vs flat indexes, hybrid BM25 + dense retrieval, reranking.' },
      { id: 'l-7-4', title: 'End-to-End RAG with Source Citations', durationHours: 4, type: 'Practical', summary: 'LangChain pipelines, strict grounding prompts, inline chunk citations.' },
      { id: 'l-7-5', title: 'Evaluation, Hallucination Mitigation & Fine-Tuning', durationHours: 4, type: 'Practical', summary: 'Faithfulness scoring, red-teaming, LoRA/PEFT concepts.' },
    ],
    practicalAssignments: [
      'AI content assistant',
      'Document question-answering system',
      'RAG-based chatbot',
    ],
    learningOutcome: 'Students can develop document-aware generative AI applications.',
    codeExample: {
      title: 'Overlapping Document Chunker with Citation Metadata',
      language: 'python',
      caption: 'Preserves document name and chunk index for verifiable RAG citations.',
      code: `def chunk_document(text: str, source_name: str, chunk_size=800, overlap=150) -> list[dict]:
    cleaned = " ".join(text.split())
    chunks = []
    start = 0
    idx = 0
    while start < len(cleaned):
        end = min(start + chunk_size, len(cleaned))
        snippet = cleaned[start:end].strip()
        if snippet:
            chunks.append({
                "id": f"{source_name}#c{idx}",
                "source": source_name,
                "index": idx,
                "text": snippet,
            })
            idx += 1
        if end == len(cleaned):
            break
        start += max(chunk_size - overlap, 1)
    return chunks`,
    },
    docs: [
      { label: 'LangChain Documentation', url: 'https://python.langchain.com/docs/introduction/' },
      { label: 'FAISS Wiki', url: 'https://github.com/facebookresearch/faiss/wiki' },
      { label: 'ChromaDB Docs', url: 'https://docs.trychroma.com/' },
    ],
    quizModuleId: 'quiz-7',
  },
  {
    id: 'mod-8',
    slug: 'agentic-ai',
    number: 8,
    title: 'Agentic AI',
    shortTitle: 'Agentic AI',
    durationHours: 16,
    difficulty: 'Advanced',
    prerequisites: 'Module 7: Generative AI & RAG',
    overview:
      'Build controllable, tool-enabled AI agents using state graphs, structured tool calling, bounded memory, human-in-the-loop approval checkpoints, and multi-agent coordination.',
    topics: [
      'AI agent architecture',
      'Tool calling',
      'Agent workflows',
      'LangGraph',
      'Agent memory',
      'Multi-agent fundamentals',
      'Human-in-the-loop systems',
      'Workflow automation',
      'Responsible AI',
      'Agent evaluation',
    ],
    objectives: [
      'Design deterministic state machines and conditional edges with LangGraph',
      'Expose validated JSON schemas for safe backend tool execution',
      'Insert human approval gates before any external side-effect action',
      'Audit trajectory length, tool accuracy, failure recovery, and guardrails',
    ],
    lessons: [
      { id: 'l-8-1', title: 'Agent Architectures & Planning Loops', durationHours: 4, type: 'Theory', summary: 'ReAct loops, deterministic workflows vs autonomous graphs, stop caps.' },
      { id: 'l-8-2', title: 'Typed Tool Calling & Schema Validation', durationHours: 4, type: 'Practical', summary: 'Function declarations, input sanitization, timeout & retry wrappers.' },
      { id: 'l-8-3', title: 'Stateful Orchestration with LangGraph', durationHours: 4, type: 'Practical', summary: 'Checkpointers, persistent thread memory, fallback branches.' },
      { id: 'l-8-4', title: 'Human-in-the-Loop & Approval Workflows', durationHours: 4, type: 'Practical', summary: 'Interrupt hooks, review queues, least-privilege tool scoping.' },
      { id: 'l-8-5', title: 'Multi-Agent Systems & Trajectory Evaluation', durationHours: 4, type: 'Practical', summary: 'Researcher/reviewer handoffs, eval rubrics, safety guardrails.' },
    ],
    practicalAssignments: [
      'Research assistant',
      'Task automation agent',
      'Human-approved AI workflow',
    ],
    learningOutcome: 'Students can design controlled, tool-enabled AI agents.',
    codeExample: {
      title: 'Bounded Agent Step Guard with Approval Gate',
      language: 'python',
      caption: 'Halts external side effects until an authorized human reviewer approves.',
      code: `from typing import Callable, Any

SENSITIVE_TOOLS = {"send_email", "update_record", "publish_report"}

def execute_tool_call(
    tool_name: str,
    args: dict[str, Any],
    registry: dict[str, Callable],
    approved: bool = False,
) -> dict[str, Any]:
    if tool_name not in registry:
        return {"status": "rejected", "reason": f"Unknown tool: {tool_name}"}
    if tool_name in SENSITIVE_TOOLS and not approved:
        return {
            "status": "awaiting_human_approval",
            "tool": tool_name,
            "args": args,
        }
    output = registry[tool_name](**args)
    return {"status": "completed", "tool": tool_name, "result": output}`,
    },
    docs: [
      { label: 'LangGraph Documentation', url: 'https://langchain-ai.github.io/langgraph/' },
      { label: 'OWASP Top 10 for LLM Apps', url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/' },
    ],
    quizModuleId: 'quiz-8',
  },
  {
    id: 'mod-9',
    slug: 'deployment-mlops',
    number: 9,
    title: 'Deployment and MLOps',
    shortTitle: 'Deployment & MLOps',
    durationHours: 14,
    difficulty: 'Advanced',
    prerequisites: 'Modules 3–8: ML, CV, NLP or LLM applications',
    overview:
      'Take models out of notebooks into resilient production services with FastAPI, Streamlit, Docker containers, CI/CD pipelines, versioning, observability, privacy controls, and API testing.',
    topics: [
      'FastAPI',
      'Streamlit',
      'REST API development',
      'Docker fundamentals',
      'Model serving',
      'Cloud deployment',
      'GitHub workflows',
      'CI/CD fundamentals',
      'Model versioning',
      'Logging and monitoring',
      'Environment variables',
      'Data privacy',
      'API testing',
    ],
    objectives: [
      'Serve validated inference endpoints with FastAPI and Pydantic schemas',
      'Containerize reproducible AI services using multi-stage Dockerfiles',
      'Automate linting, tests, and build verification via GitHub Actions',
      'Protect secrets via environment variables and track latency/drift logs',
    ],
    lessons: [
      { id: 'l-9-1', title: 'Production REST Services with FastAPI', durationHours: 4, type: 'Practical', summary: 'Pydantic validation, lifespan loading, health checks, OpenAPI specs.' },
      { id: 'l-9-2', title: 'Interactive Interfaces with Streamlit', durationHours: 4, type: 'Practical', summary: 'Caching, upload guards, clear separation between UI and inference API.' },
      { id: 'l-9-3', title: 'Docker Containerization & Compose', durationHours: 4, type: 'Practical', summary: 'Slim base images, non-root users, layer caching, env injection.' },
      { id: 'l-9-4', title: 'GitHub Actions CI/CD & Model Versioning', durationHours: 4, type: 'Practical', summary: 'Automated pytest, artifact tags, rollback procedures, staging gates.' },
      { id: 'l-9-5', title: 'Monitoring, Privacy & API Testing', durationHours: 4, type: 'Practical', summary: 'Structured JSON logs, PII scrubbing, load sanity checks, contract tests.' },
    ],
    practicalAssignments: [
      'Deploy an ML model through FastAPI',
      'Build an interactive Streamlit interface',
      'Deploy a containerized AI application',
    ],
    learningOutcome: 'Students can package, deploy and maintain AI applications.',
    codeExample: {
      title: 'FastAPI Model Inference Service with Health Check',
      language: 'python',
      caption: 'Validates feature payloads strictly before invoking inference.',
      code: `from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI(title="Kodework Inference Service")

class PredictRequest(BaseModel):
    tenure_months: int = Field(ge=0, le=240)
    monthly_charges: float = Field(gt=0)
    support_tickets: int = Field(ge=0, le=100)

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/v1/predict")
def predict(req: PredictRequest):
    if req.monthly_charges > 50000:
        raise HTTPException(status_code=422, detail="Input out of training bounds")
    score = min(0.95, 0.15 + 0.08 * req.support_tickets - 0.004 * req.tenure_months)
    return {"risk_probability": round(max(0.05, score), 3)}`,
    },
    docs: [
      { label: 'FastAPI Documentation', url: 'https://fastapi.tiangolo.com/' },
      { label: 'Docker Get Started', url: 'https://docs.docker.com/get-started/' },
      { label: 'Streamlit Documentation', url: 'https://docs.streamlit.io/' },
    ],
    quizModuleId: 'quiz-9',
  },
];

export const FINAL_PROJECT_PHASE_HOURS = 48;

export const TOTAL_PROGRAM_HOURS =
  CURRICULUM_MODULES.reduce((sum, m) => sum + m.durationHours, 0) + FINAL_PROJECT_PHASE_HOURS; // 240 hours

export const ROADMAP_WEEKS: RoadmapWeek[] = [
  {
    week: 1,
    title: 'Python Programming',
    moduleSlug: 'python-software-development',
    estimatedHours: 20,
    objectives: ['Write typed, modular Python packages', 'Handle APIs, files, and exceptions cleanly', 'Ship tested code via Git pull requests'],
    dailySchedule: [
      { day: 'Monday', focus: 'Syntax, data structures, type hints', hours: 4, mode: 'Theory' },
      { day: 'Tuesday', focus: 'Functions, OOP, package structure', hours: 4, mode: 'Theory' },
      { day: 'Wednesday', focus: 'File I/O, JSON/CSV automation lab', hours: 4, mode: 'Lab' },
      { day: 'Thursday', focus: 'REST API client & error handling lab', hours: 4, mode: 'Lab' },
      { day: 'Friday', focus: 'Git workflow, pytest suite & review', hours: 4, mode: 'Lab' },
    ],
    exercises: ['Build a CLI student manager', 'Parse and validate a multi-file CSV batch', 'Write 8 pytest unit tests'],
    resources: ['Python 3 Official Docs', 'pytest Guide', 'Pro Git Book'],
    assignment: 'Modular Python REST API & Automated File Processor',
    assessmentPrompt: 'Explain how context managers prevent resource leaks and why mutable default arguments cause bugs.',
    expectedOutcome: 'Maintainable Python repository with unit tests and Git commit discipline.',
    lessonIds: ['l-1-1', 'l-1-2', 'l-1-3', 'l-1-4', 'l-1-5'],
  },
  {
    week: 2,
    title: 'Data Analytics and SQL',
    moduleSlug: 'data-analytics-mathematics',
    estimatedHours: 20,
    objectives: ['Manipulate datasets with NumPy and Pandas', 'Write analytical SQL queries in MySQL', 'Build insight-driven visual reports'],
    dailySchedule: [
      { day: 'Monday', focus: 'Linear algebra & probability essentials', hours: 4, mode: 'Theory' },
      { day: 'Tuesday', focus: 'NumPy arrays & Pandas transformations', hours: 4, mode: 'Lab' },
      { day: 'Wednesday', focus: 'Data cleaning & feature engineering', hours: 4, mode: 'Lab' },
      { day: 'Thursday', focus: 'SQL joins, CTEs & window functions', hours: 4, mode: 'Lab' },
      { day: 'Friday', focus: 'EDA visualization deck & review', hours: 4, mode: 'Lab' },
    ],
    exercises: ['Cohort retention SQL query', 'Outlier audit notebook', 'Correlation heatmap summary'],
    resources: ['NumPy User Guide', 'Pandas Docs', 'MySQL 8.0 Manual'],
    assignment: 'Customer Behavior & Sales Analytics Report',
    assessmentPrompt: 'Compare mean vs median imputation under heavy skew and describe a window function use case.',
    expectedOutcome: 'End-to-end cleaned dataset with reproducible EDA notebook and SQL scripts.',
    lessonIds: ['l-2-1', 'l-2-2', 'l-2-3', 'l-2-4', 'l-2-5'],
  },
  {
    week: 3,
    title: 'Machine Learning Fundamentals',
    moduleSlug: 'machine-learning-engineering',
    estimatedHours: 20,
    objectives: ['Fit and diagnose regression & classification baselines', 'Evaluate imbalanced models properly', 'Build leakage-free preprocessing steps'],
    dailySchedule: [
      { day: 'Monday', focus: 'Supervised learning & linear models', hours: 4, mode: 'Theory' },
      { day: 'Tuesday', focus: 'House price regression lab', hours: 4, mode: 'Lab' },
      { day: 'Wednesday', focus: 'Logistic regression, SVM & KNN', hours: 4, mode: 'Lab' },
      { day: 'Thursday', focus: 'Precision, recall, F1 & ROC-AUC', hours: 4, mode: 'Theory' },
      { day: 'Friday', focus: 'Baseline churn model comparison', hours: 4, mode: 'Lab' },
    ],
    exercises: ['Compare Ridge vs Lasso coefficients', 'Plot precision-recall trade-off curves', 'Check stratified split integrity'],
    resources: ['Scikit-Learn Supervised Guide', 'Evaluation Metrics Docs'],
    assignment: 'House Price Regression Baseline & Error Analysis',
    assessmentPrompt: 'Why can accuracy mislead on a 5% churn dataset, and which metric guides retention outreach?',
    expectedOutcome: 'Benchmarked regression and classification models with documented error analysis.',
    lessonIds: ['l-3-1', 'l-3-2'],
  },
  {
    week: 4,
    title: 'Advanced Machine Learning',
    moduleSlug: 'machine-learning-engineering',
    estimatedHours: 20,
    objectives: ['Tune Random Forests and XGBoost reliably', 'Segment unlabeled data with K-Means', 'Package serialized Scikit-learn pipelines'],
    dailySchedule: [
      { day: 'Monday', focus: 'Decision trees & Random Forests', hours: 4, mode: 'Lab' },
      { day: 'Tuesday', focus: 'XGBoost boosting & regularization', hours: 4, mode: 'Lab' },
      { day: 'Wednesday', focus: 'K-Means clustering & silhouette score', hours: 4, mode: 'Lab' },
      { day: 'Thursday', focus: 'Pipelines & hyperparameter tuning', hours: 4, mode: 'Lab' },
      { day: 'Friday', focus: 'Model serialization & evaluation viva', hours: 4, mode: 'Lab' },
    ],
    exercises: ['Tune max_depth and learning_rate', 'Profile 4 customer clusters', 'Save joblib pipeline + metadata JSON'],
    resources: ['XGBoost Documentation', 'Scikit-Learn Pipelines'],
    assignment: 'End-to-End Customer Churn ML Pipeline',
    assessmentPrompt: 'Explain how fitting a StandardScaler before train-test split introduces subtle data leakage.',
    expectedOutcome: 'Serialized, cross-validated ML pipeline ready for FastAPI deployment.',
    lessonIds: ['l-3-3', 'l-3-4', 'l-3-5', 'l-3-6', 'l-3-7'],
  },
  {
    week: 5,
    title: 'Deep Learning',
    moduleSlug: 'deep-learning',
    estimatedHours: 20,
    objectives: ['Train regularized ANNs and CNNs in Keras', 'Apply transfer learning to small datasets', 'Understand transformer self-attention'],
    dailySchedule: [
      { day: 'Monday', focus: 'Neural networks & backpropagation', hours: 4, mode: 'Theory' },
      { day: 'Tuesday', focus: 'Optimizers, dropout & diagnostics', hours: 4, mode: 'Lab' },
      { day: 'Wednesday', focus: 'CNN image classification lab', hours: 4, mode: 'Lab' },
      { day: 'Thursday', focus: 'Transfer learning fine-tuning lab', hours: 4, mode: 'Lab' },
      { day: 'Friday', focus: 'Transformer attention walkthrough', hours: 4, mode: 'Theory' },
    ],
    exercises: ['Inspect train vs validation loss curves', 'Unfreeze top 20 backbone layers', 'Verify confusion matrix per class'],
    resources: ['TensorFlow Tutorials', 'Keras Guides'],
    assignment: 'Transfer Learning Image Classifier',
    assessmentPrompt: 'Describe when to keep a pretrained CNN backbone frozen versus fine-tuning with a lower learning rate.',
    expectedOutcome: 'Evaluated deep learning model artifact with documented training curves.',
    lessonIds: ['l-4-1', 'l-4-2', 'l-4-3', 'l-4-4', 'l-4-5'],
  },
  {
    week: 6,
    title: 'Computer Vision',
    moduleSlug: 'computer-vision',
    estimatedHours: 20,
    objectives: ['Process images and video streams with OpenCV', 'Run and evaluate YOLO object detectors', 'Implement tracking-based product counting'],
    dailySchedule: [
      { day: 'Monday', focus: 'OpenCV transforms & preprocessing', hours: 4, mode: 'Lab' },
      { day: 'Tuesday', focus: 'Object detection & YOLO internals', hours: 4, mode: 'Theory' },
      { day: 'Wednesday', focus: 'Annotation & custom training lab', hours: 4, mode: 'Lab' },
      { day: 'Thursday', focus: 'Video tracking & counting pipeline', hours: 4, mode: 'Lab' },
      { day: 'Friday', focus: 'mAP evaluation & latency review', hours: 4, mode: 'Lab' },
    ],
    exercises: ['Compute IoU for overlapping boxes', 'Generate low-stock threshold alerts', 'Measure FPS across resolutions'],
    resources: ['OpenCV Docs', 'PyTorch Vision Docs'],
    assignment: 'Video-Based Inventory Counting Prototype',
    assessmentPrompt: 'How does raising the confidence threshold affect precision, recall, and false-negative inventory counts?',
    expectedOutcome: 'Working detection + counting workflow with precision/recall/mAP report.',
    lessonIds: ['l-5-1', 'l-5-2', 'l-5-3', 'l-5-4', 'l-5-5'],
  },
  {
    week: 7,
    title: 'Natural Language Processing',
    moduleSlug: 'natural-language-processing',
    estimatedHours: 20,
    objectives: ['Compare TF-IDF and dense sentence embeddings', 'Extract structured skills and entities', 'Apply fairness checks to matching systems'],
    dailySchedule: [
      { day: 'Monday', focus: 'Tokenization & normalization theory', hours: 4, mode: 'Theory' },
      { day: 'Tuesday', focus: 'TF-IDF classification lab', hours: 4, mode: 'Lab' },
      { day: 'Wednesday', focus: 'Sentence embeddings & similarity', hours: 4, mode: 'Lab' },
      { day: 'Thursday', focus: 'NER & resume skill extraction', hours: 4, mode: 'Lab' },
      { day: 'Friday', focus: 'Explainable matching & bias audit', hours: 4, mode: 'Lab' },
    ],
    exercises: ['Build skill synonym dictionary', 'Plot similarity distributions', 'Audit ranking against masked attributes'],
    resources: ['Hugging Face Transformers', 'Sentence Transformers'],
    assignment: 'Explainable Resume-to-JD Skill Matcher',
    assessmentPrompt: 'Why must recruitment assistants exclude protected personal attributes and retain human review?',
    expectedOutcome: 'Fairness-checked NLP matching module emitting matched/missing skill evidence.',
    lessonIds: ['l-6-1', 'l-6-2', 'l-6-3', 'l-6-4', 'l-6-5'],
  },
  {
    week: 8,
    title: 'Generative AI and RAG',
    moduleSlug: 'generative-ai-llms',
    estimatedHours: 20,
    objectives: ['Engineer structured prompts safely', 'Build vector-backed RAG pipelines with citations', 'Evaluate faithfulness and hallucination rate'],
    dailySchedule: [
      { day: 'Monday', focus: 'LLM mechanics & prompt engineering', hours: 4, mode: 'Theory' },
      { day: 'Tuesday', focus: 'Document parsing & chunking lab', hours: 4, mode: 'Lab' },
      { day: 'Wednesday', focus: 'FAISS & ChromaDB vector indexing', hours: 4, mode: 'Lab' },
      { day: 'Thursday', focus: 'RAG synthesis with inline citations', hours: 4, mode: 'Lab' },
      { day: 'Friday', focus: 'Hallucination eval & fine-tuning intro', hours: 4, mode: 'Lab' },
    ],
    exercises: ['Compare 400 vs 900-char chunk sizes', 'Write citation verification tests', 'Test out-of-scope refusal prompts'],
    resources: ['LangChain Docs', 'FAISS Wiki', 'ChromaDB Docs'],
    assignment: 'Document Question-Answering RAG System',
    assessmentPrompt: 'Explain how chunk overlap and hybrid search reduce missed facts in enterprise RAG.',
    expectedOutcome: 'Cited RAG chatbot returning verifiable document snippets.',
    lessonIds: ['l-7-1', 'l-7-2', 'l-7-3', 'l-7-4', 'l-7-5'],
  },
  {
    week: 9,
    title: 'Agentic AI',
    moduleSlug: 'agentic-ai',
    estimatedHours: 20,
    objectives: ['Orchestrate stateful workflows with LangGraph', 'Validate tool inputs defensively', 'Enforce human-in-the-loop approval checkpoints'],
    dailySchedule: [
      { day: 'Monday', focus: 'Agent architecture & control loops', hours: 4, mode: 'Theory' },
      { day: 'Tuesday', focus: 'Tool calling & schema validation', hours: 4, mode: 'Lab' },
      { day: 'Wednesday', focus: 'LangGraph state & memory lab', hours: 4, mode: 'Lab' },
      { day: 'Thursday', focus: 'Human approval interrupts', hours: 4, mode: 'Lab' },
      { day: 'Friday', focus: 'Multi-agent handoffs & safety evals', hours: 4, mode: 'Lab' },
    ],
    exercises: ['Bound max recursion steps', 'Mock approval rejection path', 'Log complete tool-call traces'],
    resources: ['LangGraph Docs', 'OWASP LLM Top 10'],
    assignment: 'Human-Approved Research & Task Automation Agent',
    assessmentPrompt: 'Describe three safeguards required before letting an LLM agent trigger external write operations.',
    expectedOutcome: 'Controlled agentic workflow with validated tools and explicit human sign-off.',
    lessonIds: ['l-8-1', 'l-8-2', 'l-8-3', 'l-8-4', 'l-8-5'],
  },
  {
    week: 10,
    title: 'Deployment and MLOps',
    moduleSlug: 'deployment-mlops',
    estimatedHours: 20,
    objectives: ['Expose ML/AI inference via FastAPI', 'Package services inside Docker containers', 'Configure CI checks and runtime logging'],
    dailySchedule: [
      { day: 'Monday', focus: 'FastAPI schemas & health endpoints', hours: 4, mode: 'Lab' },
      { day: 'Tuesday', focus: 'Streamlit interactive client UI', hours: 4, mode: 'Lab' },
      { day: 'Wednesday', focus: 'Dockerfile & environment config', hours: 4, mode: 'Lab' },
      { day: 'Thursday', focus: 'GitHub Actions CI/CD workflow', hours: 4, mode: 'Lab' },
      { day: 'Friday', focus: 'Monitoring, privacy & API tests', hours: 4, mode: 'Lab' },
    ],
    exercises: ['Write contract tests with TestClient', 'Run container as non-root user', 'Scrub PII from structured logs'],
    resources: ['FastAPI Docs', 'Docker Docs', 'Streamlit Docs'],
    assignment: 'Containerized AI Model Service & CI Workflow',
    assessmentPrompt: 'Why should model secrets and credentials be injected via environment variables rather than Docker images?',
    expectedOutcome: 'Deployed containerized inference service with passing API tests.',
    lessonIds: ['l-9-1', 'l-9-2', 'l-9-3', 'l-9-4', 'l-9-5'],
  },
  {
    week: 11,
    title: 'Industry Project Development',
    moduleSlug: 'deployment-mlops',
    estimatedHours: 20,
    objectives: ['Finalize architecture and dataset curation', 'Build backend, model, and frontend integration', 'Run baseline evaluation and error analysis'],
    dailySchedule: [
      { day: 'Monday', focus: 'Requirements & architecture sign-off', hours: 4, mode: 'Project' },
      { day: 'Tuesday', focus: 'Dataset preparation & preprocessing', hours: 4, mode: 'Project' },
      { day: 'Wednesday', focus: 'Core model / RAG pipeline build', hours: 4, mode: 'Project' },
      { day: 'Thursday', focus: 'Backend API & auth wiring', hours: 4, mode: 'Project' },
      { day: 'Friday', focus: 'Frontend integration & mentor sync', hours: 4, mode: 'Project' },
    ],
    exercises: ['Architecture diagram review', 'Reproducible seed script check', 'Mid-sprint mentor checkpoint'],
    resources: ['Project Lab Blueprints', 'Evaluation Rubric Guide'],
    assignment: 'Capstone Milestone Check-In & Working Prototype',
    assessmentPrompt: 'Justify your model selection and latency/accuracy trade-off for the target business use case.',
    expectedOutcome: 'Integrated end-to-end project running locally or in staging.',
    lessonIds: [],
  },
  {
    week: 12,
    title: 'Project Completion and Evaluation',
    moduleSlug: 'deployment-mlops',
    estimatedHours: 20,
    objectives: ['Complete testing, deployment, and documentation', 'Present technical architecture clearly', 'Pass final technical viva and rubric evaluation'],
    dailySchedule: [
      { day: 'Monday', focus: 'Integration testing & edge-case fixes', hours: 4, mode: 'Project' },
      { day: 'Tuesday', focus: 'Cloud deployment & env hardening', hours: 4, mode: 'Project' },
      { day: 'Wednesday', focus: 'README, API docs & model card', hours: 4, mode: 'Project' },
      { day: 'Thursday', focus: 'Final demo rehearsal & peer review', hours: 4, mode: 'Project' },
      { day: 'Friday', focus: 'Live demonstration & technical viva', hours: 4, mode: 'Project' },
    ],
    exercises: ['Run fairness & privacy checklist', 'Record architecture walkthrough', 'Complete final rubric defense'],
    resources: ['Deployment Verification Checklist', 'Certificate Eligibility Criteria'],
    assignment: 'Final Deployed Industry Project & Technical Viva',
    assessmentPrompt: 'Walk through one production failure mode in your system and explain how your monitoring detects it.',
    expectedOutcome: 'Completed portfolio project eligible for mentor evaluation and certificate approval.',
    lessonIds: [],
  },
];
