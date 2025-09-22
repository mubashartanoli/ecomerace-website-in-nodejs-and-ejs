const Joi= require('joi');

 const userLoginValidationSchema = Joi.object({
        email: Joi.string().email({tlds:{allow:false}}).required(),
        password: Joi.string().min(8).required(),
      
      });

module.exports.userLoginValidationSchema= userLoginValidationSchema ;