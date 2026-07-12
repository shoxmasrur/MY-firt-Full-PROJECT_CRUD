import { Types, Schema, model } from "mongoose";


const categorySchema = new Schema({
    "name":{type:String},
},{
    timestamps:true,
    versionKey:false,
    toObject:{virtuals:true},
    toJSON:{virtuals:true}
})

categorySchema.virtual("products", {
    ref:"Product",
    localField:"_id",
    foreignField:"category"
})

export default model("Category", categorySchema);