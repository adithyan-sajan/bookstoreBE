const reviewModel = require('../models/reviewModel');

exports.addReview = async (req, res) => {
    try {
        let {userName, email, userReview} = req.body;
        let existingReview = await reviewModel.findOne({email});
        if (existingReview){
            res.status(409).json({ message : "Already posted a review"});
        } else {
            let newReview = await new reviewModel({ userName, email,  userReview})
            await newReview.save();
            res.status(201).json({ message : "Review added successfully"});
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message : "Something went wrong in server" })
    }
}

exports.getAllReviews = async ( req, res ) => {
    try {

        let allReviews = await reviewModel.find();
        res.status(200).json({message : "Fetched reviews successfully", allReviews});
        
    } catch (error) {
        console.log(error);
        res.status(500).json({ message : "Something went wrong in server" });
    }
}