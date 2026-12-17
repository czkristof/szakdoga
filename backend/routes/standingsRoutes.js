const express = require('express');
const router = express.Router();
const standingsController = require('../controllers/standingsController');

// GET /api/standings vagy /api/standings?year=2026
router.get('/', standingsController.getStandings);

module.exports = router;