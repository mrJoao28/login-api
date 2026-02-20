const mongoose = require("mongoose");

const Counts = mongoose.Schema({
    "name":{
        type:String,
        required:true,
        maxlength:[10,"the maximun length is 10 charecters"]
    },
    "password":{
        type:String,
        required:true
    },
    "tokenRefresh":String,
})

module.exports = mongoose.model("Counts",Counts)