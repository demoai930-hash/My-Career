import {useState} from 'react';
import {ArrowRight, BookmarkCheck, CheckCircle2, Layers} from 'lucide-react';
import {STREAM_OPTIONS} from '../data/streams';
import {pickText, UI_TRANSLATIONS} from '../data/translations';
import {CareerRoadmap, Language, StreamOption} from '../types/career';

interface After10thViewProps {
  language: Language;
  selectedStreamId: StreamOption['id'] | null;
  onSelectStream: (id: StreamOption['id']) => void;
  careers: CareerRoadmap[];
  onOpenCareer: (careerId: string) => void;
}

export function After10thView({
  language,
  selectedStreamId,
  onSelectStream,
  careers,
  onOpenCareer,
}: After10thViewProps) {
  const t = UI_TRANSLATIONS[language];
  const [activeId, setActiveId] = useState<StreamOption['id']>(selectedStreamId || 'pcb');

  const activeStream = STREAM_OPTIONS.find((s) => s.id === activeId) || STREAM_OPTIONS[0];
  const isSaved = selectedStreamId === activeStream.id;
  const linkedCareers = activeStream.relatedCareerIds
    .map((id) => careers.find((c) => c.id === id))
    .filter((c): c is CareerRoadmap => Boolean(c));

  const sectionLabels = {
    subjects: {en: 'Core & Optional Subjects', hi: 'मुख्य और वैकल्पिक विषय', pa: 'ਮੁੱਖ ਅਤੇ ਵਿਕਲਪਿਕ ਵਿਸ਼ੇ'},
    eligibility: {en: 'Class 10 Eligibility', hi: '10वीं पात्रता', pa: '10ਵੀਂ ਯੋਗਤਾ'},
    courses: {en: 'Future Courses After 12th', hi: '12वीं के बाद प्रमुख कोर्स', pa: '12ਵੀਂ ਤੋਂ ਬਾਅਦ ਪ੍ਰਮੁੱਖ ਕੋਰਸ'},
    careers: {en: 'Career Options', hi: 'प्रमुख करियर विकल्प', pa: 'ਮੁੱਖ ਕਰੀਅਰ ਵਿਕਲਪ'},
    advantages: {en: 'Key Advantages', hi: 'मुख्य लाभ', pa: 'ਮੁੱਖ ਫ਼ਾਇਦੇ'},
    saveBtn: {
      en: 'Set as My Class 11–12 Stream',
      hi: 'इसे मेरी 11वीं–12वीं स्ट्रीम चुनें',
      pa: 'ਇਸਨੂੰ ਮੇਰੀ 11ਵੀਂ–12ਵੀਂ ਸਟ੍ਰੀਮ ਚੁਣੋ',
    },
    savedBtn: {
      en: 'Selected in My Roadmap',
      hi: 'मेरे रोडमैप में चयनित',
      pa: 'ਮੇਰੇ ਰੋਡਮੈਪ ਵਿੱਚ ਚੁਣੀ ਗਈ',
    },
    relatedTitle: {
      en: 'Explore Roadmaps from This Stream',
      hi: 'इस स्ट्रीम से जुड़े करियर रोडमैप देखें',
      pa: 'ਇਸ ਸਟ੍ਰੀਮ ਨਾਲ ਜੁੜੇ ਕਰੀਅਰ ਰੋਡਮੈਪ ਦੇਖੋ',
    },
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          {t.sectionTitles.after10thTitle}
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm text-slate-600">{t.sectionTitles.after10thSubtitle}</p>
      </div>

      {/* Interactive Stream Selector Tabs */}
      <div
        role="tablist"
        aria-label="Class 10 Streams"
        className="flex gap-2 overflow-x-auto pb-1"
      >
        {STREAM_OPTIONS.map((stream) => {
          const active = stream.id === activeStream.id;
          return (
            <button
              key={stream.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(stream.id)}
              className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                active
                  ? 'border-blue-700 bg-blue-700 text-white shadow-xs'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'
              }`}
            >
              {pickText(stream.title, language)}
            </button>
          );
        })}
      </div>

      {/* Selected Stream Detailed Card */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold text-purple-700">
              {activeStream.code} · Class 11 & 12
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
              {pickText(activeStream.title, language)}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
              {pickText(activeStream.shortDesc, language)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectStream(activeStream.id)}
            className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
              isSaved
                ? 'bg-purple-700 text-white'
                : 'bg-blue-700 text-white hover:bg-blue-800'
            }`}
          >
            <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
            <span>{isSaved ? pickText(sectionLabels.savedBtn, language) : pickText(sectionLabels.saveBtn, language)}</span>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900">
              {pickText(sectionLabels.eligibility, language)}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {pickText(activeStream.eligibility, language)}
            </p>

            <h3 className="font-display mt-6 text-sm font-bold text-slate-900">
              {pickText(sectionLabels.subjects, language)}
            </h3>
            <ul className="mt-2 space-y-2">
              {activeStream.subjects.map((sub, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                  <span>{pickText(sub, language)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-slate-900">
              {pickText(sectionLabels.courses, language)}
            </h3>
            <ul className="mt-2 space-y-2">
              {activeStream.futureCourses.map((course, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-purple-700" aria-hidden="true" />
                  <span>{pickText(course, language)}</span>
                </li>
              ))}
            </ul>

            <h3 className="font-display mt-6 text-sm font-bold text-slate-900">
              {pickText(sectionLabels.careers, language)}
            </h3>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
              {activeStream.careerOptions.map((opt, idx) => (
                <li key={idx}>• {pickText(opt, language)}</li>
              ))}
            </ul>

            <h3 className="font-display mt-6 text-sm font-bold text-slate-900">
              {pickText(sectionLabels.advantages, language)}
            </h3>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
              {activeStream.advantages.map((adv, idx) => (
                <li key={idx}>• {pickText(adv, language)}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Linked Detailed Career Roadmaps */}
        {linkedCareers.length > 0 && (
          <div className="mt-8 border-t border-slate-100 pt-6">
            <h3 className="font-display text-sm font-bold text-slate-900">
              {pickText(sectionLabels.relatedTitle, language)}
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {linkedCareers.map((career) => (
                <button
                  key={career.id}
                  type="button"
                  onClick={() => onOpenCareer(career.id)}
                  className="flex min-h-[56px] items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left transition-colors hover:border-blue-300 hover:bg-blue-50/40"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {pickText(career.title, language)}
                    </p>
                    <p className="text-xs text-slate-500">
                      {career.entranceExams.map((e) => e.name.split('(')[0].trim()).slice(0, 2).join(' · ')}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
