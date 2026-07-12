import {Types, model, Schema} from "mongoose";

const productSchema = new Schema({
    name:{type:String},
    amount:{type:Number},
    category:{
        type:Types.ObjectId,
        ref:"Category",
    }
}, {timestamps:true, versionKey:false})

export default model("Product", productSchema);