import express from "express";
import Transaction from "../models/Transaction.js";
import User from "../models/User.js";
const router = express.Router();

// Get transactions for user
router.get("/:userId", async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.params.userId }).sort({ date: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Fund wallet
router.post("/fund/:userId", async (req, res) => {
  try {
    const { amount } = req.body;
    if (!amount || amount <= 0) return res.status(400).json({ message: "Invalid amount" });

    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.walletBalance += amount;
    await user.save();

    const transaction = new Transaction({
      userId: user._id,
      type: "fund",
      amount,
      status: "success"
    });
    await transaction.save();

    res.json({ message: "Wallet funded successfully", walletBalance: user.walletBalance });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Buy Airtime / Data / Electricity
router.post("/purchase/:userId", async (req, res) => {
  try {
    const { type, amount } = req.body;
    if (!type || !amount) return res.status(400).json({ message: "Invalid request" });

    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.walletBalance < amount) return res.status(400).json({ message: "Insufficient wallet balance" });

    user.walletBalance -= amount;
    await user.save();

    const transaction = new Transaction({
      userId: user._id,
      type,
      amount,
      status: "success"
    });
    await transaction.save();

    res.json({ message: `${type} purchased successfully`, walletBalance: user.walletBalance });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;