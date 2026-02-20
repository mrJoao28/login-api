const express = require("express");
const app = express();
const connectDb = require("./db/connect")
require("dotenv").config();
const PORT = process.env.PORT

app.use(express.json());

app.use("/counts",require("./routes/counts"));

const start = async ()=>{
    await connectDb(process.env.LINK)
    app.listen(PORT,()=>{console.log(`the server is running on ${PORT} port`)})
}


start();