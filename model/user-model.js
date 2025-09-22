const mongoose= require('mongoose');


const userSchema= mongoose.Schema({
  fullname:{type:String,minLength:3,trim:true,required:true,},
  email: { type: String },
  password:String,
  accountType:{type:String,default:'user'},
  Cart:[{
    type:mongoose.Schema.Types.ObjectId,
    default:[],
    ref: "product",
}],
  Orders:Array,
  contact:Number,
  picture:String,  

})

module.exports= mongoose.model('user',userSchema);