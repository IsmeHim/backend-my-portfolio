const express = require('express');
const cors = require('cors');
const multer = require('multer');
require('dotenv').config();
const { connectDB } = require('./config/db');

// 2 อันนี้เอาไว้ใช้ตอนเพิ่ม route อัตโนมัติ
const { readdirSync } = require('fs');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.get('/', (req,res) => {
    res.send('Hello him');
})

// serve static folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Auto-load routes from the routes directory
readdirSync(path.join(__dirname, 'routes'))
  .map((r) => app.use('/api', require(path.join(__dirname, 'routes', r))));

// Connect to MongoDB
connectDB();

// ERROR HANDLER (multer)
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ message: err.message });
  }
  return res.status(400).json({ message: err.message });
});

// Start the server
const port = process.env.PORT || 5000;
app.listen(port, ()=> console.log(`Server running on port ${port}`));