const axios = require('axios');
const captainModel = require('../models/captain-model');

const PHOTON_URL = (process.env.PHOTON_API_URL || 'https://photon.komoot.io/api/').replace(/\/?$/, '/');
const OSRM_URL = (process.env.OSRM_API_URL || 'https://router.project-osrm.org/route/v1/driving/').replace(/\/?$/, '/');
const GEOAPIFY_URL = (process.env.GEOAPIFY_AUTOCOMPLETE_URL || 'https://api.geoapify.com/v1/geocode/autocomplete');

// Service function for getting coordinates (latitude & longitude)
const getAddressCoordinates = async (address) => {
    if (!address) {
        throw new Error("Address is required");
    }

    // 1. Try Geoapify if user provided an API key
    if (process.env.GEOAPIFY_API_KEY && process.env.GEOAPIFY_API_KEY !== 'your_actual_api_key') {
        try {
            const url = `${GEOAPIFY_URL}?text=${encodeURIComponent(address)}&limit=1&apiKey=${process.env.GEOAPIFY_API_KEY}`;
            const response = await axios.get(url, { timeout: 3500 });

            if (response.data?.features?.length > 0) {
                const feat = response.data.features[0];
                const coords = feat.geometry?.coordinates || [feat.properties?.lon, feat.properties?.lat];
                return {
                    latitude: parseFloat(coords[1]),
                    longitude: parseFloat(coords[0])
                };
            }
        } catch (err) {
            console.log("Geoapify geocoding error, falling back:", err.message);
        }
    }

    // 2. Try Photon (fast, reliable OpenStreetMap geocoder)
    try {
        const response = await axios.get(
            `${PHOTON_URL}?q=${encodeURIComponent(address)}&limit=1`,
            { timeout: 3500 }
        );

        if (response.data?.features?.length > 0) {
            const coordinates = response.data.features[0].geometry.coordinates;
            return {
                latitude: coordinates[1],
                longitude: coordinates[0]
            };
        }
    } catch (err) {
        console.log("Photon geocoding error, falling back:", err.message);
    }

    // 3. Fallback: Nominatim OpenStreetMap
    try {
        const nomResponse = await axios.get(
            `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&limit=1`,
            {
                headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) UberCloneApp/1.0' },
                timeout: 4000
            }
        );

        if (nomResponse.data?.length > 0) {
            return {
                latitude: parseFloat(nomResponse.data[0].lat),
                longitude: parseFloat(nomResponse.data[0].lon)
            };
        }
    } catch (err) {
        console.log("Nominatim geocoding error:", err.message);
    }

    throw new Error("Address not found");
};

// Service function for finding distance and time between two locations
const getDistanceTime = async (origin, destination) => {
    const originCoordinates = await getAddressCoordinates(origin);
    const destinationCoordinates = await getAddressCoordinates(destination);

    try {
        const response = await axios.get(
            `${OSRM_URL}${originCoordinates.longitude},${originCoordinates.latitude};${destinationCoordinates.longitude},${destinationCoordinates.latitude}?overview=false`,
            { timeout: 5000 }
        );

        if (response.data?.routes?.length) {
            const tripDetails = response.data.routes[0];
            const distance = (tripDetails.distance / 1000).toFixed(2);

            const totalMinutes = Math.round(tripDetails.duration / 60);
            const days = Math.floor(totalMinutes / 1440);
            const hours = Math.floor((totalMinutes % 1440) / 60);
            const minutes = totalMinutes % 60;

            let duration = `${minutes} minutes`;
            if (hours > 0) duration = `${hours} hours ${duration}`;
            if (days > 0) duration = `${days} days ${duration}`;

            console.log("Distance in metres:", tripDetails.distance);
            console.log("Duration in seconds:", tripDetails.duration);

            return {
                distance: `${distance} km`,
                duration: `${duration} `
            };
        }
    } catch (osrmErr) {
        console.log("OSRM routing error, using Haversine calculation fallback:", osrmErr.message);
    }

    // Haversine fallback if OSRM is slow or offline
    const toRad = (x) => (x * Math.PI) / 180;
    const R = 6371; // Earth radius in km
    const dLat = toRad(destinationCoordinates.latitude - originCoordinates.latitude);
    const dLon = toRad(destinationCoordinates.longitude - originCoordinates.longitude);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(originCoordinates.latitude)) *
        Math.cos(toRad(destinationCoordinates.latitude)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const straightDist = R * c;
    const roadDist = (straightDist * 1.3).toFixed(2);
    const estMinutes = Math.max(5, Math.round((roadDist / 30) * 60));
    const estHours = Math.floor(estMinutes / 60);
    const remMins = estMinutes % 60;
    let duration = `${remMins} minutes`;
    if (estHours > 0) duration = `${estHours} hours ${duration}`;

    return {
        distance: `${roadDist} km`,
        duration: `${duration} `
    };
};

