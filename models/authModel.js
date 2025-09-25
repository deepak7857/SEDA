const mongoose=require('mongoose');


const User=new mongoose.Schema({
    id:{
        type:String,
        required:true,
        unique:true
    },
   
    email:{
        type:String,
        required:true,
        unique:true 
    },
    avatar:{
        type:String,
    },
     name:{
        type:String,
        required:true
    },
    refreshToken: {
        type: String,
     
    },
    createdAt:{
        type:Date,
        default:Date.now
    },
    updatedAt:{
        type:Date,
        default:Date.now
    }
});

export default mongoose.models.User || mongoose.model('User',User);             
    
