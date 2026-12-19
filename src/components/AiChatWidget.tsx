import React, { useEffect, useRef, useState } from 'react';
import { Loader2, MessageSquare, Send, ShieldCheck, Trash2, X } from 'lucide-react';
import { useLanguage } from '../utils/i18n';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const STARTER_PROMPTS: { en: string; kn: string }[] = [
  {
    en: 'What is the difference between a Demat and Trading account?',
    kn: 'ಡಿಮ್ಯಾಟ್ ಮತ್ತು ಟ್ರೇಡಿಂಗ್ ಖಾತೆಯ ನಡುವಿನ ವ್ಯತ್ಯಾಸವೇನು?',
  },
  {
    en: 'How does SIP Step-Up help with annual salary raises?',
    kn: 'ವಾರ್ಷಿಕ SIP ಹೆಚ್ಚಳವು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?',
  },
  {
    en: 'Explain Nifty 50 free-float calculation simply.',
    kn: 'ನಿಫ್ಟಿ 50 ಫ್ರೀ-ಫ್ಲೋಟ್ ಲೆಕ್ಕಾಚಾರವನ್ನು ಸರಳವಾಗಿ ವಿವರಿಸಿ.',
  },
  {
    en: 'What is T+1 settlement and STT in India?',
    kn: 'ಭಾರತದಲ್ಲಿ T+1 ಸೆಟಲ್‌ಮೆಂಟ್ ಮತ್ತು STT ಎಂದರೇನು?',
  },
];

