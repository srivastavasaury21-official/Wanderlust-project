const listing=require("../models/listing.js");
const reviews=require("../models/reviews.js");
const user=require("../models/user.js")
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const maptoken=process.env.MAPBOX_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: maptoken });
module.exports.index=async (req,res,next)=>
{

  const alllistings= await listing.find({});
  res.render("listings/index",{alllistings});
};


module.exports.formrender=(req,res)=>                
//this is written above the read route because when the request is being 
// send then by server the new is treated as id 
//  and being find out altough new is not the id so to remove this confusion from server side we 
// we wrote it above the id route .
   
{
  
  res.render("listings/new",);
};

module.exports.newform=async (req,res,next)=>
{ 
  let response=await geocodingClient.forwardGeocode({
  query: req.body.location,
  limit: 1
})
  .send();
  // let body=req.body;
    console.log("THIS IS THE DATA OF THE NEW FORM BODY :",req.body);
    /* yeh server side validation error set kr diya ha aur error bhi aa rha ha 
      lekin woh data toh print ho ja rha ha ex- price number hona chiye aur uske liye 
      server side validation error bta rha ha lekin woh wrong input save bhi ho ja rhi 
      ha toh ab hum is server side valiation ko middleware function se ander likh dennge
       jisse ki save hi na woh galat input*/  
;
let url=req.file.path;
let filename=req.file.filename;   // THIS IS THE DATA OF THE IMAGE WHICH IS UPLOADED BY MULTER AND STORED IN CLOUDINARY
console.log("THIS IS THE URL OF THE IMAGE :",url);
console.log("THIS IS THE FILENAME OF THE IMAGE :",filename);
    let {title,description,price,location,country}=req.body;
   const newlist= new listing({
        title:title,
        description:description,
        price:price,
        location:location,
        country:country,
   });
  // console.log(newlist.title);
  newlist.owner=req.user._id;

  newlist.image={
    filename:filename,
    url:url,};
    newlist.geometry=response.body.features[0].geometry;

    // console.log("HERE THE DATA OF COORDINATES ARE RECIEVED :",newlist.geometry);

   let savelisting=await newlist.save();
  //  let newresponse=await newlist.findById(id);
  //  newresponse.geometry=response.body.features[0].geometry;
  //  await newresponse.save();
  //  console.log("THIS IS THE DATA OF THE SAVED LISTING :",savelisting);
   req.flash("success","New listing created successfuly");
   res.redirect("/listings");
};



module.exports.showlist=async (req,res,next)=>
{
  let {id}=req.params;
  console.log(id);
  
  const lists=await listing.findById(id).populate("owner").populate({path:"reviews",populate:{path:"author"}});
  // console.log("DATA OF OWNER",lists[owner]);

  //  lists.geometry=req.body.features[0].geometry;
// console.log("HERE THE DATA OF COORDINATES ARE RECIEVED :",lists.geometry);
// console.log("HERE THE DATA OF LISTING IS RECIEVED :",lists);
  //  console.log( 'the data of the owner from list :',lists.owner);
  //  console.log( 'this is the curr owner :',res.locals.currUser);
  
  if(!lists)
   {
       req.flash("failure","some error");
       res.redirect("/listings");

   }


  //  console.log("THIS IS THE DATA OF THE currUser :",req.user);
  res.render("listings/show",{lists});
};



module.exports.editlist=async (req,res,next)=>
  {
    let{id}=req.params;
    const searchid= await listing.findById(id);
    // console.log("THIS IS THE DATA OF SEARCH ID :",searchid);
    let originalurl=searchid.image.url;
    originalurl.replace("upload","upload/w_200");
   res.render("listings/edit",{searchid,originalurl});

};



module.exports.updatelist=async (req,res,next)=>
{
  let{id}=req.params;
  let checkListings= await listing.findById(id);
  if(!checkListings.owner._id.equals(res.locals.currUser._id))
  {
  req.flash("failure","you don't have permission to edit ");   //this is when user sends direct api request to edit from free open api source then it is a checkpoint
   return res.redirect(`/listings/${id}`);
  };
  let fetchData=await  listing.findByIdAndUpdate(id,{...req.body.searchid});
  // console.log("THIS IS THE DATA OF THE FETCHED LISTING :",fetchData);
  if(typeof req.file !== "undefined")
  {
       let url=req.file.path;
let filename=req.file.filename;
  fetchData.image={
    filename:filename,
    url:url,};
   let newresponse=fetchData.geometry;
   
    // console.log("THIS IS THE DATA OF THE checklisting:",fetchData);

  await fetchData.save();
  }

       req.flash("success","New listing updated successfuly");
  res.redirect(`/listings/${id}`);
};


module.exports.deletelist=async (req,res,next)=>
{
    let{id}=req.params;
    await listing.findByIdAndDelete(id);
       req.flash("success","New listing deleted successfuly");
    res.redirect("/listings");
};

module.exports.searchlist=async (req,res,next)=>
{
  let{searchCountry,id}=req.body;
  let searchList=await listing.find({country:searchCountry});
  if(searchList.length==0)
  {
    req.flash("failure","No listings found for the specified country");
    res.redirect("/listings");
  }
  else
  {
    req.flash("success",`here are the listings for ${searchCountry}`);
    res.render("listings/search",{searchList});
  }

};