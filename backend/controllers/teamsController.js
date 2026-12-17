const pool = require('../config/db');

// Összes csapat lekérése évszám szerint
const getTeams = async (req, res) => {
  try {
    const year = req.query.year || new Date().getFullYear();
    const [rows] = await pool.query(
      'SELECT ID AS id, team, group_id, year, created_at FROM teams WHERE year = ? ORDER BY group_id ASC, team ASC',
      [year]
    );

    res.json({
      success: true,
      teams: rows
    });
  } catch (error) {
    console.error('Hiba a csapatok lekérésekor:', error);
    res.status(500).json({ success: false, error: 'Szerverhiba a csapatok lekérésekor.' });
  }
};

// Új csapat létrehozása vagy meglévő frissítése
const saveTeam = async (req, res) => {
  try {
    const { id, team, group_id, year } = req.body;

    if (!team || !team.trim()) {
      return res.status(400).json({ success: false, error: 'A csapatnév megadása kötelező!' });
    }

    const currentYear = year || new Date().getFullYear();

    const groupId = (group_id !== null && group_id !== undefined && group_id !== '') 
      ? parseInt(group_id, 10) 
      : null;

    if (!id) {
      const [countResult] = await pool.query(
        'SELECT COUNT(*) as total FROM teams WHERE year = ?', 
        [currentYear]
      );
      
      if (countResult[0].total >= 16) {
        return res.status(400).json({ 
          success: false, 
          error: `A maximális létszám (16 csapat) megtelt a(z) ${currentYear}-es évben!` 
        });
      }

      const [existingTeam] = await pool.query(
        'SELECT ID FROM teams WHERE LOWER(TRIM(team)) = LOWER(TRIM(?)) AND year = ?',
        [team.trim(), currentYear]
      );
      
      if (existingTeam.length > 0) {
        return res.status(400).json({ 
          success: false, 
          error: `A(z) "${team.trim()}" nevű csapat már regisztrált a(z) ${currentYear}-es évben!` 
        });
      }
    }

    const [results] = await pool.query('CALL sp_admin_save_team(?, ?, ?, ?)', [
      id || null,
      team.trim(),
      groupId,
      currentYear
    ]);

    const resultData = results[0][0];

    res.json({
      success: true,
      message: resultData.action === 'INSERTED' ? 'Csapat sikeresen létrehozva!' : 'Csapat sikeresen módosítva!',
      id: resultData.id
    });

  } catch (error) {
    console.error('Hiba a csapat mentésekor:', error);
    res.status(500).json({ success: false, error: 'Szerverhiba a csapat mentése során.' });
  }
};


// Csapat törlése
const deleteTeam = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ success: false, error: 'Hiányzó csapat azonosító!' });
    }

    // JAVÍTÁS: Tárolt eljárás helyett direkt DELETE FROM lekérdezés
    const [results] = await pool.query('DELETE FROM teams WHERE id = ?', [id]);
    
    // results.affectedRows mutatja meg, hány sort érintett a törlés
    if (results.affectedRows === 0) {
      return res.status(404).json({ success: false, error: 'A csapat nem található.' });
    }

    res.json({
      success: true,
      message: 'Csapat sikeresen törölve!'
    });
  } catch (error) {
    console.error('Hiba a csapat törlésekor:', error);
    res.status(500).json({ success: false, error: 'Szerverhiba a csapat törlése során.' });
  }
};


module.exports = {
  getTeams,
  saveTeam,
  deleteTeam
};
