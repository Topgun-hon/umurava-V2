import { Router } from "express";
import { protectRoutes } from "../middlewares/auth.middleware.ts";

const router: Router = Router()

router.get('/', protectRoutes)
router.get('/:id', protectRoutes)
router.put('/:id', protectRoutes)
router.post('/', protectRoutes)
router.delete('/:id', protectRoutes)

export default router