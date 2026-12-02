import prisma from "../config/db"
import { UserCreateInput } from "../generated/prisma/models"


const loginWithEmail = async (payload:{email:string,password:string})=>
{
    const {email,password}=payload
    console.log(email)

    const user = await prisma.user.findUnique({
        where:{
            email:email
        }
    })

    if(!user){
        throw new Error("User not found!")
    }

    if(password=== user.password){
        return user
    }
    else{
        throw new Error("Password is incorrect")
    }
}


const authWithGoogle=async(data:UserCreateInput)=>
{
    let user = await prisma.user.findUnique({
        where:{
            email:data.email
        }
    })

    if (!user)
    {
        user= await prisma.user.create({
            data
        })

        return user
    }
}




export const authService={
    loginWithEmail,
    authWithGoogle
}