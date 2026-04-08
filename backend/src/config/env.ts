import dotenv from "dotenv"
dotenv.config()

interface envConfig {
    NODE_ENV: "development" | "production" | "test";
    PORT: string | undefined
    MONGODB_URI: string | undefined
    JWT_SECRET?: string | undefined
    GOOGLE_API_KEY: string | undefined
    JWT_ACCESS_SECRET: string | undefined
    JWT_REFRESH_SECRETE: string | undefined
    JWT_ACCESS_EXPIRES_IN: string | undefined
    JWT_REFRESH_EXPIRES_IN: string | undefined
    FRONTEND_URL: string | undefined
    MAX_FILE_SIZE_MB: string | undefined
}

const env: envConfig = {

    PORT: process.env.PORT,
    NODE_ENV: "development",
    GOOGLE_API_KEY: process.env.GOOGLE_API_KEY,
    MONGODB_URI: process.env.MONGOLDB_URL,
    JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET,
    JWT_REFRESH_SECRETE: process.env.JWT_REFRESH_SECRETE,
    JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN,
    JWT_ACCESS_EXPIRES_IN: process.env.JWT_ACCESS_EXPIRES_IN,
    FRONTEND_URL: process.env.FRONTEND_URL,
    MAX_FILE_SIZE_MB: process.env.MAX_FILE_SIZE_MB,

}

export default env