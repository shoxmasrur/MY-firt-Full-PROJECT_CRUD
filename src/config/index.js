 import {config} from "dotenv";
 config()

 export const  env = {
    PORT:process.env.API_PORT,
    MONGO_URL:process.env.MONGO_URL
 }