const express = require('express');
const rideModel = require("../models/rideModel");
const mapsService = require('../services/mapsService');

// In-memory cache for fares so booking a ride doesn't re-calculate over the network
const fareCache = new Map();
const FARE_CACHE_TTL = 1000 * 60 * 10; // 10 minutes

// Service function for calculating fare
const calculateFare = async (origin, destination) => {
    if (!origin || !destination) {
        throw new Error("Origin and destination are required");
    }

    const cacheKey = `${origin.toLowerCase().trim()}:${destination.toLowerCase().trim()}`;
    const cachedEntry = fareCache.get(cacheKey);
    if (cachedEntry && (Date.now() - cachedEntry.timestamp < FARE_CACHE_TTL)) {
        return cachedEntry.fares;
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

    // Save to cache
    if (fareCache.size > 200) {
        const oldestKey = fareCache.keys().next().value;
        fareCache.delete(oldestKey);
    }
    fareCache.set(cacheKey, { fares, timestamp: Date.now() });

    return fares;
};

// Service function for creating a ride 
async function create_userRide(name, pickuploc, droploc, vehicle_type) {
    if (!name || !pickuploc || !droploc) {
        throw new Error("All three fields are required");
    }

    const fares = await calculateFare(pickuploc, droploc);

    const user_ride = await rideModel.create({
        name: name,
        pickuploc: pickuploc,
        droploc: droploc,
        fare: fares[vehicle_type]
    });

    return user_ride;
}

module.exports = {
    create_userRide,
    calculateFare
};
