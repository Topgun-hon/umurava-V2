import type { Request, Response, NextFunction } from "express";

export const errorHandler = (err: any, _req: Request, res: Response, next: NextFunction) => {
    console.log(err.stack)

    const statusCode = err.status || 500

    res.status(statusCode).json({
        success: false,
        message: err.message || "Server Error"
    })
}