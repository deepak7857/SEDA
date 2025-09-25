const mongoose =require('mongoose');
const GmailSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
        unique:true
    },
    gmailid:{
        type:String,
        required:true,
        unique:true 
    },
    threadId:{
      type:String,
        required:true,
        unique:true
    },
    updatedAt:{
        type:Date,
        default:Date.now()
    }
});

export default mongoose.models.Gmail || mongoose.model('Gmail',GmailSchema);
