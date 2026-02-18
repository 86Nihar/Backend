const express = require("express");
const app = express();

app.use(express.json());

let users =[];
const validation = (req,res,next)=>{
    let{name , email}= req.body;
    if(!name || name.trim()===" "){
        return res.json({error:"Name must be not empty"})
    };
    if(!email ||!email.includes("@")){
        return res.json({error:"email must contain @"})
    };

    next();
}

app.post("/create",validation,(req,res)=>{
    const newUser = {
        id:Date.now(),
        name:req.body.name,
        email:req.body.email,
        message:"user create successful"
    }
    users.push(newUser);

    res.json(users);

})

app.get("/users",(req,res)=>{
    res.json(users);
})
app.listen(3000);