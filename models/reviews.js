const { number, required } = require("joi");
const mongoose=require("mongoose"); 
const Schema=mongoose.Schema;

const reviewSchema=new Schema({
    comment:
    {
      type:String,
      required:true,

    },
    rating:{
        type:Number,
        min:1,
        max:5,
        required:true,
    },
    createdAt:{
        type:Date,
        dafault:Date.now()
    },
    author:
    {
        type:mongoose.Schema.ObjectId,
         ref:"User",
    },

    
});
const review=mongoose.model("review",reviewSchema);
module.exports=review;