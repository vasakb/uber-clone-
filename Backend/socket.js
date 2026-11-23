const socketIo = require('socket.io');
const userModel = require('./models/userModel');
const captainModel = require('./models/captain-model');

let io;

function InitializeSocket(server) {
    io = socketIo(server, {
        cors: {
            origin: '*',
            methods: ['GET', 'POST']
        }
    });

    io.on('connection', (socket) => {
        console.log(`Client connected: ${socket.id}`);

        socket.on('join', async (data) => {

            /* data={
                userId:"catains id",
                userType:'captain
            } */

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
    /* messageObject={
        event:"stop-ride",
        data:stopped_ride = {
            _id :"---",
            pickuploc:"----",
            droploc:"----",
            userid:{
                ----
            },
            captain:{
                {captain who completed the ride}
            },
            staus:'completed'
        }
       }
    } */
    if (io) {
        io.to(socketId).emit(messageObject.event, messageObject.data)
    }
    else {
        console.log('socket.io is not initialized...');
    }
}

module.exports = {
    InitializeSocket,
    SendMessageToSocketId,
    initializeSocket: InitializeSocket,
    sendMessageToSocketId: SendMessageToSocketId
};

