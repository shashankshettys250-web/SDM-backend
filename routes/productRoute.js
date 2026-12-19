import express, { Router } from "express"
import { addProduct,deleteProduct,getproducts, shashank,updateProduct } from "../controller/productController.js"
const router=express.Router()
//routing
//var.httpMethode("path",handlerFunction)
//add ->Post,retrive->Get,update->put,delete->delete
router.post("/add",addProduct)
router.get("/ret",getproducts)
router.get("/single/:id",shashank)
router.delete("/delete/:pid",deleteProduct)
router.put("/update/:prid",updateProduct)


export default router