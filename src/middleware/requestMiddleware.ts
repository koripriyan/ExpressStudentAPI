import { Request, Response, NextFunction } from "express";

export const requestMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {

    console.log("Request Middleware Executed");

    res.setHeader("X-App-Name", "ExpressPlayground");

    next();
};