const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const fetch = require('node-fetch'); // for calling e-bills API

const EBILLS_USERNAME = 'amiramg001';
const EBILLS_PASSWORD = '173100ze12345098';
const EBILLS_JWT = 'eyJ0eXAiOiJKV1Qi...'; // your token

async function callEbillsAPI(service,provider,amount){
    // Mockup request (replace with actual e-bills API call)
    return {success:true,message:'Paid successfully'};
}

router.post('/pay/:service', auth, async (req,res)=>{
    const { provider, amount } = req.body;
    const service = req.params.service;
    try{
        const user = await User.findById(req.user.id);
        if(user.wallet<amount) return res.json({success:false,message:'Insufficient wallet balance'});

        // Deduct wallet first
        user.wallet -= amount;
        await user.save();

        // Log transaction
        const tx = new Transaction({user:user._id,type:service,amount,status:'pending'});
        await tx.save();

        // Call e-bills
        const ebillsRes = await callEbillsAPI(service,provider,amount);
        if(!ebillsRes.success){
            user.wallet += amount; // refund
            await user.save();
            tx.status='failed';
            await tx.save();
            return res.json({success:false,message:ebillsRes.message});
        }
        tx.status='success';
        await tx.save();
        res.json({success:true,message:'Payment successful'});
    }catch(e){ res.json({success:false,message:'Server error'}) }
});

module.exports = router;
