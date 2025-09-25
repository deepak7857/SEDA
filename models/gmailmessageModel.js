import mongoose from 'mongoose';
const gmailMessagesSchema=new mongoose.Schema({
    userid:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    gmailid:{
        type:String,
        required:true,
    },
    threadId:{
      type:String,
        required:true,
    },
    snippet:{
        type:String,
        required:false,
    },
    subject:{
        type:String,
        required:false,
       default:"no subject"
    },
    body:{
        type:String,
        required:false,
       default:"no body"
    },
    from:{
        type:String,
        required:false,
       default:"unknown"    
    },
    date:{
        type:Date,
        required:false,
       default:Date.now()
    },
    updatedAt:{
        type:Date,
        default:Date.now()
    }
});
export default mongoose.models.gmailMessages || mongoose.model('gmailMessages',gmailMessagesSchema);
export function decodeBase64Url(encoded) {
  const base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
  return Buffer.from(base64, "base64").toString("utf8");
}