import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import {
  getGeminiFailureDetails,
  resolveGeminiModel,
} from "../src/security/gemini-errors";

dotenv.config({ quiet: true, override: false });

const apiKey = process.env.GEMINI_API_KEY?.trim();
const model = resolveGeminiModel(process.env.GEMINI_MODEL);

if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
  console.error("FAIL Gemini check (invalid_api_key): GEMINI_API_KEY is not configured.");
  process.exitCode = 1;
} else {
  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model,
      contents: "Reply with OK.",
    });
    if (!response.text?.trim()) {
      throw new Error("Gemini returned an empty response.");
    }
    console.log(`OK Gemini check (model: ${model}).`);
  } catch (error) {
    const failure = getGeminiFailureDetails(error);
    console.error(`FAIL Gemini check (${failure.category}).`);
    process.exitCode = 1;
  }
}
