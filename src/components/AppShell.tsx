import {ReactNode, useState} from 'react';
import {
  BookmarkCheck,
  Bot,
  Compass,
  GraduationCap,
  Home,
  Info,
  Menu,
  Settings,
  ShieldAlert,
  Sparkles,
  University,
  Award,
  X,
  Lock,
} from 'lucide-react';
import {UI_TRANSLATIONS} from '../data/translations';
import {AppRoute, Language} from '../types/career';

interface AppShellProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  savedCount: number;
  children: ReactNode;
}

const LOGO_URL = '/src/assets/images/app_logo_emblem_1796531808276.jpg';

export function AppShell({
  route,
  onNavigate,
  language,
  onLanguageChange,
  savedCount,
  children,
}: AppShellProps) {
  const t = UI_TRANSLATIONS[language];
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const go = (next: AppRoute) => {
    onNavigate(next);
    setDrawerOpen(false);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const isExploreActive =
    route === 'careers' ||
    route === 'career-detail' ||
    route === 'after10th' ||
    route === 'after12th';

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* Desktop 3-Zone Top Bar & Compact Mobile Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-8 px-4 sm:h-16 sm:px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => go('home')}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-left focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            {!logoFailed ? (
              <img
                src={LOGO_URL}
                alt=""
                referrerPolicy="no-referrer"
                onError={() => setLogoFailed(true)}
                className="h-8 w-8 rounded-lg border border-slate-200 object-contain"
              />
            ) : (
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-white">
                <Compass className="h-4 w-4" aria-hidden="true" />
              </span>
            )}
            <span className="font-display text-base font-bold tracking-tight text-slate-900 sm:text-lg">
              {t.appName}
            </span>
          </button>

          {/* Zone 2: 5 concise single-line nav links on desktop */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex"
          >
            <button
              type="button"
              onClick={() => go('home')}
              className={`shrink-0 whitespace-nowrap py-1 transition-colors hover:text-blue-700 ${
                route === 'home' ? 'border-b-2 border-blue-700 font-semibold text-blue-700' : ''
              }`}
            >
              {t.nav.home}
            </button>
            <button
              type="button"
              onClick={() => go('after10th')}
              className={`shrink-0 whitespace-nowrap py-1 transition-colors hover:text-blue-700 ${
                route === 'after10th' ? 'border-b-2 border-blue-700 font-semibold text-blue-700' : ''
              }`}
            >
              {t.quickModules.after10th}
            </button>
            <button
              type="button"
              onClick={() => go('careers')}
              className={`shrink-0 whitespace-nowrap py-1 transition-colors hover:text-blue-700 ${
                route === 'careers' || route === 'career-detail' || route === 'after12th'
                  ? 'border-b-2 border-blue-700 font-semibold text-blue-700'
                  : ''
              }`}
            >
              {t.nav.explore}
            </button>
            <button
              type="button"
              onClick={() => go('colleges')}
              className={`shrink-0 whitespace-nowrap py-1 transition-colors hover:text-blue-700 ${
                route === 'colleges' || route === 'scholarships'
                  ? 'border-b-2 border-blue-700 font-semibold text-blue-700'
                  : ''
              }`}
            >
              {t.quickModules.colleges}
            </button>
            <button
              type="button"
              onClick={() => go('roadmap')}
              className={`shrink-0 whitespace-nowrap py-1 transition-colors hover:text-blue-700 ${
                route === 'roadmap' ? 'border-b-2 border-blue-700 font-semibold text-blue-700' : ''
              }`}
            >
              {t.nav.roadmap}
              {savedCount > 0 ? ` (${savedCount})` : ''}
            </button>
          </nav>

          {/* Zone 3: Single Primary Action on Desktop + Menu Button on Mobile */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => go('mentor')}
              className="hidden min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-blue-700 to-purple-700 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-95 md:inline-flex"
            >
              <Bot className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.mentor}</span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-24 pt-5 sm:px-6 md:pb-12 md:pt-8">
        {children}
      </main>

      {/* Clean Editorial Footer */}
      <footer className="hidden border-t border-slate-200 bg-white py-8 md:block">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 lg:flex-row lg:items-center">
          <div>
            <p className="font-display text-sm font-bold text-slate-900">{t.appName}</p>
            <p className="mt-1 text-xs text-slate-600">{t.tagline}</p>
            <p className="mt-1.5 text-xs font-semibold text-blue-700">{t.founderCredit}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
            <button type="button" onClick={() => go('about')} className="hover:text-blue-700">
              {t.common.aboutLink}
            </button>
            <button type="button" onClick={() => go('scholarships')} className="hover:text-blue-700">
              {t.quickModules.scholarships}
            </button>
            <button type="button" onClick={() => go('quiz')} className="hover:text-blue-700">
              {t.quickModules.quiz}
            </button>
            <button type="button" onClick={() => go('settings')} className="hover:text-blue-700">
              {t.common.settingsLink}
            </button>
            <button type="button" onClick={() => go('privacy')} className="hover:text-blue-700">
              {t.common.privacyLink}
            </button>
            <button
              type="button"
              onClick={() => go('admin')}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-purple-700"
            >
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>{t.common.adminAccessLink}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Tab Bar (Thumb Zone) */}
      <nav
        aria-label="Mobile Navigation"
        className="pb-safe fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden"
      >
        <div className="grid h-14 grid-cols-5 items-center">
          <button
            type="button"
            onClick={() => go('home')}
            className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              route === 'home' ? 'text-blue-700' : 'text-slate-500'
            }`}
          >
            <Home className="h-5 w-5" aria-hidden="true" />
            <span className="truncate">{t.nav.home}</span>
          </button>

          <button
            type="button"
            onClick={() => go('careers')}
            className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              isExploreActive ? 'text-blue-700' : 'text-slate-500'
            }`}
          >
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
            <span className="truncate">{t.nav.explore}</span>
          </button>

          <button
            type="button"
            onClick={() => go('mentor')}
            className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              route === 'mentor' ? 'text-purple-700' : 'text-slate-500'
            }`}
          >
            <Bot className="h-5 w-5" aria-hidden="true" />
            <span className="truncate">{t.nav.mentor}</span>
          </button>

          <button
            type="button"
            onClick={() => go('roadmap')}
            className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              route === 'roadmap' ? 'text-blue-700' : 'text-slate-500'
            }`}
          >
            <BookmarkCheck className="h-5 w-5" aria-hidden="true" />
            <span className="truncate">{t.nav.roadmap}</span>
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              drawerOpen ||
              route === 'colleges' ||
              route === 'scholarships' ||
              route === 'quiz' ||
              route === 'about' ||
              route === 'settings' ||
              route === 'privacy'
                ? 'text-blue-700'
                : 'text-slate-500'
            }`}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
            <span className="truncate">{t.nav.more}</span>
          </button>
        </div>
      </nav>

      {/* Mobile Action Sheet / Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-slate-950/50 backdrop-blur-xs md:hidden"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full overflow-y-auto rounded-t-3xl bg-white px-5 pb-8 pt-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-300" />
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <p className="font-display text-base font-bold text-slate-900">{t.appName}</p>
                <p className="text-xs text-blue-700">{t.founderCredit}</p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Language Switcher inside Drawer */}
            <div className="mb-4 rounded-2xl border border-slate-200 bg-slate-50 p-3">
              <p className="mb-2 text-xs font-medium text-slate-600">{t.languageLabel}</p>
              <div className="grid grid-cols-3 gap-2">
                {(['en', 'hi', 'pa'] as Language[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onLanguageChange(code)}
                    className={`min-h-[40px] rounded-xl text-xs font-semibold transition-colors ${
                      language === code
                        ? 'bg-blue-700 text-white'
                        : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    {code === 'en' ? 'English' : code === 'hi' ? 'हिन्दी' : 'ਪੰਜਾਬੀ'}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-1.5">
              {[
                {r: 'after10th' as AppRoute, label: t.quickModules.after10th, Icon: Compass},
                {r: 'after12th' as AppRoute, label: t.quickModules.after12th, Icon: GraduationCap},
                {r: 'quiz' as AppRoute, label: t.quickModules.quiz, Icon: Sparkles},
                {r: 'colleges' as AppRoute, label: t.quickModules.colleges, Icon: University},
                {r: 'scholarships' as AppRoute, label: t.quickModules.scholarships, Icon: Award},
                {r: 'about' as AppRoute, label: t.common.aboutLink, Icon: Info},
                {r: 'settings' as AppRoute, label: t.common.settingsLink, Icon: Settings},
                {r: 'privacy' as AppRoute, label: t.common.privacyLink, Icon: ShieldAlert},
              ].map(({r, label, Icon}) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => go(r)}
                  className={`flex min-h-[48px] items-center gap-3 rounded-xl px-3.5 text-left text-sm font-medium transition-colors ${
                    route === r ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0 text-purple-600" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => go('admin')}
                className="mt-2 flex min-h-[44px] items-center gap-3 rounded-xl border border-slate-200 px-3.5 text-left text-xs font-medium text-slate-500 hover:bg-slate-50"
              >
                <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.common.adminAccessLink}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
