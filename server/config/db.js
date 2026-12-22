import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config({ path: '../.env' })

const URL = process.env.MONGODB_URL
const databaseName = process.env.DATABASE

const ConnectDB = async()=>{
    try {
   await mongoose.connect(URL,{
    dbName:databaseName
})
    console.log("DB Connected")
        
    } catch (error) {
        console.log(error.message)
        process.exit(1)
    }

}
// ConnectDB()
export {
    ConnectDB
}