import {useEffect, useRef, useState} from 'react';
import {AlertCircle, Bot, Compass, RotateCcw, Send, User} from 'lucide-react';
import {UI_TRANSLATIONS} from '../data/translations';
import {apiUrl} from '../lib/apiConfig';
import {buildOfflineMentorReply} from '../lib/offlineMentor';
import {CareerRoadmap, Language} from '../types/career';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  sourceMode?: 'gemini' | 'offline';
}

interface MentorViewProps {
  language: Language;
  careers: CareerRoadmap[];
}

const MENTOR_IMG = '/src/assets/images/mentor_ai_illustration_1796531809515.jpg';

export function MentorView({language, careers}: MentorViewProps) {
  const t = UI_TRANSLATIONS[language];
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const [geminiAvailable, setGeminiAvailable] = useState<boolean | null>(null);
  const [imgError, setImgError] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetch(apiUrl('/api/health'))
      .then((res) => res.json())
      .then((data: {geminiConfigured?: boolean}) => {
        setGeminiAvailable(Boolean(data.geminiConfigured));
      })
      .catch(() => {
        setGeminiAvailable(false);
      });
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({behavior: 'smooth'});
  }, [messages, loading]);

  const sendPrompt = async (promptText: string, forceOffline = false) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    setErrorMsg(null);
    setLastFailedPrompt(null);

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = forceOffline ? messages : [...messages, userMsg];
    if (!forceOffline) {
      setMessages(nextMessages);
      setInput('');
    }

    if (forceOffline || geminiAvailable === false) {
      const offlineText = buildOfflineMentorReply(trimmed, language, careers);
      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          text: offlineText,
          sourceMode: 'offline',
        },
      ]);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(apiUrl('/api/mentor'), {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          message: trimmed,
          language,
          history: messages.slice(-6).map((m) => ({role: m.role, text: m.text})),
        }),
      });

      const data = (await res.json()) as {
        mode?: string;
        geminiAvailable?: boolean;
        reply?: string;
        error?: string;
      };

      if (data.mode === 'offline-guide-required') {
        setGeminiAvailable(false);
        const offlineText = buildOfflineMentorReply(trimmed, language, careers);
        setMessages((prev) => [
          ...prev,
          {
            id: `m-${Date.now()}`,
            role: 'model',
            text: offlineText,
            sourceMode: 'offline',
          },
        ]);
        return;
      }

      if (!res.ok || !data.reply) {
        setErrorMsg(data.error || 'Unable to connect to live AI mentor right now.');
        setLastFailedPrompt(trimmed);
        return;
      }

      setGeminiAvailable(true);
      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          text: data.reply as string,
          sourceMode: 'gemini',
        },
      ]);
    } catch {
      setErrorMsg('Network error reaching AI mentor service.');
      setLastFailedPrompt(trimmed);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
            {!imgError ? (
              <img
                src={MENTOR_IMG}
                alt="Career Compass Mentor"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-blue-700">
                <Compass className="h-8 w-8" aria-hidden="true" />
              </div>
            )}
          </div>
          <div>
            <p className="text-xs font-semibold text-purple-700">
              {geminiAvailable ? t.mentor.modeGemini : t.mentor.modeOffline}
            </p>
            <h1 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
              {t.sectionTitles.mentorTitle}
            </h1>
            <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
              {t.sectionTitles.mentorSubtitle}
            </p>
          </div>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setMessages([]);
              setErrorMsg(null);
              setLastFailedPrompt(null);
            }}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 self-start rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:self-center"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.mentor.clearChat}</span>
          </button>
        )}
      </section>

      {/* Accuracy Notice */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs leading-relaxed text-blue-950">
        {t.mentor.accuracyNotice}
      </div>

      {/* Chat Area */}
      <section className="flex min-h-[420px] flex-col justify-between rounded-3xl border border-slate-200 bg-white">
        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
          {messages.length === 0 ? (
            <div className="py-4">
              <p className="mb-3 text-xs font-semibold text-slate-500">
                {t.mentor.suggestedLabel}
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {t.mentor.suggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => void sendPrompt(suggestion)}
                    className="min-h-[48px] rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-xs font-medium text-slate-800 transition-colors hover:border-blue-300 hover:bg-blue-50/50 sm:text-sm"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.role === 'model' && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 to-purple-700 text-white">
                    <Bot className="h-4 w-4" aria-hidden="true" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line sm:max-w-[75%] ${
                    msg.role === 'user'
                      ? 'bg-blue-700 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-800'
                  }`}
                >
                  {msg.text}
                  {msg.role === 'model' && msg.sourceMode && (
                    <p className="mt-2 border-t border-slate-200/80 pt-1.5 text-[11px] font-medium text-slate-500">
                      {msg.sourceMode === 'gemini' ? t.mentor.modeGemini : t.mentor.modeOffline}
                    </p>
                  )}
                </div>

                {msg.role === 'user' && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-200 text-slate-700">
                    <User className="h-4 w-4" aria-hidden="true" />
                  </div>
                )}
              </div>
            ))
          )}

          {loading && (
            <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </div>
              <span>{t.mentor.thinking}</span>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-900">
              <div className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
                <div className="space-y-2">
                  <p className="font-medium">{errorMsg}</p>
                  {lastFailedPrompt && (
                    <button
                      type="button"
                      onClick={() => void sendPrompt(lastFailedPrompt, true)}
                      className="inline-flex min-h-[36px] items-center rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-blue-700 shadow-xs hover:bg-blue-50"
                    >
                      {t.mentor.modeOffline}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          <div ref={endRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendPrompt(input);
          }}
          className="border-t border-slate-200 p-3 sm:p-4"
        >
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.mentor.askPlaceholder}
              aria-label={t.mentor.askPlaceholder}
              className="min-h-[44px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-700 to-purple-700 px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95 disabled:opacity-50"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{t.mentor.send}</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
