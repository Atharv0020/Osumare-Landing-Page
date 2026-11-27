const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  name:{type:String,required:true,trim:true,maxlength:100},
  email:{type:String,required:true,trim:true,lowercase:true,maxlength:160},
  phone:{type:String,trim:true,maxlength:30,default:""},
  message:{type:String,required:true,trim:true,maxlength:3000},
  emailStatus:{type:String,enum:["sent","not_configured","failed"],default:"not_configured"}
},{timestamps:true});
module.exports = mongoose.model("Contact",schema);
