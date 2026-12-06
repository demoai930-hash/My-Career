import {useState} from 'react';
import {Award, ExternalLink, MapPin, Search, University} from 'lucide-react';
import {SAMPLE_COLLEGES, SAMPLE_SCHOLARSHIPS} from '../data/collegesAndScholarships';
import {pickText, UI_TRANSLATIONS} from '../data/translations';
import {Language} from '../types/career';

const CAMPUS_BANNER = '/src/assets/images/campus_scholarship_banner_1796531810050.jpg';

interface CollegeFinderProps {
  language: Language;
}

export function CollegeFinderView({language}: CollegeFinderProps) {
  const t = UI_TRANSLATIONS[language];
  const [selectedState, setSelectedState] = useState('all');
  const [query, setQuery] = useState('');
  const [bannerError, setBannerError] = useState(false);

  const states = Array.from(new Set(SAMPLE_COLLEGES.map((c) => c.state))).sort();

  const filtered = SAMPLE_COLLEGES.filter((college) => {
    if (selectedState !== 'all' && college.state !== selectedState) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const hay = `${college.name} ${college.city} ${college.state} ${college.courses.join(' ')}`.toLowerCase();
    return hay.includes(q);
  });

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
        <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
          <div className="flex flex-col justify-center p-6 md:col-span-7">
            <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              {t.sectionTitles.collegesTitle}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">{t.sectionTitles.collegesSubtitle}</p>
            <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
              {t.colleges.sampleNotice}
            </p>
          </div>
          <div className="min-h-[160px] bg-blue-800 md:col-span-5">
            {!bannerError ? (
              <img
                src={CAMPUS_BANNER}
                alt="Indian university courtyard"
                referrerPolicy="no-referrer"
                onError={() => setBannerError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center p-6 text-white">
                <University className="h-12 w-12" aria-hidden="true" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="relative sm:col-span-8">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.colleges.searchCourse}
            aria-label={t.colleges.searchCourse}
            className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div className="sm:col-span-4">
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            aria-label={t.colleges.filterState}
            className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          >
            <option value="all">{t.colleges.allStates}</option>
            {states.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          {t.common.noResults}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((college) => (
            <article
              key={college.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-purple-700">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {college.city}, {college.state} · {college.type}
                  </span>
                </div>
                <h2 className="font-display mt-1.5 text-base font-bold text-slate-900 sm:text-lg">
                  {college.name}
                </h2>

                <p className="mt-2 text-xs font-medium text-slate-800">
                  {college.courses.join(' · ')}
                </p>

                <div className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
                  <p>
                    <span className="font-semibold text-slate-900">{t.colleges.admissionLabel}: </span>
                    {pickText(college.admissionProcess, language)}
                  </p>
                  <p className="tabular-nums">
                    <span className="font-semibold text-slate-900">{t.colleges.feesLabel}: </span>
                    {college.approxAnnualFees}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-2">
                <a
                  href={college.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                >
                  <span>{t.colleges.visitOfficial}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

interface ScholarshipFinderProps {
  language: Language;
}

export function ScholarshipFinderView({language}: ScholarshipFinderProps) {
  const t = UI_TRANSLATIONS[language];
  const [level, setLevel] = useState<'all' | 'Central' | 'State'>('all');
  const [query, setQuery] = useState('');

  const filtered = SAMPLE_SCHOLARSHIPS.filter((s) => {
    if (level !== 'all' && s.level !== level) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const hay = `${s.name.en} ${s.name.hi} ${s.name.pa} ${s.provider} ${s.stateName || ''}`.toLowerCase();
    return hay.includes(q);
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          {t.sectionTitles.scholarshipsTitle}
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm text-slate-600">
          {t.sectionTitles.scholarshipsSubtitle}
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1 rounded-xl bg-slate-200/70 p-1">
          {(
            [
              {id: 'all', label: t.scholarships.allLevels},
              {id: 'Central', label: t.scholarships.centralOnly},
              {id: 'State', label: t.scholarships.stateOnly},
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLevel(item.id)}
              className={`min-h-[38px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                level === item.id ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search NSP, INSPIRE, Punjab, UP..."
            aria-label="Search scholarships"
            className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          {t.common.noResults}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-purple-700">
                  <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {item.level} {item.stateName ? `· ${item.stateName}` : '· India'}
                  </span>
                </div>
                <h2 className="font-display mt-1.5 text-lg font-bold text-slate-900">
                  {pickText(item.name, language)}
                </h2>
                <p className="mt-1 text-xs text-slate-500">{item.provider}</p>

                <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-700">
                  <p>
                    <span className="font-semibold text-slate-900">
                      {t.scholarships.eligibilityLabel}:{' '}
                    </span>
                    {pickText(item.eligibility, language)}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">
                      {t.scholarships.benefitsLabel}:{' '}
                    </span>
                    {pickText(item.benefitSummary, language)}
                  </p>
                  <p className="text-slate-500">{pickText(item.verificationNote, language)}</p>
                </div>
              </div>

              <div className="mt-4 pt-2">
                <a
                  href={item.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  <span>{t.scholarships.applyOfficial}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
