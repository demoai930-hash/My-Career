import {useState} from 'react';
import {ArrowRight, ExternalLink, Search} from 'lucide-react';
import {AFTER_12TH_SECTORS} from '../data/after12thCategories';
import {pickText, UI_TRANSLATIONS} from '../data/translations';
import {CareerRoadmap, Language} from '../types/career';

interface After12thViewProps {
  language: Language;
  careers: CareerRoadmap[];
  onOpenCareer: (careerId: string) => void;
}

export function After12thView({language, careers, onOpenCareer}: After12thViewProps) {
  const t = UI_TRANSLATIONS[language];
  const [query, setQuery] = useState('');

  const filtered = AFTER_12TH_SECTORS.filter((sector) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const hay = `${sector.title.en} ${sector.title.hi} ${sector.title.pa} ${sector.popularCourses.join(
      ' '
    )} ${sector.keyExams.join(' ')}`.toLowerCase();
    return hay.includes(q);
  });

  const labels = {
    streamReq: {en: 'Eligible Stream', hi: 'पात्र स्ट्रीम', pa: 'ਯੋਗ ਸਟ੍ਰੀਮ'},
    courses: {en: 'Popular Courses', hi: 'प्रमुख कोर्स', pa: 'ਪ੍ਰਮੁੱਖ ਕੋਰਸ'},
    exams: {en: 'Key Entrance Exams', hi: 'प्रमुख परीक्षाएं', pa: 'ਮੁੱਖ ਪ੍ਰੀਖਿਆਵਾਂ'},
    roadmaps: {en: 'Detailed Roadmaps', hi: 'विस्तृत रोडमैप', pa: 'ਵਿਸਤ੍ਰਿਤ ਰੋਡਮੈਪ'},
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {t.sectionTitles.after12thTitle}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
            {t.sectionTitles.after12thSubtitle}
          </p>
        </div>

        <div className="relative w-full sm:w-80">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
            className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          {t.common.noResults}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((sector) => {
            const linked = sector.careerIds
              .map((id) => careers.find((c) => c.id === id))
              .filter((c): c is CareerRoadmap => Boolean(c));

            return (
              <article
                key={sector.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <p className="text-xs font-medium text-purple-700">
                    {pickText(labels.streamReq, language)}: {pickText(sector.eligibleStreams, language)}
                  </p>
                  <h2 className="font-display mt-1.5 text-lg font-bold text-slate-900">
                    {pickText(sector.title, language)}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {pickText(sector.summary, language)}
                  </p>

                  <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-700">
                    <p>
                      <span className="font-semibold text-slate-900">
                        {pickText(labels.courses, language)}:{' '}
                      </span>
                      {sector.popularCourses.join(' · ')}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-900">
                        {pickText(labels.exams, language)}:{' '}
                      </span>
                      {sector.keyExams.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3">
                  <p className="mb-2 text-xs font-semibold text-slate-500">
                    {pickText(labels.roadmaps, language)}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {linked.map((career) => (
                      <button
                        key={career.id}
                        type="button"
                        onClick={() => onOpenCareer(career.id)}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                      >
                        <span>{pickText(career.title, language).split('(')[0].trim()}</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    ))}
                  </div>

                  <a
                    href={sector.officialReference.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-blue-700"
                  >
                    <span>{sector.officialReference.label}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
