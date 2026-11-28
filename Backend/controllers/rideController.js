const express = require('express');
const userModel = require('../models/userModel');
const rideService = require('../services/rideService');
const mapsService = require('../services/mapsService');
const { sendMessageToSocketId } = require('../socket');
const rideModel = require('../models/rideModel');

module.exports.createRide = async (req, res) => {

    /* req={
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
            vehicle_type:"auto"
        }
    } 
    */

    try {
        //finding the logged in user 
        const user = await userModel.findOne({
            $or: [
                { _id: req.user_info?._id },
                { email: req.user_info?.email }
            ]
        });

        if (!user) {
            return res.status(401).json({
                message: "User not found. You may be using a Captain token. Please log in with a passenger account in an Incognito window."
            });
        }

        const userid = user._id;
        const pickuploc = req.body.pickuploc;
        const droploc = req.body.droploc;
        const vehicle_type = req.body.vehicle_type;

        //generating otp 
        const otp = rideService.getOtp();

        const ride = await rideService.create_userRide(
            userid, 
            pickuploc, 
            droploc, 
            vehicle_type, 
            otp,
            req.body.pickupCoords,
            req.body.dropCoords
        );
        /* ride={
            userid:"----",
            pickuploc:"----",
            droploc:"----",
            fare:"---"
        } */

        //find the nearby captains
        const pickuploc_coordinates = await mapsService.getAddressCoordinates(pickuploc);

        const nearby_captains = await mapsService.getCaptainsInRadius(pickuploc_coordinates.latitude, pickuploc_coordinates.longitude);

        console.log(`Found ${nearby_captains.length} nearby captain(s). Sending notifications...`);

        //sending ride details notification to each nearby captain !!
        nearby_captains.forEach((captain) => {
            if (captain.socketId) {
                sendMessageToSocketId(captain.socketId, { event: 'new-ride', data: ride });
            }
        });

        return res.status(200).json(ride);

    }
    catch (err) {
        return res.status(500).json({
            message: err.message
        })
    }

}

module.exports.getfare = async (req, res) => {
    /* req={
    method:"GET",
    headers:{---},
    url:"/fare",
    query:{
        pickloc:"---",
        droploc:"----",
        vehicle_type:"----"
    } */

    try {

        const pickuploc = req.query.pickuploc || req.query.pickup;
        const droploc = req.query.droploc || req.query.destination;

        const fare = await rideService.calculateFare(pickuploc, droploc);

        return res.status(200).json(fare);
    }
    catch (err) {
        return res.status(500).json({
            message: err.message
        })
    }

}

module.exports.update_ride_status = async (req, res) => {
    /* req={
        method:"POST",
        url:"/update_status",
        headers:{---},
        user_info:{
            email:"radhe@gmail.com",
            _id:"---"
        },
        body:{
            rideID:"----",
            captainID:"----"
        }
    } */

    try {
        const rideId = req.body.rideId || req.body.rideID;
        const captainID = req.body.captainId || req.body.captainID || req.user_info?._id;

        const status_updated_ride = await rideService.rideStatusUpdation(rideId, captainID);

        //ride status has been updated as "accepted"!!

        /*now the user should also know that his ride has been accepted 
        and he should also know about the captain who accepted his ride*/

        //these two informations(updated status and captain who accepted the ride) are available in status_updated_ride

        //therefore status_updated_ride should be sent as a mesg to the users socketID

        sendMessageToSocketId(status_updated_ride.userid.socketID, { event: 'ride-confirmed', data: status_updated_ride })

        return res.status(200).json(status_updated_ride);
    }
    catch (err) {
        console.log("Error in update_ride_status:", err.message);
        return res.status(500).json({
            message: err.message
        });
    }
}

module.exports.start_ride = async (req,res,next)=>{
    /* req={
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
    } */

    const rideId = req.body.rideId;
    const modified_ride = await rideService.start_the_ride(rideId);

    /*modified_ride = {
        _id:"---",
        pickuploc:"----",
        droploc:"-----",
        userid:{
            user who booked the ride his document
        },
        captain:{
            {captain who accepted  the ride }
        },
        status:"ongoing"
    }*/

    //status has been changed from accepted to ongoing 

    //now the user should also know that the rie has started and the status = "ongoing"

    //therefore modified_ride should be sent as a notification message to the users SocketId
    sendMessageToSocketId(modified_ride.userid.socketID, { event: "start-ride", data: modified_ride });

    return res.status(200).json(modified_ride);
    
}


module.exports.stopRide = async (req,res,next)=>{
    /* req={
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
    } */

    try{

        const rideId = req.body.rideId;

        const stopped_ride = await rideService.stop_ride(rideId);

        /* stopped_ride = {
            _id :"---",
            pickuploc:"----",
            droploc:"----",
            userid:{
                ----
            },
            captain:{
                {captain who completed the ride}
            },
            staus:'completed'

        } */

        // ride has been completed by the capatin

        /*now the user should also know that his ride has been completed !!
        and he should also n=know about the captain who completed his ride */

        //therefore stopped_ride should be sent as a message to the usersSocketId

        sendMessageToSocketId(stopped_ride.userid.socketID,{event:"stop-ride",data:stopped_ride});

        return res.status(200).json(stopped_ride);

    }
    catch(err){
        console.log("Error in update_ride_status:", err.message);
        return res.status(500).json({
            message: err.message
        });
    }

    
    
}