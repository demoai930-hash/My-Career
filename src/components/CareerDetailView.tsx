import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Briefcase,
  Building2,
  Clock,
  ExternalLink,
  GraduationCap,
  IndianRupee,
  Route,
  ShieldAlert,
} from 'lucide-react';
import {pickText, UI_TRANSLATIONS} from '../data/translations';
import {CareerRoadmap, Language} from '../types/career';

interface CareerDetailViewProps {
  career: CareerRoadmap;
  language: Language;
  isSaved: boolean;
  onToggleSave: () => void;
  onBack: () => void;
}

export function CareerDetailView({
  career,
  language,
  isSaved,
  onToggleSave,
  onBack,
}: CareerDetailViewProps) {
  const t = UI_TRANSLATIONS[language];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.careerDetail.backToList}</span>
        </button>

        <button
          type="button"
          onClick={onToggleSave}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
            isSaved
              ? 'bg-purple-700 text-white'
              : 'bg-blue-700 text-white hover:bg-blue-800'
          }`}
        >
          {isSaved ? (
            <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Bookmark className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{isSaved ? t.careerDetail.savedInRoadmap : t.careerDetail.saveToRoadmap}</span>
        </button>
      </div>

      {/* Career Header Card */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <p className="text-xs font-semibold text-purple-700">
          {pickText(career.requiredStreamAfter10th, language)}
        </p>
        <h1 className="font-display text-balance mt-1.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {pickText(career.title, language)}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {pickText(career.introduction, language)}
        </p>

        {career.verificationStatus === 'admin-added-unverified' && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <span>Unverified administrator-added entry — please cross-check with official portals.</span>
          </div>
        )}

        {/* Quick Facts Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 md:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>{t.careerDetail.streamAfter10th}</span>
            </div>
            <p className="mt-1.5 text-sm font-medium text-slate-900">
              {pickText(career.requiredStreamAfter10th, language)}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-purple-700">
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>{t.careerDetail.duration}</span>
            </div>
            <p className="mt-1.5 text-sm font-medium text-slate-900">
              {pickText(career.duration, language)}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <IndianRupee className="h-4 w-4" aria-hidden="true" />
              <span>{t.careerDetail.expenses}</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
              {pickText(career.estimatedExpenses, language)}
            </p>
          </div>
        </div>
      </section>

      {/* Eligibility, Subjects & Required Course */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">
            {t.careerDetail.eligibility}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {pickText(career.eligibility, language)}
          </p>

          <h3 className="font-display mt-5 text-base font-bold text-slate-900">
            {t.careerDetail.subjects11_12}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
            {pickText(career.subjectsClass11And12, language)}
          </p>

          <h3 className="font-display mt-5 text-base font-bold text-slate-900">
            {t.careerDetail.requiredCourse}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
            {pickText(career.requiredCourse, language)}
          </p>
        </section>

        {/* Entrance Examinations */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">
            {t.careerDetail.entranceExams}
          </h2>
          <div className="mt-3 space-y-3">
            {career.entranceExams.map((exam, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-sm font-bold text-slate-900">{exam.name}</p>
                  <p className="text-xs text-slate-600">{exam.conductingBody}</p>
                </div>
                <a
                  href={exam.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                >
                  <span>{t.common.officialPortal}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Step-by-Step Roadmap */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <Route className="h-5 w-5 text-blue-700" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
            {t.careerDetail.stepByStep}
          </h2>
        </div>

        <ol className="mt-5 space-y-4">
          {career.steps.map((step, idx) => (
            <li key={idx} className="flex items-start gap-4">
              <span className="tabular-nums flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-700 to-purple-700 text-xs font-bold text-white">
                {idx + 1}
              </span>
              <p className="pt-1 text-sm leading-relaxed text-slate-700">
                {pickText(step, language)}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Opportunities & Salary Info */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-blue-700" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              {t.careerDetail.govtJobs}
            </h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {pickText(career.govtOpportunities, language)}
          </p>

          <div className="mt-6 flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-purple-700" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              {t.careerDetail.privateJobs}
            </h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {pickText(career.privateOpportunities, language)}
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">
            {t.careerDetail.salaryTitle}
          </h2>
          <div className="mt-3 space-y-3 text-sm">
            <div className="rounded-2xl bg-slate-50 p-3.5">
              <p className="text-xs font-semibold text-blue-700">{t.careerDetail.govtScaleLabel}</p>
              <p className="tabular-nums mt-1 text-sm text-slate-800">
                {pickText(career.salaryInfo.govtScale, language)}
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-3.5">
              <p className="text-xs font-semibold text-purple-700">
                {t.careerDetail.privateRangeLabel}
              </p>
              <p className="tabular-nums mt-1 text-sm text-slate-800">
                {pickText(career.salaryInfo.privateRange, language)}
              </p>
            </div>
          </div>

          <div className="mt-3 text-xs text-slate-500">
            <span>
              {t.careerDetail.sourceLabel}: {career.salaryInfo.source}
            </span>
            <span aria-hidden="true"> · </span>
            <span>
              {t.careerDetail.dateLabel}: {career.salaryInfo.referenceDate}
            </span>
          </div>

          {career.salaryInfo.isIllustrativeEstimate && (
            <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
              {t.careerDetail.sampleEstimateNotice}
            </p>
          )}
        </section>
      </div>

      {/* Alternatives & Official Websites */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">
            {t.careerDetail.alternatives}
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            {career.alternativePaths.map((alt, idx) => (
              <li key={idx}>• {pickText(alt, language)}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">
            {t.careerDetail.officialLinks}
          </h2>
          <div className="mt-3 space-y-2">
            {career.officialWebsites.map((site, idx) => (
              <a
                key={idx}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-blue-700 hover:border-blue-300 hover:bg-blue-50"
              >
                <span>{site.label}</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
