// Feature 3A.1 — هوك التشغيل الصوتي (Text-to-Speech) باستخدام واجهة المتصفح Speech Synthesis
import { useState, useEffect, useRef, useCallback } from "react";

export interface SpeechOptions {
  lang?: string;
  rate?: number;
}

export interface UseSpeechReturn {
  speak: (text: string, options?: SpeechOptions) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  speaking: boolean;
  paused: boolean;
  rate: number;
  isSupported: boolean;
  voices: SpeechSynthesisVoice[];
  selectedVoice: SpeechSynthesisVoice | null;
  error: string | null;
  setRate: (rate: number) => void;
  setVoice: (voice: SpeechSynthesisVoice | null) => void;
  hasArabicVoice: boolean;
}

const ARABIC_LANGS = ["ar-EG", "ar-SA"];

export function pickVoice(
  voices: SpeechSynthesisVoice[],
  preferredLang: string
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const byLang = voices.filter((v) => v.lang === preferredLang);
  if (byLang.length) return byLang[0];
  const anyArabic = voices.filter((v) =>
    ARABIC_LANGS.some((l) => v.lang.startsWith(l))
  );
  if (anyArabic.length) return anyArabic[0];
  const arabicLike = voices.filter((v) => v.lang.startsWith("ar"));
  if (arabicLike.length) return arabicLike[0];
  return voices[0];
}

export function useSpeech(): UseSpeechReturn {
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [isSupported, setIsSupported] = useState(
    typeof window !== "undefined" && "speechSynthesis" in window
  );
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(
    null
  );
  const [rate, setRateState] = useState(1);
  const [error, setError] = useState<string | null>(null);

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const preferredLangRef = useRef<string>("ar-EG");

  const synth = isSupported ? (window.speechSynthesis as SpeechSynthesis) : null;

  const [hasArabicVoice, setHasArabicVoice] = useState(false);

  useEffect(() => {
    if (!synth) return;
    const updateVoices = () => {
      const v = synth.getVoices();
      setVoices(v);
      const arabic = v.filter((voice) => voice.lang.startsWith("ar"));
      setHasArabicVoice(arabic.length > 0);
      if (!selectedVoice) {
        setSelectedVoice(pickVoice(v, preferredLangRef.current));
      }
    };
    updateVoices();
    synth.onvoiceschanged = updateVoices;
    return () => {
      synth.onvoiceschanged = null;
    };
  }, [synth, selectedVoice]);

  // 3A.3: حفظ معدل التشغيل في localStorage (مفتاح غير حساس)
  useEffect(() => {
    if (!isSupported) return;
    const saved = localStorage.getItem("tts_rate");
    if (saved) {
      const n = Number(saved);
      if (!Number.isNaN(n)) setRateState(n);
    }
  }, [isSupported]);

  const speak = useCallback(
    (text: string, options: SpeechOptions = {}) => {
      if (!synth) {
        setError("التشغيل الصوتي غير مدعوم في هذا المتصفح.");
        return;
      }
      if (!hasArabicVoice) {
        setError(
          "لا يوجد صوت عربي متاح في هذا المتصفح. سيتم استخدام الصوت الافتراضي."
        );
      }
      stop();
      setError(null);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = options.lang || preferredLangRef.current;
      utterance.rate = options.rate ?? rate;
      utterance.voice =
        selectedVoice ||
        pickVoice(synth.getVoices(), options.lang || preferredLangRef.current);
      utterance.onstart = () => {
        setSpeaking(true);
        setPaused(false);
        setError(null);
      };
      utterance.onend = () => {
        setSpeaking(false);
        setPaused(false);
      };
      utterance.onerror = () => {
        setSpeaking(false);
        setPaused(false);
        setError(
          "تعذر تشغيل الرسالة الصوتية. تأكّد من تفعيل الصوت في المتصفح."
        );
      };
      utteranceRef.current = utterance;
      synth.speak(utterance);
    },
    [synth, rate, selectedVoice, hasArabicVoice]
  );

  const pause = useCallback(() => {
    if (!synth) return;
    synth.pause();
    setPaused(true);
  }, [synth]);

  const resume = useCallback(() => {
    if (!synth) return;
    synth.resume();
    setPaused(false);
  }, [synth]);

  const stop = useCallback(() => {
    if (!synth) return;
    synth.cancel();
    setSpeaking(false);
    setPaused(false);
    utteranceRef.current = null;
  }, [synth]);

  const setRate = useCallback((newRate: number) => {
    setRateState(newRate);
    if (isSupported) {
      try {
        localStorage.setItem("tts_rate", String(newRate));
      } catch {}
    }
  }, [isSupported]);

  const setVoice = useCallback((voice: SpeechSynthesisVoice | null) => {
    setSelectedVoice(voice);
  }, []);

  // 3A.1: الإلغاء عند فك التثبيت
  useEffect(() => {
    return () => {
      if (synth) synth.cancel();
    };
  }, [synth]);

  return {
    speak,
    pause,
    resume,
    stop,
    speaking,
    paused,
    rate,
    isSupported,
    voices,
    selectedVoice,
    error,
    setRate,
    setVoice,
    hasArabicVoice,
  };
}
