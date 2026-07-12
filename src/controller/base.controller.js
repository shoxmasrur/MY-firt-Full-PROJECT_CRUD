import {asyncCatch} from "../middleware/asyncCatch.js";
import {ApiError} from "../utils/ApiError.js";
import {successRes} from "../utils/success-Response.js";

export class BaseController {
    constructor(schema, populate){
        this.schema = schema;
        this.populate = populate;
    }

    createData = asyncCatch( async (req,res)=>{
        const data = await this.schema.findOne(req.body);
        if(data){
            throw new ApiError("this is already exists", 404);
        }
        const category = await this.schema.create(req.body);
        return successRes(res, category, 201);
    });


    getData = asyncCatch(  async (req,res)=>{
        console.log("slaom")
        const category = await this.schema.find().populate(this.populate);
        return successRes(res,category);
    });

    updateData = asyncCatch( async (req,res)=>{
        const data = await this.schema.findById(req.params.id);
        if(!data){
            throw new ApiError("not found", 409);
        }
        const category = await this.schema.findByIdAndUpdate(req.params.id, req.body, {new:true}).populate(this.populate);
        return successRes(res, category);
    });


    deleteData = asyncCatch( async (req,res)=>{
        const data = await this.schema.findById(req.params.id);
        if(!data){
            throw new ApiError("not found", 409);
        }
        const category = await this.schema.findByIdAndDelete(req.params.id).populate(this.populate);
        res.status(200).json({message:"deleting is successfull"})
    })

}

