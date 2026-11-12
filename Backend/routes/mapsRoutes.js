const express=require('express');
const router=express.Router();
const mapsController=require('../controllers/mapsController');
const isLoggedIn=require('../middlewares/isLoggedIn');



//Finding coordinates - lat and long
/* 
req={
    headers:"---",
    url:"/get_coordinates",
    body:{},
    query:{
        address="Chennai Central Station"
    }
} 
*/

router.get('/get_coordinates', isLoggedIn, mapsController.getCoordinates);

//(express automatically passes req and res to the getCoordinates function!!)


//Finding distance and time
/* 
req={
    method:GET,
    headers:"----",
    body:{},
    query:{
        pickup:"chennai central",
        drop:"marina beach"
    }
} 
*/
router.get("/get_dist_time",isLoggedIn,mapsController.getDistanceTime); 

//(express automatically passes req and res to getDistanceTime function)




//Finding random suggestions for the given location
/* 
req={
    method:"GET",
    headers:{-----},
    url:"/suggestions",
    query:{
        curr_address=:"------"
    }
}
*/
router.get("/suggestions",isLoggedIn,mapsController.getRandomSuggestions);

//express will automatically send the req and res to getRandomSuggestions function







module.exports=router;