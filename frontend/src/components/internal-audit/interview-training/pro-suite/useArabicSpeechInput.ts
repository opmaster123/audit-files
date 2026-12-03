// frontend/src/components/internal-audit/interview-training/pro-suite/useArabicSpeechInput.ts
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

interface BrowserSpeechRecognitionAlternative {
  transcript: string;
}

interface BrowserSpeechRecognitionResult {
  isFinal: boolean;
  length: number;
  [index: number]: BrowserSpeechRecognitionAlternative;
}

interface BrowserSpeechRecognitionResultList {
  length: number;
  [index: number]: BrowserSpeechRecognitionResult;
}

interface BrowserSpeechRecognitionEvent {
  resultIndex: number;
  results: BrowserSpeechRecognitionResultList;
}

interface BrowserSpeechRecognitionErrorEvent {
  error: string;
}

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((ev: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((ev: BrowserSpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => BrowserSpeechRecognition;

interface WindowWithSpeech extends Window {
  SpeechRecognition?: SpeechRecognitionConstructor;
  webkitSpeechRecognition?: SpeechRecognitionConstructor;
}

export function useArabicSpeechInput(onFinalTranscript: (spokenText: string) => void) {
  const [isListening, setIsListening] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const callbackRef = useRef(onFinalTranscript);

  useEffect(() => {
    callbackRef.current = onFinalTranscript;
  }, [onFinalTranscript]);

  const getSpeechConstructor = (): SpeechRecognitionConstructor | null => {
    if (typeof window === "undefined") return null;
    const w = window as WindowWithSpeech;
    return w.SpeechRecognition || w.webkitSpeechRecognition || null;
  };

  const isSupported = typeof window !== "undefined" && Boolean(getSpeechConstructor());

  const stopListening = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore already stopped
      }
      recognitionRef.current = null;
    }
    setIsListening(false);
  }, []);

  const startListening = useCallback(() => {
    const Ctor = getSpeechConstructor();
    if (!Ctor) {
      toast.info(
        "المتصفح الحالي لا يدعم الإملاء الصوتي المباشر؛ يمكنك الكتابة مباشرة أو استخدام متصفح Chrome/Edge."
      );
      return;
    }

    stopListening();

    try {
      const rec = new Ctor();
      rec.lang = "ar-SA";
      rec.continuous = true;
      rec.interimResults = false;

      rec.onresult = (event: BrowserSpeechRecognitionEvent) => {
        let transcriptChunk = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          if (res.isFinal && res[0]?.transcript) {
            transcriptChunk += `${res[0].transcript.trim()} `;
          }
        }
        const cleaned = transcriptChunk.trim();
        if (cleaned) {
          callbackRef.current(cleaned);
        }
      };

      rec.onerror = (ev: BrowserSpeechRecognitionErrorEvent) => {
        if (ev.error === "not-allowed" || ev.error === "service-not-allowed") {
          toast.error("يرجى السماح بالوصول إلى الميكروفون من إعدادات المتصفح.");
        } else if (ev.error !== "aborted") {
          toast.warning("تعذر التقاط الصوت بوضوح، تأكد من الميكروفون وأعد المحاولة.");
        }
        stopListening();
      };

      rec.onend = () => {
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        recognitionRef.current = null;
        setIsListening(false);
      };

      recognitionRef.current = rec;
      setElapsedSeconds(0);
      setIsListening(true);
      timerRef.current = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
      rec.start();
    } catch {
      toast.error("تعذر تشغيل الإملاء الصوتي عبر الميكروفون.");
      stopListening();
    }
  }, [stopListening]);

  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  }, [isListening, startListening, stopListening]);

  useEffect(() => {
    return () => {
      stopListening();
    };
  }, [stopListening]);

  return {
    isSupported,
    isListening,
    elapsedSeconds,
    startListening,
    stopListening,
    toggleListening,
  };
}
