const jwt = require('jsonwebtoken')
const secret ="thisismysecret123unsecure";

// creating token from the  info of user
function setuser(user)
{
    const payload={
        _id:user._id,
        email:user.email,
        name:user.name,
        password:user.password,
        role:user.role,
        pic:user.pic

    }

    const token = jwt.sign(payload,secret);
    return token;
}


//get user(info) (after validation)
function getuser(token)
{
    const payload = jwt.verify(token,secret);
    return payload;
}


module.exports={
    setuser,
    getuser 
}
