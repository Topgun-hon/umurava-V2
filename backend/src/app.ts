import express from 'express';
import type {Application} from 'express';
import env from './config/env.ts';
import cors from 'cors'
import morgan from "morgan"
import helmet from 'helmet';
import askGemini from './services/ai.service.ts';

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
app.get('/ai', (req,res) => {
    res.send(askGemini("Tell me what you know on typescript"))
})

export default app




