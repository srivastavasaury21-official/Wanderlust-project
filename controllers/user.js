const User=require("../models/user.js");
module.exports.signupUser=(req,res)=>
{
//   res.send("fill form");
res.render("user/signup.ejs");

};

module.exports.signupData=async(req,res)=>
{
   try{
    let {username,email,password}=req.body;
  const newUser=new User({username,email});
  const registeredUser=await User.register(newUser,password);  
  console.log(registeredUser);
  req.login(registeredUser, (err)=>
   
    {
      if(err)
      {
        next(err);
      }
      req.flash("success","welcome to Wanderlust");
  res.redirect("/listings");
   });
   }catch(error)
{
    req.flash("failure",error.message);
    res.redirect("/signup");
}
};


module.exports.loginpage=function(req, res) {
    req.flash("success","welcome back to wanderlust!");
    let redirectUrl=res.locals.redirectUrl || "/listings";
    console.log("this is the redirect url:",redirectUrl);
    res.redirect(redirectUrl);
  };

  module.exports.logout=(req,res,next)=>
  {
    req.logout((err)=>
    {
      if(err)
      {
        next(err);
      }
      req.flash("success","you logged out successfully!");
      res.redirect("/listings");
    });
  };