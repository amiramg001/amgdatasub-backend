console.log("Looking for:", __dirname + '/../models/User.js');

const express = require('express');
const router = express.Router();
const User = require('../../models/User.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register
router.post('/register', async (req,res)=>{
    const { username,email,password } = req.body;
    try{
        let user = await User.findOne({ email });
        if(user) return res.json({success:false,message:'Email already exists'});
        user = new User({username,email,password});
        await user.save();
        res.json({success:true,message:'User registered'});
    }catch(e){ res.json({success:false,message:'Server error'}) }
});

// Login
router.post('/login', async (req,res)=>{
    const { username,password } = req.body;
    try{
        const user = await User.findOne({ $or:[{username},{email:username}] });
        if(!user) return res.json({success:false,message:'Invalid credentials'});
        const match = await bcrypt.compare(password,user.password);
        if(!match) return res.json({success:false,message:'Invalid credentials'});
        const token = jwt.sign({user:{id:user._id}},'your_jwt_secret_here',{expiresIn:'7d'});
        res.json({success:true,token});
    }catch(e){ res.json({success:false,message:'Server error'}) }
});

// Forgot Password
router.post('/forgot-password', async (req,res)=>{
    const { email } = req.body;
    // Implement sending reset email or returning token
    res.json({success:true,message:'Reset link sent (mockup)'});
});

module.exports = router;
