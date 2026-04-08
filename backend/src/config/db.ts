import mongoose from "mongoose";
import env from "./env.ts";

export const connectDB = async (): Promise<void> => {
    
    try {

        const DB_STRING: string | undefined = env.MONGODB_URI 
        
        if(!DB_STRING){
            throw new Error("Connection string is not available")
        }
        const conn = await mongoose.connect(DB_STRING)
        console.log(`MONGODB Connected Successfully✅ at: ${conn.connection.host}`)
        
    } catch (error) {
        console.log(error)
    }
}