const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
    userName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    proPic:{
        type:String
    },
    bio:{
        type:String
    },
    userType:{
        type:String,
        default:'user'
    }
})

const userModel = mongoose.model('users', userSchema);

module.exports = userModel;