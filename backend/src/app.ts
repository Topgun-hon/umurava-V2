import express from 'express';
import type {Application} from 'express';
import env from './config/env.ts';
import cors from 'cors'
import morgan from "morgan"
import helmet from 'helmet';

const app: Application = express()
app.use(express.json())
app.use(cors())
app.use(helmet())

if(env.NODE_ENV === "development"){
    app.use(morgan("dev"))
}

app.get('/', (req,res) => {
    res.send("Welcome to home page")
})


export default app




