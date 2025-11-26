const mongoose = require('mongoose');
const {createHmac,randomBytes}= require('crypto');
const {setuser,getuser}= require('../services/authentication.js')

const usersch = new mongoose.Schema({
    name:
    {
        type:String,
        required:true
    },
    email:
    {
        type:String,
        required: true ,
        unique:true 
    },
    pic:{
        type:String,
        default:'uploads/default.png'

    },
    role:{
        type:String,
        enum:["USER","ADMIN"],  //means only these will  be allowed 
        default:"USER"
    },
    password:
    {
        type:String,
        required:true
    },
    salt:
    {
        type:String,
     
    }
},{timestamps:true})


usersch.pre('save',function(next)    // beacuse salt and password we are creating ourselves
{
    const user = this ;   // this is the current user

    if(!user.isModified("password") ) return;   //if password is not set 

    const salt = randomBytes(16).toString();      // salt is the key for hash
    const hash = createHmac('sha256',salt).update(user.password).digest('hex');
//update(user.password)-> update salt  with password
    user.salt = salt ;
    user.password = hash;

    next();   // go to next middle ware 
    
})


// /user/signin (post) [ to calculate the hash from the password that was entered by the user]
usersch.static('matchpasswordandgentoken',async function(email,password){   // it is a static function

  
 const user = await this.findOne({email});

 if(!user){ return res.redirect('signin')}  // not found 

 const salt =user.salt;
 const hash = user.password;   // fromDB 

 const userhash = createHmac('sha256',salt).update(password).digest('hex');
//creating hash from the password provided in login


 if(userhash != hash)
 {
    throw new Error('Password does not match')
 }


 //gen token
 const token = setuser(user);
 return token;


})




const model = mongoose.model('users',usersch);

module.exports= model