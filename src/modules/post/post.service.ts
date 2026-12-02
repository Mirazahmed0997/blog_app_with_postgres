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

const getBlogState=async()=>{
   return await prisma.$transaction(async(tx)=>{
    const aggregates=await tx.post.aggregate({
        _count:true,
        _sum:{views:true},
        _max:{views:true},
        _min:{views:true},
        _avg:{views:true}
    })

    const featuredCount= await tx.post.count({
        where:{
            isFeatured:true
        }
    })

    const topViewdFeature=await tx.post.findFirst({
        where:
        {
            isFeatured:true
        },
        orderBy:{
            views:'desc'
        }
    })

    const lastWeek=new Date();
    lastWeek.setDate(lastWeek.getDate()-7)

    const lastWeekPostCount=await tx.post.count({
        where:{
            createdAt:{
                gte:lastWeek
            }
        }
    })

    return {
        states:{
            totalPosts : aggregates._count,
            maxView:aggregates._max,
            minViews:aggregates._min,
            totalViews:aggregates._sum
        },
        featured:{
            count:featuredCount,
            topFeatured:topViewdFeature
        },
        lastWeekPostCount:{
            lastWeekPostCount:lastWeekPostCount
        }
    }
   })
}

export const postService={
    createPost,
    getAllPosts,
    getPostById,
    updatePost,
    deletePost,
    getBlogState
}