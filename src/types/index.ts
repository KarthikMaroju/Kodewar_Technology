export type UserRole = 'student' | 'mentor' | 'admin';

export type RoutePath =
  | '/'
  | '/about'
  | '/internship'
  | '/curriculum'
  | '/certifications'
  | '/prep'
  | '/projects'
  | '/roadmap'
  | '/resources'
  | '/apply'
  | '/contact'
  | '/login'
  | '/verify-certificate'
  | '/dashboard'
  | '/mentor'
  | '/admin';

export type SubmissionStatus =
  | 'Not started'
  | 'In progress'
  | 'Submitted'
  | 'Under review'
  | 'Completed'
  | 'Revision required';

export type ApplicationStatus =
  | 'Submitted'
  | 'Under review'
  | 'Shortlisted'
  | 'Interview scheduled'
  | 'Selected'
  | 'Rejected'
  | 'Enrolled';

export type AttendanceStatus = 'P' | 'A' | 'L';

export interface BrandingConfig {
  academyName: string;
  organization: string;
  tagline: string;
  subtitle: string;
  location: string;
  contactEmail: string;
  signatoryName: string;
  signatoryTitle: string;
  accentColor: 'blue' | 'indigo' | 'cyan';
  programDuration: string;
  totalHours: number;
}

export interface UserRecord {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  batchId?: string;
  title?: string;
  college?: string;
  degree?: string;
  branch?: string;
  graduationYear?: number;
  githubUrl?: string;
  linkedinUrl?: string;
  active: boolean;
  joinedAt: string;
}

export interface AuthSession {
  user: UserRecord;
  token: string;
  isDemo: boolean;
}

export interface BatchRecord {
  id: string;
  code: string;
  name: string;
  startDate: string;
  endDate: string;
  capacity: number;
  mentorId: string;
  status: 'Active' | 'Upcoming' | 'Completed';
}

export interface LessonItem {
  id: string;
  title: string;
  durationHours: number;
  type: 'Theory' | 'Practical';
  summary: string;
}

export interface CodeExample {
  title: string;
  language: string;
  code: string;
  caption: string;
}

export interface ModuleDocRef {
  label: string;
  url: string;
}

export interface CurriculumModule {
  id: string;
  slug: string;
  number: number;
  title: string;
  shortTitle: string;
  durationHours: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  prerequisites: string;
  overview: string;
  topics: string[];
  objectives: string[];
  lessons: LessonItem[];
  practicalAssignments: string[];
  learningOutcome: string;
  codeExample: CodeExample;
  docs: ModuleDocRef[];
  quizModuleId: string;
}

export interface RoadmapWeek {
  week: number;
  title: string;
  moduleSlug: string;
  estimatedHours: number;
  objectives: string[];
  dailySchedule: { day: string; focus: string; hours: number; mode: 'Theory' | 'Lab' | 'Project' }[];
  exercises: string[];
  resources: string[];
  assignment: string;
  assessmentPrompt: string;
  expectedOutcome: string;
  lessonIds: string[];
}

export interface ProjectMilestone {
  id: string;
  title: string;
  deliverable: string;
  hours: number;
}

export interface IndustryProject {
  id: string;
  slug: string;
  number: number;
  title: string;
  category: string;
  difficulty: 'Intermediate to Advanced' | 'Advanced';
  image: string;
  overview: string;
  businessProblem: string;
  proposedSolution: string;
  industryUseCase: string;
  architectureLayers: { layer: string; component: string; detail: string }[];
  techStack: string[];
  functionalRequirements: string[];
  datasetRequirements: string[];
  milestones: ProjectMilestone[];
  sourceStructure: string;
  evaluationMetrics: { metric: string; target: string; note: string }[];
  expectedOutput: string;
  demoWorkflow: string[];
  deploymentNotes: string;
  guardrails: string[];
}

export interface AssignmentRecord {
  id: string;
  moduleId: string;
  moduleTitle: string;
  title: string;
  description: string;
  instructions: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  maxMarks: number;
  dueDate: string;
  submissionFormat: string;
}

export interface AssignmentSubmission {
  id: string;
  assignmentId: string;
  studentId: string;
  studentName: string;
  githubUrl: string;
  fileName?: string;
  notes: string;
  status: SubmissionStatus;
  marksAwarded?: number;
  mentorFeedback?: string;
  submittedAt: string;
  updatedAt: string;
}

