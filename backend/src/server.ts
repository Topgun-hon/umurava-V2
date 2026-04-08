
import app from "./app.ts";
import { connectDB } from "./config/db.ts";
import env from "./config/env.ts";

const PORT: string | undefined = env.PORT 

connectDB()
app.listen(PORT, ()=> console.log(`The server is running 🚀 on PORT: ${PORT}`))
