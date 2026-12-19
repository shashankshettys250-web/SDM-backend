import student from "../models/student.js";
import product from "../models/products.js";

//retrive all data
 export const addProduct=async(req,res)=>{
    try {
        const{pname,pprice,pimage}=req.body;
        const newProduct=await product.create({
            pname:pname,
            pprice:pprice,
            pimage:pimage
        })
        res.json({
            message:"data added",
            success:true,
            data:newProduct
        })
         
        
    } catch (error) {
        console.log(error)
        res.json({
        message:"failed to data added",
        success: false
        })
        
    }
} 
//retrive single data
 export const getproducts=async(req,res)=>{
    try {
        
        const Product=await product.find()
        res.json({
            message:"data retrived",
            success:true,
            data:Product
        })
    }
        
       catch (error) {
        console.log(error)
        res.json({
        message:"failed to data retrived",
        success: false
        })
        
    }
}

 export const shashank=async(req,res)=>{
    try{
        const proId=req.params.id;
        const prodata=await product.findById(proId)
        res.json({
            message:"data retrived",
            success:"true",
            data1:prodata
        })
    }
        catch (error) {
        console.log(error)
        res.json({
        message:"failed to data retrived",
        success: false
        })
    }
}
export const deleteProduct=async(req,res)=>{
    try{
const prodId=req.params.proId;
const prodDelete=await product.findByIdAndDelete(prodId)
res.json({
    message:"data deleted",
    success:true
   
        })
    }
    catch(error){
        console.log(error)
        res.json({
    message:"data deleted",
    success:false


    
})
    }
}
//update
export const updateProduct=async(req,res)=>
{
    try{
const prodId=req.params.prid;
const {pname,pprice,pimage}=req.body;
const prodUpdate=await product.findByIdAndUpdate(
    prodId,{
        pname:pname,
        pprice:pprice,
        pimage:pimage
    },{new:true}
)
res.json({
    message:"data updated",
    success:true,
    data:prodUpdate
})
    }
    catch(error){
        res.json({
            message:"data not updated",
            success:false
        })

    }
}
     