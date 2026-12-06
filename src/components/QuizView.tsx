import {useState} from 'react';
import {ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Sparkles} from 'lucide-react';
import {APTITUDE_QUIZ_QUESTIONS} from '../data/quizData';
import {pickText, UI_TRANSLATIONS} from '../data/translations';
import {CareerRoadmap, Language} from '../types/career';

interface QuizViewProps {
  language: Language;
  careers: CareerRoadmap[];
  onOpenCareer: (careerId: string) => void;
  onQuizComplete: (topCareerIds: string[]) => void;
}

export function QuizView({language, careers, onOpenCareer, onQuizComplete}: QuizViewProps) {
  const t = UI_TRANSLATIONS[language];
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = APTITUDE_QUIZ_QUESTIONS[stepIndex];
  const selectedOptionId = answers[currentQuestion.id];
  const total = APTITUDE_QUIZ_QUESTIONS.length;

  const handleSelect = (optionId: string) => {
    setAnswers((prev) => ({...prev, [currentQuestion.id]: optionId}));
  };

  const computeMatches = () => {
    const scoreMap: Record<string, number> = {};
    const reasonsMap: Record<string, string[]> = {};

    for (const q of APTITUDE_QUIZ_QUESTIONS) {
      const optId = answers[q.id];
      const opt = q.options.find((o) => o.id === optId);
      if (!opt) continue;
      for (const [careerId, pts] of Object.entries(opt.weights)) {
        scoreMap[careerId] = (scoreMap[careerId] || 0) + pts;
        if (!reasonsMap[careerId]) reasonsMap[careerId] = [];
        const tag = pickText(opt.traitTag, language);
        if (!reasonsMap[careerId].includes(tag)) {
          reasonsMap[careerId].push(tag);
        }
      }
    }

    return Object.entries(scoreMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([careerId, score]) => {
        const career = careers.find((c) => c.id === careerId);
        return career ? {career, score, traits: reasonsMap[careerId] || []} : null;
      })
      .filter((item): item is {career: CareerRoadmap; score: number; traits: string[]} => Boolean(item));
  };

  const finishQuiz = () => {
    const matches = computeMatches();
    onQuizComplete(matches.map((m) => m.career.id));
    setShowResults(true);
  };

  const resetQuiz = () => {
    setAnswers({});
    setStepIndex(0);
    setShowResults(false);
  };

  if (showResults) {
    const matches = computeMatches();
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              {t.quiz.recommendedTitle}
            </h1>
          </div>
          <button
            type="button"
            onClick={resetQuiz}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{t.quiz.retake}</span>
          </button>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
          {t.quiz.disclaimer}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {matches.map(({career, traits}, idx) => (
            <article
              key={career.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
            >
              <div>
                <p className="tabular-nums text-xs font-semibold text-purple-700">
                  #{idx + 1} · {pickText(career.requiredStreamAfter10th, language)}
                </p>
                <h2 className="font-display mt-1.5 text-xl font-bold text-slate-900">
                  {pickText(career.title, language)}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {pickText(career.shortTagline, language)}
                </p>
                <p className="mt-3 text-xs text-slate-700">
                  <span className="font-semibold text-slate-900">{t.quiz.whyFits}: </span>
                  {traits.join(' · ')}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => onOpenCareer(career.id)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  <span>{t.quiz.viewRoadmap}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  const progressPct = Math.round(((stepIndex + 1) / total) * 100);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          {t.sectionTitles.quizTitle}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">{t.sectionTitles.quizSubtitle}</p>
      </div>

      {/* Mandatory Guidance vs Scientific Assessment Notice */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
        {t.quiz.disclaimer}
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
          <span className="text-purple-700">{pickText(currentQuestion.dimension, language)}</span>
          <span className="tabular-nums">
            {t.quiz.questionOf} {stepIndex + 1} / {total}
          </span>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-700 to-purple-700 transition-transform"
            style={{width: `${progressPct}%`}}
          />
        </div>

        <h2 className="font-display mt-6 text-lg font-bold text-slate-900 sm:text-xl">
          {pickText(currentQuestion.prompt, language)}
        </h2>

        <div className="mt-5 space-y-3">
          {currentQuestion.options.map((opt) => {
            const active = selectedOptionId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelect(opt.id)}
                className={`flex min-h-[56px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                  active
                    ? 'border-blue-700 bg-blue-50 text-blue-900'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300'
                }`}
              >
                <span>{pickText(opt.label, language)}</span>
                {active && <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <button
            type="button"
            disabled={stepIndex === 0}
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.quiz.previous}</span>
          </button>

          {stepIndex < total - 1 ? (
            <button
              type="button"
              disabled={!selectedOptionId}
              onClick={() => setStepIndex((i) => Math.min(total - 1, i + 1))}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-blue-700 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-40"
            >
              <span>{t.quiz.next}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              disabled={!selectedOptionId}
              onClick={finishQuiz}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-700 to-purple-700 px-5 py-2 text-xs font-semibold text-white hover:opacity-95 disabled:opacity-40"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{t.quiz.seeResults}</span>
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
