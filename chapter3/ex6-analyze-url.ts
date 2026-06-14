import "dotenv/config";

import {
  createPartFromUri,
  createUserContent,
  GoogleGenAI,
} from "@google/genai";

async function main() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",

    // Note: output with old data, since we don't use grounding tools such as urlContext or googleSearch
    contents: [
      `List all Rick and Morty seasons with released dates from https://en.wikipedia.org/wiki/Rick_and_Morty`,
    ],
  });
  console.log(response.text);
}
