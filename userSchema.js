const mongoose = require('mongoose')

const addressSchema = new mongoose.Schema({
    address_line_1 : {type:String , required:true},
    address_line_2 : {type:String , required:true},
    area : {type:String , required:true},
    landmark : {type:String},
    city : {type:String},
    state : {type:String},
    nation : {type:String},
    pincode : {type:Number},

})

const userSchema = new mongoose.Schema({
    first_Name : {type:String , required:true},
    last_Name : {type:String , required:true},
    email : {type:String , required:true},
    mobile_Number: {type:Number , required:true},
    password : {type:String , required:true},
    gender : {type:String , required:true},
    address : {type:String , required:true}
    // need address to be stored in an array for multiple addresses of a single user

})