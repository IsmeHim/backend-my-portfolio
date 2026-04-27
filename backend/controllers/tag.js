const Tag = require('../models/Tags');
const mongoose = require('mongoose');

exports.getTag = async (req, res) => {
    try {
        const tags = await Tag.find();

        res.status(200).json({
            message: 'Tags fetched successfully',
            tags
        });
    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
}

exports.createTag = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name?.trim()) {
            res.status(400).json({ message: 'Name required' });
        }
        const existingTag = await Tag.findOne({ name });
        if (existingTag) {
            return res.status(400).json({ message: 'This tag name already exists' });
        }

        const newTag = new Tag({ name });
        await newTag.save();
        res.status(201).json({
            message: 'Tag created successfully',
            tag: newTag
        });
    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
}

exports.deleteTag = async (req, res) => {
    try {
        const id = req.params.id

        const deletedTag = await Tag.findByIdAndDelete(id);
        if (!deletedTag) {
            return res.status(404).json({ message: 'Tag not found' });
        }
        res.status(200).json({
            message: 'Tag deleted successfully',
            tag: deletedTag
        });

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
}

//req.params คือ อ็อบเจ็กต์ (object) ใน Express.js 
// ที่ใช้สำหรับเข้าถึงค่าพารามิเตอร์แบบไดนามิกจาก URL โดยตรง โดยจะใช้กับเส้นทาง (route) 
// ที่มีการกำหนดตัวยึดตำแหน่ง (placeholder) ไว้ เช่น /users/:id เมื่อมีคำขอ (request) 
// ไปยัง URL นั้น เช่น GET /users/123 ค่า 123 จะถูกเก็บไว้ใน req.params.id และสามารถนำไปใช้ในโค้ดได้ 