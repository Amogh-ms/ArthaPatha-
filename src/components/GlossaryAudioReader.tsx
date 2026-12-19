import React, { useState } from 'react';
import {
  AlertCircle,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Square,
  Volume2,
} from 'lucide-react';
import type { GlossaryTerm } from '../data/schema';
import type {
  SpeechLangChoice,
  SpeechReaderSettings,
  SpeechSegment,
  SpeechStatus,
} from '../hooks/useSpeechReader';
import { useLanguage } from '../utils/i18n';

interface GlossaryAudioReaderProps {
  terms: GlossaryTerm[];
  isSupported: boolean;
  englishVoices: SpeechSynthesisVoice[];
  kannadaVoices: SpeechSynthesisVoice[];
  hasKannadaVoice: boolean;
  settings: SpeechReaderSettings;
  onUpdateSettings: (patch: Partial<SpeechReaderSettings>) => void;
  status: SpeechStatus;
  activeTerm: GlossaryTerm | null;
  activeLang: 'en' | 'kn' | null;
  activeSegment: SpeechSegment | null;
  playlistMode: boolean;
  playlistIndex: number;
  playlistTotal: number;
  errorMessage: string | null;
  onPlayList: (terms: GlossaryTerm[], startIndex?: number) => void;
  onTogglePause: () => void;
  onStop: () => void;
  onJumpPrev: () => void;
  onJumpNext: () => void;
}

const RATE_OPTIONS = [0.75, 0.95, 1.0, 1.15, 1.3];

const SEGMENT_LABEL: Record<SpeechSegment, { en: string; kn: string }> = {
  term: { en: 'Term', kn: 'ಪದ' },
  definition: { en: 'Definition', kn: 'ವ್ಯಾಖ್ಯಾನ' },
  example: { en: 'Example', kn: 'ಉದಾಹರಣೆ' },
};

