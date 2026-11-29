import prisma from "../../config/db"
import { Prisma, User } from "../../generated/prisma/client"


const createUser= async(payload:Prisma.UserCreateInput)=>
{
    
    // const createdUser= await prisma.user.create({
    //     data:payload
    // })
    // return createdUser
}

const getAllUsers = async () => {
    const allUsers = await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            picture: true,
            role: true,
            status: true,
            isVerified: true,
            createdAt: true,
            updatedAt: true,
            password: false,
            post:true
        },
         orderBy: {
            createdAt: "desc"
        }
    });

    return allUsers;
};

const getUserByID=async(id : number)=>
{

    console.log(id)
    const user= await prisma.user.findUnique({
        where:{
            id:id
        },
        select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            picture: true,
            role: true,
            status: true,
            isVerified: true,
            createdAt: true,
            updatedAt: true,
            password: false,
            post:true
        },
    })

    return user
}


const updateUser =async(id : number,payload: Prisma.UserCreateInput)=>
{
    const updatedData= await prisma.user.update({
        where:{
            id:id
        },
        data:payload
    })
}

const deleteUser=async(id:number)=>{
    const deletedUser= await prisma.user.delete({
        where:{
            id:id
        }
    })

    return deletedUser
}

export const UserService={
    createUser,
    getAllUsers,
    getUserByID,
    updateUser,
    deleteUser
}