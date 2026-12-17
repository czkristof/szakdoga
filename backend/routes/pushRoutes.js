const express = require('express');
const router = express.Router();
const { getPublicKey, subscribe, unsubscribe, testPush } = require('../controllers/pushController');

// Opcionális authMiddleware: ha van token, kiolvassa a felhasználót, ha nincs, engedi vendégként
const optionalAuth = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return next();

  const jwt = require('jsonwebtoken');
  jwt.verify(token, process.env.JWT_SECRET || 'titkos_kulcs_szakdoga', (err, user) => {
    if (!err && user) req.user = user;
    next();
  });
};

router.get('/public-key', getPublicKey);
router.post('/subscribe', optionalAuth, subscribe);
router.post('/unsubscribe', unsubscribe);
router.post('/test', testPush);

module.exports = router;
