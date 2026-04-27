const express = require('express');
const router = express.Router();
const tagController = require('../controllers/tag');

// GET /api/tags
router.get('/tags', tagController.getTag);

// POST /api/tags
router.post('/tags', tagController.createTag);
// DELETE /api/tags/:id
router.delete('/tags/:id', tagController.deleteTag);

module.exports = router;