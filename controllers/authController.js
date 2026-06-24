const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken')

exports.registerUser = async (req, res) => {
    try {
        // , proPic, bio, userType
        let { userName, email, password } = req.body;
        if (!userName || !email || !password) {
            res.status(400).json({ message: "All Fields Required" });
        } else {
            let existingUser = await userModel.findOne({ email });
            if (existingUser) {
                res
                    .status(409)
                    .json({ message: "User with this email_Id is already registered" })
            } else {
                let hashedPswd = await bcrypt.hash(password, 10);
                let newUser = new userModel({ userName, email, password: hashedPswd });
                await newUser.save();
                res
                    .status(201)
                    .json({ message: `Successfully registered ${newUser.userName}` })
            }
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong in the server" });
    }
}


exports.loginUser = async (req, res) => {
    try {
        let { email, password } = req.body;
        let existingUser = await userModel.findOne({ email });
        if (!existingUser) {
            res.status(404).json({ message: "User with this email id is not registered, please register" })
        } else {
            let isPswdMatch = await bcrypt.compare(password, existingUser.password);
            if (isPswdMatch) {
                let payload = {
                    userName: existingUser.userName,
                    email: existingUser.email,
                    password: existingUser.password,
                    userType: existingUser.userType
                }
                let token = await jwt.sign(payload, process.env.jwtSecret);
                res.status(200).json({ message: "Login successfull", token, userType: existingUser.userType })
            } else {
                res.status(401).json({ message: "Incorrect password" })
            }
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong in Server" })
    }
}

exports.googleLogin = async (req, res) => {
    try {
        let { email, userName, proPic } = req.body;
        let existingUser = await userModel.findOne({ email });
        
        if (existingUser) {
            let payload = {
                userName: existingUser.userName,
                email: existingUser.email,
                userType: existingUser.userType
            }
            let token = await jwt.sign(payload, process.env.jwtSecret);
            // FIX: Added userType here
            res.status(200).json({ message: "Login successful", token, userType: existingUser.userType })
        } else {
            let newUser = new userModel({ email, userName, proPic, password: '123' });
            await newUser.save();
            let payload = {
                userName: newUser.userName,
                email: newUser.email,
                userType: newUser.userType
            }
            let token = await jwt.sign(payload, process.env.jwtSecret);
            // FIX: Added userType here
            res.status(200).json({ message: "Login successful", token, userType: newUser.userType })
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Something went wrong in the server' })
    }
}