require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

// Middleware
app.use(express.json());

// Connect to MongoDB
console.log("MONGO_URL value:", uri);

mongoose.connect(uri)
.then(() => {
    console.log("✅ DB connected successfully");

    app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
    });
})
.catch((err) => {
    console.log("❌ DB connection failed:", err);
});
