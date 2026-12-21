export type SectionKind = 'math' | 'gs';

export interface WeightageRow {
  unitId: string;
  unitName: string;
  section: SectionKind;
  pyq2016Count: string;
  pyq2021Count: string;
  predicted2026: number;
  marks2026: number;
  priority: 'अति उच्च' | 'उच्च' | 'मध्यम';
  committeeReason: string;
}

export interface CommitteeHypothesis {
  id: string;
  title: string;
  subtitle: string;
  reasoning: string;
  actionRule: string;
}

export interface ExamMetadata {
  commission: string;
  advtNo: string;
  postName: string;
  subjectName: string;
  subjectCode: string;
  totalVacancies: string;
  examDates: string;
  admitCardDate: string;
  citySlipDate: string;
  totalQuestions: number;
  gsQuestions: number;
  mathQuestions: number;
  totalMarks: number;
  correctMarks: number;
  wrongPenalty: string;
  durationMinutes: number;
  mode: string;
  interview: string;
  tieBreaker: string[];
  omrRules: string[];
}

export interface ConceptBlock {
  heading: string;
  body: string;
  formulas: string[];
}

export interface SolvedExample {
  question: string;
  solution: string;
  trick: string;
}

export interface StudyModule {
  id: string;
  section: SectionKind;
  titleHi: string;
  predictedQuestions: number;
  marksShare: number;
  priority: 'अति उच्च (Must-Do)' | 'उच्च (High)' | 'मध्यम (Medium)';
  committeeFocus: string;
  overview: string;
  concepts: ConceptBlock[];
  trapAlerts: string[];
  solvedExamples: SolvedExample[];
}

export interface QuestionItem {
  id: number;
  code: string;
  setType: 'probable_master' | 'pyq_archive';
  section: SectionKind;
  unitId: string;
  unitName: string;
  sourceTag: string;
  difficulty: 'आसान (Easy)' | 'मध्यम (Moderate)' | 'कठिन / ट्रिकी (Tricky)';
  committeeLogic: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  solution: string;
  hinglishTrick: string;
}

export interface FlashcardItem {
  id: string;
  section: SectionKind;
  unitId: string;
  unitName: string;
  category: string;
  front: string;
  back: string;
  trapNote: string;
}

export interface DayTask {
  id: string;
  timeBlock: string;
  title: string;
  detail: string;
  targetUnits: string[];
}

export interface DayPlan {
  day: number;
  dateLabel: string;
  badge: string;
  theme: string;
  goalSummary: string;
  tasks: DayTask[];
}
