const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");

exports.getUserDetails = async (req, res) => {
    try {
        let email = req.userMail;
        let userDetails = await userModel.findOne({email}).select('-password');
        res.status(200).json(userDetails);
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Something went wrong in the server"})
    }
}

exports.updateProfile = async (req, res) => {
    try {
        let {userName, password, bio, proPic} = req.body;
        proPic = req.file ? req.file.filename : proPic;
        // console.log(req.file)
        let {id} = req.params;
        let existingUser = userModel.findById(id);
        if ( !password ) {
            let updatedUser = await userModel.findByIdAndUpdate(id, {
                userName, bio, proPic
            }, { returnDocument: 'after' });

            res.status(200).json(updatedUser);
        } else {
            let hashedPswd = await bcrypt.hash(password, 10);
            let updatedUser = await userModel.findByIdAndUpdate(id, {
                userName, password: hashedPswd, bio, proPic
            }, { returnDocument: 'after' });

            res.status(200).json(updatedUser);
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message : "Something went wrong in the server" });
    }
}