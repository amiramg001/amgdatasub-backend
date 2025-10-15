const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// Set / Reset PIN
router.post('/set-pin', auth, async (req,res)=>{
    const { pin } = req.body;
    if(pin.length!==4) return res.json({success:false,message:'PIN must be 4 digits'});
    try{
        const user = await User.findById(req.user.id);
        user.transactionPin = await bcrypt.hash(pin,10);
        await user.save();
        res.json({success:true,message:'Transaction PIN set'});
    }catch(e){ res.json({success:false,message:'Server error'}) }
});

// Verify PIN
router.post('/verify-pin', auth, async (req,res)=>{
    const { pin } = req.body;
    try{
        const user = await User.findById(req.user.id);
        if(!user.transactionPin) return res.json({success:false,message:'PIN not set'});
        const match = await bcrypt.compare(pin,user.transactionPin);
        if(!match) return res.json({success:false,message:'Invalid PIN'});
        res.json({success:true,message:'PIN verified'});
    }catch(e){ res.json({success:false,message:'Server error'}) }
});

module.exports = router;
