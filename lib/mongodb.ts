import mongoose from "mongoose"

const connectionString = process.env.MONGODB_URL as string

export const connectDB = async ()=>{
    try{
        const res = await mongoose.connect(connectionString)
        console.log("database connected");
    }catch(err){
        console.log("database connecton failed");
        console.log(err);
        
        
    }
}