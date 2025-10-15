const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Transaction = require('../models/Transaction');

// Deposit
router.post('/deposit', auth, async (req,res)=>{
    let { amount, account } = req.body;
    amount = parseFloat(amount);
    if(!amount || amount<=0) return res.json({success:false,message:'Invalid amount'});
    let charge = 0; if(amount>=500){ charge=50; amount-=charge; }
    try{
        const user = await User.findById(req.user.id);
        user.wallet += amount;
        await user.save();
        const tx = new Transaction({user:user._id,type:`Deposit (${account})`,amount,charge,status:'success'});
        await tx.save();
        res.json({success:true,message:'Deposit successful'});
    }catch(e){ res.json({success:false,message:'Server error'}) }
});

module.exports = router;
