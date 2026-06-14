import "dotenv/config";

import { GoogleGenAI } from "@google/genai";

async function main() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",

    contents: "How can i define a variable in python?",

    config: {
      systemInstruction: `You're a Python programming 

          Assistant. Provide concise answers. 

          Structure each answer with three mandatory sections using 

          Markdown: '**Method**', '**Code**', and '**Explanation**'. 

          Be brief and get straight to the point. `,
    },
  });

  console.log(response.text);

  console.log(response.usageMetadata);
}
