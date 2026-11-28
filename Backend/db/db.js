const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');

function connectTodb() {
    const mongoUri = process.env.MONGO_URI || process.env.DB_CONNECT;

    if (!mongoUri) {
        console.error("MongoDB Connection Error: Neither MONGO_URI nor DB_CONNECT is defined in environment variables.");
        return Promise.reject(new Error("Missing MongoDB connection URI"));
    }

    return mongoose.connect(mongoUri)
        .then(() => {
            const isAtlas = mongoUri.includes('mongodb+srv') || mongoUri.includes('.mongodb.net');
            console.log(`Connected to MongoDB ${isAtlas ? 'Atlas ' : ''}successfully!`);
        })
        .catch((err) => {
            console.error("MongoDB connection error:", err.message || err);
            throw err;
        });
}

module.exports = connectTodb;
