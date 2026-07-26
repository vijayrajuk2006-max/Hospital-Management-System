const mongoose = require("mongoose");

const connectDB = async () => {
    console.log("connectDB() function called");   // <-- Add this line

    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ MongoDB Connected Successfully");
    } catch (error) {
        console.log("❌ MongoDB Connection Failed");
        console.log(error.message);
        process.exit(1);
    }
};

module.exports = connectDB;