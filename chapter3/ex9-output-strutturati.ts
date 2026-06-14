import "dotenv/config";

import { GoogleGenAI, Type } from "@google/genai";

async function main() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [`List all Rick and Morty season with released dates`],
    config: {
      responseMimeType: "application/json",

      responseSchema: {
        type: Type.ARRAY, // 1. Response must be an array
        items: {
          type: Type.OBJECT, // 2. Componsed by Object
          properties: {
            title: {
              // 3. With a "title" property
              type: Type.STRING, // 4. of string type
            },
            dates: {
              type: Type.ARRAY, // 5. and another "dates" property
              items: {
                type: Type.STRING, // 6. whose items are of the string type
              },
            },
          },
        },
      },
    },
  });

  console.log(response.text);
  console.log(response.usageMetadata);
}

main();
