require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');
const Wish = require('./models/Wish');

const app = express();
app.use(express.json());
app.use(express.static('public'));

// MongoDB Atlas နှင့် ချိတ်ဆက်ခြင်း
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to MongoDB Atlas'))
    .catch((err) => console.error('MongoDB connection error:', err));

// Spam ကာကွယ်ခြင်း - IP တစ်ခုလျှင် ၁၅ မိနစ်အတွင်း လှေ ၅ စင်းသာ လွှတ်ခွင့်ပြုသည်
const wishLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: { error: 'The sea needs a moment to calm. Please wait before sending another ship.' }
});

// GET: နောက်ဆုံးတင်ထားသော ဆုတောင်းလှေ အစင်း ၄၀ ကို ပြန်ထုတ်ယူခြင်း
app.get('/api/wishes', async(req, res) => {
    try {
        const wishes = await Wish.find().sort({ createdAt: -1 }).limit(40);
        res.json(wishes);
    } catch (err) {
        res.status(500).json({ error: 'Failed to load ships' });
    }
});

// POST: ဆုတောင်းစာအသစ်ကို MongoDB ထဲသို့ သိမ်းဆည်းခြင်း
app.post('/api/wishes', wishLimiter, async(req, res) => {
    try {
        const { senderName, message, shipColor } = req.body;
        if (!message || message.trim().length === 0) {
            return res.status(400).json({ error: 'Please write a wish first.' });
        }
        const newWish = await Wish.create({
            senderName: senderName || 'Anonymous',
            message,
            shipColor
        });
        res.status(201).json(newWish);
    } catch (err) {
        res.status(500).json({ error: 'Failed to launch ship' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));