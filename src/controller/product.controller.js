import { BaseController } from "./base.controller.js";
import Product from "../schema/product.schema.js"

class ProductController extends BaseController{

}

export default  new ProductController(Product, "category");