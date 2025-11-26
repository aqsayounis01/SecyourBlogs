const {Router} = require('express');
const multer = require('multer');
const mod2 = require('../models/blogs');
const comment = require('../models/comment');
const path = require('path');
const router2 = Router();

const storage = multer.diskStorage({        //cb is call back(error,dest)
    destination: (req,file,cb)=>{
        return cb(null,`./uploads/`);   
    },
    filename: (req,file,cb)=>{
        return cb(null,`${Date.now()}-${file.originalname}`)  // cb(error,filename)  (datenow for no clash in file names)
    }
});

const upload = multer({storage})   // upload is a middleware

f
router2.get('/addnew',(req,res)=>
{
    return res.render('addblogs.ejs',{user:req.user});
});

router2.post('/',upload.single('coverpic'),async(req,res)=>   // name field in addBlogs.ejs 
{
    const {title,body}= req.body;
    // console.log(req.file);
    const blg = await mod2.create({
        body,title,createdby:req.user._id,coverpic:`/${req.file.filename}`
    })
    // res.redirect(`/blog/${mod2._id}`);
    return res.redirect('/');

});

router2.get('/:id',async(req,res)=>     // when we try to opena blog from the home page 
{
    const blog = await mod2.findById(req.params.id).populate("createdby");    //params.id -> from route 
    // populate will gather all the info of a particular objectid( createdby) like name, password
    const comments = await comment.find({blogid:req.params.id}).populate("createdby");
    console.log(blog);
    return res.render('blog',{user:req.user,blog,comments});


});

router2.post('/:blogid/comment',async(req,res)=>      // to show comments on the main blog page 
{
   await comment.create({
    
        content:req.body.content,
        blogid:req.params.blogid,
        createdby:req.user._id
    });
    return res.redirect(`/blog/${req.params.blogid}`)
})
module.exports = router2