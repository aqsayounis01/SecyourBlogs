const {Schema, model} =  require('mongoose');

const blog = new Schema (
{
    title:{
        type:String,
        required:true
    },
    body:{
        type:String,
        required:true 
    },
    coverpic:
    {
        type:String
    },
    createdby:
    {
        type:Schema.Types.ObjectId,
        ref:'users'
    }
});

const mod2 = model("blogs",blog);

module.exports = mod2;