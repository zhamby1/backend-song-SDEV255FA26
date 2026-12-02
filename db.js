//this file is going to create our connection string (url to connect to our db)
//normally this is a hidden env file, but for now we will just use this to connect

//import mongoose
const mongoose = require("mongoose")
mongoose.connect("mongodb+srv://zgumby8585:sdev255fa26@song-db255.fcywmrq.mongodb.net/")

module.exports = mongoose