const express=require('express');
const router= express.Router();
const isLoggedIn= require('../middlewares/isLoggedIn');
const isAdmin = require('../middlewares/isOwner');
const productModel=require('../model/product-model')
const userModel= require('../model/user-model')

router.get('/',(req,res)=>{
    let success= req.flash('success');
  let error= req.flash('error');
    res.render('index',{tittle:'login page',error:error,success:success,loggedin:false});
})

router.get('/shop',isLoggedIn,async ( req,res)=>{
    let success= req.flash('success');
    let error= req.flash('error');
    let products= await productModel.find(); 
    res.render('shop',{tittle:'shop page',success:success,error:error,products})
})

router.get('/cart',isLoggedIn,async ( req,res)=>{
     let success= req.flash('success');
    let error= req.flash('error');
    await userModel.findOne({email: req.user.email}).populate('Cart')
    .then(async (user)=>{
        let carts= user.Cart
        
        
           res.render('cart',{tittle:'Cart page',success:success,error:error,carts})
    }).catch((err)=>{ 
        req.flash('error','Product cannot be added to cart')
        res.redirect('/shop')
     })
   
 
})

router.get('/addtoCart/:id',isLoggedIn,async ( req,res)=>{
    try {
     let user= await userModel.findOne({email: req.user.email})
     if (user.Cart.includes(req.params.id)) {
        req.flash('error','Product already exists in cart');
        res.redirect('/shop')
     } else{
    user.Cart.push(req.params.id);
    await user.save();
    req.flash('success','Product added to cart')
    res.redirect('/cart')
}
    } catch (error) {
        console.log(error)
        req.flash('error','Product cannot be added to cart')
        res.redirect('/shop')
    }

})

router.get('/admin',isAdmin,( req,res)=>{    
    let error= req.flash('error');
    let success= req.flash('success');
    res.render('createproducts',{tittle:'admin page',success:success,error,loggedin:true});
})

router.get('/admin/allProduct',isAdmin,async ( req,res)=>{
    let findProduct= await productModel.find();
    let error= req.flash('error');
    let success= req.flash('success');
    let products= await productModel.find(); 
    res.render('admin',{tittle:'admin page',findProduct,success:success,error,loggedin:true,products});
})



module.exports=router;