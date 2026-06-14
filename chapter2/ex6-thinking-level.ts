import { GoogleGenAI, ThinkingLevel } from "@google/genai";

async function main() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: "What is Angular?",
    config: {
      thinkingConfig: {
        thinkingLevel: ThinkingLevel.LOW, // or .HIGH
      },
    },
  });

  console.log(response.usageMetadata);

  console.log(response.text);
}

main();
