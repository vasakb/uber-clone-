const express=require('express');
const rideModel = require("../models/rideModel");
const mapsService=require('../services/mapsService');


//service function for calculating fare:-


const calculateFare = async (origin, destination) => {

    const { distance, duration } =
        await mapsService.getDistanceTime(origin, destination);

    const distanceInKm = parseFloat(distance);

    // Convert formatted duration into total minutes
    const days = parseInt(duration.match(/(\d+) days?/)?.[1] || 0);
    const hours = parseInt(duration.match(/(\d+) hours?/)?.[1] || 0);
    const minutes = parseInt(duration.match(/(\d+) minutes?/)?.[1] || 0);

    const totalMinutes = (days * 1440) + (hours * 60) + minutes;

    const fares = {
        auto: Math.round(30 + (distanceInKm * 12) + (totalMinutes * 0.5)),

        car: Math.round(50 + (distanceInKm * 16) + (totalMinutes * 1)),

        motorcycle: Math.round(20 + (distanceInKm * 8) + (totalMinutes * 0.3))
    };

    console.log("Distance:", distance);
    console.log("Duration:", duration);
    console.log("Calculated fares:", fares);

    return fares;
};





//service function for creating a ride 
async function create_userRide(name,pickuploc,droploc,vehicle_type) {

    if(!name || !pickuploc || !droploc){
        throw new Error("All three fields are required");
    }

    const fares= await calculateFare(pickuploc,droploc);

    const user_ride=await rideModel.create({
        name:name,
        pickuploc:pickuploc,
        droploc:droploc,
        fare:fares[vehicle_type]
    });

    return user_ride;

}

module.exports={
    create_userRide,
    calculateFare
}