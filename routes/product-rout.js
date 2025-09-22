const express=require('express');
const router= express.Router();
const upload= require('../config/multer');
const productModel= require('../model/product-model');
const isAdmin = require('../middlewares/isOwner');


router.post('/createProduct',isAdmin,upload.single('image'),async (req,res)=>{
     
 try{let {  name, price,discount,bgcolor,panelcolor,textcolor, }= req.body;
   
    if(!req.file){
        req.flash('error','Please upload an image and enter value')
      return  res.redirect('/admin')
    }

     await productModel.create({
        image:req.file.buffer,
        name,
        price,
        discount,
        bgcolor,
        panelcolor,
        textcolor
    })
    req.flash('success','Product created successfully')
    res.redirect('/admin/allProduct');
}
    catch(err){
        console.log(err);
        res.status(500).send({message:'Internal server error'})
    }
})
module.exports=router;