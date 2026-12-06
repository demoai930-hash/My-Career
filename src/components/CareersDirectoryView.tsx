import {useState} from 'react';
import {ArrowRight, Bookmark, BookmarkCheck, Search} from 'lucide-react';
import {AFTER_12TH_SECTORS} from '../data/after12thCategories';
import {pickText, UI_TRANSLATIONS} from '../data/translations';
import {CareerRoadmap, Language} from '../types/career';

interface CareersDirectoryViewProps {
  language: Language;
  careers: CareerRoadmap[];
  savedCareerIds: string[];
  initialSearch?: string;
  onOpenCareer: (careerId: string) => void;
  onToggleSaveCareer: (careerId: string) => void;
}

export function CareersDirectoryView({
  language,
  careers,
  savedCareerIds,
  initialSearch = '',
  onOpenCareer,
  onToggleSaveCareer,
}: CareersDirectoryViewProps) {
  const t = UI_TRANSLATIONS[language];
  const [search, setSearch] = useState(initialSearch);
  const [sectorFilter, setSectorFilter] = useState<string>('all');

  const filterGroups = [
    {id: 'all', label: t.common.all},
    {id: 'medical', label: pickText(AFTER_12TH_SECTORS.find((s) => s.id === 'medical')?.title, language)},
    {id: 'engineering', label: pickText(AFTER_12TH_SECTORS.find((s) => s.id === 'engineering')?.title, language)},
    {id: 'law', label: pickText(AFTER_12TH_SECTORS.find((s) => s.id === 'law')?.title, language)},
    {id: 'civil-services', label: pickText(AFTER_12TH_SECTORS.find((s) => s.id === 'civil-services')?.title, language)},
    {id: 'teaching', label: pickText(AFTER_12TH_SECTORS.find((s) => s.id === 'teaching')?.title, language)},
    {id: 'defence', label: pickText(AFTER_12TH_SECTORS.find((s) => s.id === 'defence')?.title, language)},
    {id: 'computer-science', label: pickText(AFTER_12TH_SECTORS.find((s) => s.id === 'computer-science')?.title, language)},
  ];

  const filtered = careers.filter((career) => {
    if (sectorFilter !== 'all' && career.sectorId !== sectorFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    const hay = `${career.title.en} ${career.title.hi} ${career.title.pa} ${career.shortTagline.en} ${career.requiredStreamAfter10th.en} ${career.entranceExams
      .map((e) => e.name)
      .join(' ')}`.toLowerCase();
    return hay.includes(q);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {t.sectionTitles.careersTitle}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
            {t.sectionTitles.careersSubtitle}
          </p>
        </div>

        <div className="relative w-full sm:w-80">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
            className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      {/* Interactive Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {filterGroups.map((group) => (
          <button
            key={group.id}
            type="button"
            onClick={() => setSectorFilter(group.id)}
            className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              sectorFilter === group.id
                ? 'border-blue-700 bg-blue-700 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'
            }`}
          >
            {group.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          {t.common.noResults}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((career, index) => {
            const isSaved = savedCareerIds.includes(career.id);
            return (
              <article
                key={career.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-blue-300"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <p className="tabular-nums text-xs font-medium text-purple-700">
                      {String(index + 1).padStart(2, '0')}. {pickText(career.requiredStreamAfter10th, language)}
                    </p>
                    <button
                      type="button"
                      onClick={() => onToggleSaveCareer(career.id)}
                      aria-label={isSaved ? t.careerDetail.savedInRoadmap : t.careerDetail.saveToRoadmap}
                      className={`flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl transition-colors ${
                        isSaved
                          ? 'bg-purple-50 text-purple-700'
                          : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                      }`}
                    >
                      {isSaved ? (
                        <BookmarkCheck className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Bookmark className="h-5 w-5" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenCareer(career.id)}
                    className="mt-1 text-left"
                  >
                    <h2 className="font-display text-lg font-bold text-slate-900 hover:text-blue-700">
                      {pickText(career.title, language)}
                    </h2>
                  </button>

                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {pickText(career.shortTagline, language)}
                  </p>

                  <div className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">{t.careerDetail.duration}: </span>
                    <span>{pickText(career.duration, language)}</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between pt-1">
                  <span className="truncate text-xs text-slate-500">
                    {career.entranceExams.map((e) => e.name.split('(')[0].trim()).slice(0, 2).join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenCareer(career.id)}
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1 whitespace-nowrap rounded-xl bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                  >
                    <span>{t.common.viewDetails}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
