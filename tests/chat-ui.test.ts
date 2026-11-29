import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import PatientDoctorChat from "../src/components/PatientDoctorChat.tsx";

test("patient-doctor chat renders speech-language, microphone, and explicit send controls", () => {
  const previousStorage = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: { getItem: () => null }
  });
  try {
    const markup = renderToStaticMarkup(React.createElement(PatientDoctorChat, {
      patientId: "patient-test",
      patientName: "Test Patient"
    }));
    assert.match(markup, /بدء الإملاء الصوتي/);
    assert.match(markup, /value="ar-EG"/);
    assert.match(markup, /value="en-US"/);
    assert.match(markup, /placeholder="اكتب رسالتك لطبيبك\.\.\."/);
    assert.match(markup, /dir="auto"/);
    assert.match(markup, /<button type="button" aria-label="بدء الإملاء الصوتي"/);
    assert.match(markup, /<button type="submit"[^>]*aria-label="إرسال الرسالة"/);
    assert.match(markup, /إرسال الرسالة/);
  } finally {
    if (previousStorage) Object.defineProperty(globalThis, "localStorage", previousStorage);
    else Reflect.deleteProperty(globalThis, "localStorage");
  }
});
