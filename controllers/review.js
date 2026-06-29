const listing=require("../models/listing.js");
const reviews=require("../models/reviews.js");

module.exports.reviewform=async (req,res,next)=>
{

let {id}=req.params;
let info=req.body.review;
console.log("THIS IS THE BODY OF REVIEW :",info);
let lists=await listing.findById(id);
let newReview=new reviews(info);
// console.log(newReview);
let result=lists.reviews.push(newReview);
// console.log(result);
newReview.author=req.user._id;
await newReview.save();
let output =await lists.save();
console.log("REVIEWS ADDED",output);
     req.flash("success"," review added successfuly");
res.redirect(`/listings/${id}`);

};


module.exports.deletereview=async(req,res,next)=>
{
  let {id,reviewId}=req.params
  console.log(id);
  console.log(reviewId);
  await listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}})
  await reviews.findByIdAndDelete(reviewId);
       req.flash("success"," review deleted successfuly");
res.redirect(`/listings/${id}`);
};