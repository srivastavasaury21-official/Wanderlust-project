const express=require("express");
const wrapAsync = require("../errorHandling/wrapAsync");
const User=require("../models/user.js");
const router3=express.Router();
const passport=require("passport");
const {saveRedirectUrl}=require("../middleware.js");
const usercontroller=require("../controllers/user.js")

// SignUp Page
router3.route("/signup").get(usercontroller.signupUser)
.post(wrapAsync (usercontroller.signupData));



// Login page
router3.route("/login").get((req,res)=>
{
  req.flash("failure","you are not signed Up");
res.render("user/login.ejs");
})
.post(saveRedirectUrl,passport.authenticate('local', { failureFlash:true ,failureRedirect: '/login'}),usercontroller.loginpage);



  // logout route
  router3.get("/logout",usercontroller.logout);


module.exports=router3;
