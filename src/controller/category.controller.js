import { asyncCatch } from "../middleware/asyncCatch.js";
import { BaseController } from "./base.controller.js";
import Category from "../schema/category.schema.js"
import { ApiError } from "../utils/ApiError.js";
import Product from "../schema/product.schema.js"


 class CategoryController extends BaseController  {

    deleteData = asyncCatch( async (req,res)=>{
        const data = await Category.findById(req.params.id);
        if(!data){
            throw new ApiError("not found", 409)
        };
        await Category.findByIdAndDelete(req.params.id)
        await Product.deleteMany({category:req.params.id})
        res.status(200).json({message:"deleting is successfull"})
    })

}


export default new CategoryController(Category,"products")