import { Router } from "express";
import { protectRoutes } from "../middlewares/auth.middleware.ts";

const router: Router = Router()

router.get('/:sessionId', protectRoutes)
router.get('/:sessionId/results', protectRoutes)
router.post('/start', protectRoutes)

export default router