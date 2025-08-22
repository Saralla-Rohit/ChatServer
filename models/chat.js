import mongoose from "mongoose"
const Schema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.ObjectId,
        ref:"User",
        required:true
    },
    latestMessage:{
        type:String,
        default:"New Chat"
    }
},{
    timestamps:true
})
export const Chat=mongoose.model("Chat",Schema);