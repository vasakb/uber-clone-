const mongoose=require('mongoose');

const rideSchema=new mongoose.Schema({
    name:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    captain:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Catpain",
    },
    pickuploc:{
        type:String,
        required:true
    },
    droploc:{
        type:String,
        required:true
    },
    fare:{
        type:Number
    },
    status:{
        type:String,
        enum:['pending','acepted','ongoing','cancelled'],
        default:'pending'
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
        typr:String
    },
    signature:{
        type:String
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