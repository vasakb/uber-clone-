const socketIo = require('socket.io');
const userModel = require('./models/userModel');
const captainModel = require('./models/captain-model');

let io;

function InitializeSocket(server) {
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
        if (!origin) return true;
        if (process.env.NODE_ENV !== 'production') return true;
        if (allowedOrigins.includes(origin)) return true;
        if (/^https:\/\/.*(uber-clone-frontend|myuber-clone-frontend).*\.vercel\.app$/.test(origin)) return true;
        return false;
    };

    io = socketIo(server, {
        cors: {
            origin: (origin, callback) => {
                if (isOriginAllowed(origin)) {
                    callback(null, true);
                } else {
                    callback(new Error(`Socket CORS blocked access from origin: ${origin}`));
                }
            },
            methods: ['GET', 'POST'],
            credentials: true
        }
    });

    io.on('connection', (socket) => {
        console.log(`Client connected: ${socket.id}`);

        socket.on('join', async (data) => {
            try {
                const { userId, userType } = data;

                if (userType === 'user') {
                    await userModel.findByIdAndUpdate(userId, { socketID: socket.id });
                    console.log("socketid updated sucessfuly!!...");
                } else if (userType === 'captain') {
                    await captainModel.findByIdAndUpdate(userId, { socketId: socket.id });
                    console.log("socketid updated sucessfuly!!...");
                }
            } catch (err) {
                console.log("Error in socket join:", err.message);
            }
        });

        socket.on('update-location-captain', async (data) => {
            try {
                const { userId, location } = data;

                if (!location) {
                    return socket.emit('error', { message: 'Invalid location data' });
                }

                await captainModel.findByIdAndUpdate(userId, {
                    location: typeof location === 'object' ? JSON.stringify(location) : location
                });
            } catch (err) {
                console.log("Error updating captain location:", err.message);
            }
        });

        socket.on('disconnect', () => {
            console.log(`Client disconnected: ${socket.id}`);
        });
    });
}

function SendMessageToSocketId(socketId, messageObject, maybeData) {
    if (!io) {
        console.log('Socket.io not initialized.');
        return;
    }
    io.to(socketId).emit(messageObject.event, messageObject.data);
}

module.exports = {
    InitializeSocket,
    SendMessageToSocketId,
    initializeSocket: InitializeSocket,
    sendMessageToSocketId: SendMessageToSocketId
};
