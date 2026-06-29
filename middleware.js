const review = require("./models/reviews");
const listingSchema=require("./Schema.js");
const reviewSchema=require("./review.js");
const listing=require("./models/listing.js");
const reviews=require("./models/reviews.js");

module.exports.isloggedIn=(req,res,next)=>
{
  console.log(req.user);
  console.log(req.originalUrl);
if(!req.isAuthenticated())
  {
   
    req.session.redirectUrl=req.originalUrl;
    req.flash("failure","you must login to add new listings");
     return res.redirect("/login");
  }
  next();
};

module.exports.saveRedirectUrl=(req,res,next)=>
{
  if( req.session.redirectUrl)
  {
    res.locals.redirectUrl= req.session.redirectUrl;
  }
  next();
};

module.exports.isReviewAuthor=async(req,res,next)=>
{
  let {id,reviewId}=req.params;
  console.log("this is the id :",id);
  console.log("current user id:",res.locals.currUser._id);
  // console.log(reviewId);
  let review=await reviews.findById(reviewId);
  if(!review.author.equals(res.locals.currUser._id))
  {
  req.flash("failure","you are not the author of this review  ");  
   return res.redirect(`/listings/${id}`);
  };
  next();

};