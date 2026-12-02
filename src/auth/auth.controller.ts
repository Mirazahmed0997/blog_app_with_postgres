import { Request, Response } from "express"
import { authService } from "./auth.service"


const loginWithEmail=async(req:Request,res:Response)=>{
    try {
        const result= await authService.loginWithEmail(req.body)
        res.status(201).json(result)
    } catch (error) {
        res.status(500).json(error)
    }
}


const authWithGoogle=async(req:Request,res:Response)=>{
    try {
        const result= await authService.authWithGoogle(req.body)
    } catch (error) {
        res.status(500).json(error)
    }
}


export const authController={
    loginWithEmail,
    authWithGoogle
}