const express=require('express');
const rideService = require('../services/rideService');


module.exports.createRide=async(req,res)=>{

    /* req={
        method:"POST",
        headers:{},
        url:"/create_ride",
        body:{
            user_name:"akshara",
            pickuploc:"----",
            droploc:"----",
            vehicle_type:"auto"
        }
    } */

    const name=req.body.name;
    const pickuploc=req.body.pickuploc;
    const droploc=req.body.droploc;
    const vehicle_type=req.body.vehicle_type;

    try{

        const ride = await rideService.create_userRide(name,pickuploc,droploc,vehicle_type);
        return res.status(200).json(ride);

    }
    catch(err){
        return res.status(500).json({
            message:err.message
        })
    }

}


module.exports.getfare=async(req,res)=>{
    /* req={
    method:"GET",
    headers:{---},
    url:"/fare",
    query:{
        pickloc:"---",
        droploc:"----",
        vehicle_type:"----"
    } */

    try{

        const pickuploc = req.query.pickuploc || req.query.pickup;
        const droploc = req.query.droploc || req.query.destination;

        const fare=await rideService.calculateFare(pickuploc,droploc);

        return res.status(200).json(fare);
    }
    catch(err){
        return res.status(500).json({
            message:err.message
        })
    }

}