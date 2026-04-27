const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
    name:{ type:String, required: true, unique: true, trim: true },
    icon:{ type:String, required: true, unique: true },
    href:{ type:String },
    categories: [String]
}, { timestamps: true });

//ตรง Skill ตรงนี้จะเป็นชื่อตารางในฐานข้อมูลและก็เป็นชื่อตัวโมเดลด้วยสามารถเรียกใช้ได้ทั้งสองแบบ
module.exports = mongoose.model('Skill', skillSchema);