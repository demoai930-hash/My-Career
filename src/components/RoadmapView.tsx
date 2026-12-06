import {useState} from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Cloud,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {STREAM_OPTIONS} from '../data/streams';
import {pickText, UI_TRANSLATIONS} from '../data/translations';
import {getFirebaseReadiness} from '../lib/storageAdapter';
import {
  AppRoute,
  CareerRoadmap,
  Language,
  RoadmapMilestone,
  SavedRoadmapState,
} from '../types/career';

interface RoadmapViewProps {
  language: Language;
  roadmap: SavedRoadmapState;
  careers: CareerRoadmap[];
  onNavigate: (route: AppRoute) => void;
  onOpenCareer: (careerId: string) => void;
  onRemoveCareer: (careerId: string) => void;
  onToggleMilestone: (id: string) => void;
  onAddMilestone: (title: string, stage: RoadmapMilestone['stage']) => void;
  onDeleteMilestone: (id: string) => void;
  onResetRoadmap: () => void;
}

export function RoadmapView({
  language,
  roadmap,
  careers,
  onNavigate,
  onOpenCareer,
  onRemoveCareer,
  onToggleMilestone,
  onAddMilestone,
  onDeleteMilestone,
  onResetRoadmap,
}: RoadmapViewProps) {
  const t = UI_TRANSLATIONS[language];
  const [newTitle, setNewTitle] = useState('');
  const [newStage, setNewStage] = useState<RoadmapMilestone['stage']>('Entrance Exam');
  const [confirmReset, setConfirmReset] = useState(false);

  const selectedStream = STREAM_OPTIONS.find((s) => s.id === roadmap.selectedStreamId) || null;
  const savedCareers = roadmap.savedCareerIds
    .map((id) => careers.find((c) => c.id === id))
    .filter((c): c is CareerRoadmap => Boolean(c));

  const completedCount = roadmap.milestones.filter((m) => m.completed).length;
  const progressPct =
    roadmap.milestones.length > 0
      ? Math.round((completedCount / roadmap.milestones.length) * 100)
      : 0;
  const firebaseInfo = getFirebaseReadiness();

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddMilestone(newTitle.trim(), newStage);
    setNewTitle('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          {t.sectionTitles.roadmapTitle}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">{t.sectionTitles.roadmapSubtitle}</p>
      </div>

      {/* Selected Stream & Progress Summary */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-semibold text-blue-700">{t.roadmap.selectedStream}</p>
          {selectedStream ? (
            <div className="mt-2">
              <h2 className="font-display text-xl font-bold text-slate-900">
                {pickText(selectedStream.title, language)}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {pickText(selectedStream.shortDesc, language)}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('after10th')}
                className="mt-4 inline-flex min-h-[38px] items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
              >
                <span>{t.roadmap.chooseStreamLink}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="mt-2">
              <p className="text-sm text-slate-600">{t.roadmap.noStreamYet}</p>
              <button
                type="button"
                onClick={() => onNavigate('after10th')}
                className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
              >
                <span>{t.roadmap.chooseStreamLink}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-purple-700">{t.roadmap.milestonesTitle}</p>
            <span className="tabular-nums text-sm font-bold text-slate-900">
              {completedCount}/{roadmap.milestones.length} ({progressPct}%)
            </span>
          </div>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-700 to-purple-700 transition-all"
              style={{width: `${progressPct}%`}}
            />
          </div>
          <p className="mt-4 text-xs text-slate-600">
            {t.roadmap.savedCareers}: <span className="tabular-nums font-bold">{savedCareers.length}</span>
          </p>
        </section>
      </div>

      {/* Saved Careers */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-slate-900">
            {t.roadmap.savedCareers}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('careers')}
            className="text-xs font-semibold text-blue-700 hover:underline"
          >
            {t.roadmap.exploreCareersLink}
          </button>
        </div>

        {savedCareers.length === 0 ? (
          <p className="mt-3 text-sm text-slate-600">{t.roadmap.noCareersYet}</p>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {savedCareers.map((career) => (
              <div
                key={career.id}
                className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-4"
              >
                <button
                  type="button"
                  onClick={() => onOpenCareer(career.id)}
                  className="text-left"
                >
                  <p className="text-sm font-bold text-slate-900 hover:text-blue-700">
                    {pickText(career.title, language)}
                  </p>
                  <p className="text-xs text-slate-500">
                    {pickText(career.requiredStreamAfter10th, language)}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveCareer(career.id)}
                  aria-label={`Remove ${pickText(career.title, language)}`}
                  className="flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Education Milestones Tracker */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-slate-900">
          {t.roadmap.milestonesTitle}
        </h2>

        <form onSubmit={handleAdd} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder={t.roadmap.addMilestonePlaceholder}
            aria-label={t.roadmap.addMilestonePlaceholder}
            className="min-h-[44px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
          <select
            value={newStage}
            onChange={(e) => setNewStage(e.target.value as RoadmapMilestone['stage'])}
            aria-label={t.roadmap.stageLabel}
            className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            <option value="Class 10">Class 10</option>
            <option value="Class 11-12">Class 11–12</option>
            <option value="Entrance Exam">Entrance Exam</option>
            <option value="Graduation">Graduation</option>
            <option value="Career Goal">Career Goal</option>
          </select>
          <button
            type="submit"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{t.roadmap.addMilestoneBtn}</span>
          </button>
        </form>

        <div className="mt-5 divide-y divide-slate-100">
          {roadmap.milestones.map((m) => (
            <div key={m.id} className="flex items-center justify-between gap-3 py-3">
              <button
                type="button"
                onClick={() => onToggleMilestone(m.id)}
                className="flex min-h-[44px] flex-1 items-center gap-3 text-left"
              >
                {m.completed ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                ) : (
                  <Circle className="h-5 w-5 shrink-0 text-slate-300" aria-hidden="true" />
                )}
                <div>
                  <p
                    className={`text-sm font-medium ${
                      m.completed ? 'text-slate-400 line-through' : 'text-slate-900'
                    }`}
                  >
                    {m.title}
                  </p>
                  <p className="text-xs text-purple-700">{m.stage}</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onDeleteMilestone(m.id)}
                aria-label={`Delete ${m.title}`}
                className="flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl text-slate-400 hover:bg-rose-50 hover:text-rose-600"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Local Storage & Firebase Readiness */}
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <Cloud className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900">
              {t.roadmap.cloudSyncTitle}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">{t.roadmap.cloudSyncDesc}</p>
            <p className="mt-1 font-mono text-[11px] text-slate-500">
              Active: localStorage · Future Cloud Path: {firebaseInfo.firestoreCollectionPath}
            </p>
          </div>
        </div>

        <div className="shrink-0">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.roadmap.resetData}</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetRoadmap();
                  setConfirmReset(false);
                }}
                className="min-h-[40px] rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[40px] rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
