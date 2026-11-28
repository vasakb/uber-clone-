
const mongoose = require('mongoose');
const expressValidator = require('express-validator');
const userModel = require('../models/userModel.js');
const isLoggedIn = require('../middlewares/isLoggedIn.js');

const isProduction = process.env.NODE_ENV === "production";

const cookieOptions = {
    httpOnly: true,
    secure: isProduction,               // true over HTTPS in production, false for local HTTP
    sameSite: isProduction ? "none" : "lax" // "none" allows cross-domain cookies between Render & Vercel
};

const registerUser = async function(req, res, next) {

    const errors = expressValidator.validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const em = req.body.email;
    const pass = req.body.password;

    const hashedPassword = await userModel.hashPassword(pass);

    if (
        !req.body.fullname.firstname ||
        !req.body.fullname.lastname ||
        !em ||
        !pass
    ) {
        throw new Error('All fields must be present');
    }

    // Check whether the user already exists
    const req_user = await userModel.findOne({ email: req.body.email });

    if (req_user) {
        return res.status(409).json({ message: "User already exists with this email" });
    }

    // Create the user
    const user = await userModel.create({

        fullname: {
            firstname: req.body.fullname.firstname,
            lastname: req.body.fullname.lastname
        },
        email: em,
        password: hashedPassword
    });

    // Generate the token
    const token = user.generateToken();

    // Store the token in a cookie
    res.cookie("token", token, cookieOptions);

    // Send the response
    res.status(201).json({
        message: "User registered successfully",
        user: user,
        token: token
    });
};


const loginUser = async function(req, res, next) {

    const errors = expressValidator.validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    // Find the user
    const user = await userModel.findOne({ email: req.body.email });

    if (!user) {
        return res.status(401).json("no such user exists");
    }

    // Verify the password
    const password = req.body.password;
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
        return res.status(401).json({
            message: "incorrect password please check password and email again !!"
        });
    }

    // Generate the token
    const token = user.generateToken();

    // Store the token in a cookie
    res.cookie("token", token, cookieOptions);

    // Send the response
    res.status(200).json({
        message: "User can login !!!",
        user: user,
        token: token
    });
};


const UserProfile = async function(req, res, next) {

    const user = await userModel.findOne({
        email: req.user_info.email
    });

    if (user) {
        return res.status(200).send(user);
    } else {
        return res.status(401).send("no such user exists !!! ");
    }
};


const logoutUser = async function(req, res, next) {

    // Clear the token cookie
    res.clearCookie("token", cookieOptions);

    res.send("user logged out successfully... !!!");
};


module.exports = {
    registerUser,
    loginUser,
    UserProfile,
    logoutUser
};
