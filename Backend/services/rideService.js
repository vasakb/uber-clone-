const express = require('express');
const rideModel = require("../models/rideModel");
const mapsService = require('../services/mapsService');
const crypto = require('crypto');

// Simple function for generating OTP
function getOtp(num = 6) {
    const otp = crypto.randomInt(Math.pow(10, num - 1), Math.pow(10, num)).toString();
    return otp;
}

// Service function for calculating fare
const calculateFare = async (origin, destination) => {
    if (!origin || !destination) {
        throw new Error("Origin and destination are required");
    }

    const { distance, duration } = await mapsService.getDistanceTime(origin, destination);

    const distanceInKm = parseFloat(distance) || 0;

    // Convert formatted duration into total minutes safely
    const durationStr = duration || "";
    const days = parseInt(durationStr.match(/(\d+) days?/)?.[1] || 0);
    const hours = parseInt(durationStr.match(/(\d+) hours?/)?.[1] || 0);
    const minutes = parseInt(durationStr.match(/(\d+) minutes?/)?.[1] || 0);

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

// Service function for creating a ride 
async function create_userRide(userid, pickuploc, droploc, vehicle_type, otp) {

    if (!userid || !pickuploc || !droploc) {
        throw new Error("All three fields are required");
    }

    const fares = await calculateFare(pickuploc, droploc);

    const user_ride = await rideModel.create({
        userid: userid,
        pickuploc: pickuploc,
        droploc: droploc,
        fare: fares[vehicle_type],
        otp: otp
    });

    return user_ride;
}

async function rideStatusUpdation(rideID, captainID) {
    if (!rideID) {
        throw new Error("invalid ride ID");
    }

    const status_updated_ride = await rideModel.findByIdAndUpdate(
        rideID,
        {
            status: 'accepted',
            captain: captainID
        },
        { new: true }
    ).populate('captain').populate('userid').select('+otp');

    //capain who accepted the ride his ID should be stores inside the captain-field of ride-object

    return status_updated_ride;
}

async function start_the_ride(rideId) {
    if (!rideId) {
        throw new Error("invalid ride ID");
    }

    const modified_ride = await rideModel.findByIdAndUpdate(
        rideId,
        {
            status: 'ongoing'
        },
        { new: true }
    ).populate('userid').populate('captain');

    return modified_ride;


}

async function stop_ride(rideId){
    
    if(!rideId){
        throw new Error("invalid ride ID");
    }

    const stopped_ride = await rideModel.findByIdAndUpdate(
        rideId,
        {status:'completed'},
        {new:true}
    ).populate('userid').populate('captain');

    return stopped_ride;
}

module.exports = {
    create_userRide,
    calculateFare,
    rideStatusUpdation,
    getOtp,
    start_the_ride,
    stop_ride
};
