const mongoose=require("mongoose");       // defining schema 
const listingschema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description:String,
    image: {
        filename:String,
        url:String,
    },

    price:Number,
    location:String,
    country:String,
    reviews:[
        {
            type:mongoose.Schema.ObjectId,
            ref:"review",
        },
    ],
   
    owner:
    {
       type:mongoose.Schema.ObjectId,
       ref:"User",
    },
    geometry: {
    type: {
      type: String, // Don't do `{ location: { type: String } }`
      enum: ['Point'], // 'location.type' must be 'Point'
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    },
},


});
const listing=mongoose.model("listing",listingschema);
module.exports=listing;