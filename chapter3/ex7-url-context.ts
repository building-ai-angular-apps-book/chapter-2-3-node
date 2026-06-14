import "dotenv/config";

import { GoogleGenAI } from "@google/genai";

async function main() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",

    contents: [
      "List all Rick and Morty season with released dates from https://en.wikipedia.org/wiki/Rick_and_Morty",
    ],

    config: {
      tools: [{ urlContext: {} }],
    },
  });

  console.log(response.text);
  console.log(response.usageMetadata);
}

main();
