import { GoogleGenerativeAI } from "@google/generative-ai";
import env from "../config/env.ts";

const GOOGLE_API_KEY: string | undefined = env.GOOGLE_API_KEY;

if (!GOOGLE_API_KEY) {
  throw new Error("GOOGLE_API_KEY is missing");
}

console.log("🔑 API Key loaded:", GOOGLE_API_KEY.substring(0, 10) + "...");
const genai = new GoogleGenerativeAI(GOOGLE_API_KEY);

const model = genai.getGenerativeModel(
  { model: "gemini-2.5-flash" },
  { apiVersion: "v1", timeout: 30000 },
); 

async function askGemini(prompt: string, retries = 5): Promise<string> {
  for (let i = 0; i < retries; i++) {
    try {
      console.log(
        `📤 Sending request to Gemini... (Attempt ${i + 1}/${retries})`,
      );
      const result = await model.generateContent(prompt);
      const response = result.response.text();
      console.log("✅ Gemini says:", response);
      return response;
    } catch (error: any) {
      const isLast = i === retries - 1;
      const status = error.status || error.code;
      const message = error.message || String(error);

      console.error(`❌ Attempt ${i + 1} failed:`, {
        status,
        message: message.substring(0, 150),
      });

      // Retry on transient errors (503, network failures, etc.)
      if (!isLast && (status === 503 || message.includes("fetch"))) {
        const delay = Math.pow(2, i) * 1000;
        console.log(`⏳ Retrying in ${delay}ms...`);
        await new Promise((resolve) => setTimeout(resolve, delay));
        continue;
      }

      // Last attempt or permanent error
      console.error("❌ Final error:", error);
      throw error;
    }
  }
  throw new Error("Max retries exceeded");
}

export default askGemini;
