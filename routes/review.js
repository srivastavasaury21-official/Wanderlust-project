const express=require("express");
const router=express.Router();
const wrapAsync=require("../errorHandling/wrapAsync.js");
const ExpressError=require("../errorHandling/ExpressError.js");
const listingSchema=require("../Schema.js");
const reviewSchema=require("../review.js");
const listing=require("../models/listing.js");
const reviews=require("../models/reviews.js");
const router2=express.Router({mergeParams:true});
const {isloggedIn,isReviewAuthor}=require("../middleware.js");
const reviewcontroller=require("../controllers/review.js");
// server side reviews validation middleware

const reviewMiddleware=(req,res,next)=>
  {
    console.log("THIS IS THE BODY OF REVIEW SCHEMA :",req.body);
 let {error}=reviewSchema.validate(req.body);
 console.log(error);
if(error)
{
 throw new  ExpressError(404,error);
}
else
{
  next();
}
};

// REVIEWS ROUTE

router2.post("/reviews",isloggedIn,reviewMiddleware,wrapAsync(reviewcontroller.reviewform));



// delete route for deleting reviews

router2.delete("/reviews/:reviewId",isloggedIn, isReviewAuthor,wrapAsync(reviewcontroller.deletereview));

module.exports=router2;