const express=require('express');
const router=express.Router();
const rideController=require('../controllers/rideController');

const isLoggedIn=require("../middlewares/isLoggedIn");

//creating a ride 

/* 
req ={
    method:"POST",
    headers:{},
    url:"/create_ride",
    user_info:{
        email:"----",
        _id:"cfsgvhj5678vghbj..."
    }
    body:{
        pickuploc:"----",
        droploc:"----",
        
    }
} */

router.post("/create_ride",isLoggedIn,rideController.createRide);


/* get-requuest={
    method:"GET",
    headers:{---},
    url:"/fare",
    query:{
        pickuploc:"---",
        droploc:"----",
        vehicle_type:"----"
    }
} */

router.get("/fare",isLoggedIn,rideController.getfare)


/* post-request looks like this 

req={
    method:"POST",
    url:"/update_status",
    headers:{---},
    user_info:{
        email:"radhe@gmail.com",
        _id:"---"
    }
    body:{
        rideID:"----",
        captainID:"----"
    }
}
*/

router.post("/update_status",isLoggedIn,rideController.update_ride_status);


/* post request looks like this 
    req={
        method:"POST",
        url:"/start_ride",
        headers:{----},
        user_info:{
            email:"captains-emailid",
            _id:"---"
        }
        body:{
            rideId:"----"
        }
    }
*/

router.post("/start_ride",isLoggedIn,rideController.start_ride);


/* post request looks like this 
    req={
        method:"POST",
        url:"/stopride",
        headers:{----},
        user_info:{
            email:"---",
            _id:"----"
        }
        body:{
         rideId:"----"
        }
    }
*/


router.post("/stopride",isLoggedIn,rideController.stopRide);



module.exports=router;