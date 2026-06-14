import "dotenv/config";

import { GoogleGenAI } from "@google/genai";

async function main() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents:
      "Invent 3 names for a new coffee brand and write a short slogan for each.",
    config: {
      temperature: 0.1, // 0.9
      // topK: 40,
      // topP: 0.95,
    },
  });

  console.log(response.text);
}

main();
