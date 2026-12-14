import express from "express"
import dotenv from "dotenv"
import proxy from "express-http-proxy"
dotenv.config()
const port=process.env.PORT
const app=express()

app.use("/auth",proxy(process.env.AUTH_SERVICE))
app.listen(port,()=>{
    console.log(`gateway started at ${port}`)
})

app.use("/api/auth",proxy(process.env.AUTH_SERVICE))
app.get("/api/me",protect,getCurrentUser)

app.get("/",(req,res)=>{
    res.json({message:"hello from gateway v5"})
})