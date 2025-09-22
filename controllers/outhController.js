const userModel=require('../model/user-model');
const ownerModel=require('../model/owner-model');
const bcrypt=require('bcrypt');
const {generateToken}=require('../utils/generateToken');
const {userValidationSchema}=require('../utils/joiRegister');
const{userLoginValidationSchema}=require('../utils/joiLogin');


module.exports.registerUser= async (req,res)=>{
    try{
    let{password,email,fullname}=req.body;
      let {error,value}=userValidationSchema.validate({password,email,fullname});
      if (error){
        
        req.flash('error','Please Enter Fullname, Email and Password')
        return res.redirect('/')
      }  
 
      // console.log(req.body)
      let findUser= await userModel.findOne({email});
      let findOwner= await ownerModel.findOne({email});
      if(findUser || findOwner){

        req.flash('error','User Already Exists')
        return res.redirect('/')
      }

      bcrypt.genSalt(10,async(err,salt)=>{
          bcrypt.hash(value.password, salt,async function(err, hash) {
              if(err){
                req.flash('error','Server Error Occurred')
                return res.redirect('/')
              }
                // Store hash in your password DB.
              let user=await userModel.create({
                  fullname:value.fullname,
                  email:value.email,
                  password:hash,
                 accountType:'user',
              })
              let token= generateToken(user)
              res.cookie('token',token,{httpOnly:true});
              res.redirect('/shop');
          });
      })
   
    }
    catch(error){
      req.flash('error','Server Error Occurred')
                return res.redirect('/');
    }
}

module.exports.loginUser= async (req,res)=>{

    try{
    let{password,email}=req.body;
    let {error,value}=userLoginValidationSchema.validate({password,email});
    if (error){
        
        req.flash('error','Please Enter The Correct Email and Password')
        return res.redirect('/')
    }
    
     // user ko check karna hai
    let user= await userModel.findOne({email:value.email});

    //aghar user nahi mila to owner ko check karna hai
    if(!user){
            //owner ko check karna hai
        let owner= await ownerModel.findOne({email:value.email});
        if(!owner){
            req.flash('error','Incorrect Email or Password')
            return res.redirect('/')
        }
        // owner mill gaya to password check karna hai
        bcrypt.compare(value.password,owner.password,(err,result)=>{
            if(err){
                req.flash('error','Incorrect Email or Password')
            return res.redirect('/')
            }
            if(result){
                let token= generateToken(owner);
                res.cookie('token',token);
                req.flash('success','Owner Login Successfully')
                // agar owner hai to admin page pe redirect karna hai
                res.redirect('/admin');
            }
            // agar owner ka password sahi nahi hai to
            else{
                req.flash('error','Incorrect Email or Password')
                return res.redirect('/')
            }
        })
    }

    // aghar user hai to password check karna hai
    else if(user){
        bcrypt.compare(value.password,user.password,(err,result)=>{
            if(err){
                req.flash('error','Incorrect Email or Password')
            return res.redirect('/')
            }
            if(result){
                let token= generateToken(user);
                res.cookie('token',token);
                req.flash('success','User Login Successfully')
                // agar user hai to shop page pe redirect karna hai
                res.redirect('/shop');
            }
            else{
                req.flash('error','Incorrect Email or Password')
                return res.redirect('/')
            }
        })
    }
    
    }

    catch(error){
        req.flash('error','Server Error Occurred')
        return res.redirect('/');
    }
}
  
module.exports.logoutUser= async (req,res)=>{
    try{
    res.clearCookie('token');
    req.flash('success','Logout Successfully')
    return res.redirect('/')
    }
    catch(error){
        req.flash('error','Server Error Occurred')
        return res.redirect('/');
    }
}

