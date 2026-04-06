import dotenv from "dotenv"
dotenv.config()

interface envConfig {
    NODE_ENV: "development" | "production" | "test";
    PORT: string | undefined
    MONGO_URI?: string;
    JWT_SECRET?: string;
    API_KEY?: string;
    GOOGLE_API_KEY: string | undefined
}

const env: envConfig = {
    PORT: process.env.PORT,
    NODE_ENV: "development",
    GOOGLE_API_KEY: process.env.GOOGLE_API_KEY
}

export default env