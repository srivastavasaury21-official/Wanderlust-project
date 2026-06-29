const joi=require("joi");
const listingSchema= joi.object(
            {
                title:joi.string().required(),
                description:joi.string().required(),
                location:joi.string().required(),
                country:joi.string().required(),
                price:joi.number().required().min(0),
                image:joi.string().required().allow(""),
                geometry:joi.object().required(),                

            }
         ).required();
    
module.exports=listingSchema;
