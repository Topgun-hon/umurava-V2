import express from 'express';
import type {Application} from 'express';
import env from './config/env.ts';
import cors from 'cors'
import morgan from "morgan"
import helmet from 'helmet';
import authRouter from './routes/auth.routes.ts'
import applicantsRouter from './routes/applicants.routes.ts'
import jobsRouter from './routes/jobs.routes.ts'
import screeningRouter from './routes/screening.routes.ts'
import { errorHandler } from './middlewares/errorHundler.middleware.ts';
import askGemini from './services/ai.service.ts';

const app: Application = express()
app.use(express.json())
app.use(cors())
app.use(helmet())

if(env.NODE_ENV === "development"){
    app.use(morgan("dev"))
}

app.use('/api/auth', authRouter)
app.use('/api/applicants', applicantsRouter)
app.use('/api/jobs', jobsRouter)
app.use('/api/screening', screeningRouter)

app.get('/', async (req, res, next) => {
    try {
        const answer = await askGemini("Describe the future of AI in one sentence.");
        res.send(answer);
    } catch (error) {
        next(error);
    }
})

app.use(errorHandler)

export default app


