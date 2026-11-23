const dotenv=require('dotenv');
dotenv.config();
const express=require('express')
const app=express();
const mongoose=require('mongoose')
const bcrypt=require('bcrypt')
const cors=require('cors');
const userController=require("./controllers/userController.js");
const userRoutes=require("./routes/userRoutes.js");
const captainRouter=require("./routes/captainRouter.js");
const mapsRouter=require("./routes/mapsRoutes.js");
const rideRouter=require("./routes/rideRouter.js");
const cookieparser=require('cookie-parser');

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors({
    origin: true,
    credentials: true
}));
app.use(cookieparser());

app.use("/users",userRoutes);
//if the url begins with /users then remove the /users part and go to the userRoutes file
app.use("/captain",captainRouter);
app.use("/captains",captainRouter);

app.use("/maps",mapsRouter);
//if the url begins with "/maps" then remove the /maps part and go to the mapsRouter file

app.use("/rides",rideRouter);
//if the url begins with /rides then remove the "/rides" part from the url and go to ridesRouter.js file



//for testing purpose 
app.get("/",(req,res)=>{
    res.send("Hello World!!");
});


module.exports=app;


