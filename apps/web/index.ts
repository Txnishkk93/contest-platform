import express from "express"   
import { userRouter } from "./routes/user"
import { adminRouter } from "./routes/admin"
import { contestRouter } from "./routes/contest"
import cors from"cors"
app.use(Cors())
app.use(express.json())
const app=express()

app.user("/user",userRouter)
app.user("/admin",adminRouter)
app.user("/contest",contestRouter)

app.listen(process.env.PORT ?? 4000)