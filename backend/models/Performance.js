const mongoose = require('mongoose');

const performanceSchema = new mongoose.Schema({
    title:{ type:String, required: true, trim: true },
    description:{ type:String, required: true, trim: true },
    imageUrl:{ type:String }, // compat เดิม (เก็บรูปแรก)
    imageUrls:{ type:[String], default: [] }, // รูปหลายรูป
    demoUrl:{ type:String },
    githubUrl:{ type:String },
    tags: [String]
}, { timestamps: true });

module.exports = mongoose.model('Performance', performanceSchema);