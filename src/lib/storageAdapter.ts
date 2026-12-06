import {Language, RoadmapMilestone, SavedRoadmapState, StreamOption} from '../types/career';

const ROADMAP_STORAGE_KEY = 'cm_ai_roadmap_v1';
const LANGUAGE_STORAGE_KEY = 'cm_ai_language_v1';

const DEFAULT_MILESTONES: RoadmapMilestone[] = [
  {
    id: 'm-10',
    title: 'Complete Class 10 Board Exams & Compare Streams',
    stage: 'Class 10',
    completed: false,
  },
  {
    id: 'm-12',
    title: 'Choose Class 11–12 Subjects & Build NCERT Foundation',
    stage: 'Class 11-12',
    completed: false,
  },
  {
    id: 'm-exam',
    title: 'Check Official Entrance Exam Notification & Eligibility',
    stage: 'Entrance Exam',
    completed: false,
  },
  {
    id: 'm-grad',
    title: 'Apply to Recognized Colleges & Scholarships',
    stage: 'Graduation',
    completed: false,
  },
];

export function loadSavedLanguage(): Language {
  try {
    const val = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (val === 'en' || val === 'hi' || val === 'pa') {
      return val;
    }
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

export function persistLanguage(lang: Language): void {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}

export function loadRoadmapState(): SavedRoadmapState {
  try {
    const raw = localStorage.getItem(ROADMAP_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedRoadmapState>;
      return {
        selectedStreamId: parsed.selectedStreamId ?? null,
        savedCareerIds: Array.isArray(parsed.savedCareerIds) ? parsed.savedCareerIds : [],
        milestones:
          Array.isArray(parsed.milestones) && parsed.milestones.length > 0
            ? parsed.milestones
            : DEFAULT_MILESTONES,
        lastQuizTopIds: Array.isArray(parsed.lastQuizTopIds) ? parsed.lastQuizTopIds : [],
        updatedAt: parsed.updatedAt ?? new Date().toISOString(),
      };
    }
  } catch {
    // Ignore parse errors
  }
  return {
    selectedStreamId: null,
    savedCareerIds: [],
    milestones: DEFAULT_MILESTONES,
    lastQuizTopIds: [],
    updatedAt: new Date().toISOString(),
  };
}

export function saveRoadmapState(state: SavedRoadmapState): SavedRoadmapState {
  const next: SavedRoadmapState = {
    ...state,
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(ROADMAP_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export function resetRoadmapState(): SavedRoadmapState {
  const fresh: SavedRoadmapState = {
    selectedStreamId: null,
    savedCareerIds: [],
    milestones: DEFAULT_MILESTONES,
    lastQuizTopIds: [],
    updatedAt: new Date().toISOString(),
  };
  saveRoadmapState(fresh);
  return fresh;
}

/**
 * Future Firebase Integration Readiness Layer
 * -----------------------------------------
 * Currently active backend: localStorage (no login or personal data collection required).
 * When Firebase Auth & Firestore are provisioned in future releases, implement this
 * interface to sync `users/{uid}/roadmaps/default` while retaining offline localStorage fallback.
 */
export interface FirebaseIntegrationStatus {
  mode: 'local-storage' | 'firebase-cloud';
  envConfigured: boolean;
  firestoreCollectionPath: string;
}

export function getFirebaseReadiness(): FirebaseIntegrationStatus {
  const hasFirebaseEnv = Boolean(
    import.meta.env.VITE_FIREBASE_API_KEY && import.meta.env.VITE_FIREBASE_PROJECT_ID
  );
  return {
    mode: 'local-storage',
    envConfigured: hasFirebaseEnv,
    firestoreCollectionPath: 'users/{uid}/roadmaps/primary',
  };
}

export function getStreamLabel(id: StreamOption['id'] | null): string {
  switch (id) {
    case 'pcb':
      return 'Science Medical (PCB)';
    case 'pcm':
      return 'Science Non-Medical (PCM)';
    case 'commerce':
      return 'Commerce';
    case 'arts':
      return 'Arts / Humanities';
    case 'vocational':
      return 'Vocational & Skill Streams';
    default:
      return '';
  }
}
