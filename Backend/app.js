const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const cors = require('cors');
const userController = require("./controllers/userController.js");
const userRoutes = require("./routes/userRoutes.js");
const captainRouter = require("./routes/captainRouter.js");
const mapsRouter = require("./routes/mapsRoutes.js");
const rideRouter = require("./routes/rideRouter.js");
const cookieparser = require('cookie-parser');

// Allowed origins for CORS (production + development fallbacks)
const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:3000"
];

const configuredClientUrl = process.env.CLIENT_URL || process.env.FRONTEND_URL;
if (configuredClientUrl) {
    const customOrigins = configuredClientUrl
        .split(',')
        .map(url => url.trim().replace(/\/$/, ''))
        .filter(Boolean);
    allowedOrigins.push(...customOrigins);
}

const isOriginAllowed = (origin) => {
    if (!origin) return true; // Allow non-browser requests (e.g. mobile apps, curl)
    if (process.env.NODE_ENV !== 'production') return true; // Local development
    if (allowedOrigins.includes(origin)) return true;
    if (/^https:\/\/.*(uber-clone-frontend|myuber-clone-frontend).*\.vercel\.app$/.test(origin)) return true;
    return false;
};

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({
    origin: (origin, callback) => {
        if (isOriginAllowed(origin)) {
            callback(null, true);
        } else {
            callback(new Error(`CORS policy blocked access from origin: ${origin}`));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept']
}));

app.use(cookieparser());

app.use("/users", userRoutes);
app.use("/captain", captainRouter);
app.use("/captains", captainRouter);
app.use("/maps", mapsRouter);
app.use("/rides", rideRouter);

// Health check endpoint
app.get("/", (req, res) => {
    res.send("Hello World!!");
});

module.exports = app;