export const AiChatWidget: React.FC = () => {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [open, messages, loading]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = {
      id: `${Date.now()}-u`,
      role: 'user',
      text,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setError(null);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lang,
          messages: nextHistory.slice(-16).map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok) {
        setError(data.error || 'Could not reach the AI Tutor. Please try again.');
        return;
      }

      if (!data.reply || typeof data.reply !== 'string') {
        setError('The tutor returned an empty response. Please try again.');
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-a`,
          role: 'assistant',
          text: data.reply!.trim(),
        },
      ]);
    } catch {
      setError('Network error while connecting to the AI Tutor.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleClear = () => {
    setMessages([]);
    setError(null);
  };

  const launcherLabel = lang === 'kn' ? 'AI ಶಿಕ್ಷಕ' : 'AI Tutor';

  return (
    <>
      {/* Floating Launcher Button */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open ArthaPatha AI Tutor chat"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0F5132] hover:bg-[#0B3E26] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-semibold shadow-lg border border-white/20 dark:border-emerald-400/30 transition-colors cursor-pointer print:hidden"
        >
          <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span lang={lang === 'kn' ? 'kn' : 'en'}>{launcherLabel}</span>
        </button>
      )}

      {/* Expandable Chat Drawer */}
      {open && (
        <aside
          role="dialog"
          aria-label="ArthaPatha AI Tutor"
          className="fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[400px] h-[min(560px,calc(100vh-5rem))] flex flex-col bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-2xl shadow-2xl overflow-hidden print:hidden"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-[#F2F7FD] dark:bg-[#17233A] border-b border-[#CFE0F0] dark:border-[#243552] flex items-center justify-between gap-2 shrink-0">
            <div className="min-w-0">
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-[#0F5132] dark:text-emerald-400 shrink-0" aria-hidden="true" />
                <span>ArthaPatha AI Tutor</span>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                <ShieldCheck className="w-3 h-3 text-[#0F5132] dark:text-emerald-400 shrink-0" aria-hidden="true" />
                <span>Educational only · No stock tips</span>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  title="Clear chat"
                  aria-label="Clear conversation"
                  className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-md hover:bg-[#DCE9F5] dark:hover:bg-[#243552] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI Tutor chat"
                className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-md hover:bg-[#DCE9F5] dark:hover:bg-[#243552] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#EBF4FC]/45 dark:bg-[#0B1220]/70">
            {messages.length === 0 ? (
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] text-xs text-slate-700 dark:text-slate-200 space-y-1.5">
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    {lang === 'kn'
                      ? 'ನಮಸ್ಕಾರ! ಭಾರತೀಯ ಷೇರು ಮಾರುಕಟ್ಟೆ ಕುರಿತು ಕೇಳಿ.'
                      : 'Ask any beginner question about the Indian share market.'}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {lang === 'kn'
                      ? 'ಡಿಮ್ಯಾಟ್, SIP, ನಿಫ್ಟಿ 50, ಶುಲ್ಕಗಳು ಮತ್ತು ಅಪಾಯ ನಿರ್ವಹಣೆಯನ್ನು ನಾನು ಸರಳವಾಗಿ ವಿವರಿಸುತ್ತೇನೆ. ನಾನು ಷೇರು ಸಲಹೆ ನೀಡುವುದಿಲ್ಲ.'
                      : 'I explain Demat accounts, SIPs, Nifty 50/Sensex, Indian charges, and risk concepts in English or Kannada. I never give buy/sell tips or target prices.'}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {lang === 'kn' ? 'ಉದಾಹರಣೆ ಪ್ರಶ್ನೆಗಳು' : 'Try asking'}
                  </div>
                  <div className="space-y-1.5">
                    {STARTER_PROMPTS.map((p) => {
                      const promptText = lang === 'kn' ? p.kn : p.en;
                      return (
                        <button
                          key={p.en}
                          type="button"
                          onClick={() => void sendMessage(promptText)}
                          lang={lang === 'kn' ? 'kn' : 'en'}
                          className={`w-full text-left px-3 py-2 text-xs rounded-lg bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] text-slate-700 dark:text-slate-200 hover:border-[#0F5132] dark:hover:border-emerald-400 hover:text-[#0F5132] dark:hover:text-emerald-300 transition-colors cursor-pointer ${
                            lang === 'kn' ? 'leading-[1.8]' : ''
                          }`}
                        >
                          {promptText}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <>
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[88%] px-3.5 py-2.5 rounded-xl text-xs whitespace-pre-wrap break-words ${
                        lang === 'kn' ? 'leading-[1.8]' : 'leading-relaxed'
                      } ${
                        msg.role === 'user'
                          ? 'bg-[#0F5132] dark:bg-emerald-600 text-white'
                          : 'bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] text-slate-800 dark:text-slate-100'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex justify-start">
                    <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] text-xs text-slate-600 dark:text-slate-300">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0F5132] dark:text-emerald-400" aria-hidden="true" />
                      <span>{lang === 'kn' ? 'ಯೋಚಿಸುತ್ತಿದೆ…' : 'Thinking…'}</span>
                    </div>
                  </div>
                )}
              </>
            )}

            {error && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-red-50 dark:bg-rose-950/40 border border-red-200 dark:border-rose-800/60 text-xs text-[#991B1B] dark:text-rose-300"
              >
                {error}
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white dark:bg-[#111A2E] border-t border-[#CFE0F0] dark:border-[#243552] shrink-0"
          >
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    void sendMessage(input);
                  }
                }}
                placeholder={
                  lang === 'kn'
                    ? 'ಷೇರು ಮಾರುಕಟ್ಟೆ ಪ್ರಶ್ನೆ ಕೇಳಿ…'
                    : 'Ask about Demat, SIP, Nifty, taxes…'
                }
                aria-label="Ask AI Tutor"
                className="flex-1 resize-none max-h-24 px-3 py-2 text-xs bg-[#F2F7FD] dark:bg-[#0B1220] border border-[#BFD4E8] dark:border-[#2E4263] rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#0F5132] dark:focus:border-emerald-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="p-2 rounded-lg bg-[#0F5132] hover:bg-[#0B3E26] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-1.5 text-[10px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
              <span>Matches reading mode: {lang === 'kn' ? 'ಕನ್ನಡ' : lang === 'both' ? 'EN + ಕನ್ನಡ' : 'English'}</span>
              <span>Enter to send</span>
            </div>
          </form>
        </aside>
      )}
    </>
  );
};
