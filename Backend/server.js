require('dotenv').config();
const app = require("./app");
const http = require('http');
const port = process.env.PORT || 3000;
const connectTodb = require('./db/db.js');
const { InitializeSocket } = require('./socket');

const server = http.createServer(app);

// Initialize Socket.IO before starting the server
InitializeSocket(server);

// Asynchronous startup: ensure database connection before accepting traffic
async function startServer() {
    try {
        await connectTodb();
        server.listen(port, () => {
            console.log(`the server is waiting for requests from the client at port:${port}`);
        });
    } catch (err) {
        console.error("Fatal Error: Could not connect to MongoDB. Server startup aborted.", err.message || err);
        process.exit(1);
    }
}

startServer();
