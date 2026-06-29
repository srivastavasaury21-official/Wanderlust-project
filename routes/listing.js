const express=require("express");
const router=express.Router();
const wrapAsync=require("../errorHandling/wrapAsync.js");
const ExpressError=require("../errorHandling/ExpressError.js");
const listingSchema=require("../Schema.js");
const reviewSchema=require("../review.js");
const listing=require("../models/listing.js");
const reviews=require("../models/reviews.js");
const {isloggedIn}=require("../middleware.js");
const listingControllers=require("../controllers/listings.js");
const multer  = require('multer');
const {storage}=require("../cloudConfig.js");
const upload = multer({ storage });

//  server side validation of lisitng middlware function 

const listingMiddleware=(req,res,next)=>
  {
    // console.log("THIS IS THE DATA OF THE LISTING JO VALIDATOR :",req.body);
 let {error}=listingSchema.validate(req.body); 
 let result=listingSchema.validate(req.body); 
 console.log(error);
 console.log(result);
 // If multer successfully uploaded a file, format it for Joi
  if (req.file) {
    req.body.image = {
      url: req.file.path,
      filename: req.file.filename
    };
  };
  let { error2 } = listingSchema.validate(req.body.image);
if(error || error2)
{
 throw new  ExpressError(404,error); 
}
else
{
  next();
}
};

//                           DOING THE CRUD OPERATIONS 

// CREATING THE ROUTE and collecting ROUTE 
router.route("/").
get(wrapAsync(listingControllers.index))
.post(isloggedIn,upload.single('image'), wrapAsync(listingControllers.newform));


//  NEW ROUTE FOR CREATING NEW LISTINGS       
router.get("/new",isloggedIn , listingControllers.formrender);


// SHOW OR READ  ROUTE AND DELETE ROUTE
router.route("/:id").get(wrapAsync(listingControllers.showlist))
.delete(isloggedIn,wrapAsync(listingControllers.deletelist));


// EDIT ROUTE and UPDATE ROUTE  *
router.route("/:id/edit").get(wrapAsync(listingControllers.editlist))
.put(isloggedIn,upload.single('searchid[image][url]'),wrapAsync(listingControllers.updatelist));

// SEARCH ROUTES
router.route("/search").post(wrapAsync(listingControllers.searchlist));

module.exports=router;       