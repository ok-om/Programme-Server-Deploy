const express = require('express');
const app = express();

app.get("/",(req,res)=>{
 res.send("hello this is home page");
});

app.get("/about",(req,res)=>{
    res.send("this is about page");
})

app.get("/menu",(req,res)=>{
res.send("bhai ye menu page hai");
});

app.listen(3000);

