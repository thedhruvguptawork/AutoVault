const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const router = express.Router();

//Register handling hogi isme
router.post("/register", async(req,res)=>{
    try{

        const {name,email,password} = req.body;

        let user = await User.findOne({email});
        if(user) return res.status(400).json({msg:"User already exists"});

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);

        user = new User({
            name,
            email,
            password:hashedPassword
        });

        await user.save();

        const token = jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        );

        res.json({token});

    }catch(err){
        res.status(500).json(err.message);
    }
});


//Login handling krna 

router.post("/login", async(req,res)=>{
    try{

        const {email,password} = req.body;

        const user = await User.findOne({email});
        if(!user) return res.status(400).json({msg:"Invalid Credentials"});

        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch) return res.status(400).json({msg:"Invalid Credentials"});

        const token = jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        );

        res.json({token});

    }catch(err){
        res.status(500).json(err.message);
    }
});


module.exports = router;
