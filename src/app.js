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

export { app }