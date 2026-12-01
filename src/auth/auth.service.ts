import prisma from "../config/db"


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

export const authService={
    loginWithEmail
}