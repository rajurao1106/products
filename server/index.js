import express from "express"
import productRouter from "./routes/productRoutes.js"
import { connectDb } from "./config/connectDb.js"
import cors from "cors"

const app = express()
const port = 1337

connectDb() 

app.use(express.json())
app.use(cors())

app.use("/", productRouter)

app.listen(port, console.log(`server is running http://localhost:${port}`))