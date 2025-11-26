//npm init (in project/blogapp) --> package.json is created which stores all the packages used in this application

const express = require('express');
const mongoose = require('mongoose');
const cookieparser =require('cookie-parser')

const {checkauthornot}= require('./middleware/checkauthornot')
const router = require('./routes/user')
const router2 = require('./routes/blog')
const mod2 =  require('./models/blogs')

const path = require('path')
const app= express();

mongoose.connect("mongodb://127.0.0.1:27017/blogs").then("mongoose connected")
app.set('view engine','ejs');

app.set("views",path.resolve('./views'));
app.use(express.urlencoded({extended:false})); // for handling form data
app.use(cookieparser());
app.use(express.static(path.resolve("./uploads"))); //to render images



app.use(checkauthornot('token'));  
app.get('/',async(req,res)=>
{
    const allblogs = await mod2.find({})
    return res.render('home',{user:req.user,blogs:allblogs})    // req.user comes fromcheckauthornot
})

app.use('/user',router);
app.use('/blog',router2);

const PORT=8000;

app.listen(PORT,()=>
{
    console.log('server has started')
});