export interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

export interface SpeechRecognitionResultLike {
  isFinal: boolean;
  readonly [index: number]: SpeechRecognitionAlternativeLike;
}

export interface SpeechRecognitionEventLike {
  resultIndex: number;
  readonly results: ArrayLike<SpeechRecognitionResultLike>;
}

export interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

export interface SpeechRecognitionWindow extends Window {
  SpeechRecognition?: new () => SpeechRecognitionLike;
  webkitSpeechRecognition?: new () => SpeechRecognitionLike;
}

export interface SpeechRecognitionCallbacks {
  onStart: () => void;
  onTranscript: (text: string) => void;
  onError: (error: string) => void;
  onEnd: () => void;
}

export function createSpeechRecognition(
  browser: SpeechRecognitionWindow,
  language: string,
  callbacks: SpeechRecognitionCallbacks
): SpeechRecognitionLike | null {
  const Recognition = browser.SpeechRecognition || browser.webkitSpeechRecognition;
  if (!Recognition) return null;

  const recognition = new Recognition();
  recognition.lang = language;
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.onstart = callbacks.onStart;
  recognition.onresult = event => {
    const transcripts: string[] = [];
    for (let index = event.resultIndex; index < event.results.length; index += 1) {
      if (event.results[index].isFinal) transcripts.push(event.results[index][0].transcript);
    }
    const transcript = transcripts.join(" ");
    if (transcript.trim()) callbacks.onTranscript(transcript.trim());
  };
  recognition.onerror = event => callbacks.onError(event.error);
  recognition.onend = callbacks.onEnd;
  return recognition;
}
