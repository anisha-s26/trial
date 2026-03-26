const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const Item = require('./models/Item');

const app = express();

// 1. Database Connection
mongoose.connect('mongodb://127.0.0.1:27017/univLostFound');

// 2. Middleware
app.use(express.static('public')); // Serves your HTML/CSS/JS
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. Image Upload Setup
const storage = multer.diskStorage({
    destination: './public/uploads/',
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage: storage });

// 4. --- API ROUTES ---

// Get all items for the gallery
app.get('/api/items', async (req, res) => {
    try {
        const items = await Item.find().sort({ date: -1 });
        res.json(items);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Search for a Student ID
app.post('/api/search-id', async (req, res) => {
    const match = await Item.findOne({ studentId: req.body.idNumber, type: 'Found' });
    res.json({ found: !!match, location: match ? match.location : null });
});

// Post a new item
app.post('/api/report', upload.single('image'), async (req, res) => {
    const newItem = new Item({
        ...req.body,
        image: req.file ? req.file.filename : 'placeholder.jpg'
    });
    await newItem.save();
    res.redirect('/items.html'); // Redirect back to gallery
});

app.listen(3000, () => console.log('🚀 Portal running: http://localhost:3000'));