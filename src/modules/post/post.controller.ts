import { Request, Response } from "express"
import prisma from "../../config/db"
import { postService } from "./post.service"


const createPost= async(req:Request,res:Response)=>{
    try {
        const createdPost= await postService.createPost(req.body)
        return res.status(201).json({
            success: true,
            message:"Post Successfully Created",
            data:createdPost
        })
    } catch (error) {
         console.error("Controller Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
}


const getAllPosts=async(req:Request,res:Response)=>{
    try {
        const page= Number(req.query.page) || 1
        const limit= Number(req.query.limit) || 10
        const search= (req.query.search as string) || ""
        const isFeatured= req.query.isFeatured ? req.query.isFeatured==="true":undefined
        const tags= req.query.tags ? (req.query.tags as string).split(','):[]

        // console.log(search)

        const allposts= await postService.getAllPosts({page,limit,search,isFeatured,tags})
        
        return res.status(201).json({
        success:true,
        message:"All Data successfully retrieved",
        data:allposts
    })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
}

const getPostById=async(req:Request,res:Response)=>
{
    try {
        const id = Number(req.params.id)
        const postById= await postService.getPostById(id)
        
        return res.status(201).json({
            success:true,
            message:"Post Successfully Retrieved",
            data:postById
        })

    } catch (error) {
         return res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
}


const updatePost=async(req:Request,res:Response)=>
{
    try {
        const payload= req.body
        const id=Number(req.params.id)

        const postIsExist= await prisma.post.findUnique({
            where:{
                id:id
            }
        })

        if(!postIsExist){
             return res.status(404).json({
                success:false,
                message:"Post Does not exist"
            })
        }

        const updatedData= await postService.updatePost(id,payload)

        return res.status(201).json({
            success:true,
            message:"Successfully Updated Data",
            data:updatedData
        })
        } catch (error) {
            return res.status(500).json({
                success:false,
                message:"Internal server error"
            })
        }
}

const deletePost=async(req:Request,res:Response)=>
{
    try {
        const id = Number(req.params.id);
        const deletedPost= await postService.deletePost(id)

        return res.status(201).json({
            success:true,
            message: "Post Successfully Delete",
            data:deletedPost
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
    }


const getBlogState=async(req:Request,res:Response)=>
{
    try {
        const result= await postService.getBlogState()
        return res.json(result)
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
}


export const postController={
    createPost,
    getAllPosts,
    getPostById,
    updatePost,
    deletePost,
    getBlogState
}