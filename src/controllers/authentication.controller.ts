import { Request, Response } from "express";
import { loginService, signupService } from "../services";

export async function signup(req: Request, res: Response){
    try{
        const response = await signupService(req.body);
        res.send(response);
    }catch(err: any){
        throw new Error(err.message);
    }
}
export async function login(req: Request, res: Response){
    try{
        const response = await loginService(req.body);
        res.send(response);
    }catch(err: any){
        throw new Error(err.message);
    }
}