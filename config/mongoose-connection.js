const mongoose= require('mongoose');
const debugr=require('debug')('development:mongoose')
//  $env:DEBUG="development:*"
// $env:NODE_ENV="development"

const config= require('config')
mongoose
.connect(`${config.get('MONGODB_URI') }/Scatch`)
.the(()=>{
    debugr('connected');
    console.log('connected to database');
})
.catch((err)=>{
    debugr(err,'cannot Connect');
    console.error('cannot connect to database', err);
});
module.exports=mongoose.connection;