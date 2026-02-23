import mognoose from "mongoose"
import dotenv from "dotenv"

dotenv.config()

export const connectDb = async() => {
    try {
        await mognoose.connect(process.env.MONGO_URI)
        console.log("I AM DATABASE")
    } catch (error) {
        console.error(error)
    }
}