import {useEffect, useState} from 'react';
import {AlertCircle, CheckCircle2, Lock, LogOut, Plus, ShieldCheck, Trash2} from 'lucide-react';
import {apiUrl} from '../lib/apiConfig';
import {CareerRoadmap, CustomExamRecord} from '../types/career';

interface AdminViewProps {
  baseCareers: CareerRoadmap[];
  customCareers: CareerRoadmap[];
  customExams: CustomExamRecord[];
  onRefreshOverrides: () => Promise<void>;
}

const ADMIN_TOKEN_KEY = 'cm_admin_session_token';

export function AdminView({
  baseCareers,
  customCareers,
  customExams,
  onRefreshOverrides,
}: AdminViewProps) {
  const [token, setToken] = useState<string>(() => {
    try {
      return sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';
    } catch {
      return '';
    }
  });
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [statusError, setStatusError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Form states for adding a custom career or exam
  const [careerTitleEn, setCareerTitleEn] = useState('');
  const [careerTitleHi, setCareerTitleHi] = useState('');
  const [careerTitlePa, setCareerTitlePa] = useState('');
  const [careerStream, setCareerStream] = useState('Any Stream');
  const [careerCourse, setCareerCourse] = useState('');
  const [careerUrl, setCareerUrl] = useState('https://www.education.gov.in/');

  const [examName, setExamName] = useState('');
  const [examCategory, setExamCategory] = useState('National Entrance');
  const [examEligibility, setExamEligibility] = useState('');
  const [examUrl, setExamUrl] = useState('https://nta.ac.in/');

  const checkStatus = async (currentToken: string) => {
    setLoading(true);
    try {
      const res = await fetch(apiUrl('/api/admin/status'), {
        headers: currentToken ? {Authorization: `Bearer ${currentToken}`} : {},
      });
      const data = (await res.json()) as {configured: boolean; authenticated: boolean};
      setConfigured(data.configured);
      setAuthenticated(data.authenticated);
      if (!data.authenticated && currentToken) {
        sessionStorage.removeItem(ADMIN_TOKEN_KEY);
        setToken('');
      }
    } catch {
      setStatusError('Unable to reach server administration endpoint.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void checkStatus(token);
  }, []);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusError(null);
    setStatusMessage(null);
    if (passcode.trim().length < 6) {
      setStatusError('Passcode must be at least 6 characters.');
      return;
    }

    const endpoint = apiUrl(configured ? '/api/admin/login' : '/api/admin/setup');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({passcode: passcode.trim()}),
      });
      const data = (await res.json()) as {token?: string; error?: string};
      if (!res.ok || !data.token) {
        setStatusError(data.error || 'Authentication failed.');
        return;
      }
      sessionStorage.setItem(ADMIN_TOKEN_KEY, data.token);
      setToken(data.token);
      setConfigured(true);
      setAuthenticated(true);
      setPasscode('');
    } catch {
      setStatusError('Network error during administrator authentication.');
    }
  };

  const handleLogout = async () => {
    try {
      await fetch(apiUrl('/api/admin/logout'), {
        method: 'POST',
        headers: {Authorization: `Bearer ${token}`},
      });
    } catch {
      // ignore
    }
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    setToken('');
    setAuthenticated(false);
  };

  const saveOverrides = async (
    nextCareers: CareerRoadmap[],
    nextExams: CustomExamRecord[],
    feedback: string
  ) => {
    setStatusError(null);
    setStatusMessage(null);
    try {
      const res = await fetch(apiUrl('/api/admin/overrides'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          customCareers: nextCareers,
          customExams: nextExams,
        }),
      });
      if (!res.ok) {
        const errData = (await res.json()) as {error?: string};
        setStatusError(errData.error || 'Failed to save changes.');
        return;
      }
      await onRefreshOverrides();
      setStatusMessage(feedback);
    } catch {
      setStatusError('Network error saving administrator data.');
    }
  };

  const handleAddCareer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!careerTitleEn.trim() || !careerCourse.trim()) return;

    const id = `custom-${careerTitleEn
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;

    const newCareer: CareerRoadmap = {
      id,
      sectorId: 'other-careers',
      title: {
        en: careerTitleEn.trim(),
        hi: careerTitleHi.trim() || careerTitleEn.trim(),
        pa: careerTitlePa.trim() || careerTitleEn.trim(),
      },
      shortTagline: {
        en: `Course: ${careerCourse.trim()} (${careerStream})`,
        hi: `कोर्स: ${careerCourse.trim()} (${careerStream})`,
        pa: `ਕੋਰਸ: ${careerCourse.trim()} (${careerStream})`,
      },
      introduction: {
        en: `Administrator-added career entry for ${careerTitleEn.trim()}. Verify official rules directly before applying.`,
        hi: `${careerTitleEn.trim()} के लिए एडमिन द्वारा जोड़ा गया करियर विवरण। कृपया आधिकारिक पोर्टल से पुष्टि करें।`,
        pa: `${careerTitleEn.trim()} ਲਈ ਐਡਮਿਨ ਵੱਲੋਂ ਜੋੜਿਆ ਗਿਆ ਕਰੀਅਰ ਵੇਰਵਾ। ਕਿਰਪਾ ਕਰਕੇ ਅਧਿਕਾਰਤ ਵੈੱਬਸਾਈਟ ਤੋਂ ਪੁਸ਼ਟੀ ਕਰੋ।`,
      },
      eligibility: {
        en: `Stream: ${careerStream}. Check official conducting body eligibility criteria.`,
        hi: `स्ट्रीम: ${careerStream}। आधिकारिक पात्रता मानदंड जांचें।`,
        pa: `ਸਟ੍ਰੀਮ: ${careerStream}। ਅਧਿਕਾਰਤ ਯੋਗਤਾ ਨਿਯਮ ਜਾਂਚੋ।`,
      },
      requiredStreamAfter10th: {en: careerStream, hi: careerStream, pa: careerStream},
      subjectsClass11And12: {
        en: `${careerStream} core subjects`,
        hi: `${careerStream} के मुख्य विषय`,
        pa: `${careerStream} ਦੇ ਮੁੱਖ ਵਿਸ਼ੇ`,
      },
      requiredCourse: {en: careerCourse.trim(), hi: careerCourse.trim(), pa: careerCourse.trim()},
      entranceExams: [
        {name: 'Verify Conducting Body', conductingBody: 'Official Portal', url: careerUrl.trim()},
      ],
      steps: [
        {
          en: `Complete Class 12 (${careerStream}) and pursue ${careerCourse.trim()}.`,
          hi: `12वीं (${careerStream}) के बाद ${careerCourse.trim()} पूरा करें।`,
          pa: `12ਵੀਂ (${careerStream}) ਤੋਂ ਬਾਅਦ ${careerCourse.trim()} ਪੂਰਾ ਕਰੋ।`,
        },
      ],
      duration: {en: 'Verify institution duration', hi: 'संस्थान अनुसार अवधि', pa: 'ਸੰਸਥਾ ਅਨੁਸਾਰ ਮਿਆਦ'},
      estimatedExpenses: {
        en: 'Unverified — check institution prospectus',
        hi: 'असत्यापित — संस्थान की वेबसाइट देखें',
        pa: 'ਅਪ੍ਰਮਾਣਿਤ — ਸੰਸਥਾ ਦੀ ਵੈੱਬਸਾਈਟ ਦੇਖੋ',
      },
      govtOpportunities: {en: 'Subject to recruitment rules', hi: 'भर्ती नियमों के अनुसार', pa: 'ਭਰਤੀ ਨਿਯਮਾਂ ਅਨੁਸਾਰ'},
      privateOpportunities: {en: 'Industry roles', hi: 'निजी क्षेत्र के अवसर', pa: 'ਪ੍ਰਾਈਵੇਟ ਖੇਤਰ ਦੇ ਮੌਕੇ'},
      salaryInfo: {
        govtScale: {en: 'As per Pay Commission', hi: 'वेतन आयोग अनुसार', pa: 'ਪੇ-ਕਮਿਸ਼ਨ ਅਨੁਸਾਰ'},
        privateRange: {en: 'Varies by employer (Unverified)', hi: 'नियोक्ता अनुसार (असत्यापित)', pa: 'ਕੰਪਨੀ ਅਨੁਸਾਰ (ਅਪ੍ਰਮਾਣਿਤ)'},
        source: 'Administrator Custom Entry (Unverified)',
        referenceDate: new Date().toISOString().slice(0, 10),
        isIllustrativeEstimate: true,
      },
      alternativePaths: [{en: 'Related degree options', hi: 'संबंधित विकल्प', pa: 'ਸਬੰਧਤ ਵਿਕਲਪ'}],
      officialWebsites: [{label: 'Reference Link', url: careerUrl.trim()}],
      verificationStatus: 'admin-added-unverified',
    };

    await saveOverrides([...customCareers, newCareer], customExams, 'Custom career added.');
    setCareerTitleEn('');
    setCareerTitleHi('');
    setCareerTitlePa('');
    setCareerCourse('');
  };

  const handleAddExam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!examName.trim() || !examEligibility.trim()) return;

    const item: CustomExamRecord = {
      id: `exam-${Date.now()}`,
      name: examName.trim(),
      category: examCategory,
      eligibility: examEligibility.trim(),
      officialUrl: examUrl.trim(),
      verified: false,
    };

    await saveOverrides(customCareers, [...customExams, item], 'Exam record saved.');
    setExamName('');
    setExamEligibility('');
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
        Verifying administrator session...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md space-y-5">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-50 text-purple-700">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-slate-900">
                Administrator Access
              </h1>
              <p className="text-xs text-slate-500">
                Protected data management for Career Margdarshak AI
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-slate-600">
            {configured
              ? 'Enter the server administrator passcode to manage career roadmaps, courses, exams, and official reference links.'
              : 'No administrator passcode is set yet on this server. Create a secure passcode (minimum 6 characters) to initialize administrator access.'}
          </p>

          {statusError && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{statusError}</span>
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="admin-passcode" className="block text-xs font-semibold text-slate-700">
                {configured ? 'Administrator Passcode' : 'Set New Administrator Passcode'}
              </label>
              <input
                id="admin-passcode"
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                required
                minLength={6}
                placeholder="Minimum 6 characters"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-purple-600 focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="min-h-[44px] w-full rounded-xl bg-gradient-to-r from-blue-700 to-purple-700 px-4 py-2.5 text-sm font-semibold text-white hover:opacity-95"
            >
              {configured ? 'Sign In as Administrator' : 'Initialize & Sign In'}
            </button>
          </form>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-6 w-6 text-purple-700" aria-hidden="true" />
          <div>
            <h1 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
              Admin & Data Management
            </h1>
            <p className="text-xs text-slate-600">
              Built-in Verified Careers: {baseCareers.length} · Custom Careers: {customCareers.length}{' '}
              · Custom Exams: {customExams.length}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </section>

      {statusMessage && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-medium text-emerald-900">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
          <span>{statusMessage}</span>
        </div>
      )}

      {statusError && (
        <div className="flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-medium text-rose-900">
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
          <span>{statusError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Add Career Form */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Add Career & Course Entry
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            New administrator entries are flagged as unverified until officially audited.
          </p>

          <form onSubmit={handleAddCareer} className="mt-4 space-y-3">
            <input
              type="text"
              required
              value={careerTitleEn}
              onChange={(e) => setCareerTitleEn(e.target.value)}
              placeholder="Career Title (English) e.g., Marine Engineer"
              className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm focus:border-blue-600 focus:outline-none"
            />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={careerTitleHi}
                onChange={(e) => setCareerTitleHi(e.target.value)}
                placeholder="Hindi Title (optional)"
                className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm focus:border-blue-600 focus:outline-none"
              />
              <input
                type="text"
                value={careerTitlePa}
                onChange={(e) => setCareerTitlePa(e.target.value)}
                placeholder="Punjabi Title (optional)"
                className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={careerStream}
                onChange={(e) => setCareerStream(e.target.value)}
                placeholder="Required 10th Stream"
                className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm focus:border-blue-600 focus:outline-none"
              />
              <input
                type="text"
                required
                value={careerCourse}
                onChange={(e) => setCareerCourse(e.target.value)}
                placeholder="Required Course / Degree"
                className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <input
              type="url"
              required
              value={careerUrl}
              onChange={(e) => setCareerUrl(e.target.value)}
              placeholder="Official Website URL (https://...)"
              className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm focus:border-blue-600 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Publish Career Entry</span>
            </button>
          </form>

          {customCareers.length > 0 && (
            <div className="mt-5 space-y-2 border-t border-slate-100 pt-4">
              <p className="text-xs font-semibold text-slate-600">Custom Careers Added</p>
              {customCareers.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-xs"
                >
                  <span className="font-semibold text-slate-900">{c.title.en}</span>
                  <button
                    type="button"
                    onClick={() =>
                      void saveOverrides(
                        customCareers.filter((item) => item.id !== c.id),
                        customExams,
                        'Custom career removed.'
                      )
                    }
                    className="flex min-h-[36px] min-w-[36px] items-center justify-center text-rose-600 hover:bg-rose-50 rounded-lg"
                    aria-label={`Delete ${c.title.en}`}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Manage Exam & Official Link Directory */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Manage Exams & Official Links
          </h2>

          <form onSubmit={handleAddExam} className="mt-4 space-y-3">
            <input
              type="text"
              required
              value={examName}
              onChange={(e) => setExamName(e.target.value)}
              placeholder="Exam Name (e.g., CUET-UG)"
              className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm focus:border-blue-600 focus:outline-none"
            />
            <input
              type="text"
              value={examCategory}
              onChange={(e) => setExamCategory(e.target.value)}
              placeholder="Category (National / State)"
              className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm focus:border-blue-600 focus:outline-none"
            />
            <input
              type="text"
              required
              value={examEligibility}
              onChange={(e) => setExamEligibility(e.target.value)}
              placeholder="Eligibility summary"
              className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm focus:border-blue-600 focus:outline-none"
            />
            <input
              type="url"
              required
              value={examUrl}
              onChange={(e) => setExamUrl(e.target.value)}
              placeholder="Official Exam URL (https://...)"
              className="min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm focus:border-blue-600 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-purple-700 px-4 py-2 text-xs font-semibold text-white hover:bg-purple-800"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Save Exam Reference</span>
            </button>
          </form>

          {customExams.length > 0 && (
            <div className="mt-5 space-y-2 border-t border-slate-100 pt-4">
              <p className="text-xs font-semibold text-slate-600">Saved Exam References</p>
              {customExams.map((ex) => (
                <div
                  key={ex.id}
                  className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-xs"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{ex.name}</p>
                    <p className="text-slate-500">
                      {ex.category} · {ex.officialUrl}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      void saveOverrides(
                        customCareers,
                        customExams.filter((item) => item.id !== ex.id),
                        'Exam record removed.'
                      )
                    }
                    className="flex min-h-[36px] min-w-[36px] items-center justify-center text-rose-600 hover:bg-rose-50 rounded-lg"
                    aria-label={`Delete ${ex.name}`}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
