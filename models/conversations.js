import mongoose from "mongoose"
const Schema=new mongoose.Schema({
    chat:{
        type:mongoose.Schema.ObjectId,
        ref:"Chat",
        required:true
    },
    question:{
        type:String,
        required:true
    },
    answer:{
        type:String,
        required:true
    }
},{
    timestamps:true
})
export const Conversation=mongoose.model("Conversation",Schema);