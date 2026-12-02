import { GoogleGenAI } from "@google/genai";
import "dotenv/config";
import { allFunctions as calendarFunctions } from "./tools/calendar.js";
import { allFunctions as emailFunctions} from "./tools/email.js";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const allFunctions = calendarFunctions.concat(emailFunctions);

const GEMINI_MODEL = "gemini-3.8-flash";

const tools = [
  {
    functionDeclarations: allFunctions
  }
];

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

const contents = [
  {
    role: "user",
    parts: [{ text: "Quais compromissos tenho no dia 10.12.2026?" }],
  },
];

let response = await ai.models.generateContent({
  model: GEMINI_MODEL,
  contents,
  config: { tools },
});

console.log(response.candidates[0].content.parts[0]);