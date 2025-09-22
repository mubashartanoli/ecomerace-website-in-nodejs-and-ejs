const express= require('express');
const path= require('path');
const cookie =require('cookie-parser');
const { connection } = require('mongoose');
const expressSession= require('express-session');
const flash= require('connect-flash');
const app= express();
require('dotenv').config();


const mongooseConnection=require('./config/mongoose-connection')
const userModel=require('./model/user-model');
const productModel=require('./model/product-model');
const ownerModel=require('./model/owner-model');

const indexRouts=require('./routes/index-rout');
const ownerRouts=require('./routes/owner-rout');
const productRouts=require('./routes/product-rout');
const userRouts=require('./routes/user-rout');

app.use(expressSession({
    secret: process.env.EXPRESS_SESSION_SECERET,
    resave: false,
    saveUninitialized: false,
}))

app.use(flash());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookie());
app.set('view engine','ejs');
app.use(express.static(path.join(__dirname,'public')));

app.use('/',indexRouts);
app.use('/owner',ownerRouts);
app.use('/user',userRouts);
app.use('/product',productRouts);



app.listen(3000);
