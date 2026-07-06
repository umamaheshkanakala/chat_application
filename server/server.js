const express = require("express");
const cors = require("cors");
const app= express();
const port = 4528;
const UsersRoute = require("./routes/usersRoute");
app.use(cors());
app.use(express.json());
app.use("/api/users", UsersRoute);

app.get("/working",(req,res,next)=>{
    res.send("working");
})
app.listen(4528,()=>{
         console.log("Nodejs web server Started");
})