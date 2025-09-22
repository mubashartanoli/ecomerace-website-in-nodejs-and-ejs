const mongoose= require('mongoose');


const ownerSchema= mongoose.Schema({
  fullname:{type:String,minLength:3,trim:true,required:true,},
  email:{ type: String },
  password:String,
  accountType:{type:String,default:'owner'},
  gst:String,  
  product:Array,
  picture:String,  

})

module.exports= mongoose.model('owner',ownerSchema);