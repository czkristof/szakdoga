const express = require('express');
const router = express.Router();
const { autoDrawGroups, saveManualDraw, resetDraw} = require('../controllers/drawController');
const { authenticateToken, requireAdmin } = require('../middlewares/authMiddleware');

// Csak admin jogosultsággal futtatható végpontok
router.post('/groups/auto', authenticateToken, requireAdmin, autoDrawGroups);
router.put('/groups/manual', authenticateToken, requireAdmin, saveManualDraw);
router.post('/groups/reset', authenticateToken, requireAdmin, resetDraw);

module.exports = router;
