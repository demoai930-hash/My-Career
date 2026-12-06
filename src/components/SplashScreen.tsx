import {useEffect, useState} from 'react';
import {ArrowRight, Compass} from 'lucide-react';
import {UI_TRANSLATIONS} from '../data/translations';
import {Language} from '../types/career';

interface SplashScreenProps {
  language: Language;
  onDismiss: () => void;
}

const LOGO_URL = '/src/assets/images/app_logo_emblem_1796531808276.jpg';

export function SplashScreen({language, onDismiss}: SplashScreenProps) {
  const t = UI_TRANSLATIONS[language];
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      onDismiss();
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div
      role="dialog"
      aria-label={t.appName}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-800 px-6 py-10 text-white"
    >
      <div className="text-xs font-medium tracking-wide text-blue-100">
        Class 10 · Class 12 · India Career Guidance
      </div>

      <div className="flex max-w-md flex-col items-center text-center">
        <div className="mb-6 flex h-28 w-28 items-center justify-center overflow-hidden rounded-3xl bg-white p-2 shadow-xl shadow-indigo-950/30">
          {!imgError ? (
            <img
              src={LOGO_URL}
              alt="Career Margdarshak AI Logo"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full rounded-2xl object-contain"
            />
          ) : (
            <Compass className="h-14 w-14 text-blue-700" aria-hidden="true" />
          )}
        </div>

        <h1 className="font-display text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {t.appName}
        </h1>

        <p className="mt-3 text-base font-medium text-blue-100 sm:text-lg">{t.tagline}</p>

        <button
          type="button"
          onClick={onDismiss}
          className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-6 py-2.5 text-sm font-semibold text-blue-800 shadow-lg transition-transform hover:bg-blue-50 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span>{t.continueBtn}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="border-t border-white/20 pt-4 text-center">
        <p className="text-sm font-semibold text-white">{t.founderCredit}</p>
        <p className="mt-0.5 text-xs text-blue-200">{t.founderRole}</p>
      </div>
    </div>
  );
}
