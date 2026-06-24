const mongoose = require('mongoose');


const reviewSchema = new mongoose.Schema({
    userName:{
        type : String,
        required :true
    },
    email:{
        type : String,
        required :true,
        unique : true
    },
    userReview:{
        type : String,
        required :true
    }
})

const reviewModel = mongoose.model('reviews', reviewSchema);
module.exports = reviewModel;
