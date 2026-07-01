const Performance = require('../models/Performance');
const mongoose = require('mongoose');
const fs = require("fs");
const path = require("path");

// Helper: สร้าง URL จากชื่อไฟล์
function buildUrl(req, filename) {
    return `${req.protocol}://${req.get("host")}/uploads/${filename}`;
}

// Helper: ลบไฟล์ใน uploads จาก URL
function deleteFileByUrl(imageUrl) {
    if (!imageUrl) return;
    const fileName = imageUrl.split("/uploads/")[1];
    if (!fileName) return;
    const filePath = path.join(__dirname, "..", "uploads", fileName);
    fs.unlink(filePath, (err) => {
        if (err) console.log("❌ Error deleting file:", err.message);
        else console.log("🗑 File deleted:", filePath);
    });
}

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

// สร้างผลงานใหม่ (รองรับหลายรูป)
exports.createPerformance = async (req, res) => {
    try {
        const { title, description, demoUrl, githubUrl, tags } = req.body;

        // req.files = array จาก upload.array('images', 10)
        const files = req.files || [];
        const imageUrls = files.map(f => buildUrl(req, f.filename));
        const imageUrl = imageUrls[0] || ""; // รูปแรกเป็น thumbnail เดิม

        const newPerformance = new Performance({
            title,
            description,
            imageUrl,
            imageUrls,
            demoUrl,
            githubUrl,
            tags: JSON.parse(tags || '[]')
        });
        await newPerformance.save();
        res.status(201).json({ message: 'Performance created successfully', performance: newPerformance });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// อัปเดตผลงานตาม ID (รองรับหลายรูป)
exports.updatePerformance = async (req, res) => {
    try {
        const { title, description, demoUrl, githubUrl, tags } = req.body;

        const oldPerformance = await Performance.findById(req.params.id);
        if (!oldPerformance) {
            return res.status(404).json({ message: "Performance not found" });
        }

        const files = req.files || [];
        let imageUrls = oldPerformance.imageUrls || [];
        let imageUrl = oldPerformance.imageUrl || "";

        if (files.length > 0) {
            // ลบรูปเก่าทั้งหมด
            (oldPerformance.imageUrls || []).forEach(deleteFileByUrl);
            if (oldPerformance.imageUrls?.length === 0 && oldPerformance.imageUrl) {
                deleteFileByUrl(oldPerformance.imageUrl);
            }

            // ใช้รูปใหม่
            imageUrls = files.map(f => buildUrl(req, f.filename));
            imageUrl = imageUrls[0] || "";
        }

        // รองรับการลบรูปบางรูปออก (ส่ง keepUrls มาจาก frontend)
        if (req.body.keepUrls) {
            const keepUrls = JSON.parse(req.body.keepUrls);
            // ลบรูปที่ไม่ได้ keep
            (oldPerformance.imageUrls || []).forEach(url => {
                if (!keepUrls.includes(url)) deleteFileByUrl(url);
            });
            // รวมรูปที่ keep + รูปใหม่
            const newUploadedUrls = files.map(f => buildUrl(req, f.filename));
            imageUrls = [...keepUrls, ...newUploadedUrls];
            imageUrl = imageUrls[0] || "";
        }

        const updatedData = {
            title,
            description,
            demoUrl,
            githubUrl,
            tags: JSON.parse(tags || '[]'),
            imageUrl,
            imageUrls,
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

        // ลบรูปทั้งหมด
        const allUrls = performance.imageUrls?.length > 0
            ? performance.imageUrls
            : (performance.imageUrl ? [performance.imageUrl] : []);
        allUrls.forEach(deleteFileByUrl);

        await Performance.findByIdAndDelete(req.params.id);

        res.status(200).json({ message: "Performance deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};
