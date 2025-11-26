const {Router} = require('express');
const model = require('../models/user')
const router = Router();

router.get('/signin',(req,res)=>
{   //login
    res.render('signin');
})
router.get('/signup',(req,res)=>
{
    res.render('signup.ejs');
})


//login
router.post('/signin',async(req,res)=>
{
    try{
        const {email,password} = req.body;

    const token = await model.matchpasswordandgentoken(email,password);   // from the schema static function
   
    return res.cookie('token',token).redirect('/');

    }
    catch(error)
    {
        res.render('signin',{error:'Incorrect Password'});
    }
    

})
router.post('/signup',async (req,res)=>    // this is not login
{
    const {name,email,password} = req.body;
    await model.create({
        name,email,password
    });

    res.redirect('/');

})

router.get('/logout',async(req,res)=>
{
    return res.clearCookie('token').redirect('/');

})
module.exports =  router ;