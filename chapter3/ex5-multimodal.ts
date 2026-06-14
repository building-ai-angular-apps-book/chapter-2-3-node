import "dotenv/config";

import {
  createPartFromUri,
  createUserContent,
  GoogleGenAI,
} from "@google/genai";

async function main() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const image = await ai.files.upload({
    file: "assets/image.png",
  });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",

    contents: [
      createUserContent([
        "Describe this picture in a single sentence.",
        createPartFromUri(image.uri!, image.mimeType!),
      ]),
    ],
  });

  console.log(response.text);
}
