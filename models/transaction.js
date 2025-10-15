const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, required: true }, // deposit, airtime, data, etc.
    amount: { type: Number, required: true },
    charge: { type: Number, default: 0 },
    status: { type: String, default: 'pending' }, // pending, success, failed
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Transaction', TransactionSchema);
