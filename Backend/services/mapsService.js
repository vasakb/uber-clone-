const axios=require('axios');

//service-function for getting the coordinates 
const getAddressCoordinates = async (address) => {

    try {
        const response = await axios.get(
            `${process.env.PHOTON_API_URL}?q=${encodeURIComponent(address)}`,
            { timeout: 3500 }
        );

        if (response.data.features && response.data.features.length > 0) {
            const coordinates = response.data.features[0].geometry.coordinates;
            console.log("Matched location (Photon):", response.data.features[0].properties);
            return {
                latitude: coordinates[1],
                longitude: coordinates[0]
            };
        }
    } catch (err) {
        console.log("Photon geocoding failed or timed out, trying Nominatim fallback:", err.message);
    }

    // Fallback: Nominatim OpenStreetMap
    const nomResponse = await axios.get(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&limit=1`,
        {
            headers: { 'User-Agent': 'UberCloneApp/1.0' },
            timeout: 4000
        }
    );

    if (!nomResponse.data || nomResponse.data.length === 0) {
        throw new Error("Address not found");
    }

    return {
        latitude: parseFloat(nomResponse.data[0].lat),
        longitude: parseFloat(nomResponse.data[0].lon)
    };
};

//srvice-function for finding the distance and time 
const getDistanceTime = async (origin, destination) => {

    const originCoordinates = await getAddressCoordinates(origin);
    const destinationCoordinates = await getAddressCoordinates(destination);

    const response = await axios.get(
        `${process.env.OSRM_API_URL}${originCoordinates.longitude},${originCoordinates.latitude};${destinationCoordinates.longitude},${destinationCoordinates.latitude}?overview=false`
    );

    if (!response.data.routes || response.data.routes.length === 0) {
        throw new Error("Unable to calculate route");
    }

    const tripDetails = response.data.routes[0];

    const distance = (tripDetails.distance / 1000).toFixed(2);
    
    //for duration:-
    const totalMinutes = Math.round(tripDetails.duration / 60);

    const days = Math.floor(totalMinutes / 1440);
    const hours = Math.floor((totalMinutes % 1440) / 60);
    const minutes = totalMinutes % 60;

    let duration = `${minutes} minutes`;

    if (hours > 0) {
        duration = `${hours} hours ${duration}`;
    }

    if (days > 0) {
        duration = `${days} days ${duration}`;
    }

    console.log("Distance in metres:", tripDetails.distance);
    console.log("Duration in seconds:", tripDetails.duration);

    return {
        distance: `${distance} km`,
        duration: `${duration} `
    };
};


//service-function for getting random suggestions 
const getAddressSuggestions = async (curr_address) => {

    try {
        const response = await axios.get(
            `${process.env.PHOTON_API_URL}?q=${encodeURIComponent(curr_address)}&limit=5`,
            { timeout: 3000 }
        );

        if (response.data?.features && response.data.features.length > 0) {
            return response.data.features;
        }
    } catch (err) {
        console.log("Photon API failed/timed out, using Nominatim fallback:", err.message);
    }

    // Fallback to Nominatim OpenStreetMap so suggestions are reliable and fast
    try {
        const nomResponse = await axios.get(
            `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(curr_address)}&format=json&addressdetails=1&limit=5`,
            {
                headers: { 'User-Agent': 'UberCloneApp/1.0' },
                timeout: 3500
            }
        );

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
    } catch (nomErr) {
        console.log("Nominatim fallback also failed:", nomErr.message);
        return [];
    }
};


//


module.exports = {
    getAddressCoordinates,
    getDistanceTime,
    getAddressSuggestions
};

