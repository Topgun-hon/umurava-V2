



import { GoogleGenerativeAI } from "@google/generative-ai"


const genai = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY|| "");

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

// console.log("this will cause the success")

// import app from "./app.ts";
// import env from "./config/env.ts";

// const PORT: string | undefined = env.PORT
// app.listen(PORT, ()=> console.log(`The server is running on PORT: ${PORT}`))

