import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"


const app = express()

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
}))

//configurations

//json file handling
app.use(express.json({ limit: "16kb" }))
//url se data aaega usko handle krna(configuration)
app.use(express.urlencoded({ extended: true, limit: "16kb" }))
app.use(express.static("public"))//kuch bhi assets like images, favicon ko rkhne k liye
app.use(cookieParser())

//routes import 
import userRouter from './routes/user.routes.js'

//routes declaration
//.use()=>we need to use middleware kyuki sb chiz segregate kr diye hai 
//".get()"=>direct mil jaat tha kyuki same place m likhte the sb chiz
// app.use("/users",userRouter)
app.use("/api/v1/users",userRouter)
//http://localhost:8000/api/v1/users/register =>Links are created

export { app }