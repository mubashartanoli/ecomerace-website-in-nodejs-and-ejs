const express=require('express');
const router= express.Router();
const ownerModel=require('../model/owner-model');
const {userValidationSchema}=require('../utils/joiRegister');
const jwt= require('jsonwebtoken');
const bcrypt=require('bcrypt');

if(process.env.NODE_ENV==='development'){

   router.post('/create',async(req,res)=>{
    try{
    let owners= await ownerModel.find();
    if(owners.length>0){
        return res
        .status(500)
        .send("You don't have permission to create a account")
    }
    let{fullname,email,password}=req.body;
    let {error,value}=userValidationSchema.validate({password,email,fullname});
      if (error){
        return res.send(error.details[0].message)
      }  
      bcrypt.genSalt(10,async(err,salt)=>{
          bcrypt.hash(value.password, salt,async function(err, hash) {
              if(err){
                return res.send('Server Error Occurred')
              }
                // Store hash in your password DB.
              let findUser= await ownerModel.findOne({email});
              if(findUser){
                return res.send('Owner Already Exists')
              }
              let createdOwner= await ownerModel.create({
                  fullname:value.fullname,
                  email:value.email,
                  password:hash,
                  accountType:'owner',
               })
               let token= jwt.sign({email:createdOwner.email,id:createdOwner._id},process.env.JWT_SECRET,{expiresIn:'1h'})
               res.cookie('token',token,{httpOnly:true});
               res.send(createdOwner);
          });
      })
    }catch(error){
        return res.send('Server Error Occurred')
    }
   })
}else{
    router.post('/create',async(req,res)=>{
        res.status(500).send("You don't have permission to create a account")
    })
}


// console.log(process.env.NODE_ENV );


module.exports=router;