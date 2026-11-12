const mongoose=require('mongoose');
const bcrypt=require('bcrypt')
const jwt =require('jsonwebtoken')

const userSchema=new mongoose.Schema({
    fullname:{
        firstname:{
            type:String,
            required:true,
            minlength:[3,"the first name should be atleast 3 characters!!!"]
        },
        lastname:{
            type:String,
            required:true,
            minlength:[3,"the last name should be atleast 3 characters!!!"]
        }
    },
    email:{
        type:String,
        required:true,
        unique:true,
        minlength:[5,"the email must contain atleast 5 characters!!!"]
    },
    password:{
        type:String,
        required:true
    },
    socketID:{
        type:String
    }
})

//methods

userSchema.methods.generateToken=function(){
    const token=jwt.sign({email:this.email,_id:this._id},process.env.JWT_SECRET);
    return token
}

userSchema.statics.hashPassword=async function(password){
    return await bcrypt.hash(password,10)
}

userSchema.methods.comparePassword=async function (plain_text_password){
    return await bcrypt.compare(plain_text_password,this.password);
}

const userModel= mongoose.model("user",userSchema);

/* so basically a user class will get created 
    
    class user{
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
*/

module.exports=userModel

