const express=require('express');
const router=express.Router();
const expressValidator=require('express-validator');
const {createCaptain,captainLogin,getNearbyCaptains}=require('../controllers/captainController');
const isLoggedIn=require('../middlewares/isLoggedIn.js');
const captainModel = require('../models/captain-model.js');
const mapsService = require('../services/mapsService.js');

router.post("/createcaptain", [
    // First name
    expressValidator.body('fullname.firstname')
        .trim()
        .notEmpty().withMessage("First name is required")
        .isLength({ min: 3 })
        .withMessage("First name must be at least 3 characters"),

    // Last name
    expressValidator.body('fullname.lastname')
        .trim()
        .notEmpty().withMessage("Last name is required")
        .isLength({ min: 3 })
        .withMessage("Last name must be at least 3 characters"),

    // Email
    expressValidator.body('email')
        .trim()
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Please enter a valid email"),

    // Password
    expressValidator.body('password')
        .notEmpty().withMessage("Password is required")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters"),

    // Phone number
    expressValidator.body('phonenum')
        .notEmpty().withMessage("Phone number is required")
        .isMobilePhone('any')
        .withMessage("Please enter a valid phone number"),

    // Vehicle color
    expressValidator.body('vehicle_color')
        .trim()
        .notEmpty().withMessage("Vehicle color is required"),

    // Vehicle plate number
    expressValidator.body('plate_num')
        .trim()
        .notEmpty().withMessage("Vehicle plate number is required"),

    // Vehicle capacity
    expressValidator.body('vehicle_capacity')
        .notEmpty().withMessage("Vehicle capacity is required")
        .isInt({ min: 1 })
        .withMessage("Vehicle capacity must be at least 1"),

    // Vehicle type
    expressValidator.body('vehicleType')
        .notEmpty().withMessage("Vehicle type is required")
        .isIn(['car', 'motorcycle', 'auto'])
        .withMessage("Vehicle type must be car, motorcycle, or auto"),

    // Location
    expressValidator.body('location')
        .trim()
        .notEmpty().withMessage("Location is required")
], createCaptain);

router.post("/logincaptain",[
    expressValidator.body('email').isEmail().withMessage("Invalid Email..."),
    expressValidator.body('password').isLength({min:6}).withMessage("password must be of minimum 6 characters !!!")
],captainLogin);

module.exports=router;