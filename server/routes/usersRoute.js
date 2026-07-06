const express = require("express");
const route = express.Router();
const jwt = require("jsonwebtoken");
const secret_key = "Umamahesh6@"

const createConnection = require("../config/connection");

route.post("/signup", async(req,res)=>{
    const newuser = req.body;
    const collection =  await  createConnection();
    collection.insertOne(newuser).then(()=>{
        res.send({
            ok:true,
            results:"user created"
        })
    }).catch((error)=>{
        console.log(error);
        res.send({
            ok:false,
            results:"failed to create user"
        })
    })
    // res.send("working--------signup")
});
route.post("/signin",async(req,res)=>{
    const  user = req.body;
    const collection = await createConnection();
    collection.findOne(user).then((data)=>{
        console.log(data);
     const token =  jwt.sign(data,secret_key);
        res.send({
            ok:true,
            message:"user existed",
            results: token
        })
    }).catch((error)=>{
        res.send({
        ok:false,
        message:"user not found",
        result:null
    })
    })

    
})
route.get("/getusers", async(req,res)=>{
 const coll =    await createConnection();
 var resp = await coll.find().toArray();
 if(!resp){
    res.send({
        ok:false,
        result:"failed to get user"
    })
 }
 else{
    res.send({
        ok:true,
        result:resp
    });
 }
})

module.exports = route