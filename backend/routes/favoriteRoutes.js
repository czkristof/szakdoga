const express = require('express');
const router = express.Router();
const pool = require('../config/db');

const getClientOrUserId = (req) => {
  const userId = req.user ? req.user.id : null;
  const clientUuid = req.query.client_uuid || req.body.client_uuid || null;
  return { userId, clientUuid };
};

// Kedvencek lekérdezése
router.get('/', async (req, res) => {
  try {
    const { userId, clientUuid } = getClientOrUserId(req);

    if (!userId && !clientUuid) {
      return res.json({ success: true, teams: [], matches: [] });
    }

    let teamRows = [];
    let matchRows = [];

    if (userId) {
      const [teams] = await pool.query(
        'SELECT team_id FROM user_favorite_teams WHERE user_id = ?',
        [userId]
      );
      const [matches] = await pool.query(
        'SELECT match_id FROM user_favorite_matches WHERE user_id = ?',
        [userId]
      );
      teamRows = teams;
      matchRows = matches;
    } else {
      const [teams] = await pool.query(
        'SELECT team_id FROM guest_favorite_teams WHERE client_uuid = ?',
        [clientUuid]
      );
      const [matches] = await pool.query(
        'SELECT match_id FROM user_favorite_matches WHERE client_uuid = ?',
        [clientUuid]
      );
      teamRows = teams;
      matchRows = matches;
    }

    res.json({
      success: true,
      teams: teamRows.map((r) => r.team_id),
      matches: matchRows.map((r) => r.match_id),
    });
  } catch (err) {
    console.error('Hiba a kedvencek lekérdezésekor:', err);
    res.status(500).json({ success: false, error: 'Szerverhiba a kedvencek lekérésekor.' });
  }
});

// Csapat csillagozása / visszavonása (Toggle)
router.post('/team', async (req, res) => {
  try {
    const { team_id, client_uuid } = req.body;
    const userId = req.user ? req.user.id : null;

    if (!team_id) {
      return res.status(400).json({ success: false, error: 'Hiányzó team_id!' });
    }

    if (userId) {
      const [existing] = await pool.query(
        'SELECT * FROM user_favorite_teams WHERE user_id = ? AND team_id = ?',
        [userId, team_id]
      );

      if (existing.length > 0) {
        await pool.query(
          'DELETE FROM user_favorite_teams WHERE user_id = ? AND team_id = ?',
          [userId, team_id]
        );
        return res.json({ success: true, action: 'removed', team_id });
      } else {
        await pool.query(
          'INSERT INTO user_favorite_teams (user_id, team_id) VALUES (?, ?)',
          [userId, team_id]
        );
        return res.json({ success: true, action: 'added', team_id });
      }
    } else {
      if (!client_uuid) {
        return res.status(400).json({ success: false, error: 'Hiányzó client_uuid!' });
      }

      const [existing] = await pool.query(
        'SELECT id FROM guest_favorite_teams WHERE client_uuid = ? AND team_id = ?',
        [client_uuid, team_id]
      );

      if (existing.length > 0) {
        await pool.query('DELETE FROM guest_favorite_teams WHERE id = ?', [existing[0].id]);
        return res.json({ success: true, action: 'removed', team_id });
      } else {
        await pool.query(
          'INSERT INTO guest_favorite_teams (client_uuid, team_id) VALUES (?, ?)',
          [client_uuid, team_id]
        );
        return res.json({ success: true, action: 'added', team_id });
      }
    }
  } catch (err) {
    console.error('Hiba a csapat kedvencelésénél:', err);
    res.status(500).json({ success: false, error: 'Szerverhiba a csapat mentésekor.' });
  }
});

// Mérkőzés csillagozása / visszavonása (Toggle)
router.post('/match', async (req, res) => {
  try {
    const { match_id, client_uuid } = req.body;
    const userId = req.user ? req.user.id : null;

    if (!match_id) {
      return res.status(400).json({ success: false, error: 'Hiányzó match_id!' });
    }

    const checkSql = userId
      ? 'SELECT id FROM user_favorite_matches WHERE user_id = ? AND match_id = ?'
      : 'SELECT id FROM user_favorite_matches WHERE client_uuid = ? AND match_id = ?';
    const checkParams = userId ? [userId, match_id] : [client_uuid, match_id];

    const [existing] = await pool.query(checkSql, checkParams);

    if (existing.length > 0) {
      await pool.query('DELETE FROM user_favorite_matches WHERE id = ?', [existing[0].id]);
      return res.json({ success: true, action: 'removed', match_id });
    } else {
      await pool.query(
        'INSERT INTO user_favorite_matches (user_id, client_uuid, match_id) VALUES (?, ?, ?)',
        [userId, client_uuid, match_id]
      );
      return res.json({ success: true, action: 'added', match_id });
    }
  } catch (err) {
    console.error('Hiba a meccs kedvencelésénél:', err);
    res.status(500).json({ success: false, error: 'Szerverhiba a meccs mentésekor.' });
  }
});

// Kedvencek szinkronizálása bejelentkezéskor (Vendég -> Felhasználói fiók)
router.post('/sync', async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const { client_uuid, user_id } = req.body;

    if (!client_uuid || !user_id) {
      return res.status(400).json({ success: false, error: 'Hiányzó client_uuid vagy user_id!' });
    }

    await connection.beginTransaction();

    // 1. Vendég csapatok áthelyezése a user_favorite_teams táblába
    const [guestTeams] = await connection.query(
      'SELECT team_id FROM guest_favorite_teams WHERE client_uuid = ?',
      [client_uuid]
    );

    for (const row of guestTeams) {
      await connection.query(
        'INSERT IGNORE INTO user_favorite_teams (user_id, team_id) VALUES (?, ?)',
        [user_id, row.team_id]
      );
    }
    // Vendég csapat rekordok törlése az áthelyezés után
    await connection.query('DELETE FROM guest_favorite_teams WHERE client_uuid = ?', [client_uuid]);

    // 2. Vendég meccsek hozzárendelése a felhasználóhoz
    await connection.query(
      'UPDATE user_favorite_matches SET user_id = ? WHERE client_uuid = ? AND user_id IS NULL',
      [user_id, client_uuid]
    );

    // 3. Push feliratkozás összerendelése a felhasználóval
    await connection.query(
      'UPDATE push_subscriptions SET user_id = ? WHERE client_uuid = ? AND user_id IS NULL',
      [user_id, client_uuid]
    );

    await connection.commit();
    res.json({ success: true, message: 'Kedvencek sikeresen szinkronizálva a felhasználói fiókkal!' });
  } catch (err) {
    await connection.rollback();
    console.error('Hiba a szinkronizálás során:', err);
    res.status(500).json({ success: false, error: 'Szerverhiba a szinkronizálás során.' });
  } finally {
    connection.release();
  }
});

module.exports = router;
