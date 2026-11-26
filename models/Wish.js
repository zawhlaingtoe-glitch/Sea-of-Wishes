const mongoose = require('mongoose');

const wishSchema = new mongoose.Schema({
    senderName: {
        type: String,
        default: 'Anonymous',
        maxlength: 30,
        trim: true
    },
    message: {
        type: String,
        required: true,
        maxlength: 280,
        trim: true
    },
    shipColor: {
        type: String,
        default: '#fff8e7'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Wish', wishSchema);