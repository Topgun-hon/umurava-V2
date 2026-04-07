import { Router } from "express";
import { protectRoutes } from "../middlewares/auth.middleware.ts";

const router: Router = Router()

router.get('/:id', protectRoutes)
router.patch('/:id/status', protectRoutes)
router.get('/:id/reasoning', protectRoutes)

export default router