const express=require('express');
const router=express.Router();
const rideController=require('../controllers/rideController');

const isLoggedIn=require("../middlewares/isLoggedIn");

//creating a ride 

/* 
post-request={
    method:"POST",
    headers:{},
    url:"/create_ride",
    body:{
        name:"akshara",
        pickuploc:"----",
        droploc:"----",
        vehicle_type:"auto"
    }
} */

router.post("/create_ride",isLoggedIn,rideController.createRide);


/* get-requuest={
    method:"GET",
    headers:{---},
    url:"/fare",
    query:{
        pickloc:"---",
        droploc:"----",
        vehicle_type:"----"
    }
} */

router.get("/fare",isLoggedIn,rideController.getfare)



module.exports=router;