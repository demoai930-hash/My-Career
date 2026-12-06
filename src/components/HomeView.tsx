import {useState} from 'react';
import {
  ArrowRight,
  Award,
  BookmarkCheck,
  Bot,
  Compass,
  Globe,
  GraduationCap,
  Layers,
  Search,
  Sparkles,
  University,
} from 'lucide-react';
import {pickText, UI_TRANSLATIONS} from '../data/translations';
import {AppRoute, CareerRoadmap, Language} from '../types/career';
import {PWAInstallButton} from './PWAComponents';

interface HomeViewProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  careers: CareerRoadmap[];
  onNavigate: (route: AppRoute) => void;
  onOpenCareer: (careerId: string) => void;
  onSearchQuerySubmit: (query: string) => void;
}

const HERO_IMG = '/src/assets/images/hero_career_guidance_1796531809135.jpg';

export function HomeView({
  language,
  onLanguageChange,
  careers,
  onNavigate,
  onOpenCareer,
  onSearchQuerySubmit,
}: HomeViewProps) {
  const t = UI_TRANSLATIONS[language];
  const [searchInput, setSearchInput] = useState('');
  const [heroImgError, setHeroImgError] = useState(false);

  const matchingCareers =
    searchInput.trim().length >= 2
      ? careers
          .filter((c) => {
            const hay = `${c.title.en} ${c.title.hi} ${c.title.pa} ${c.shortTagline.en} ${c.entranceExams
              .map((e) => e.name)
              .join(' ')}`.toLowerCase();
            return hay.includes(searchInput.trim().toLowerCase());
          })
          .slice(0, 5)
      : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearchQuerySubmit(searchInput.trim());
    } else {
      onNavigate('careers');
    }
  };

  const modules: Array<{
    route: AppRoute;
    title: string;
    desc: string;
    accent: 'blue' | 'purple';
    Icon: typeof Compass;
  }> = [
    {
      route: 'after10th',
      title: t.quickModules.after10th,
      desc: t.quickModules.after10thDesc,
      accent: 'blue',
      Icon: Layers,
    },
    {
      route: 'after12th',
      title: t.quickModules.after12th,
      desc: t.quickModules.after12thDesc,
      accent: 'purple',
      Icon: GraduationCap,
    },
    {
      route: 'careers',
      title: t.quickModules.exploreCareers,
      desc: t.quickModules.exploreCareersDesc,
      accent: 'blue',
      Icon: Compass,
    },
    {
      route: 'mentor',
      title: t.quickModules.aiMentor,
      desc: t.quickModules.aiMentorDesc,
      accent: 'purple',
      Icon: Bot,
    },
    {
      route: 'quiz',
      title: t.quickModules.quiz,
      desc: t.quickModules.quizDesc,
      accent: 'blue',
      Icon: Sparkles,
    },
    {
      route: 'roadmap',
      title: t.quickModules.myRoadmap,
      desc: t.quickModules.myRoadmapDesc,
      accent: 'purple',
      Icon: BookmarkCheck,
    },
    {
      route: 'colleges',
      title: t.quickModules.colleges,
      desc: t.quickModules.collegesDesc,
      accent: 'blue',
      Icon: University,
    },
    {
      route: 'scholarships',
      title: t.quickModules.scholarships,
      desc: t.quickModules.scholarshipsDesc,
      accent: 'purple',
      Icon: Award,
    },
  ];

  const featuredIds = ['doctor', 'judge', 'ias-officer', 'engineer', 'software-developer', 'chartered-accountant'];
  const featuredCareers = featuredIds
    .map((id) => careers.find((c) => c.id === id))
    .filter((c): c is CareerRoadmap => Boolean(c));

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Home Screen Language Switcher + Founder Line */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <Globe className="h-4 w-4 text-blue-700" aria-hidden="true" />
          <span className="font-semibold text-slate-900">{t.languageLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{t.tagline}</span>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1" role="group" aria-label={t.languageLabel}>
          {(
            [
              {code: 'en', label: 'English'},
              {code: 'hi', label: 'हिन्दी'},
              {code: 'pa', label: 'ਪੰਜਾਬੀ'},
            ] as const
          ).map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => onLanguageChange(item.code)}
              className={`min-h-[38px] flex-1 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:flex-initial ${
                language === item.code
                  ? 'bg-blue-700 text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Hero Split Section */}
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <p className="text-xs font-semibold text-purple-700">
              {t.appName} · {t.founderCredit}
            </p>
            <h1 className="font-display text-balance mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t.heroTitle}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {t.heroSubtitle}
            </p>

            {/* Search Careers Form */}
            <form onSubmit={handleSearchSubmit} className="relative mt-6">
              <div className="flex items-center gap-2 rounded-2xl border border-slate-300 bg-slate-50 p-1.5 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100">
                <Search className="ml-2.5 h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchPlaceholder}
                  className="min-h-[42px] w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[40px] shrink-0 whitespace-nowrap rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800"
                >
                  {t.nav.explore}
                </button>
              </div>

              {matchingCareers.length > 0 && (
                <div className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                  {matchingCareers.map((career) => (
                    <button
                      key={career.id}
                      type="button"
                      onClick={() => {
                        setSearchInput('');
                        onOpenCareer(career.id);
                      }}
                      className="flex min-h-[48px] w-full items-center justify-between border-b border-slate-100 px-4 py-2.5 text-left text-sm hover:bg-blue-50 last:border-b-0"
                    >
                      <div>
                        <p className="font-semibold text-slate-900">{pickText(career.title, language)}</p>
                        <p className="text-xs text-slate-500">
                          {pickText(career.requiredStreamAfter10th, language)}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-blue-700" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              )}
            </form>

            {/* Primary & Secondary Hero Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('careers')}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-700 to-purple-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
              >
                <span>{t.heroPrimaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
              >
                <Sparkles className="h-4 w-4 text-purple-700" aria-hidden="true" />
                <span>{t.heroSecondaryCta}</span>
              </button>

              <PWAInstallButton />
            </div>
          </div>

          <div className="relative min-h-[220px] bg-gradient-to-br from-blue-700 to-purple-800 lg:col-span-5">
            {!heroImgError ? (
              <img
                src={HERO_IMG}
                alt="Indian students exploring future university and career pathways"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="h-full w-full object-cover lg:h-full"
              />
            ) : (
              <div className="flex h-full min-h-[220px] flex-col items-center justify-center p-8 text-center text-white">
                <Compass className="mb-3 h-12 w-12 text-blue-100" aria-hidden="true" />
                <p className="font-display text-lg font-bold">{t.appName}</p>
                <p className="mt-1 text-xs text-blue-100">{t.tagline}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* All 8 Guidance Modules Grid */}
      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
            {t.sectionTitles.allModules}
          </h2>
          <span className="tabular-nums text-xs font-medium text-slate-500">8 Modules</span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map(({route, title, desc, accent, Icon}) => (
            <button
              key={route}
              type="button"
              onClick={() => onNavigate(route)}
              className="group flex min-h-[116px] flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left transition-all hover:border-blue-300 hover:shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    accent === 'blue'
                      ? 'bg-blue-50 text-blue-700'
                      : 'bg-purple-50 text-purple-700'
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <ArrowRight
                  className="h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-700"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-3">
                <h3 className="font-display text-sm font-bold text-slate-900">{title}</h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">{desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Career Roadmaps */}
      <section>
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
            {t.sectionTitles.popularCareers}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('careers')}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-blue-700 hover:underline"
          >
            <span>{t.heroPrimaryCta}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCareers.map((career) => (
            <button
              key={career.id}
              type="button"
              onClick={() => onOpenCareer(career.id)}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition-all hover:border-purple-300 hover:shadow-sm"
            >
              <div>
                <p className="text-xs font-medium text-purple-700">
                  {pickText(career.requiredStreamAfter10th, language)}
                </p>
                <h3 className="font-display mt-1.5 text-base font-bold text-slate-900">
                  {pickText(career.title, language)}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {pickText(career.shortTagline, language)}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                <span className="truncate">
                  {career.entranceExams.map((e) => e.name.split('(')[0].trim()).slice(0, 2).join(' · ')}
                </span>
                <span className="shrink-0 font-semibold text-blue-700">{t.common.viewDetails}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Transparent Sample & Official Sources Note */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs leading-relaxed text-slate-600">
        {t.common.unverifiedBanner}
      </div>
    </div>
  );
}
