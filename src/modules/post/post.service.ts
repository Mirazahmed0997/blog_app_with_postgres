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


const getAllPosts=async({page=1,limit=10,search,isFeatured,tags}:{page?:number,limit?:number,search?:string, isFeatured?:boolean, tags?:String[]})=>
{
    console.log(tags)
    const skip = (page-1)*limit;
    const where :any={
        AND:[
            search && {
            OR:[
                {title:{contains:search,mode:'insensitive'}},
                {content:{contains:search,mode:'insensitive'}}
            ]
        },
        
            typeof isFeatured==='boolean' && {isFeatured},
            (tags && tags.length>0) &&{ tags:{hasEvery:tags}}
        
        ].filter(Boolean)
    }

         
    const allposts= await prisma.post.findMany({
        skip,
        take:limit,
        where: where,
        orderBy:{
            createdAt:'desc'
        }
    });

    const total = await prisma.post.count({ where });

    return {
        data:allposts,
        pagination:{
        page,
        limit,
        total,
        totalPage: Math.ceil(total / limit),
        hasNextPage: page < Math.ceil(total / limit),
        hasPrevPage: page > 1
        }
    };
}



const getPostById=async(id:number)=>
{
    const result=await prisma.$transaction(async(tx)=>{

        await tx.post.update({
        where:{
            id:id
        },
        data:{views:{
            increment:1
        }}
    })
    const postById= await tx.post.findUnique({
        where:{
            id:id
        },
        include:{author:true}
    })

    return postById

    })
    return result;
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