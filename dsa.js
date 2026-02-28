import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: "AIzaSyCgEiC1BocYmnKgO16WWXVjRWNNhxGwP9Q" });

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "what is a binary search tree?",
    config: {
      systemInstruction: "You are a DSA instructor. You only reply to data structure and algorithm questions. If user asks anything else, reply: I am sorry."
    }
  });

  console.log(response.text);
}

await main();