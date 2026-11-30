import prisma from "../../config/db"
import { Prisma } from "../../generated/prisma/client"
import { postCreateInput } from "../../generated/prisma/models"


const createPost=async (payload: Prisma.postCreateInput)=>
{
    const post = await prisma.post.create({
        data:payload
    })

    return post
}


const getAllPosts=async()=>
{
    const allposts= await prisma.post.findMany();
    return allposts;
}


const getPostById=async(id:number)=>
{
    const postById= await prisma.post.findUnique({
        where:{
            id:id
        }
    })

    return postById;
}

const updatePost=async(id:number,payload:postCreateInput)=>
{
    const updatedData= await prisma.post.update({
        where:{
            id:id
        },
        data:payload
    })
    return updatedData
}


const deletePost =async(id:number)=>
{
    const deletedpost= await prisma.post.delete({
        where:{
            id:id
        }
    })

    return deletedpost
}

export const postService={
    createPost,
    getAllPosts,
    getPostById,
    updatePost,
    deletePost
}