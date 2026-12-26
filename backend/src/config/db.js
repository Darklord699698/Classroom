import mongoose from "mongoose";

export const connectDB=async()=>{
    await mongoose.connect('mongodb+srv://ujjwal:ktUTO2l3ZHHR5a0v@cluster0.wjxy0af.mongodb.net/classroom').then(()=>console.log("DB CONNECTED"));
}