const jwt= require('jsonwebtoken');
const userModel= require('../model/user-model');
const ownerModel= require('../model/owner-model');

const isOwner= async (req,res,next)=>{
    let token=req.cookies.token;
    if(!token){
        req.flash('error','You Need to Login First')
        return res.redirect('/')
    }
    try{
        let verifiedToken= jwt.verify(token,process.env.JWT_SECRET);
        // console.log(verifiedToken)
        let user= await ownerModel.findById(verifiedToken.id).select('-password');
        if(!user){
            return res.status(401).send('unauthorized account')
        }
        
        // console.log(user.accountType);
        if(user.accountType!=='owner'){
            return res.status(401).send('unauthorized account')
        }
        req.user=user;
        next()
    }
    catch(err){
        req.flash('error','Something Went Wrong')
        return res.redirect('/')
    }
}

module.exports=isOwner;