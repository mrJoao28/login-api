const moongose = require("mongoose");

const connectDb = (URL)=>{
    return moongose.connect(URL);
}

module.exports = connectDb