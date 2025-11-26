const {getuser}= require('../services/authentication.js');


function checkauthornot(cookiename)
{
    return (req,res,next)=>
    {
        const tokenval = req.cookies[cookiename];    // cookies we have set after signing in
        if(!tokenval){return next();}

        try    // if token is original or not 
        {
            const userpayload = getuser(tokenval);
            req.user = userpayload;
            console.log(req.user);
            
        }
        catch(error){}
        
        next();
    }
}

module.exports=
{
    checkauthornot
}