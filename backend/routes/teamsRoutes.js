const express = require('express');
const router = express.Router();
const { getTeams, saveTeam, deleteTeam } = require('../controllers/teamsController');
const { authenticateToken, requireAdmin } = require('../middlewares/authMiddleware');

router.get('/', getTeams);

router.post('/', authenticateToken, requireAdmin, saveTeam);
router.put('/:id', authenticateToken, requireAdmin, saveTeam);
router.delete('/:id', authenticateToken, requireAdmin, deleteTeam);

module.exports = router;