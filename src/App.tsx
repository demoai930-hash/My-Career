import {useCallback, useEffect, useState} from 'react';
import {
  AboutView,
  PrivacyDisclaimerView,
  SettingsView,
} from './components/AboutSettingsPrivacyView';
import {AdminView} from './components/AdminView';
import {After10thView} from './components/After10thView';
import {After12thView} from './components/After12thView';
import {AppShell} from './components/AppShell';
import {CareerDetailView} from './components/CareerDetailView';
import {CareersDirectoryView} from './components/CareersDirectoryView';
import {CollegeFinderView, ScholarshipFinderView} from './components/FindersView';
import {HomeView} from './components/HomeView';
import {MentorView} from './components/MentorView';
import {OfflineIndicator} from './components/PWAComponents';
import {QuizView} from './components/QuizView';
import {RoadmapView} from './components/RoadmapView';
import {SplashScreen} from './components/SplashScreen';
import {CAREERS_LIST} from './data/careers';
import {apiUrl} from './lib/apiConfig';
import {
  loadRoadmapState,
  loadSavedLanguage,
  persistLanguage,
  resetRoadmapState,
  saveRoadmapState,
} from './lib/storageAdapter';
import {
  AppRoute,
  CareerRoadmap,
  CustomExamRecord,
  Language,
  RoadmapMilestone,
  SavedRoadmapState,
  StreamOption,
} from './types/career';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [language, setLanguage] = useState<Language>(() => loadSavedLanguage());
  const [route, setRoute] = useState<AppRoute>('home');
  const [selectedCareerId, setSelectedCareerId] = useState<string>(CAREERS_LIST[0].id);
  const [careerSearchPreset, setCareerSearchPreset] = useState('');
  const [roadmap, setRoadmap] = useState<SavedRoadmapState>(() => loadRoadmapState());
  const [customCareers, setCustomCareers] = useState<CareerRoadmap[]>([]);
  const [customExams, setCustomExams] = useState<CustomExamRecord[]>([]);

  const fetchOverrides = useCallback(async () => {
    try {
      const res = await fetch(apiUrl('/api/catalog-overrides'));
      if (!res.ok) return;
      const data = (await res.json()) as {
        customCareers?: CareerRoadmap[];
        customExams?: CustomExamRecord[];
      };
      if (Array.isArray(data.customCareers)) setCustomCareers(data.customCareers);
      if (Array.isArray(data.customExams)) setCustomExams(data.customExams);
    } catch {
      // Offline or initial static mode: safely ignore
    }
  }, []);

  useEffect(() => {
    void fetchOverrides();
  }, [fetchOverrides]);

  const allCareers = [...CAREERS_LIST, ...customCareers];

  const handleLanguageChange = (nextLang: Language) => {
    setLanguage(nextLang);
    persistLanguage(nextLang);
  };

  const handleOpenCareer = (careerId: string) => {
    setSelectedCareerId(careerId);
    setRoute('career-detail');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleToggleSaveCareer = (careerId: string) => {
    setRoadmap((prev) => {
      const exists = prev.savedCareerIds.includes(careerId);
      const nextIds = exists
        ? prev.savedCareerIds.filter((id) => id !== careerId)
        : [...prev.savedCareerIds, careerId];
      return saveRoadmapState({...prev, savedCareerIds: nextIds});
    });
  };

  const handleSelectStream = (streamId: StreamOption['id']) => {
    setRoadmap((prev) => saveRoadmapState({...prev, selectedStreamId: streamId}));
  };

  const handleToggleMilestone = (id: string) => {
    setRoadmap((prev) => {
      const nextMilestones = prev.milestones.map((m) =>
        m.id === id ? {...m, completed: !m.completed} : m
      );
      return saveRoadmapState({...prev, milestones: nextMilestones});
    });
  };

  const handleAddMilestone = (title: string, stage: RoadmapMilestone['stage']) => {
    setRoadmap((prev) => {
      const next: RoadmapMilestone = {
        id: `m-${Date.now()}`,
        title,
        stage,
        completed: false,
      };
      return saveRoadmapState({...prev, milestones: [...prev.milestones, next]});
    });
  };

  const handleDeleteMilestone = (id: string) => {
    setRoadmap((prev) =>
      saveRoadmapState({
        ...prev,
        milestones: prev.milestones.filter((m) => m.id !== id),
      })
    );
  };

  const handleResetRoadmap = () => {
    setRoadmap(resetRoadmapState());
  };

  const handleQuizComplete = (topIds: string[]) => {
    setRoadmap((prev) => saveRoadmapState({...prev, lastQuizTopIds: topIds}));
  };

  const activeCareer =
    allCareers.find((c) => c.id === selectedCareerId) || allCareers[0];

  return (
    <>
      {showSplash && (
        <SplashScreen language={language} onDismiss={() => setShowSplash(false)} />
      )}

      <AppShell
        route={route}
        onNavigate={(next) => {
          if (next !== 'careers') setCareerSearchPreset('');
          setRoute(next);
        }}
        language={language}
        onLanguageChange={handleLanguageChange}
        savedCount={roadmap.savedCareerIds.length}
      >
        {route === 'home' && (
          <HomeView
            language={language}
            onLanguageChange={handleLanguageChange}
            careers={allCareers}
            onNavigate={setRoute}
            onOpenCareer={handleOpenCareer}
            onSearchQuerySubmit={(q) => {
              setCareerSearchPreset(q);
              setRoute('careers');
            }}
          />
        )}

        {route === 'after10th' && (
          <After10thView
            language={language}
            selectedStreamId={roadmap.selectedStreamId}
            onSelectStream={handleSelectStream}
            careers={allCareers}
            onOpenCareer={handleOpenCareer}
          />
        )}

        {route === 'after12th' && (
          <After12thView
            language={language}
            careers={allCareers}
            onOpenCareer={handleOpenCareer}
          />
        )}

        {route === 'careers' && (
          <CareersDirectoryView
            language={language}
            careers={allCareers}
            savedCareerIds={roadmap.savedCareerIds}
            initialSearch={careerSearchPreset}
            onOpenCareer={handleOpenCareer}
            onToggleSaveCareer={handleToggleSaveCareer}
          />
        )}

        {route === 'career-detail' && (
          <CareerDetailView
            career={activeCareer}
            language={language}
            isSaved={roadmap.savedCareerIds.includes(activeCareer.id)}
            onToggleSave={() => handleToggleSaveCareer(activeCareer.id)}
            onBack={() => setRoute('careers')}
          />
        )}

        {route === 'mentor' && (
          <MentorView language={language} careers={allCareers} />
        )}

        {route === 'quiz' && (
          <QuizView
            language={language}
            careers={allCareers}
            onOpenCareer={handleOpenCareer}
            onQuizComplete={handleQuizComplete}
          />
        )}

        {route === 'colleges' && <CollegeFinderView language={language} />}

        {route === 'scholarships' && <ScholarshipFinderView language={language} />}

        {route === 'roadmap' && (
          <RoadmapView
            language={language}
            roadmap={roadmap}
            careers={allCareers}
            onNavigate={setRoute}
            onOpenCareer={handleOpenCareer}
            onRemoveCareer={handleToggleSaveCareer}
            onToggleMilestone={handleToggleMilestone}
            onAddMilestone={handleAddMilestone}
            onDeleteMilestone={handleDeleteMilestone}
            onResetRoadmap={handleResetRoadmap}
          />
        )}

        {route === 'about' && (
          <AboutView
            language={language}
            onReplaySplash={() => setShowSplash(true)}
            onNavigate={setRoute}
          />
        )}

        {route === 'settings' && (
          <SettingsView
            language={language}
            onLanguageChange={handleLanguageChange}
            onReplaySplash={() => setShowSplash(true)}
            onNavigate={setRoute}
          />
        )}

        {route === 'privacy' && <PrivacyDisclaimerView language={language} />}

        {route === 'admin' && (
          <AdminView
            baseCareers={CAREERS_LIST}
            customCareers={customCareers}
            customExams={customExams}
            onRefreshOverrides={fetchOverrides}
          />
        )}
      </AppShell>

      <OfflineIndicator />
    </>
  );
}
