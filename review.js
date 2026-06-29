const joi=require("joi");
const reviewSchema= joi.object(
   {
    review:
            {
                comment:joi.string().required(),
                rating:joi.number().min(1).max(5).required(),
            }
        }).required();
    
    
module.exports=reviewSchema;

