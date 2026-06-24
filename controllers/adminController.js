const bookModel = require("../models/bookModel");
const userModel = require("../models/userModel");

exports.getAllUsers = async (req, res) => {
    try {
        let allUsers = await userModel.find({ userType: 'user' }).select('-password')
        res.status(200).json(allUsers);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong in the server" })
    }
}

exports.deleteBook = async (req, res) => {
    try {
        let { id } = req.params
        let deletedBook = await bookModel.findByIdAndDelete(id)
        res.status(200).json({ message: "Successfully Deleted" })
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong in the server" })
    }
}

exports.deleteUser = async (req, res) => {
    try {
        let { id } = req.params
        let deletedUser = await userModel.findByIdAndDelete(id)
        res.status(200).json({ message: "user has been deleted" })
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong in the server" })
    }
}