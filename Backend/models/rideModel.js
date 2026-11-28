const mongoose=require('mongoose');

const rideSchema=new mongoose.Schema({
    userid:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    captain:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"captain",
    },
    pickuploc:{
        type:String,
        required:true
    },
    droploc:{
        type:String,
        required:true
    },
    pickupCoords:{
        lat: Number,
        lng: Number
    },
    dropCoords:{
        lat: Number,
        lng: Number
    },
    vehicle_type:{
        type:String,
        enum:['car','motorcycle','auto'],
        default:'car'
    },
    fare:{
        type:Number
    },
    status: {
        type: String,
        enum: ['pending', 'accepted', 'ongoing', 'completed', 'cancelled'],
        default: 'pending'
    },
    duration:{
        type:Number,
    },
    distance:{
        type:Number
    },
    paymentId:{
        type:String
    },
    orderId:{
        type:String
    },
    signature:{
        type:String
    },
    otp:{
        type:String,
        select:false,
        required:false
    }

});

const rideModel=mongoose.model("ride",rideSchema);
module.exports=rideModel;

//so basically a ride class will get created 

/* 
const rideModel = class ride{
        
        constructor(data){
            this.fullname = data.fullname;
            this.email = data.email;
            this.password = data.password;
        }

        save(){}

        static create(){}

        static find(){} etc....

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
    }
*/

//in mongo-db "rides" colllection will get created 