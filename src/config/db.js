import {connect} from "mongoose";
import { env } from "./index.js";


export async function connectDB(){
    try{
        await connect(env.MONGO_URL)
        console.log("connecting is successfull")
    }catch(error){
        console.log("error is on connecting")
    }
}