const express = require('express');
const router = express.Router();
const upload = require('../config/multerConfig');
const ctrlPerformance = require('../controllers/performanceController');

router.get('/performances', ctrlPerformance.getPerformances);
router.get('/performances/:id', ctrlPerformance.getPerformanceById);
router.post('/performances', upload.single('image'), ctrlPerformance.createPerformance);
router.patch('/performances/:id', upload.single('image'), ctrlPerformance.updatePerformance);
router.delete('/performances/:id', ctrlPerformance.deletePerformance);

module.exports = router;