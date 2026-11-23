const mongoose = require('mongoose');
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const captainSchema = mongoose.Schema({
    fullname: {
        firstname: {
            type: String,
            required: true,
            minlength: [3, 'firstname mini-3 characters are required !!! ']
        },
        lastname: {
            type: String,
            required: true,
            minlength: [3, 'lastname minim-3 characters are required !!! ']
        }
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true
    },
    socketId: {
        type: String,
    },
    phonenum: {
        type: String,
        required: true
    },
    vehicle_color: {
        type: String,
        required: true
    },
    plate_num: {
        type: String,
        required: true
    },
    vehicle_capacity: {
        type: String,
        required: true
    },
    vehicleType: {
        type: String,
        required: true,
        enum: ["car", "motorcycle", "auto"]
    },
    status: {
        type: String,
        enum: ["available", "not available"],
        default: "not available"
    },
    location: {
        latitude: {
            type: Number
        },
        longitude: {
            type: Number
        }
    }
})


captainSchema.methods.generateToken = function () {
    const token = jwt.sign({ email: this.email, _id: this._id }, process.env.JWT_SECRET);
    return token
}

captainSchema.statics.hashPassword = async function (password) {
    const hash = await bcrypt.hash(password, 10);
    return hash;
}

captainSchema.methods.comparePassword = async function (plain_text_password) {
    const result = await bcrypt.compare(plain_text_password, this.password);
    return result;
}

const captainModel = mongoose.model("captain", captainSchema);


//so basically a captain class will get created it will look something like this 
/*
captainModel =
    class captain{
        constructor(data){
            this.fullname = data.fullname;
            this.email = data.email;
            this.password = data.password;
        }

        save(){}

        static create(){}

        generateToken(){
            //token generation
        }

        hashPassword(){
            //password hashing
        }      

        cmparePassword(){
            //comparing password 
        }

        and so on...

        static find(){} etc....
    }
*/

//In mongo-DB "captains" colection will get created 

module.exports = captainModel;

