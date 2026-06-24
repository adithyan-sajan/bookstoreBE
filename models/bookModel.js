const mongoose = require('mongoose');

const bookSchema = mongoose.Schema({
    title:{
        type:String,
        required:true,
        unique: true
    },
    author:{
        type:String,
        required:true
    },
    noPages:{
        type:Number,
        required:true
    },
    imgUrl:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    discountPrice:{
        type:Number,
        required:true,
        default:0
    },
    abstract:{
        type:String,
        required:true
    },
    publisher:{
        type:String,
        required:true
    },
    language:{
        type:String,
        required:true
    },
    isbn:{
        type:Number,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    uploadedImages:{
        type:Array,
        required:true
    },
    buyerMail:{
        type:String,
        default:""
    },
    sellerMail:{
        type:String,
        required:true
    }

})

const bookModel = mongoose.model('books', bookSchema);

module.exports = bookModel;