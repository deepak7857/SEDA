const mongoose = require("mongoose");
require("dotenv").config();

const connectDb = async () => {
  try {
    console.log("MONGO_URL:", process.env.MONGO_URL); // debug
    const conn = await mongoose.connect(process.env.MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error("❌ Error connecting to MongoDB:", err.message);
    process.exit(1);
  }
};

module.exports = connectDb;
