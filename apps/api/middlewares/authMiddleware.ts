import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { config } from "../config.js";

declare global {
    namespace Express {
        export interface Request {
            userId?: string;
        }
    }
}

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        const authToken = authHeader?.split(" ")[1] || "";

        const decodedToken = jwt.verify(authToken, config.JWT_SECRET) as JwtPayload

        if (decodedToken) {
            req.userId = decodedToken.userId;
            next()
        }
    } catch (error) {
        res.status(403).json({ message: "Unauthorised" })
        console.error(error);
    }
}