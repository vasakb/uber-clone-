const mongoose=require('mongoose');

function connectTodb(){
    mongoose.connect(process.env.DB_CONNECT)
    .then(()=>{
        console.log("connected to DB sucessfully!!")
    })
    .catch((err)=>{
        console.log("oops some error occured!!",err)
    })
}

module.exports=connectTodb()