import { Router } from "express";
import { protectRoutes } from "../middlewares/auth.middleware.ts";

const router: Router = Router()

router.post('/', protectRoutes)

export default router