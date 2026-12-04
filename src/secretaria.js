import { GoogleGenAI } from "@google/genai";
import "dotenv/config";
import { allDefinitions as calendarDefinitions } from "./tools/calendar.js";
import { allDefinitions as emailDefinitions } from "./tools/email.js";
import readline from "readline";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const allDefinitions = calendarDefinitions.concat(emailDefinitions);
const allDeclarations = allDefinitions.map((def) => def.declaration);
const allFunctions = Object.fromEntries(
  allDefinitions.map((def) => [def.declaration.name, def.function])
);

const GEMINI_MODEL = "gemini-3.8-flash";

const tools = [
  {
    functionDeclarations: allDeclarations,
  },
];

// Histórico fica fora do while para manter a memória da conversa
const contents = [];

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function askUser(promptText) {
  return new Promise((resolve) => {
    rl.question(promptText, resolve);
  });
}

console.log('Chat iniciado! Digite "sair" para encerrar.\n');

while (true) {
  const query = await askUser("Você: ");
  const trimmed = query.trim();

  if (!trimmed) continue;

  if (["sair", "exit", "quit"].includes(trimmed.toLowerCase())) {
    console.log("Encerrando o chat. Até mais!");
    break;
  }

  contents.push({
    role: "user",
    parts: [{ text: trimmed }],
  });

  try {
    let response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents,
      config: { tools },
    });

    while (Array.isArray(response.functionCalls) && response.functionCalls.length > 0) {
      const modelContent = response.candidates?.[0]?.content;
      if (modelContent) {
        contents.push(modelContent);
      }

      const functionCall = response.functionCalls[0];
      const functionName = functionCall.name;
      const functionArgs = functionCall.args ?? {};

      console.log(`[Executando ferramenta: ${functionName}]`);

      const fn = allFunctions[functionName];
      if (!fn) {
        throw new Error(`Função não encontrada: ${functionName}`);
      }

      const result = await fn(functionArgs);

      contents.push({
        role: "user",
        parts: [
          {
            functionResponse: {
              name: functionName,
              response: { result },
            },
          },
        ],
      });

      response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents,
        config: { tools },
      });
    }

    // Salva a resposta final em texto do modelo no histórico para as próximas perguntas
    const finalModelContent = response.candidates?.[0]?.content;
    if (finalModelContent) {
      contents.push(finalModelContent);
    }

    console.log(`\nAssistente: ${response.text ?? ""}\n`);
  } catch (error) {
    console.error("\nErro ao processar sua mensagem:", error.message, "\n");
  }
}

rl.close();