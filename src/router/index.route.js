import {Router} from "express";
import routerC from "./category.route.js";
import routerP from "./product.route.js";


const router = Router()

router.use("/category", routerC)
      .use("/product", routerP)


      export default router;