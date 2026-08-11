
// const dns=require("dns");

// dns.setServers(["1.1.1.1","8.8.8.8"]);
// // dns.setDefaultResultOrder('ipv4first');

if(process.env.NODE_ENV!="production")
{
  require('dotenv').config();
};

const express=require("express");

const app=express();

const port=1000;

const mongoose =require("mongoose");



const listing=require("./models/listing.js");

const reviews=require("./models/reviews.js");

const path=require("path");

app.set("view engine","ejs");

app.set("views",path.join(__dirname, "views"));

app.use(express.urlencoded({extended: true}));       // express built in middileware

const methodoverride=require("method-override");

app.use(methodoverride("_method"));  // express built in middileware

const ejsMate=require("ejs-mate");

app.engine("ejs",ejsMate);

app.use(express.static(path.join(__dirname, "public")));

const wrapAsync=require("./errorHandling/wrapAsync.js");

const ExpressError=require("./errorHandling/ExpressError.js");

const listingSchema=require("./Schema.js");

const reviewSchema=require("./review.js");

const listingRoute=require("./routes/listing.js");

const reviewRoute=require("./routes/review.js");

const MongoStore = require('connect-mongo').default;

const session=require("express-session");

const flash=require("connect-flash");

const passport=require("passport");

const localStrategy=require("passport-local");

const User=require("./models/user.js");

const UserRouter = require("./routes/user.js");


const db_Url=process.env.ATLASDB_URL;

const store=MongoStore.create({  //mongo store related information
  mongoUrl:db_Url,
  crypto:{
    secret:
      process.env.SECRET,
    },
    touchAfter:24*3600,
});

store.on("error",()=>
{
  console.log("some error occured:",error)
})
const sessionOptions={
  store,
  secret:process.env.SECRET,
  resave:false,
  saveUninitialized:false,
  cookie:{
    expires:Date.now() + 7*24*60*60*1000,
    maxAge:7*24*60*60*1000,
    httpOnly:true,
  },
};

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());         // password authenticaton code it is middleware
app.use(passport.session());  //this indentify that same user is browsing the page multiple time or the different user 
passport.use(new localStrategy(User.authenticate()));   // user ko local strategy ke sath authenticate  kro 

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// demo user 
// app.get("/demo",async(req,res)=>
// {
// let fakeuser=new User({
//   email:"saurya12345@gmail.com",
//   username:"saurya",
// });
// let registereduser=await User.register(fakeuser,"saurya");
// res.send(registereduser);
// });



app.use((req,res,next)=>
{
  res.locals.success=req.flash("success");
  res.locals.failure=req.flash("failure");
  res.locals.currUser=req.user;
  next();
});

// all listing related routes
app.use("/listings",listingRoute);

// all reviews related routes 
app.use("/listings/:id",reviewRoute);

// all rouyes related to user login and signup
app.use("/",UserRouter);



console.log("this is the dbatlas url:",db_Url);
// Database connection to server
main().then(()=>
{
console.log("connected to DB");    
}).catch((err)=>
{
    console.log(err);                     
});


async function main() {
  await mongoose.connect(db_Url);
};




// activating the server

app.listen(port,()=>{
 console.log(`the server is active on port ${port}`);
});




app.all(/.*/,(req,res,next)=>     // this is THE CATCH-ALL ROUTE (If no route above matches, this fires)

{
  next( new ExpressError(404,"Page not found"))
});

// ERROR HANDELLING

app.use((err,req,res,next)=>
{
  let{status=500,message="something went wrong"}=err;
  // / res.status(status).send(message);
  // console.log(err);
  res.render("listings/error",{err});
  //  res.send("something went wrong");

}); 