import "dotenv/config";

import { GoogleGenAI } from "@google/genai";

async function main() {
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: ["What is Angular and what can you do with it?"],
  });

  console.log(response.text);

  console.log(response.usageMetadata);
}

main();
