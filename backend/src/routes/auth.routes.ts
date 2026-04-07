import { Router } from "express";
import { loginUser, logoutUser, refreshToken, registerUser } from "../controllers/auth.controllers.ts";
import { protectRoutes } from "../middlewares/auth.middleware.ts";

const router: Router = Router()

router.post('/register',protectRoutes, registerUser)
router.post('/login',protectRoutes, loginUser )
router.post('/logout',protectRoutes, logoutUser)
router.post('/refresh', refreshToken )

export default router