import mongoose from "mongoose";
export const connectToDb = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL,{
            dbName:"Chatbot"
        })
        console.log("MongoDB connected")
    } catch (error) {
        console.log(error)
    }
}