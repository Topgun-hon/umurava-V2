
import app from "./app.ts";
import env from "./config/env.ts";

const PORT: string | undefined = env.PORT 
app.listen(PORT, ()=> console.log(`The server is running on PORT: ${PORT}`))
