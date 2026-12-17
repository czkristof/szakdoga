const pool = require('../config/db');

exports.getStandings = async (req, res) => {
  try {
    // 1. Év meghatározása: ha a kliens nem adta meg query-ben (?year=2026), 
    // lekérjük a legfrissebb évet az adatbázisból
    let year = req.query.year;

    if (!year) {
      const [[latest]] = await pool.query(
        'SELECT COALESCE(MAX(year), 2027) AS maxYear FROM teams'
      );
      year = latest.maxYear;
    } else {
      year = parseInt(year, 10);
    }

    // 2. Lekérdezés a view_standings nézetből
    // A View a helyezéseket (place) a hivatalos 5 szabály (pont, egymás elleni, gólkülönbség, több lőtt gól) alapján adja
    const [rows] = await pool.query(
      `SELECT 
        place, 
        team_id, 
        team, 
        group_id, 
        year, 
        played, 
        wins, 
        draws, 
        losses, 
        goals_for, 
        goals_against, 
        goal_difference, 
        points 
       FROM view_standings 
       WHERE year = ? 
       ORDER BY group_id ASC, place ASC`,
      [year]
    );

    // 3. Csoportok szerinti bontás (1: A, 2: B, 3: C, 4: D)
    const groups = { 1: [], 2: [], 3: [], 4: [] };
    rows.forEach((row) => {
      if (groups[row.group_id]) {
        groups[row.group_id].push(row);
      }
    });

    res.json({
      success: true,
      year,
      groups,
    });
  } catch (err) {
    console.error('Hiba a tabella lekérdezésekor:', err);
    res.status(500).json({
      success: false,
      error: 'Nem sikerült lekérdezni a tabellát.',
      details: err.message,
    });
  }
};
