import assert from "node:assert/strict";
import test from "node:test";
import {
  createSpeechRecognition,
  SpeechRecognitionLike,
  SpeechRecognitionWindow
} from "../src/lib/speech-recognition.ts";

class MockRecognition implements SpeechRecognitionLike {
  static instance: MockRecognition;
  lang = "";
  continuous = false;
  interimResults = false;
  onstart: (() => void) | null = null;
  onresult: ((event: Parameters<NonNullable<SpeechRecognitionLike["onresult"]>>[0]) => void) | null = null;
  onerror: ((event: { error: string }) => void) | null = null;
  onend: (() => void) | null = null;
  started = false;
  stopped = false;
  aborted = false;

  constructor() {
    MockRecognition.instance = this;
  }

  start() { this.started = true; }
  stop() { this.stopped = true; }
  abort() { this.aborted = true; }
}

function recognitionWindow(): SpeechRecognitionWindow {
  return { SpeechRecognition: MockRecognition } as unknown as SpeechRecognitionWindow;
}

function createCallbacks(overrides: Partial<Parameters<typeof createSpeechRecognition>[2]> = {}) {
  return {
    onStart: () => {},
    onTranscript: (_text: string) => {},
    onError: (_error: string) => {},
    onEnd: () => {},
    ...overrides
  };
}

test("Arabic and English speech recognition use the selected language", () => {
  for (const language of ["ar-EG", "en-US"]) {
    const recognition = createSpeechRecognition(recognitionWindow(), language, createCallbacks());
    assert.ok(recognition);
    assert.equal(recognition.lang, language);
    assert.equal(recognition.continuous, true);
    assert.equal(recognition.interimResults, true);
  }
});

test("only final speech results are inserted into the editable message draft", () => {
  const transcripts: string[] = [];
  const recognition = createSpeechRecognition(
    recognitionWindow(),
    "ar-EG",
    createCallbacks({ onTranscript: text => transcripts.push(text) })
  );
  assert.ok(recognition?.onresult);
  const results = [
    Object.assign([{ transcript: "interim" }], { isFinal: false }),
    Object.assign([{ transcript: "مرحبا" }], { isFinal: true })
  ] as unknown as ArrayLike<{ isFinal: boolean; readonly [index: number]: { transcript: string } }>;

  recognition.onresult({ resultIndex: 0, results });
  assert.deepEqual(transcripts, ["مرحبا"]);
});

test("English transcription is delivered with separate speech results intact", () => {
  const transcripts: string[] = [];
  const recognition = createSpeechRecognition(
    recognitionWindow(),
    "en-US",
    createCallbacks({ onTranscript: text => transcripts.push(text) })
  );
  assert.ok(recognition?.onresult);
  const results = [
    Object.assign([{ transcript: "hello" }], { isFinal: true }),
    Object.assign([{ transcript: "doctor" }], { isFinal: true })
  ] as unknown as ArrayLike<{ isFinal: boolean; readonly [index: number]: { transcript: string } }>;

  recognition.onresult({ resultIndex: 0, results });
  assert.deepEqual(transcripts, ["hello doctor"]);
});

test("unsupported browsers and microphone permission errors are surfaced", () => {
  const unsupported = {} as SpeechRecognitionWindow;
  assert.equal(createSpeechRecognition(unsupported, "en-US", createCallbacks()), null);

  const errors: string[] = [];
  const recognition = createSpeechRecognition(
    recognitionWindow(),
    "en-US",
    createCallbacks({ onError: error => errors.push(error) })
  );
  recognition?.onerror?.({ error: "not-allowed" });
  assert.deepEqual(errors, ["not-allowed"]);
});

test("recognition exposes explicit stop and abort cleanup controls", () => {
  const recognition = createSpeechRecognition(recognitionWindow(), "en-US", createCallbacks());
  assert.ok(recognition);
  recognition.start();
  recognition.stop();
  recognition.abort();
  assert.equal(MockRecognition.instance.started, true);
  assert.equal(MockRecognition.instance.stopped, true);
  assert.equal(MockRecognition.instance.aborted, true);
});
