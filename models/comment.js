const {Schema, model} =  require('mongoose');

const commentsch = new Schema({
    content:
    {
        type:String,
        required:true 
    },
    createdby:
    {
        type:Schema.Types.ObjectId,
        ref:'users'
    },
    blogid:
    {
        type:Schema.Types.ObjectId,
        ref:'blogs'
    }
});

const comment  = model("comments",commentsch);

module.exports= comment;