export interface ProjectSubmission {
  id: string;
  projectId: string;
  studentId: string;
  completedMilestoneIds: string[];
  repoUrl: string;
  demoUrl: string;
  notes: string;
  status: SubmissionStatus;
  score?: number;
  mentorFeedback?: string;
  updatedAt: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizDefinition {
  id: string;
  moduleId: string;
  moduleTitle: string;
  title: string;
  durationMinutes: number;
  passingPercent: number;
  questions: QuizQuestion[];
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  quizTitle: string;
  studentId: string;
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  answers: number[];
  completedAt: string;
}

export interface EvaluationCriteria {
  attendance: number; // max 5
  technicalKnowledge: number; // max 10
  practicalLab: number; // max 10
  weeklyAssignments: number; // max 10
  codingStandards: number; // max 5
  githubActivity: number; // max 5
  projectImplementation: number; // max 25 (P1=8, P2=7, P3=10)
  modelPerformance: number; // max 8
  communication: number; // max 4
  teamwork: number; // max 3
  projectPresentation: number; // max 5
  technicalViva: number; // max 10
}

export interface WeeklyProgressEntry {
  week: number;
  attendance: string;
  lab: string;
  assignment: string;
  quiz: string;
  githubReview: string;
  mentorNote: string;
}

export interface EvaluationRecord {
  studentId: string;
  mentorId: string;
  criteria: EvaluationCriteria;
  totalMarks: number;
  grade: string;
  remarks: string;
  updatedAt: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  batchId: string;
  date: string;
  status: AttendanceStatus;
}

export interface ApplicationRecord {
  id: string;
  referenceNumber: string;
  fullName: string;
  email: string;
  phone: string;
  college: string;
  degree: string;
  branch: string;
  graduationYear: number;
  technicalSkills: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeFileName: string;
  preferredBatchId: string;
  statementOfInterest: string;
  consentAccepted: boolean;
  status: ApplicationStatus;
  reviewerNotes?: string;
  submittedAt: string;
}

export interface CertificateRecord {
  id: string;
  certificateId: string;
  studentId: string;
  studentName: string;
  internshipTitle: string;
  certificateType?: string;
  specialization?: string;
  organizationName: string;
  durationLabel: string;
  completionDate: string;
  finalGrade: string;
  finalScore: number;
  scoreLabel?: string;
  authorizedSignatory: string;
  signatoryTitle: string;
  status: 'Pending approval' | 'Approved' | 'Revoked';
  issuedAt?: string;
  isSample?: boolean;
  sampleImageUrl?: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  category:
    | 'Python'
    | 'SQL'
    | 'Data Science'
    | 'Machine Learning'
    | 'Deep Learning'
    | 'Computer Vision'
    | 'NLP'
    | 'Generative AI'
    | 'Agentic AI'
    | 'MLOps';
  type: 'Documentation' | 'Tutorial' | 'Article' | 'Video' | 'Code Example' | 'Dataset' | 'GitHub Repository';
  url: string;
  description: string;
  official: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citations?: string[];
  timestamp: string;
  isError?: boolean;
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  role: string;
  action: string;
  entity: string;
  detail: string;
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export interface PlatformState {
  branding: BrandingConfig;
  users: UserRecord[];
  batches: BatchRecord[];
  completedLessonIds: Record<string, string[]>; // keyed by studentId
  bookmarkedResourceIds: string[];
  assignments: AssignmentRecord[];
  assignmentSubmissions: AssignmentSubmission[];
  projectSubmissions: ProjectSubmission[];
  quizAttempts: QuizAttempt[];
  customQuizzes: QuizDefinition[];
  attendance: AttendanceRecord[];
  evaluations: Record<string, EvaluationRecord>; // keyed by studentId
  applications: ApplicationRecord[];
  certificates: CertificateRecord[];
  auditLogs: AuditLogEntry[];
  notifications: NotificationItem[];
  contactInquiries: ContactInquiry[];
  chatHistory: ChatMessage[];
}

export function computeEvaluationTotal(c: EvaluationCriteria): number {
  return (
    c.attendance +
    c.technicalKnowledge +
    c.practicalLab +
    c.weeklyAssignments +
    c.codingStandards +
    c.githubActivity +
    c.projectImplementation +
    c.modelPerformance +
    c.communication +
    c.teamwork +
    c.projectPresentation +
    c.technicalViva
  );
}

export function computeGrade(total: number): string {
  if (total >= 80) return 'Distinction';
  if (total >= 70) return 'Grade A';
  if (total >= 60) return 'Pass';
  return 'Needs improvement';
}
