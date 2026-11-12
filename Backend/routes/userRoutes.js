const express=require('express');
const router=express.Router();
const expressValidator=require('express-validator');
const {registerUser,loginUser,UserProfile,logoutUser}=require('../controllers/userController');
const isLoggedIn=require('../middlewares/isLoggedIn');


router.post('/register',[
    expressValidator.body('email').isEmail(),
    expressValidator.body('fullname.firstname').isLength({min:3}).withMessage("first name must be atleast 3 characters"),
    expressValidator.body('password').isLength({min:6}).withMessage("password must be atleast 6 characters!!")   
    
],registerUser)

router.post("/loginuser",[
    expressValidator.body('email').isEmail().withMessage("Invalid Email..."),
    expressValidator.body('password').isLength({min:6}).withMessage("password must be atleast 6 characters!!")
],loginUser)

router.get("/profile",isLoggedIn,UserProfile);

router.get("/logoutuser",logoutUser);





module.exports=router;