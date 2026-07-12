import {Router} from "express";
import ProductController from "../controller/product.controller.js"
import {validator} from "../middleware/validator.js";
import {productValidation} from "../validation/product.validation.js"


const router = Router()

router.post("/", validator(productValidation), ProductController.createData)
      .get("/", ProductController.getData)
      .patch("/:id", validator(productValidation), ProductController.updateData)
      .delete("/:id", ProductController.deleteData)


      export default router;