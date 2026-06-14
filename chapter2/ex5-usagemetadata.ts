import "dotenv/config";

import { GoogleGenAI } from "@google/genai";

async function main() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  console.time("Gemini request");

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "What is Angular?",
  });

  console.log(response.text);
  console.log(response.usageMetadata);
  console.timeEnd("Gemini request");
}

main();
