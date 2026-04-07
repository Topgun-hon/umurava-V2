import { Router } from "express";
import { protectRoutes } from "../middlewares/auth.middleware.ts";
import { upload } from "../middlewares/upload.middleware.ts";

const router: Router = Router()

router.post('/job/:jobId', protectRoutes)
router.post('/upload',upload.single(''),protectRoutes)
router.post('/profiles', protectRoutes)

export default router