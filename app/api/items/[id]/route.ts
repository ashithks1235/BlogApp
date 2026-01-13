import { connectDB } from "@/lib/mongodb";
import blogs from "@/models/blogs";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest,{ params }: { params: Promise<{ id: string}>}){
    try{
        await connectDB()
        const {id} = await params
        const blog = await blogs.findById({_id:id})
        return NextResponse.json(blog,{status:200})
    }catch(err){
        console.log(err);
        return NextResponse.json(err,{status:500})
    }
}