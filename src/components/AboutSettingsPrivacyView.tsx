import {useState} from 'react';
import {Compass, Globe, Lock, RotateCcw, ShieldCheck, Smartphone} from 'lucide-react';
import {UI_TRANSLATIONS} from '../data/translations';
import {AppRoute, Language} from '../types/career';
import {PWAInstallButton} from './PWAComponents';

const LOGO_URL = '/src/assets/images/app_logo_emblem_1796531808276.jpg';

export function AboutView({
  language,
  onReplaySplash,
  onNavigate,
}: {
  language: Language;
  onReplaySplash: () => void;
  onNavigate: (r: AppRoute) => void;
}) {
  const t = UI_TRANSLATIONS[language];
  const [logoError, setLogoError] = useState(false);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 text-center sm:p-10">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5">
          {!logoError ? (
            <img
              src={LOGO_URL}
              alt="Career Margdarshak AI Logo"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-full w-full object-contain"
            />
          ) : (
            <Compass className="h-10 w-10 text-blue-700" aria-hidden="true" />
          )}
        </div>

        <h1 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {t.appName}
        </h1>
        <p className="mt-1.5 text-sm font-medium text-purple-700">{t.tagline}</p>

        <div className="mx-auto mt-6 max-w-md rounded-2xl bg-gradient-to-br from-blue-700 to-purple-800 p-6 text-white">
          <p className="text-xs font-medium text-blue-100">Developed & Founded by</p>
          <p className="font-display mt-1 text-xl font-extrabold tracking-wide text-white">
            SOMESH AGNIHOTRI
          </p>
          <p className="mt-1 text-xs text-blue-100">Founder & App Developer</p>
        </div>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-slate-600">
          Built to empower school and college students across India—especially after Class 10 and
          Class 12—with structured, multilingual guidance in English, Hindi, and Punjabi (Gurmukhi),
          direct links to official Indian education boards, and transparent roadmap planning.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onReplaySplash}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Preview Splash Screen</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('privacy')}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100"
          >
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>{t.common.privacyLink}</span>
          </button>
        </div>
      </section>
    </div>
  );
}

export function SettingsView({
  language,
  onLanguageChange,
  onReplaySplash,
  onNavigate,
}: {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onReplaySplash: () => void;
  onNavigate: (r: AppRoute) => void;
}) {
  const t = UI_TRANSLATIONS[language];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          {t.sectionTitles.settingsTitle}
        </h1>
      </div>

      {/* Language Selection */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2">
          <Globe className="h-5 w-5 text-blue-700" aria-hidden="true" />
          <h2 className="font-display text-base font-bold text-slate-900">{t.languageLabel}</h2>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {(
            [
              {code: 'en', title: 'English', sub: 'Default Indian English'},
              {code: 'hi', title: 'हिन्दी (Hindi)', sub: 'देवनागरी लिपि'},
              {code: 'pa', title: 'ਪੰਜਾਬੀ (Punjabi)', sub: 'ਗੁਰਮੁਖੀ ਲਿਪੀ'},
            ] as const
          ).map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => onLanguageChange(item.code)}
              className={`min-h-[64px] rounded-2xl border p-4 text-left transition-colors ${
                language === item.code
                  ? 'border-blue-700 bg-blue-50 text-blue-900'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300'
              }`}
            >
              <p className="text-sm font-bold">{item.title}</p>
              <p className="text-xs text-slate-500">{item.sub}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Mobile Install & Android APK Info */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2">
          <Smartphone className="h-5 w-5 text-purple-700" aria-hidden="true" />
          <h2 className="font-display text-base font-bold text-slate-900">
            Android Mobile App & APK Package
          </h2>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
          Install directly on Android/iOS as an offline-ready standalone mobile app, or compile the
          Capacitor Android project (<code className="font-mono">android/</code>) into a signed APK
          using Android Studio or <code className="font-mono">npm run android:apk</code>.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <PWAInstallButton variant="card" />
          <span className="font-mono text-xs text-slate-500">
            Package ID: com.careermargdarshak.ai
          </span>
        </div>
      </section>

      {/* Founder Credit inside Settings (Module 11) */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-base font-bold text-slate-900">{t.appName}</h2>
        <p className="mt-1 text-sm font-semibold text-blue-700">{t.founderCredit}</p>
        <p className="mt-0.5 text-xs text-slate-500">{t.founderRole}</p>

        <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onReplaySplash}
            className="min-h-[40px] rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Show Splash Screen
          </button>
          <button
            type="button"
            onClick={() => onNavigate('privacy')}
            className="min-h-[40px] rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            {t.common.privacyLink}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-500 hover:text-purple-700"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.common.adminAccessLink}</span>
          </button>
        </div>
      </section>
    </div>
  );
}

export function PrivacyDisclaimerView({language}: {language: Language}) {
  const t = UI_TRANSLATIONS[language];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          {t.sectionTitles.privacyTitle}
        </h1>
      </div>

      <section className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 sm:p-8">
        <div>
          <h2 className="font-display text-base font-bold text-slate-900">
            1. Student Privacy & Minimal Data Policy
          </h2>
          <p className="mt-1.5">
            Career Margdarshak AI does not collect Aadhaar numbers, phone numbers, home addresses, or
            unnecessary personal student data. Your selected language, saved careers, selected stream,
            and milestones are stored locally in your own browser storage.
          </p>
        </div>

        <div>
          <h2 className="font-display text-base font-bold text-slate-900">
            2. Academic & Examination Accuracy Disclaimer
          </h2>
          <p className="mt-1.5">
            All career roadmaps, subject requirements, and portal references are compiled for
            educational guidance. Entrance examination dates, age limits, reservation rules, fee
            structures, and cutoffs are updated periodically by official bodies (NTA, UPSC, NMC,
            BCI, ICAI, COA, PCI, UGC, NCTE, DGCA, and State PSCs). Students must verify every
            requirement directly on the linked official website before submitting applications.
          </p>
        </div>

        <div>
          <h2 className="font-display text-base font-bold text-slate-900">
            3. Sample Estimates & Quiz Guidance Notice
          </h2>
          <p className="mt-1.5">
            Illustrative private-sector salary ranges, approximate college fees, and directory
            samples are clearly labeled as estimates and should not be treated as guaranteed
            placements or official fee notifications. The Career Aptitude Quiz is an exploratory
            guidance tool and not a clinical or scientific psychometric assessment.
          </p>
        </div>

        <div className="border-t border-slate-100 pt-4 text-xs text-slate-500">
          {t.appName} · {t.founderCredit}
        </div>
      </section>
    </div>
  );
}
