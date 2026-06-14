import "dotenv/config";

import { GoogleGenAI } from "@google/genai";

import MarkdownIt from "markdown-it";

async function main() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "what is an apple?",
  });

  const text = response.text || "";
  const md = new MarkdownIt();
  const html = md.render(text);
  console.log(html);
}

main();
