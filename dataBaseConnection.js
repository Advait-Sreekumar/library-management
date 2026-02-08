const mongoose = require("mongoose");

function DbConnection() {
    const DB_URL = process.env.MONGO_URI;

    // FIX: Remove the options object entirely.
    // Modern Mongoose handles newUrlParser and unifiedTopology by default.
    mongoose.connect(DB_URL); 

    const db = mongoose.connection;

    // Optional: Fixed typo "Erro" to "Error"
    db.on("error", console.error.bind(console, "Connection Error"));
    
    db.once("open", () => {
        console.log('DB connected');
    });
}

module.exports = DbConnection;