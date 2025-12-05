import { User } from "../models";
import bcrypt from "bcryptjs";
import * as jwt from 'jsonwebtoken';
import { config } from "../config/config";

export async function signupService(data: any){
    try{
        const user = await User.findOne({where  :{email: data.email}});
        if(user){
            return {
                message: 'user already exists!'
            }
        }
        const createdUser = await User.create({
            email: data.email,
            password: data.password,
            firstName: data.firstName,
            lastName: data.lastName,
            profileType: data.profileType
        });
        return createdUser;
    }catch(err: any){
        throw new Error(err.message);
    }
}
export async function loginService(data:any){
    try{
        const user: any = await User.findOne({where  :{email: data.email}});
        if(!user){
            return {
                message: 'user not exists!'
            }
        }
        const isPasswordMatch = bcrypt.compareSync(data.password, user.password);
        if(!isPasswordMatch){
            return {
                message: 'password is not correct'
            }
        }
        const token = jwt.sign({email: user.email}, config.jwt_secret_key as string);
        return {
            message: 'user looged in!!',
            token
        }
    }catch(err: any){
        throw new Error(err.message);
    }
}