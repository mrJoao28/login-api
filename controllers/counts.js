const Counts = require("../model/counts");
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
require("dotenv").config()
const fsPromises = require('fs').promises;
const path = require("path");


const register = async (req,res)=>{
    const name = req.body.name;
    const pwd = req.body.password;
    const pwdHash = await bcrypt.hash(pwd,10)
    if (!name || !pwd) return res.status(402).json({"message":"you must add a name and password to create a new account"});

    try{
        const newUser = await Counts.create({"name":name,"password":pwdHash});
       return res.status(200).json(newUser);
    } catch(err){
        console.log(err)
       return res.status(500).json({"message":err.message});
    }   
}

const access = async (req,res)=>{
    const name = req.body.name;
    const pwd = req.body.password;
    if (!name || !pwd) return res.status(400).json({"message":"you must add a name and password to access your count"});
    try {
        const findUser = await Counts.findOne({_id:req.params.id});
        if (!findUser) return res.status(404).json({"message":"user dont found"});
        if (!(bcrypt.compare(pwd,findUser.password))) return res.status(405).json({"message":"wrong password try again"})
            console.log("aqui")
        const refreshToken = jwt.sign(
            {"username":findUser.username},
            process.env.Refresh_TOKEN,
            {expiresIn:"1d"}
        );
        await Counts.findByIdAndUpdate({_id:req.params.id},{"tokenRefresh":refreshToken});
        
        res.cookie("jwt",refreshToken, {httpOnly:true, maxAge:24*60*60*1000});
        res.json({accessToken});
    } catch(err){
        return res.status(500).json({"message":err.message});
    }
}



module.exports = {access,register}