const axios = require('axios');

// In-memory cache to make repeated searches instant (0ms) and avoid hitting API rate limits
const suggestionsCache = new Map();
const coordinatesCache = new Map();
const CACHE_TTL_MS = 1000 * 60 * 15; // Cache for 15 minutes

const getFromCache = (cache, key) => {
    if (!key) return null;
    const normalizedKey = key.toLowerCase().trim();
    const entry = cache.get(normalizedKey);
    if (entry && (Date.now() - entry.timestamp < CACHE_TTL_MS)) {
        return entry.data;
    }
    return null;
};

const saveToCache = (cache, key, data) => {
    if (!key) return;
    const normalizedKey = key.toLowerCase().trim();
    // Keep cache bounded to 300 entries to prevent memory buildup
    if (cache.size > 300) {
        const oldestKey = cache.keys().next().value;
        cache.delete(oldestKey);
    }
    cache.set(normalizedKey, {
        data,
        timestamp: Date.now()
    });
};

// Service-function for getting coordinates (latitude & longitude)
const getAddressCoordinates = async (address) => {
    if (!address || typeof address !== 'string') {
        throw new Error("Address is required");
    }

    // 1. Check cache first
    const cached = getFromCache(coordinatesCache, address);
    if (cached) {
        return cached;
    }

    // 2. Query Nominatim first (fast & reliable, ~800ms)
    try {
        const nomResponse = await axios.get(
            `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&limit=1`,
            {
                headers: { 'User-Agent': 'UberCloneApp/1.0' },
                timeout: 2500
            }
        );

        if (nomResponse.data && nomResponse.data.length > 0) {
            const coords = {
                latitude: parseFloat(nomResponse.data[0].lat),
                longitude: parseFloat(nomResponse.data[0].lon)
            };
            saveToCache(coordinatesCache, address, coords);
            return coords;
        }
    } catch (nomErr) {
        console.log("Nominatim geocoding failed, trying Photon fallback:", nomErr.message);
    }

    // 3. Fallback: Photon API with a short timeout
    try {
        const response = await axios.get(
            `${process.env.PHOTON_API_URL}?q=${encodeURIComponent(address)}`,
            { timeout: 1500 }
        );

        if (response.data?.features && response.data.features.length > 0) {
            const coordinates = response.data.features[0].geometry.coordinates;
            const coords = {
                latitude: coordinates[1],
                longitude: coordinates[0]
            };
            saveToCache(coordinatesCache, address, coords);
            return coords;
        }
    } catch (err) {
        console.log("Photon geocoding fallback also failed:", err.message);
    }

    throw new Error("Address not found");
};

// Service-function for finding distance and time between two locations
const getDistanceTime = async (origin, destination) => {
    // Look up origin and destination coordinates in parallel for 2x faster calculation
    const [originCoordinates, destinationCoordinates] = await Promise.all([
        getAddressCoordinates(origin),
        getAddressCoordinates(destination)
    ]);

    const response = await axios.get(
        `${process.env.OSRM_API_URL}${originCoordinates.longitude},${originCoordinates.latitude};${destinationCoordinates.longitude},${destinationCoordinates.latitude}?overview=false`,
        { timeout: 4000 }
    );

    if (!response.data.routes || response.data.routes.length === 0) {
        throw new Error("Unable to calculate route");
    }

    const tripDetails = response.data.routes[0];
    const distance = (tripDetails.distance / 1000).toFixed(2);
    
    // Calculate duration breakdown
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

// Service-function for getting address autocomplete suggestions
const getAddressSuggestions = async (curr_address) => {
    if (!curr_address || typeof curr_address !== 'string' || curr_address.trim().length < 3) {
        return [];
    }

    // 1. Check cache first (instant response: 0ms)
    const cached = getFromCache(suggestionsCache, curr_address);
    if (cached) {
        return cached;
    }

    // 2. Query Nominatim first (bypasses the dead Photon 3-second wait)
    try {
        const nomResponse = await axios.get(
            `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(curr_address)}&format=json&addressdetails=1&limit=5`,
            {
                headers: { 'User-Agent': 'UberCloneApp/1.0' },
                timeout: 2500
            }
        );

        if (nomResponse.data && nomResponse.data.length > 0) {
            // Map Nominatim results into the exact GeoJSON format expected by Locations.jsx
            const formatted = nomResponse.data.map(item => ({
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

            saveToCache(suggestionsCache, curr_address, formatted);
            return formatted;
        }
    } catch (nomErr) {
        console.log("Nominatim suggestions failed, trying Photon fallback:", nomErr.message);
    }

    // 3. Fallback: Photon API with a tight 1.5s timeout
    try {
        const response = await axios.get(
            `${process.env.PHOTON_API_URL}?q=${encodeURIComponent(curr_address)}&limit=5`,
            { timeout: 1500 }
        );

        if (response.data?.features && response.data.features.length > 0) {
            saveToCache(suggestionsCache, curr_address, response.data.features);
            return response.data.features;
        }
    } catch (err) {
        console.log("Photon suggestions fallback also failed:", err.message);
    }

    return [];
};

module.exports = {
    getAddressCoordinates,
    getDistanceTime,
    getAddressSuggestions
};
