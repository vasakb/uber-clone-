const captainModel=require('../models/captain-model');
const expressValidator=require('express-validator');
const mapsService=require('../services/mapsService');

const isProduction = process.env.NODE_ENV === "production";

const cookieOptions = {
    httpOnly: true,
    secure: isProduction,               // true over HTTPS in production, false for local HTTP
    sameSite: isProduction ? "none" : "lax" // "none" allows cross-domain cookies between Render & Vercel
};

const createCaptain = async function(req,res,next){
    
    /* lets supposse our post request looks like this 
        req={
            method:post,
            url:"/createcaptain",
            body:{
                fullname:{
                    firstname:"aishu",
                    lastname:"guru"
                }
                email:"aishu@gmail.com",
                password:"aishiabcd",
                status:"not available",
                location:"xyz"
            },
            params:{},
            cookies:{
                token:"----"
            }
        }
    */

    if(!req.body.fullname.firstname || !req.body.fullname.lastname || !req.body.email || !req.body.password){
        return res.status(400).send("All fields must be present");
    }

    //validati g all the details:-
    const errors=expressValidator.validationResult(req);

    if(!errors.isEmpty()){
        return res.status(400).send(errors);
    }

    const req_captain=await captainModel.findOne({email:req.body.email});
    if(req_captain){
        return res.status(409).send("captain already exists");
    }

    try {
        // creating the captain
        const hashed_password= await captainModel.hashPassword(req.body.password);

        const captain=await captainModel.create({
            fullname:{
                firstname:req.body.fullname.firstname,
                lastname:req.body.fullname.lastname
            },
            email:req.body.email,
            password:hashed_password,
            phonenum:req.body.phonenum,
            vehicle_color:req.body.vehicle_color,
            plate_num:req.body.plate_num,
            vehicle_capacity:req.body.vehicle_capacity,
            vehicleType:req.body.vehicleType,
            location:req.body.location
        });

        //generate a token --> store it inside a cookie and send it to the client 
        const token = captain.generateToken();
        res.cookie("token", token, cookieOptions);

        return res.status(201).json({message:"captain created sucessfully!!!", captain: captain, token: token});
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
}

const captainLogin= async function(req,res,next){
    //lets suppose our post request looks like this 
    /* req={
        method:POST,
        url:"/login",
        body:{
            email:"aishu@gmail.com",
            pasword:"aishuabcd"
        },
        params:{}
    } */

    

    //step1:- find the captain 
    const captain=await captainModel.findOne({email:req.body.email});

    console.log("Email received:", req.body.email);
    console.log("Captain found:", !!captain);

    if (!captain) {
        return res.status(401).send("Invalid email or password");
    }
    
    const errors=expressValidator.validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).send(errors);
    }

    //step2:- verifying the password 
    const password=req.body.password;
    const isMatch=await captain.comparePassword(password);

    console.log("Password matches:", isMatch);

    if(!isMatch){
        //if the plain-text-passsword and hashed password(stored in DB) does not match exactly then 
        return res.status(401).send("captain cannot login");
    }

    //genarate a token --> store it inside a cookie and ---> send the cookie to the client 
    const token = await captain.generateToken();
    res.cookie("token", token, cookieOptions);

    return res.status(200).json({message:"Captain can login !!",captain:captain,token:token})
}

const getNearbyCaptains = async function(req, res, next) {
    try {
        const { pickuploc } = req.body;

        if (!pickuploc) {
            return res.status(400).json({ message: "pickuploc is required" });
        }

        let ltd, lng;
        if (typeof pickuploc === 'object') {
            ltd = pickuploc.latitude || pickuploc.ltd || pickuploc.lat;
            lng = pickuploc.longitude || pickuploc.lng || pickuploc.lon;
        } else {
            const coordinates = await mapsService.getAddressCoordinates(pickuploc);
            ltd = coordinates.latitude;
            lng = coordinates.longitude;
        }

        const captains = await mapsService.getCaptainsInRadius(ltd, lng);

        return res.status(200).json(captains);
    } catch (err) {
        console.log("Error in getNearbyCaptains:", err.message);
        return res.status(500).json({ message: err.message });
    }
};

module.exports={createCaptain,captainLogin,getNearbyCaptains};