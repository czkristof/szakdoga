const pool = require('../config/db');
const pushService = require('../services/pushService');

// Publikus VAPID kulcs átadása a frontendnek
const getPublicKey = (req, res) => {
  res.json({
    success: true,
    publicKey: pushService.vapidPublicKey || process.env.VAPID_PUBLIC_KEY,
  });
};

// Push feliratkozás mentése vagy frissítése
const subscribe = async (req, res) => {
  try {
    const { subscription, client_uuid } = req.body;
    const userId = req.user ? req.user.id : null;
    const userAgent = req.headers['user-agent'] || '';

    if (!subscription || !subscription.endpoint || !subscription.keys) {
      return res.status(400).json({ success: false, error: 'Érvénytelen feliratkozási objektum!' });
    }

    const { endpoint, keys } = subscription;
    const { p256dh, auth } = keys;

    // Ellenőrizzük, hogy létezik-e már ez az endpoint
    const [existing] = await pool.query(
      'SELECT id FROM push_subscriptions WHERE endpoint = ?',
      [endpoint]
    );

    if (existing.length > 0) {
      await pool.query(
        `UPDATE push_subscriptions 
         SET user_id = ?, client_uuid = ?, p256dh = ?, auth = ?, user_agent = ? 
         WHERE endpoint = ?`,
        [userId, client_uuid || null, p256dh, auth, userAgent, endpoint]
      );
    } else {
      await pool.query(
        `INSERT INTO push_subscriptions (user_id, client_uuid, endpoint, p256dh, auth, user_agent) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [userId, client_uuid || null, endpoint, p256dh, auth, userAgent]
      );
    }

    res.status(201).json({ success: true, message: 'Push feliratkozás sikeresen mentve!' });
  } catch (error) {
    console.error('Hiba a feliratkozás során:', error);
    res.status(500).json({ success: false, error: 'Szerverhiba a feliratkozás során.' });
  }
};

// Leiratkozás kezelése
const unsubscribe = async (req, res) => {
  try {
    const { endpoint } = req.body;
    if (!endpoint) {
      return res.status(400).json({ success: false, error: 'Hiányzó endpoint!' });
    }

    await pool.query('DELETE FROM push_subscriptions WHERE endpoint = ?', [endpoint]);
    res.json({ success: true, message: 'Sikeres leiratkozás!' });
  } catch (error) {
    console.error('Hiba a leiratkozás során:', error);
    res.status(500).json({ success: false, error: 'Szerverhiba a leiratkozás során.' });
  }
};

// Tesztértesítés küldése
const testPush = async (req, res) => {
  try {
    const { client_uuid } = req.body;
    if (!client_uuid) {
      return res.status(400).json({ success: false, error: 'Hiányzó client_uuid azonosító!' });
    }

    const payload = {
      title: '⚽ Válicka Kupa Értesítés',
      body: 'Sikeresen bekapcsoltad a torna értesítéseit! Értesülni fogsz a kedvenc meccseidről.',
      icon: '/favicon.ico',
      data: { url: '/meccsek' },
    };

    const result = await pushService.sendTestPush(client_uuid, payload);
    if (result.success) {
      res.json({ success: true, message: 'Teszt push értesítés kiküldve!' });
    } else {
      res.status(400).json({ success: false, error: result.error || 'Sikertelen push küldés.' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = {
  getPublicKey,
  subscribe,
  unsubscribe,
  testPush,
};
