import "dotenv/config";

import { GoogleGenAI } from "@google/genai";

async function main() {
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      "What is Angular?",
      "What can you do with it?",
      "Answer both in max 50 words each",
    ],
  });

  console.log(response.text);
  console.log(response.usageMetadata);
}

main();
