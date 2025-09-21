const mongoose = require("mongoose")
mongoose.connect("mongodb://localhost:27017/fullstack_assignment")
mongoose.connection.on("connected", () => {
    console.log("Connected to MongoDB");
})

mongoose.connection.on("Error", (err) => {
    console.error("Connection Error", err);
})

module.exports = mongoose