import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default Leaflet marker icons in Vite/bundlers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Red icon for Destination marker
const redIcon = L.icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const LiveTracking = (props) => {
    const mapRef = useRef(null);
    const mapInstance = useRef(null);
    const pickupMarkerRef = useRef(null); // Blue Pickup / Current Location marker
    const dropMarkerRef = useRef(null);   // Red Destination marker

    // 1. Initialize Map
    useEffect(() => {
        const defaultLat = props.pickupCoords?.lat || 28.6139;
        const defaultLng = props.pickupCoords?.lng || 77.2090;

        mapInstance.current = L.map(mapRef.current, { zoomControl: false }).setView([defaultLat, defaultLng], 14);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(mapInstance.current);

        // Place initial pickup marker
        pickupMarkerRef.current = L.marker([defaultLat, defaultLng]).addTo(mapInstance.current);

        // Update with live device GPS if no explicit pickupCoords yet
        const watchId = navigator.geolocation.watchPosition((position) => {
            const { latitude, longitude } = position.coords;
            if (!props.pickupCoords) {
                if (pickupMarkerRef.current) {
                    pickupMarkerRef.current.setLatLng([latitude, longitude]);
                }
                if (!props.dropCoords && mapInstance.current) {
                    mapInstance.current.setView([latitude, longitude], 15);
                }
            }
        });

        return () => {
            navigator.geolocation.clearWatch(watchId);
            if (mapInstance.current) {
                mapInstance.current.remove();
                mapInstance.current = null;
            }
        };
    }, []);

    // 2. Update Pickup Pin when pickupCoords changes
    useEffect(() => {
        if (!mapInstance.current || !props.pickupCoords?.lat) return;

        const { lat, lng } = props.pickupCoords;

        if (!pickupMarkerRef.current) {
            pickupMarkerRef.current = L.marker([lat, lng]).addTo(mapInstance.current);
        } else {
            pickupMarkerRef.current.setLatLng([lat, lng]);
        }

        if (!props.dropCoords) {
            mapInstance.current.setView([lat, lng], 15);
        }
    }, [props.pickupCoords]);

    // 3. Pop up Red Pin when Drop Location is chosen & zoom to show both pins
    useEffect(() => {
        if (!mapInstance.current || !props.dropCoords?.lat) return;

        const { lat, lng } = props.dropCoords;

        // Place or update Red Destination Marker
        if (!dropMarkerRef.current) {
            dropMarkerRef.current = L.marker([lat, lng], { icon: redIcon }).addTo(mapInstance.current);
        } else {
            dropMarkerRef.current.setLatLng([lat, lng]);
        }

        // Fit map view so both the pickup pin and red drop pin are in view
        if (pickupMarkerRef.current) {
            const bounds = L.latLngBounds([
                pickupMarkerRef.current.getLatLng(),
                [lat, lng]
            ]);
            mapInstance.current.fitBounds(bounds, { padding: [60, 60] });
        } else {
            mapInstance.current.setView([lat, lng], 14);
        }
    }, [props.dropCoords]);

    return <div ref={mapRef} className="h-full w-full" />;
};

export default LiveTracking;
