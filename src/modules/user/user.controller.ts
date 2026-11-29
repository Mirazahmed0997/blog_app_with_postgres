import { Request, Response } from "express";
import { UserService } from "./user.service";

const createUser = async (req: Request, res: Response) => {
    try {
        const result = await UserService.createUser(req.body);

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            data: result,
        });

    } catch (error) {
        console.error("Controller Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

const getAllUsers=async(req:Request,res:Response)=>
{
    try {
        const result= await UserService.getAllUsers()
        return res.status(201).json({
            success: true,
            message: "Data successfully Retrieved",
            data: result,
        });
    } catch (error) {
        console.error("Controller Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
}

const getUserByID=async(req:Request,res:Response)=>
{
    try {
        const id = Number(req.params.id)
        // console.log(id)
        const user= await UserService.getUserByID(id)
        return res.status(201).json({
            success: true,
            message: "Data successfully Retrieved",
            data: user,
        });

    } catch (error) {
        console.error("Controller Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
}

const updateUser=async(req:Request,res:Response)=>
{
    try {
        const payload = req.body
        const id=Number(req.params.id)
        const updatedData= UserService.updateUser(id,payload)
        return res.status(201).json({
            success: true,
            message: "Data successfully Updated",
        });
    } catch (error) {
        console.error("Controller Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }

}

export const userController = {
    createUser,
    getAllUsers,
    getUserByID,
    updateUser
};