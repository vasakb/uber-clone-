const app=require("./app");
const http=require('http');
const port=process.env.PORT || 3000;
const mongooseConnection=require('./db/db.js');
const { InitializeSocket } = require('./socket');

const server=http.createServer(app); //create an http server for this application 
//basically
/* server = {
    listen: function() { ... },
    close: function() { ... },
    address: function() { ... },
    on: function() { ... },
    Other properties and methods
} */

InitializeSocket(server);

server.listen(port,()=>{
    console.log(`the server is waiting for requests from the client at port:${port}`)
})
