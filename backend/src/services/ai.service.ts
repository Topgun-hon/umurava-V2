import { GoogleGenerativeAI } from "@google/generative-ai";
import env from "../config/env.ts";

const GOOGLE_API_KEY: string | undefined = env.GOOGLE_API_KEY


if(!GOOGLE_API_KEY){
  throw new Error("GOOGLE_API_KEY is missing")
}
const genai = new GoogleGenerativeAI(GOOGLE_API_KEY);

const model = genai.getGenerativeModel({ model: "gemini-2.0-flash" });

async function askGemini(prompt: string): Promise<void> {
  try {
    const result = await model.generateContent(prompt);
    const response = result.response.text();
    console.log("Gemini says:", response);
  } catch (error) {
    console.error("Error:", error);
  }
}

askGemini("Explain TypeScript in simple terms");

export default askGemini