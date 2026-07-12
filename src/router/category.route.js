import {Router} from "express";
import CategoryController from "../controller/category.controller.js";
import {validator} from "../middleware/validator.js"
import { categoryValidation } from "../validation/category.validation.js"


const router = Router()


router.post("/", validator(categoryValidation), CategoryController.createData )
      .get("/", CategoryController.getData)
      .patch("/:id",CategoryController.updateData)
      .delete("/:id", CategoryController.deleteData)

    export default router