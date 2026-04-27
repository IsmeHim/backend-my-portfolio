const Performance = require('../models/Performance');
const mongoose = require('mongoose');
const fs = require("fs");
const path = require("path");


// ดึงข้อมูลผลงานทั้งหมด
exports.getPerformances = async (req, res) => {
    try {
        const performances = await Performance.find().sort({ createdAt: -1 });
        res.status(200).json({ message: 'Performances retrieved successfully', performances });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// ดึงข้อมูลผลงานตาม ID
exports.getPerformanceById = async (req, res) => {
    try {
        const performance = await Performance.findById(req.params.id);
        if (!performance) {
            return res.status(404).json({ message: 'Performance not found' });
        }
        res.status(200).json({ message: 'Performance retrieved successfully', performance });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// สร้างผลงานใหม่
exports.createPerformance = async (req, res) => {
    try {
        const { title, description, demoUrl, githubUrl, tags } = req.body;
        const imageUrl = req.file ? `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`
        : "";
        const newPerformance = new Performance({ title, description, imageUrl, demoUrl, githubUrl, tags: JSON.parse(tags) });
        await newPerformance.save();
        res.status(201).json({ message: 'Performance created successfully', performance: newPerformance });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// อัปเดตผลงานตาม ID
exports.updatePerformance = async (req, res) => {
  try {
    const { title, description, demoUrl, githubUrl, tags } = req.body;

    // หาของเก่ามาก่อน
    const oldPerformance = await Performance.findById(req.params.id);
    if (!oldPerformance) {
      return res.status(404).json({ message: "Performance not found" });
    }

    let imageUrl = oldPerformance.imageUrl; // ค่าเดิม

    // ถ้ามีไฟล์อัปโหลดใหม่ → ลบไฟล์เก่า
    if (req.file) {
      // 🔥 1. ลบรูปเก่าใน uploads
      if (oldPerformance.imageUrl) {
        const oldFileName = oldPerformance.imageUrl.split("/uploads/")[1];
        const oldFilePath = path.join(__dirname, "..", "uploads", oldFileName);

        fs.unlink(oldFilePath, (err) => {
          if (err) {
            console.log("❌ Error deleting old file:", err.message);
          } else {
            console.log("🗑 Old file deleted:", oldFilePath);
          }
        });
      }

      // 🔥 2. สร้าง URL ของรูปใหม่
      imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    }

    // อัปเดตข้อมูล
    const updatedData = {
      title,
      description,
      demoUrl,
      githubUrl,
      tags: JSON.parse(tags),
      imageUrl,
    };

    const updatedPerformance = await Performance.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    res.status(200).json({
      message: "Performance updated successfully",
      performance: updatedPerformance,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


// ลบผลงานตาม ID
exports.deletePerformance = async (req, res) => {
  try {
    const performance = await Performance.findById(req.params.id);

    if (!performance) {
      return res.status(404).json({ message: "Performance not found" });
    }

    // ------- ลบไฟล์รูปใน uploads -------
    if (performance.imageUrl) {
      // ดึงชื่อไฟล์จาก URL เช่น .../uploads/abc.png
      const fileName = performance.imageUrl.split("/uploads/")[1];

      const filePath = path.join(__dirname, "..", "uploads", fileName);

      fs.unlink(filePath, (err) => {
        if (err) {
          console.log("❌ Error deleting file:", err.message);
        } else {
          console.log("🗑 File deleted:", filePath);
        }
      });
    }

    // ลบข้อมูลใน MongoDB
    await Performance.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Performance deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
