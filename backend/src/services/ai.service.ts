import { GoogleGenerativeAI } from "@google/generative-ai";
import env from "../config/env.ts";

const GOOGLE_API_KEY: string | undefined = env.GOOGLE_API_KEY


if(!GOOGLE_API_KEY){
  throw new Error("GOOGLE_API_KEY is missing")
}
const genai = new GoogleGenerativeAI(GOOGLE_API_KEY);

const model = genai.getGenerativeModel({ model: "gemini-1.5-pro" }, { apiVersion: "v1" });

async function askGemini(prompt: string): Promise<string> {
  try {
    const result = await model.generateContent(prompt);
    const response = result.response.text();
    console.log("Gemini says:", response);
    return response;
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
}

export default askGemini