const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    title: { type: String, required: true },
    category: { type: String, required: true },
    type: { type: String, enum: ['Lost', 'Found'], required: true },
    location: { type: String, required: true },
    description: String,
    studentId: String, 
    image: { type: String, default: 'placeholder.jpg' },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Item', itemSchema);