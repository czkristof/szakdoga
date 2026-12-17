const express = require('express');
const router = express.Router();
const scorersController = require('../controllers/scorersController');

router.get('/', scorersController.getScorers);

module.exports = router;