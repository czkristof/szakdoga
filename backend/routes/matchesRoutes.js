const express = require('express');
const router = express.Router();
const { getMatches, saveMatchResult, generateSchedule, createManualMatch, deleteSchedule, deleteMatch, getMatchScorers } = require('../controllers/matchesController');
const { authenticateToken, requireAdmin } = require('../middlewares/authMiddleware');

router.get('/', getMatches);
router.put('/:id/result', authenticateToken, requireAdmin, saveMatchResult);
router.delete('/:id', authenticateToken, requireAdmin, deleteMatch);

router.post('/schedule/generate', authenticateToken, requireAdmin, generateSchedule);
router.post('/schedule/manual', authenticateToken, requireAdmin, createManualMatch);
router.post('/schedule/delete', authenticateToken, requireAdmin, deleteSchedule);
router.get('/:id/scorers', authenticateToken, requireAdmin, getMatchScorers);

module.exports = router;
