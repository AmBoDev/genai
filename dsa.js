import { GoogleGenAI } from "@google/genai";
import readline from "readline";

const ai = new GoogleGenAI({
  apiKey: "AIzaSyCgEiC1BocYmnKgO16WWXVjRWNNhxGwP9Q"
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask() {
  rl.question("Ask your DSA question: ", async (userInput) => {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userInput,
      config: {
        systemInstruction:
          "You are a DSA instructor. You only reply to data structure and algorithm questions. If user asks anything else, reply: I am sorry."
      }
    });

    console.log("\nAnswer:\n", response.text);
    ask();
  });
}

ask();