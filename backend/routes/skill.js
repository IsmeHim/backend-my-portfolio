const express = require('express');
const router = express.Router();
const ctrlSkill = require('../controllers/skillController');

router.get('/skills', ctrlSkill.getSkills),
router.get('/skills/:id', ctrlSkill.getSkillById);
router.post('/skills', ctrlSkill.createSkill);
router.patch('/skills/:id', ctrlSkill.updateSkill);
router.delete('/skills/:id', ctrlSkill.deleteSkill);

module.exports = router;