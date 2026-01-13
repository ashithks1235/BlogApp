import mongoose, { model, models, Schema } from "mongoose";

export interface Iblog{
    title:string,
    content:string
}

const blogSchema = new Schema<Iblog>({
    title:{type:String,required:true},
    content:{type:String,required:true}
},{ timestamps: true })

export default models.blogs || model<Iblog>("blogs",blogSchema)