//this file is used to manage the structure of data and interaction with DB

import mongoose from "mongoose";

 const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
    },
     address:{
        type:String,
        required:true
    },
 })

 export default mongoose.model("User",userSchema);