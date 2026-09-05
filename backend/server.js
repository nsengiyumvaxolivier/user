require('dotenv').config();
const express = require('express');

const cors = require('cors');
const conn = require('./connection');
const app = express();
app.use(cors());
app.use(express.json());

//inser user..........................................

app.post("/add-user",(req,res)=>{
    const {username,password}=req.body;
    const insert="insert into users(username,password) values(?,?)";

    conn.query(insert,[username,password],(err,result)=>{
        if (err) {
           return res.json({error:err})
        }
        return res.json("user added");
    });
    

    
})

//turning on the server...........................



app.listen(7000 ,()=>{
    console.log("Server is running.......");
})