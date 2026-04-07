import type { Request, Response, NextFunction} from "express";

export const protectRoutes = (req: Request, res: Response, next: NextFunction) => {

    try {

        next()          
    } catch (error) {
        next(error)
    }

}