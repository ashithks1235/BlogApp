import { connectDB } from "@/lib/mongodb"
import blogs from "@/models/blogs"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req:NextRequest){
    try{
        await connectDB()
        const body = await req.json()
        const newBlog = await blogs.create(body)
        console.log(newBlog);
        return NextResponse.json(newBlog,{status:201})
    }catch(err){
        console.log(err);
        return NextResponse.json(err,{status:500})
        
    }
}

export async function GET(){
    try{
        await connectDB()
        const allBlogs = await blogs.find()
        return NextResponse.json(allBlogs,{status:200})
    }catch(err){
        console.log(err);
        return NextResponse.json(err,{status:500})
    }
}