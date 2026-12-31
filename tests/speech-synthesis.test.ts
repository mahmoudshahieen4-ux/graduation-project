import assert from "node:assert/strict";
import test from "node:test";
import { pickVoice } from "../src/hooks/useSpeech.ts";

test("Arabic speech synthesis prefers Egyptian, then Saudi, then another Arabic voice", () => {
  const saudi = { lang: "ar-SA", name: "Saudi" } as SpeechSynthesisVoice;
  const egyptian = { lang: "ar-EG", name: "Egyptian" } as SpeechSynthesisVoice;
  const other = { lang: "ar-JO", name: "Jordanian" } as SpeechSynthesisVoice;

  assert.equal(pickVoice([saudi, egyptian, other], "ar-EG"), egyptian);
  assert.equal(pickVoice([saudi, other], "ar-EG"), saudi);
  assert.equal(pickVoice([other], "ar-EG"), other);
});

test("speech synthesis falls back to the first available voice without an Arabic voice", () => {
  const english = { lang: "en-US", name: "English" } as SpeechSynthesisVoice;
  assert.equal(pickVoice([english], "ar-EG"), english);
  assert.equal(pickVoice([], "ar-EG"), null);
});
