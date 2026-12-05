import { GoogleGenAI, mcpToTool } from "@google/genai";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { Client } from "@modelcontextprotocol/sdk/client";
import "dotenv/config";
import readline from "readline";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const GEMINI_MODEL = "gemini-3.8-flash";

const serverParams = new StdioClientTransport({
  command: "node",
  args: ["index.ts"]
});

const client = new Client({
  name: "secretaria-client",
  version: "1.0.0"
});

await client.connect(serverParams);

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
      config: [mcpToTool(client)],
    });

    while (Array.isArray(response.functionCalls) && response.functionCalls.length > 0) {
      // 1. Registra o turno do modelo (que contém uma ou várias chamadas de função)
      const modelContent = response.candidates?.[0]?.content;
      if (modelContent) {
        contents.push(modelContent);
      }

      // 2. Executa TODAS as chamadas solicitadas neste turno
      const responseParts = [];

      for (const functionCall of response.functionCalls) {
        const functionName = functionCall.name;
        const functionArgs = functionCall.args ?? {};

        console.log(`[Executando ferramenta: ${functionName}]`, functionArgs);

        const fn = allFunctions[functionName];
        if (!fn) {
          throw new Error(`Função não encontrada: ${functionName}`);
        }

        const result = await fn(functionArgs);

        responseParts.push({
          functionResponse: {
            name: functionName,
            response: { result },
          },
        });
      }

      // 3. Devolve todas as respostas de função de uma vez no turno do "user"
      contents.push({
        role: "user",
        parts: responseParts,
      });

      // 4. Chama o modelo novamente para continuar o raciocínio ou responder
      response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents,
        config: [mcpToTool(client)],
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