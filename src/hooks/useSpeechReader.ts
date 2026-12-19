import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { GlossaryTerm } from '../data/schema';

export type SpeechLangChoice = 'en' | 'kn' | 'both';
export type SpeechSegment = 'term' | 'definition' | 'example';
export type SpeechStatus = 'idle' | 'playing' | 'paused';

export interface SpeechQueueItem {
  termId: string;
  termIndex: number;
  term: GlossaryTerm;
  lang: 'en' | 'kn';
  segment: SpeechSegment;
  text: string;
}

export interface SpeechReaderSettings {
  langChoice: SpeechLangChoice;
  rate: number;
  includeDefinition: boolean;
  includeExample: boolean;
  preferredEnVoiceURI: string;
  preferredKnVoiceURI: string;
}

const DEFAULT_SETTINGS: SpeechReaderSettings = {
  langChoice: 'both',
  rate: 0.95,
  includeDefinition: true,
  includeExample: false,
  preferredEnVoiceURI: '',
  preferredKnVoiceURI: '',
};

const STORAGE_KEY = 'arthapatha_tts_settings_v1';

function loadSavedSettings(): SpeechReaderSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<SpeechReaderSettings>;
    return {
      langChoice:
        parsed.langChoice === 'en' || parsed.langChoice === 'kn' || parsed.langChoice === 'both'
          ? parsed.langChoice
          : DEFAULT_SETTINGS.langChoice,
      rate:
        typeof parsed.rate === 'number' && parsed.rate >= 0.5 && parsed.rate <= 2
          ? parsed.rate
          : DEFAULT_SETTINGS.rate,
      includeDefinition:
        typeof parsed.includeDefinition === 'boolean'
          ? parsed.includeDefinition
          : DEFAULT_SETTINGS.includeDefinition,
      includeExample:
        typeof parsed.includeExample === 'boolean'
          ? parsed.includeExample
          : DEFAULT_SETTINGS.includeExample,
      preferredEnVoiceURI:
        typeof parsed.preferredEnVoiceURI === 'string' ? parsed.preferredEnVoiceURI : '',
      preferredKnVoiceURI:
        typeof parsed.preferredKnVoiceURI === 'string' ? parsed.preferredKnVoiceURI : '',
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function buildQueueForTerm(
  term: GlossaryTerm,
  termIndex: number,
  settings: Pick<SpeechReaderSettings, 'langChoice' | 'includeDefinition' | 'includeExample'>
): SpeechQueueItem[] {
  const langs: ('en' | 'kn')[] =
    settings.langChoice === 'both' ? ['en', 'kn'] : [settings.langChoice];
  const items: SpeechQueueItem[] = [];

  for (const lang of langs) {
    items.push({
      termId: term.id,
      termIndex,
      term,
      lang,
      segment: 'term',
      text: term.term[lang],
    });
    if (settings.includeDefinition) {
      items.push({
        termId: term.id,
        termIndex,
        term,
        lang,
        segment: 'definition',
        text: term.definition[lang],
      });
    }
    if (settings.includeExample) {
      items.push({
        termId: term.id,
        termIndex,
        term,
        lang,
        segment: 'example',
        text: lang === 'kn' ? `ಉದಾಹರಣೆ: ${term.example.kn}` : `Example: ${term.example.en}`,
      });
    }
  }
  return items;
}

function pickBestVoice(
  voices: SpeechSynthesisVoice[],
  target: 'en' | 'kn',
  preferredURI: string
): SpeechSynthesisVoice | null {
  if (voices.length === 0) return null;
  if (preferredURI) {
    const exact = voices.find((v) => v.voiceURI === preferredURI);
    if (exact) return exact;
  }

  if (target === 'kn') {
    const knIn = voices.find((v) => v.lang.toLowerCase() === 'kn-in');
    if (knIn) return knIn;
    const knAny = voices.find((v) => v.lang.toLowerCase().startsWith('kn'));
    if (knAny) return knAny;
    const knName = voices.find((v) => v.name.toLowerCase().includes('kannada'));
    return knName ?? null;
  }

  const enIn = voices.find((v) => v.lang.toLowerCase() === 'en-in');
  if (enIn) return enIn;
  const enGb = voices.find((v) => v.lang.toLowerCase() === 'en-gb');
  if (enGb) return enGb;
  const enUs = voices.find((v) => v.lang.toLowerCase() === 'en-us');
  if (enUs) return enUs;
  const enAny = voices.find((v) => v.lang.toLowerCase().startsWith('en'));
  return enAny ?? null;
}

export function useSpeechReader() {
  const isSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined';

  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [settings, setSettings] = useState<SpeechReaderSettings>(loadSavedSettings);
  const [status, setStatus] = useState<SpeechStatus>('idle');
  const [activeTermId, setActiveTermId] = useState<string | null>(null);
  const [activeTerm, setActiveTerm] = useState<GlossaryTerm | null>(null);
  const [activeLang, setActiveLang] = useState<'en' | 'kn' | null>(null);
  const [activeSegment, setActiveSegment] = useState<SpeechSegment | null>(null);
  const [playlistMode, setPlaylistMode] = useState(false);
  const [playlistIndex, setPlaylistIndex] = useState(0);
  const [playlistTotal, setPlaylistTotal] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const runTokenRef = useRef(0);
  const queueRef = useRef<SpeechQueueItem[]>([]);
  const queuePosRef = useRef(0);
  const playlistTermsRef = useRef<GlossaryTerm[]>([]);
  const playlistModeRef = useRef(false);
  const settingsRef = useRef(settings);
  const voicesRef = useRef(voices);
  const pauseTimerRef = useRef<number | null>(null);

  settingsRef.current = settings;
  voicesRef.current = voices;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings]);

  useEffect(() => {
    if (!isSupported) return;
    const synth = window.speechSynthesis;
    const loadVoices = () => {
      const list = synth.getVoices();
      if (list.length > 0) {
        setVoices(list);
      }
    };
    loadVoices();
    synth.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      synth.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, [isSupported]);

  const englishVoices = useMemo(
    () => voices.filter((v) => v.lang.toLowerCase().startsWith('en')),
    [voices]
  );

  const kannadaVoices = useMemo(
    () =>
      voices.filter(
        (v) =>
          v.lang.toLowerCase().startsWith('kn') ||
          v.name.toLowerCase().includes('kannada')
      ),
    [voices]
  );

  const hasKannadaVoice = kannadaVoices.length > 0;

  const clearPendingTimer = useCallback(() => {
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
  }, []);

  const stop = useCallback(() => {
    runTokenRef.current += 1;
    clearPendingTimer();
    if (isSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors on some browsers
      }
    }
    queueRef.current = [];
    queuePosRef.current = 0;
    playlistModeRef.current = false;
    setPlaylistMode(false);
    setStatus('idle');
    setActiveTermId(null);
    setActiveTerm(null);
    setActiveLang(null);
    setActiveSegment(null);
    setErrorMessage(null);
  }, [clearPendingTimer, isSupported]);

  const speakCurrentQueueItem = useCallback(
    (token: number) => {
      if (!isSupported || token !== runTokenRef.current) return;
      const synth = window.speechSynthesis;
      const item = queueRef.current[queuePosRef.current];

      if (!item) {
        // Advance to next term if in playlist mode
        if (playlistModeRef.current) {
          const nextTermIdx =
            queueRef.current.length > 0
              ? queueRef.current[queueRef.current.length - 1].termIndex + 1
              : 0;
          const nextTerm = playlistTermsRef.current[nextTermIdx];
          if (nextTerm) {
            const nextQueue = buildQueueForTerm(nextTerm, nextTermIdx, settingsRef.current);
            queueRef.current = nextQueue;
            queuePosRef.current = 0;
            setPlaylistIndex(nextTermIdx);
            pauseTimerRef.current = window.setTimeout(() => {
              speakCurrentQueueItem(token);
            }, 320);
            return;
          }
        }
        stop();
        return;
      }

      setActiveTermId(item.termId);
      setActiveTerm(item.term);
      setActiveLang(item.lang);
      setActiveSegment(item.segment);
      setPlaylistIndex(item.termIndex);
      setStatus('playing');
      setErrorMessage(null);

      const utterance = new SpeechSynthesisUtterance(item.text);
      const langTag = item.lang === 'kn' ? 'kn-IN' : 'en-IN';
      utterance.lang = langTag;
      utterance.rate = settingsRef.current.rate;
      utterance.pitch = 1;

      const selectedVoice = pickBestVoice(
        voicesRef.current,
        item.lang,
        item.lang === 'kn'
          ? settingsRef.current.preferredKnVoiceURI
          : settingsRef.current.preferredEnVoiceURI
      );

      if (selectedVoice) {
        utterance.voice = selectedVoice;
        utterance.lang = selectedVoice.lang || langTag;
      }

      utterance.onend = () => {
        if (token !== runTokenRef.current) return;
        queuePosRef.current += 1;
        const nextItem = queueRef.current[queuePosRef.current];
        const delayMs = nextItem
          ? nextItem.lang !== item.lang
            ? 340
            : 180
          : 260;
        pauseTimerRef.current = window.setTimeout(() => {
          speakCurrentQueueItem(token);
        }, delayMs);
      };

      utterance.onerror = (event) => {
        if (token !== runTokenRef.current) return;
        if (event.error === 'canceled' || event.error === 'interrupted') {
          return;
        }
        if (item.lang === 'kn' && !pickBestVoice(voicesRef.current, 'kn', settingsRef.current.preferredKnVoiceURI)) {
          setErrorMessage(
            'Kannada voice unavailable on this device. Install a Kannada system/browser voice to hear Kannada audio clearly.'
          );
        } else {
          setErrorMessage('Audio playback could not complete for this term.');
        }
        queuePosRef.current += 1;
        pauseTimerRef.current = window.setTimeout(() => {
          speakCurrentQueueItem(token);
        }, 200);
      };

      try {
        synth.speak(utterance);
      } catch {
        setErrorMessage('Speech synthesis failed to start in this browser.');
        stop();
      }
    },
    [isSupported, stop]
  );

  const speakTerm = useCallback(
    (term: GlossaryTerm, overrideLang?: SpeechLangChoice, termIndex = 0) => {
      if (!isSupported) {
        setErrorMessage('Your browser does not support Speech Synthesis.');
        return;
      }
      const token = ++runTokenRef.current;
      clearPendingTimer();
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }

      const effective = {
        langChoice: overrideLang ?? settingsRef.current.langChoice,
        includeDefinition: settingsRef.current.includeDefinition,
        includeExample: settingsRef.current.includeExample,
      };

      const queue = buildQueueForTerm(term, termIndex, effective);
      queueRef.current = queue;
      queuePosRef.current = 0;
      playlistModeRef.current = false;
      playlistTermsRef.current = [term];
      setPlaylistMode(false);
      setPlaylistTotal(1);
      setPlaylistIndex(0);

      // Brief delay after cancel helps Chromium reliably fire new utterances
      pauseTimerRef.current = window.setTimeout(() => {
        speakCurrentQueueItem(token);
      }, 40);
    },
    [clearPendingTimer, isSupported, speakCurrentQueueItem]
  );

  const playList = useCallback(
    (terms: GlossaryTerm[], startIndex = 0) => {
      if (!isSupported) {
        setErrorMessage('Your browser does not support Speech Synthesis.');
        return;
      }
      if (terms.length === 0) return;
      const safeIndex = Math.max(0, Math.min(startIndex, terms.length - 1));
      const token = ++runTokenRef.current;
      clearPendingTimer();
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }

      playlistTermsRef.current = terms;
      playlistModeRef.current = true;
      setPlaylistMode(true);
      setPlaylistTotal(terms.length);
      setPlaylistIndex(safeIndex);

      const queue = buildQueueForTerm(terms[safeIndex], safeIndex, settingsRef.current);
      queueRef.current = queue;
      queuePosRef.current = 0;

      pauseTimerRef.current = window.setTimeout(() => {
        speakCurrentQueueItem(token);
      }, 40);
    },
    [clearPendingTimer, isSupported, speakCurrentQueueItem]
  );

  const togglePause = useCallback(() => {
    if (!isSupported) return;
    const synth = window.speechSynthesis;
    if (status === 'playing') {
      try {
        synth.pause();
      } catch {
        // Fallback: stop if pause unsupported
      }
      setStatus('paused');
    } else if (status === 'paused') {
      try {
        synth.resume();
      } catch {
        // Restart current item if resume fails
        speakCurrentQueueItem(runTokenRef.current);
      }
      setStatus('playing');
    }
  }, [isSupported, speakCurrentQueueItem, status]);

  const jumpToOffset = useCallback(
    (delta: number) => {
      if (!playlistModeRef.current || playlistTermsRef.current.length === 0) return;
      const currentIdx = queueRef.current[0]?.termIndex ?? 0;
      const nextIdx = currentIdx + delta;
      if (nextIdx < 0 || nextIdx >= playlistTermsRef.current.length) return;
      playList(playlistTermsRef.current, nextIdx);
    },
    [playList]
  );

  const updateSettings = useCallback((patch: Partial<SpeechReaderSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  useEffect(() => {
    return () => {
      runTokenRef.current += 1;
      clearPendingTimer();
      if (isSupported) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }
    };
  }, [clearPendingTimer, isSupported]);

  return {
    isSupported,
    voices,
    englishVoices,
    kannadaVoices,
    hasKannadaVoice,
    settings,
    updateSettings,
    status,
    activeTermId,
    activeTerm,
    activeLang,
    activeSegment,
    playlistMode,
    playlistIndex,
    playlistTotal,
    errorMessage,
    speakTerm,
    playList,
    togglePause,
    stop,
    jumpNext: () => jumpToOffset(1),
    jumpPrev: () => jumpToOffset(-1),
  };
}
