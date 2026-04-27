const Skill = require('../models/Skill');
const mongoose = require('mongoose');

// GET /api/skills ดึงข้อมูลทั้งหมดจาก collection
exports.getSkills = async (req, res) => {
    try {
        const skills = await Skill.find(); // ดึงข้อมูลทั้งหมดจาก collection

        res.status(200).json({
            message: 'Skills fetched successfully',
            skills
        });

    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};

// GET /api/skills/:id ดึงข้อมูล skill ตาม id
exports.getSkillById = async (req, res) => {
    try {
        const { id } = req.params; // รับ id จาก URL เช่น /skills/123

        const skill = await Skill.findById(id);

        if (!skill) {
            return res.status(404).json({ message: 'Skill not found' });
        }

        res.status(200).json({
            message: 'Skill fetched successfully',
            skill
        });

    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};


// POST /api/skills
exports.createSkill = async (req, res) => {
    try {

        const { name, icon, href, categories } = req.body;
        if (!name?.trim()) return res.status(400).json({ message: 'Name required' });
        if (!icon?.trim()) return res.status(400).json({ message: 'Icon required' });

        const existingSkill = await Skill.findOne({ name });
        if (existingSkill) {
            return res.status(400).json({ message: 'This skill name already exists' });
        }

        const newSkill = new Skill({ name, icon, href, categories });
        await newSkill.save();
        res.status(201).json({ message: 'Skill created successfully', skill: newSkill });

    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
}

// PUT /api/skills/:id
exports.updateSkill = async (req, res) => {
    try {
        const { id } = req.params; // ดึง id ของ skill ที่ต้องการแก้ไขจาก URL
        const { name, icon, href, categories } = req.body; // เพื่อรับข้อมูลใหม่จาก body

        // ตรวจสอบ id ว่ามีค่าหรือไม่
        if (!id) return res.status(400).json({ message: 'Skill ID required' });

        // ตรวจสอบข้อมูลสำคัญ
        if (!name?.trim()) return res.status(400).json({ message: 'Name required' });
        if (!icon?.trim()) return res.status(400).json({ message: 'Icon required' });

        // ตรวจสอบว่า skill นี้มีอยู่ใน DB หรือไม่
        const skill = await Skill.findById(id);
        if (!skill) return res.status(404).json({ message: 'Skill not found' });    

        // ตรวจสอบ name+icon ซ้ำกับ skill อื่น (ไม่รวมตัวเอง)
        const existingSkill = await Skill.findOne({ 
            _id: { $ne: id },  // _id ไม่เท่ากับ skill ที่เรากำลังแก้ไข
            name, 
            icon 
        });
        if (existingSkill) {
            return res.status(400).json({ message: 'Skill with the same name and icon already exists' });
        }

        // อัพเดตข้อมูล
        skill.name = name;
        skill.icon = icon;
        skill.href = href;
        skill.categories = categories;

        // บันทึกการเปลี่ยนแปลง ลง DB
        await skill.save();
        res.status(200).json({ message: 'Skill updated successfully', skill });

    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// DELETE /api/skills/:id
exports.deleteSkill = async (req, res) => {
  try {
    const { id } = req.params;

    // 1) ตรวจสอบว่า id ที่ส่งมามีรูปแบบเป็น ObjectId ของ MongoDB หรือไม่
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid skill ID' });
    }

    // 2) หา skill ที่จะลบ
    const skill = await Skill.findById(id);
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found' });
    }

    // 3) ลบ skill (จริง ๆ) — ใช้ findByIdAndDelete เพื่อคืนข้อมูลที่ถูกลบกลับมาด้วย
    const deleted = await Skill.findByIdAndDelete(id);

    // 4) ตอบกลับสำเร็จ
    return res.status(200).json({
      message: 'Skill deleted successfully',
      skill: deleted
    });

  } catch (error) {
    // 5) กรณีเกิดข้อผิดพลาดที่ไม่คาดคิด
    return res.status(500).json({ message: 'Server Error', error: error.message });
  }
};