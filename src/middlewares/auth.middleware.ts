import { NextFunction, Request, Response } from "express";

export function authMiddleware(req: Request, res: Response, next: NextFunction){
    const token = req.headers.authorization?.split('bearer')[1];
    if(!token){
        res.send({
            message: 'please provide token!!'
        })
    }
    next();
}