import express from "express"
import dotenv from "dotenv"
import { connectToDb } from "./database/db.js"
import userroutes from "./routes/userroutes.js"
import chatroutes from "./routes/chatroutes.js"
import cors from "cors"
dotenv.config()
const app=express()
app.use(cors())
app.use(express.json())
connectToDb()
app.use("/api/user",userroutes)
app.use("/api/chat",chatroutes)

app.listen(process.env.PORT,()=>{
    console.log(`Server is listening at port : ${process.env.PORT}`)
})