const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');

function sanitizeMongoUri(rawUri) {
    if (!rawUri || typeof rawUri !== 'string') return '';
    let uri = rawUri.trim();
    // Strip surrounding quotes if wrapped first ("..." or '...')
    if ((uri.startsWith('"') && uri.endsWith('"')) || (uri.startsWith("'") && uri.endsWith("'"))) {
        uri = uri.slice(1, -1).trim();
    }
    // Strip leading env variable name if pasted into Render value box (MONGO_URI=... or DB_CONNECT=...)
    if (uri.startsWith('MONGO_URI=')) {
        uri = uri.slice('MONGO_URI='.length).trim();
    } else if (uri.startsWith('DB_CONNECT=')) {
        uri = uri.slice('DB_CONNECT='.length).trim();
    }
    // Strip quotes again in case value was MONGO_URI="..."
    if ((uri.startsWith('"') && uri.endsWith('"')) || (uri.startsWith("'") && uri.endsWith("'"))) {
        uri = uri.slice(1, -1).trim();
    }
    return uri;
}

function connectTodb() {
    const rawMongoUri = process.env.MONGO_URI || process.env.DB_CONNECT;

    if (!rawMongoUri) {
        console.error("MongoDB Connection Error: Neither MONGO_URI nor DB_CONNECT is defined in environment variables.");
        return Promise.reject(new Error("Missing MongoDB connection URI"));
    }

    const mongoUri = sanitizeMongoUri(rawMongoUri);

    if (!mongoUri.startsWith('mongodb://') && !mongoUri.startsWith('mongodb+srv://')) {
        const prefix = mongoUri.slice(0, 15);
        console.error(`MongoDB Connection Error: Provided URI starts with "${prefix}...", but must start with "mongodb://" or "mongodb+srv://".`);
        console.error("Please verify MONGO_URI in Render Dashboard -> Environment variables (ensure no quotes, spaces, or variable names are in the value field).");
        return Promise.reject(new Error('Invalid MongoDB connection string scheme. Expected string to start with "mongodb://" or "mongodb+srv://"'));
    }

    const isProduction = process.env.NODE_ENV === 'production';
    const isAtlas = mongoUri.includes('mongodb+srv') || mongoUri.includes('.mongodb.net');
    const connectOptions = isAtlas && !isProduction ? { serverSelectionTimeoutMS: 5000 } : {};

    return mongoose.connect(mongoUri, connectOptions)
        .then(() => {
            console.log(`Connected to MongoDB ${isAtlas ? 'Atlas ' : ''}successfully!`);
        })
        .catch((err) => {
            const fallbackLocal = sanitizeMongoUri(process.env.DB_CONNECT);
            if (!isProduction && fallbackLocal && fallbackLocal !== mongoUri) {
                console.warn("Primary MongoDB connection failed. Falling back to local MongoDB:", fallbackLocal);
                return mongoose.connect(fallbackLocal).then(() => {
                    console.log("Connected to local MongoDB fallback successfully!");
                });
            }
            console.error("MongoDB connection error:", err.message || err);
            throw err;
        });
}

module.exports = connectTodb;
