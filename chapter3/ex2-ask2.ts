import "dotenv/config";

import { GoogleGenAI } from "@google/genai";

async function main() {
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      "Answer both questions in max 50 words each:\n1. What is Angular?\n2. What can you do with it?",
    ],
  });

  console.log(response.text);
  console.log(response.usageMetadata);
}

main();
