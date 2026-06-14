export const url =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent";

// gemini-3.1-pro-preview
const body = {
  contents: [
    {
      parts: [{ text: "what is an apple?" }],
    },
  ],
};

const response = await fetch(url, {
  method: "POST",

  headers: {
    "x-goog-api-key": "YOUR_API_KEY",

    "Content-Type": "application/json",
  },

  body: JSON.stringify(body),
});

const data = await response.json();
console.log(data);

const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

console.log("Generated text:", text);
