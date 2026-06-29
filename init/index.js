const mongoose=require("mongoose");
const initData=require("./data.js");
const listing=require("../models/listing.js");
main().then(()=>
{
 
console.log("connected to DB");
}).catch((err)=>
{
    console.log(err);
})
 
async function main() {        
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
};



  const initDB=async ()=>         // function made for deleting prevoius data and initializing new fresh data
  {
  await listing.deleteMany({});
  initData.data=initData.data.map((obj)=>({...obj, owner:"6a3e6c910500186136b5927e"}));
  await listing.insertMany(initData.data);
    
   console.log("data was initailised");
  };


   initDB();       //function calling