export const GlossaryAudioReader: React.FC<GlossaryAudioReaderProps> = ({
  terms,
  isSupported,
  englishVoices,
  kannadaVoices,
  hasKannadaVoice,
  settings,
  onUpdateSettings,
  status,
  activeTerm,
  activeLang,
  activeSegment,
  playlistMode,
  playlistIndex,
  playlistTotal,
  errorMessage,
  onPlayList,
  onTogglePause,
  onStop,
  onJumpPrev,
  onJumpNext,
}) => {
  const { lang } = useLanguage();
  const [showSettings, setShowSettings] = useState(false);

  const isActive = status !== 'idle';
  const showKannadaNotice =
    isSupported &&
    !hasKannadaVoice &&
    (settings.langChoice === 'kn' || settings.langChoice === 'both');

  return (
    <section
      aria-label="Glossary audio reader"
      className="bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl overflow-hidden"
    >
      {/* Main Control Row */}
      <div className="px-4 py-3.5 sm:px-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 bg-[#F2F7FD]/70 dark:bg-[#17233A]/70">
        {/* Left: Brand & Playback */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 min-w-0 pr-1">
            <div className="w-8 h-8 rounded-lg bg-[#0F5132]/10 dark:bg-emerald-500/15 border border-[#0F5132]/20 dark:border-emerald-400/25 flex items-center justify-center shrink-0">
              <Volume2
                className={`w-4 h-4 text-[#0F5132] dark:text-emerald-400 ${
                  status === 'playing' ? 'animate-pulse' : ''
                }`}
                aria-hidden="true"
              />
            </div>
            <div className="leading-tight">
              <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                {lang === 'kn' ? 'ಆಡಿಯೋ ವಾಚಕ' : 'Audio Reader'}
              </div>
              <div
                lang="kn"
                className="text-[11px] text-slate-500 dark:text-slate-400 leading-[1.4]"
              >
                {lang === 'kn'
                  ? 'ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಉಚ್ಚಾರಣೆ'
                  : 'Listen in EN & ಕನ್ನಡ'}
              </div>
            </div>
          </div>

          {!isSupported ? (
            <div className="text-xs text-[#991B1B] dark:text-rose-400 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Browser speech synthesis is unavailable here.</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              {!isActive ? (
                <button
                  type="button"
                  disabled={terms.length === 0}
                  onClick={() => onPlayList(terms, 0)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-medium bg-[#0F5132] hover:bg-[#0B3D26] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>
                    {lang === 'kn'
                      ? `ಎಲ್ಲಾ ಓದಿ (${terms.length})`
                      : `Read List (${terms.length})`}
                  </span>
                </button>
              ) : (
                <>
                  {playlistMode && (
                    <button
                      type="button"
                      onClick={onJumpPrev}
                      disabled={playlistIndex <= 0}
                      aria-label="Previous term"
                      title="Previous term"
                      className="p-1.5 rounded-md bg-white dark:bg-[#0B1220] border border-[#BFD4E8] dark:border-[#2E4263] text-slate-700 dark:text-slate-200 hover:bg-[#DCE9F5] dark:hover:bg-[#243552] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <SkipBack className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onTogglePause}
                    aria-label={status === 'playing' ? 'Pause audio' : 'Resume audio'}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#0F5132] hover:bg-[#0B3D26] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white cursor-pointer transition-colors"
                  >
                    {status === 'playing' ? (
                      <>
                        <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span>{lang === 'kn' ? 'ವಿರಾಮ' : 'Pause'}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span>{lang === 'kn' ? 'ಮುಂದುವರಿಸಿ' : 'Resume'}</span>
                      </>
                    )}
                  </button>
                  {playlistMode && (
                    <button
                      type="button"
                      onClick={onJumpNext}
                      disabled={playlistIndex >= playlistTotal - 1}
                      aria-label="Next term"
                      title="Next term"
                      className="p-1.5 rounded-md bg-white dark:bg-[#0B1220] border border-[#BFD4E8] dark:border-[#2E4263] text-slate-700 dark:text-slate-200 hover:bg-[#DCE9F5] dark:hover:bg-[#243552] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onStop}
                    aria-label="Stop reading"
                    title="Stop"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium bg-white dark:bg-[#0B1220] border border-[#BFD4E8] dark:border-[#2E4263] text-slate-700 dark:text-slate-200 hover:text-[#991B1B] dark:hover:text-rose-400 hover:border-[#991B1B]/40 cursor-pointer transition-colors"
                  >
                    <Square className="w-3 h-3 fill-current" aria-hidden="true" />
                    <span>{lang === 'kn' ? 'ನಿಲ್ಲಿಸಿ' : 'Stop'}</span>
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Right: Language Mode, Speed, Settings */}
        {isSupported && (
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Speech language switch */}
            <div
              role="group"
              aria-label="Speech language"
              className="inline-flex items-center p-0.5 bg-[#DCE9F5] dark:bg-[#0B1220] rounded-md border border-[#CFE0F0] dark:border-[#243552]"
            >
              {(
                [
                  ['en', 'EN'],
                  ['kn', 'ಕನ್ನಡ'],
                  ['both', 'EN → KN'],
                ] as [SpeechLangChoice, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => onUpdateSettings({ langChoice: key })}
                  lang={key === 'kn' ? 'kn' : 'en'}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    settings.langChoice === key
                      ? 'bg-white dark:bg-[#17233A] text-[#0F5132] dark:text-emerald-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Speed selector */}
            <label className="inline-flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-300">
              <span className="sr-only">Playback speed</span>
              <select
                value={settings.rate}
                onChange={(e) => onUpdateSettings({ rate: Number(e.target.value) })}
                aria-label="Playback speed"
                className="px-2 py-1 text-[11px] font-mono tabular-nums bg-white dark:bg-[#0B1220] border border-[#BFD4E8] dark:border-[#2E4263] rounded-md text-slate-800 dark:text-slate-100 focus:border-[#0F5132] dark:focus:border-emerald-400 focus:outline-none cursor-pointer"
              >
                {RATE_OPTIONS.map((r) => (
                  <option key={r} value={r}>
                    {r.toFixed(r === 1 ? 0 : r === 0.95 ? 2 : r === 0.75 || r === 1.15 ? 2 : 1)}×
                  </option>
                ))}
              </select>
            </label>

            {/* Voice & Options drawer toggle */}
            <button
              type="button"
              onClick={() => setShowSettings((prev) => !prev)}
              aria-expanded={showSettings}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors cursor-pointer ${
                showSettings
                  ? 'bg-white dark:bg-[#0B1220] border-[#0F5132] dark:border-emerald-500 text-[#0F5132] dark:text-emerald-400'
                  : 'bg-white dark:bg-[#0B1220] border-[#BFD4E8] dark:border-[#2E4263] text-slate-700 dark:text-slate-200 hover:border-[#8AB4D8] dark:hover:border-slate-500'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'kn' ? 'ಧ್ವನಿ' : 'Voices'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Live Now-Playing Strip */}
      {isActive && activeTerm && (
        <div
          aria-live="polite"
          className="px-4 py-2.5 sm:px-5 border-t border-[#CFE0F0] dark:border-[#243552] bg-emerald-50/70 dark:bg-emerald-950/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
        >
          <div className="min-w-0 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <span className="text-[11px] font-semibold text-[#0F5132] dark:text-emerald-400 tabular-nums">
              {status === 'paused'
                ? lang === 'kn'
                  ? 'ವಿರಾಮಗೊಂಡಿದೆ'
                  : 'Paused'
                : lang === 'kn'
                ? 'ಓದಲಾಗುತ್ತಿದೆ'
                : 'Reading'}
              {activeLang ? ` · ${activeLang === 'kn' ? 'ಕನ್ನಡ' : 'EN'}` : ''}
              {activeSegment ? ` · ${lang === 'kn' ? SEGMENT_LABEL[activeSegment].kn : SEGMENT_LABEL[activeSegment].en}` : ''}
            </span>
            <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              {activeTerm.term.en}
            </span>
            <span
              lang="kn"
              className="text-xs text-[#0F5132] dark:text-emerald-400 leading-[1.6]"
            >
              {activeTerm.term.kn}
            </span>
          </div>
          {playlistMode && (
            <div className="text-[11px] font-mono tabular-nums text-slate-600 dark:text-slate-300 shrink-0">
              {playlistIndex + 1} / {playlistTotal}
            </div>
          )}
        </div>
      )}

      {/* Expandable Voice & Content Settings */}
      {isSupported && showSettings && (
        <div className="px-4 py-3.5 sm:px-5 border-t border-[#CFE0F0] dark:border-[#243552] bg-white dark:bg-[#111A2E] space-y-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-700 dark:text-slate-200">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.includeDefinition}
                onChange={(e) =>
                  onUpdateSettings({ includeDefinition: e.target.checked })
                }
                className="accent-[#0F5132] w-3.5 h-3.5 cursor-pointer"
              />
              <span>
                {lang === 'kn' ? 'ವ್ಯಾಖ್ಯಾನ ಓದಿ' : 'Read definitions'}
              </span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.includeExample}
                onChange={(e) =>
                  onUpdateSettings({ includeExample: e.target.checked })
                }
                className="accent-[#0F5132] w-3.5 h-3.5 cursor-pointer"
              />
              <span>
                {lang === 'kn' ? 'ಉದಾಹರಣೆ ಸೇರಿಸಿ' : 'Include examples'}
              </span>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <label className="block space-y-1">
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                English voice ({englishVoices.length} detected)
              </span>
              <select
                value={settings.preferredEnVoiceURI}
                onChange={(e) =>
                  onUpdateSettings({ preferredEnVoiceURI: e.target.value })
                }
                className="w-full px-2.5 py-1.5 text-xs bg-[#F2F7FD] dark:bg-[#0B1220] border border-[#BFD4E8] dark:border-[#2E4263] rounded-md text-slate-800 dark:text-slate-100 focus:border-[#0F5132] dark:focus:border-emerald-400 focus:outline-none"
              >
                <option value="">Auto (prefers en-IN)</option>
                {englishVoices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Kannada voice / ಕನ್ನಡ ಧ್ವನಿ ({kannadaVoices.length} detected)
              </span>
              <select
                value={settings.preferredKnVoiceURI}
                onChange={(e) =>
                  onUpdateSettings({ preferredKnVoiceURI: e.target.value })
                }
                className="w-full px-2.5 py-1.5 text-xs bg-[#F2F7FD] dark:bg-[#0B1220] border border-[#BFD4E8] dark:border-[#2E4263] rounded-md text-slate-800 dark:text-slate-100 focus:border-[#0F5132] dark:focus:border-emerald-400 focus:outline-none"
              >
                <option value="">
                  {hasKannadaVoice ? 'Auto (prefers kn-IN)' : 'No local kn-IN voice found'}
                </option>
                {kannadaVoices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      )}

      {/* Honest Kannada Voice Availability Notice or Playback Error */}
      {(showKannadaNotice || errorMessage) && (
        <div className="px-4 py-2 sm:px-5 border-t border-[#CFE0F0] dark:border-[#243552] bg-amber-50/80 dark:bg-amber-950/25 flex items-start gap-2 text-[11px] text-amber-900 dark:text-amber-200 leading-relaxed">
          <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            {errorMessage ? (
              <span>{errorMessage}</span>
            ) : (
              <span>
                No Kannada (<code className="font-mono">kn-IN</code>) speech voice was reported by your browser. English audio works normally; for natural Kannada playback, install a Kannada voice in your OS/browser settings or open in Chrome/Edge.
              </span>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
