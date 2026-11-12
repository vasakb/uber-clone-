const { ModifiedPathsSnapshot } = require('mongoose');
const mapsService=require('../services/mapsService');

//controller function for getting the coordinates 
/* req={
        headers:"---",
        url:"/get_coordinates",
        body:{},
        query:{
            address="Chennai Central Station"
        }
    } */
module.exports.getCoordinates = async(req,res)=>{

    const address=req.query.address;

    try{
        const coordinates=await mapsService.getAddressCoordinates(address);
        return res.status(200).json(coordinates);
    }
    catch(err){

        return res.status(500).json({
            message: err.message
        });
    }
}

//controller function for getting the distance and time 
/* req={
    method:GET,
    headers:"----",
    body:{},
    query:{
        pickup:"chennai central",
        drop:"marina beach"
    }
} 
*/
module.exports.getDistanceTime=async(req,res)=>{

    const pickupaddress=req.query.pickupaddress;
    const dropaddress=req.query.dropaddress;

    try{
        const result= await mapsService.getDistanceTime(pickupaddress,dropaddress);
        /* result = {
            distance:500,
            duration:"----"
        }*/

        return res.status(200).json(result);

    }
    catch(err){
        return res.status(500).json({
            message: err.message
        });
    }

}

//controller function for getting random suggestions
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
module.exports.getRandomSuggestions=async(req,res)=>{

    const curr_address=req.query.curr_address;

    try{

        const suggestions = await mapsService.getAddressSuggestions(curr_address);
        return res.status(200).json(suggestions || []);
    }
    catch(err){
        return res.status(500).json({
            message: err.message
        });
    }

}