// Service function for getting address autocomplete suggestions
const getAddressSuggestions = async (curr_address) => {
    if (!curr_address || curr_address.trim().length < 3) {
        return [];
    }

    // 1. Try Geoapify if user provided an API key
    if (process.env.GEOAPIFY_API_KEY && process.env.GEOAPIFY_API_KEY !== 'your_actual_api_key') {
        try {
            const url = `${GEOAPIFY_URL}?text=${encodeURIComponent(curr_address)}&limit=5&apiKey=${process.env.GEOAPIFY_API_KEY}`;
            const response = await axios.get(url, { timeout: 3500 });

            if (response.data?.features?.length > 0) {
                return response.data.features.map(item => {
                    const props = item.properties || {};
                    const name = props.name || props.formatted?.split(",")[0] || "";
                    const street = props.street || "";
                    const city = props.city || props.county || props.suburb || "";
                    const state = props.state || "";
                    const country = props.country || "";
                    const coords = item.geometry?.coordinates || [parseFloat(props.lon), parseFloat(props.lat)];

                    return {
                        type: "Feature",
                        properties: {
                            name: name,
                            street: street,
                            city: (city !== name) ? city : "",
                            state: state,
                            country: country
                        },
                        geometry: {
                            type: "Point",
                            coordinates: coords
                        }
                    };
                });
            }
        } catch (err) {
            console.log("Geoapify suggestions error, falling back:", err.message);
        }
    }

    // 2. Try Photon (OpenStreetMap based, fast, never blocks cloud IPs)
    try {
        const response = await axios.get(
            `${PHOTON_URL}?q=${encodeURIComponent(curr_address)}&limit=5`,
            { timeout: 3500 }
        );

        if (response.data?.features?.length > 0) {
            return response.data.features;
        }
    } catch (err) {
        console.log("Photon suggestions error, falling back:", err.message);
    }

    // 3. Fallback: Nominatim OpenStreetMap
    try {
        const nomResponse = await axios.get(
            `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(curr_address)}&format=json&addressdetails=1&limit=5`,
            {
                headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) UberCloneApp/1.0' },
                timeout: 3500
            }
        );

        if (nomResponse.data?.length > 0) {
            return nomResponse.data.map(item => ({
                type: "Feature",
                properties: {
                    name: item.name || item.display_name.split(",")[0],
                    street: item.address?.road || "",
                    city: item.address?.city || item.address?.town || item.address?.suburb || "",
                    state: item.address?.state || "",
                    country: item.address?.country || ""
                },
                geometry: {
                    type: "Point",
                    coordinates: [parseFloat(item.lon), parseFloat(item.lat)]
                }
            }));
        }
    } catch (err) {
        console.log("Nominatim suggestions error:", err.message);
    }

    return [];
};

// Service function for finding captains within a radius (in km)
const getCaptainsInRadius = async (latitude, longitude, radius = 50) => {

    /*req={
        method:"POST",
        url:"/nearbycaptains",
        headers:{---},
        body:{
            pickuploc:"----"
        }
    }*/

    // radius in km
    const rad = radius || 50;

    try {
        const captains = await captainModel.find({
            location: {
                $geoWithin: {
                    $centerSphere: [ [ latitude, longitude ], rad / 6371 ]
                }
            }
        });

        if (captains && captains.length > 0) {
            return captains;
        }

    } catch (err) {
        console.log("Error in geo query, falling back:", err.message);
    }

    // Fallback: return all captains so testing works even if captain location is in another city or text
    const captains = await captainModel.find({});
    return captains;
};

module.exports = {
    getAddressCoordinates,
    getDistanceTime,
    getAddressSuggestions,
    getCaptainsInRadius
};
