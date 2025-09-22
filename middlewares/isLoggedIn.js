const jwt= require('jsonwebtoken');
const userModel= require('../model/user-model');

const isLoggedIn= async (req,res,next)=>{
    let token=req.cookies.token;
    if(!token){
        req.flash('error','You Need to Login First')
        return res.redirect('/')
    }
    try{
        let verifiedToken= jwt.verify(token,process.env.JWT_SECRET);
        // console.log(verifiedToken)
        let user= await userModel.findById(verifiedToken.id).select('-password');
        if(!user){
            return res.status(401).send('unauthorized user')
        }
        
        // console.log(user.accountType);
        if(user.accountType!=='user'){
            return res.status(401).send('unauthorized user')
        }
        req.user=user;
        next()
    }
    catch(err){
        req.flash('error','Something Went Wrong')
        return res.redirect('/')
    }
}

module.exports=isLoggedIn;