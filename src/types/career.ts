export type Language = 'en' | 'hi' | 'pa';

export interface LocalizedText {
  en: string;
  hi: string;
  pa: string;
}

export type AppRoute =
  | 'home'
  | 'after10th'
  | 'after12th'
  | 'careers'
  | 'career-detail'
  | 'mentor'
  | 'quiz'
  | 'colleges'
  | 'scholarships'
  | 'roadmap'
  | 'about'
  | 'settings'
  | 'privacy'
  | 'admin';

export interface StreamOption {
  id: 'pcb' | 'pcm' | 'commerce' | 'arts' | 'vocational';
  code: string;
  title: LocalizedText;
  shortDesc: LocalizedText;
  eligibility: LocalizedText;
  subjects: LocalizedText[];
  futureCourses: LocalizedText[];
  careerOptions: LocalizedText[];
  advantages: LocalizedText[];
  relatedCareerIds: string[];
}

export interface After12thSector {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  eligibleStreams: LocalizedText;
  popularCourses: string[];
  keyExams: string[];
  careerIds: string[];
  officialReference: {label: string; url: string};
}

export interface CareerEntranceExam {
  name: string;
  conductingBody: string;
  url: string;
}

export interface CareerSalaryInfo {
  govtScale: LocalizedText;
  privateRange: LocalizedText;
  source: string;
  referenceDate: string;
  isIllustrativeEstimate: boolean;
}

export interface CareerRoadmap {
  id: string;
  sectorId: string;
  title: LocalizedText;
  shortTagline: LocalizedText;
  introduction: LocalizedText;
  eligibility: LocalizedText;
  requiredStreamAfter10th: LocalizedText;
  subjectsClass11And12: LocalizedText;
  requiredCourse: LocalizedText;
  entranceExams: CareerEntranceExam[];
  steps: LocalizedText[];
  duration: LocalizedText;
  estimatedExpenses: LocalizedText;
  govtOpportunities: LocalizedText;
  privateOpportunities: LocalizedText;
  salaryInfo: CareerSalaryInfo;
  alternativePaths: LocalizedText[];
  officialWebsites: Array<{label: string; url: string}>;
  verificationStatus: 'official-path-with-sample-estimates' | 'admin-added-unverified';
}

export interface CollegeRecord {
  id: string;
  name: string;
  state: string;
  city: string;
  type: 'Central University / INI' | 'State Government' | 'Private / Deemed';
  courses: string[];
  admissionProcess: LocalizedText;
  approxAnnualFees: string;
  officialUrl: string;
  isSampleNote: boolean;
}

export interface ScholarshipRecord {
  id: string;
  name: LocalizedText;
  level: 'Central' | 'State';
  stateName?: string;
  provider: string;
  eligibility: LocalizedText;
  benefitSummary: LocalizedText;
  officialUrl: string;
  verificationNote: LocalizedText;
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  stage: 'Class 10' | 'Class 11-12' | 'Entrance Exam' | 'Graduation' | 'Career Goal';
  completed: boolean;
  targetYear?: string;
}

export interface SavedRoadmapState {
  selectedStreamId: StreamOption['id'] | null;
  savedCareerIds: string[];
  milestones: RoadmapMilestone[];
  lastQuizTopIds: string[];
  updatedAt: string;
}

export interface CustomExamRecord {
  id: string;
  name: string;
  category: string;
  eligibility: string;
  officialUrl: string;
  verified: boolean;
}
