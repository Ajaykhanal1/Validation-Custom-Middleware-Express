const express = require('express');
const app = express();

app.use(express.json());
users=[];

function validateUser(req,res,next){
    const {name,email}=req.body;
    if(!name || !email){
        return resizeBy.status(400).json({
            error: "Name and email are required"
        });
    }
    next();
}

app.post('/user',validateUser,(req,res)=>{
    res.json({
        message:"User created",
        user:req.body
    });
    const { name, email } = req.body;
    const newUser ={name,email};
    users.push(newUser);
});
app.get('/users',(req,res)=>{
    res.json(users);
})
app.listen(3000);