const pool = require('../config/db');
const { promoteGroupTeams, promoteKnockoutTeams } = require('../services/promotionService');

const getMatches = async (req, res) => {
  try {
    let year = req.query.year ? parseInt(req.query.year, 10) : null;
    if (isNaN(year)) year = null;
    const [results] = await pool.query('CALL sp_get_matches_by_year(?)', [year]);
    const matches = results[0] || [];

    const pitch1 = matches.filter((m) => m.field === 1);
    const pitch2 = matches.filter((m) => m.field === 2);

    res.json({
      success: true,
      count: matches.length,
      pitch1,
      pitch2,
      allMatches: matches,
    });
  } catch (error) {
    console.error('Hiba a mérkőzések lekérdezésekor:', error);
    res.status(500).json({
      success: false,
      message: 'Nem sikerült lekérdezni a mérkőzéseket',
      error: error.message,
    });
  }
};

const saveMatchResult = async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const { id } = req.params;
    const { home_goals, away_goals, home_penalties, away_penalties, scorers_data, year, group_id, stage } = req.body;
    const targetYear = year || 2027;

    await connection.beginTransaction();

    await connection.query(
      `UPDATE matches 
       SET home_goals = ?, away_goals = ?, home_penalties = ?, away_penalties = ?, status = 'FINISHED' 
       WHERE id = ?`,
      [home_goals, away_goals, home_penalties, away_penalties, id]
    );

    await connection.query('DELETE FROM scorers WHERE match_id = ?', [id]);

    if (scorers_data && scorers_data.length > 0) {
      const insertQuery = 'INSERT INTO scorers (match_id, player, team_id, goals, year) VALUES (?, ?, ?, ?, ?)';
      for (const scorer of scorers_data) {
        await connection.query(insertQuery, [
          id,
          scorer.player.trim(),
          scorer.team_id,
          scorer.goals || 1,
          targetYear
        ]);
      }
    }

    if (stage === 'group' && group_id) {
      await promoteGroupTeams(connection, targetYear, group_id);
    } else if (stage === 'qf' || stage === 'sm') {
      const [matchRows] = await connection.query('SELECT * FROM matches WHERE id = ?', [id]);
      if (matchRows.length > 0) {
        await promoteKnockoutTeams(connection, targetYear, matchRows[0]);
      }
    }

    await connection.commit();
    res.json({ success: true, message: 'Jegyzőkönyv sikeresen rögzítve!' });

  } catch (error) {
    await connection.rollback();
    console.error('Hiba a jegyzőkönyv mentésekor:', error);
    res.status(500).json({ success: false, error: 'Szerverhiba a mentés során.' });
  } finally {
    connection.release();
  }
};


const generateSchedule = async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const year = req.body.year || new Date().getFullYear();

    // 1. Meglévő menetrend ellenőrzése
    const [existingMatches] = await connection.query(
      'SELECT COUNT(*) as count FROM matches WHERE year = ?',
      [year]
    );

    if (existingMatches[0].count > 0) {
      return res.status(400).json({
        success: false,
        error: `Erre a szezonra (${year}) már létezik generált menetrend! Előbb töröld a meccseket, ha újat akarsz létrehozni.`,
      });
    }

    // 2. 16 besorsolt csapat lekérése
    const [teams] = await connection.query(
      'SELECT ID AS id, team, group_id FROM teams WHERE year = ? AND group_id IS NOT NULL ORDER BY group_id ASC, ID ASC',
      [year]
    );

    if (teams.length !== 16) {
      return res.status(400).json({
        success: false,
        error: `A menetrend generálásához 16 besorsolt csapat szükséges! Jelenleg ${teams.length} csapat van besorolva.`,
      });
    }

    const groups = { 1: [], 2: [], 3: [], 4: [] };
    teams.forEach((t) => groups[t.group_id].push(t));

    const hostIdx = groups[1].findIndex((t) => t.team.trim().toLowerCase() === 'majd jövőre');
    if (hostIdx > -1) {
      const [hostTeam] = groups[1].splice(hostIdx, 1);
      groups[1].unshift(hostTeam);
    }

    // Berger-tábla szerinti 3 forduló (párosítási indexek)
    const bergerRounds = [
      [[0, 1], [2, 3]], // 1. forduló
      [[0, 2], [1, 3]], // 2. forduló
      [[0, 3], [1, 2]], // 3. forduló
    ];

    await connection.beginTransaction();

    let orderPitch1 = 1;
    let orderPitch2 = 1;

    // 24 CSOPORTMÉRKŐZÉS LÉTREHOZÁSA (Váltva: I. pálya: A-B, II. pálya: C-D)
    for (let round = 0; round < 3; round++) {
      for (let matchIdx = 0; matchIdx < 2; matchIdx++) {
        const pair = bergerRounds[round][matchIdx];

        // I. PÁLYA: A csoport meccse
        await connection.query(
          `INSERT INTO matches (group_id, stage, home_team, away_team, field, order_by_field, status, year)
           VALUES (?, 'group', ?, ?, 1, ?, 'SCHEDULED', ?)`,
          [1, groups[1][pair[0]].id, groups[1][pair[1]].id, orderPitch1++, year]
        );

        // I. PÁLYA: B csoport meccse
        await connection.query(
          `INSERT INTO matches (group_id, stage, home_team, away_team, field, order_by_field, status, year)
           VALUES (?, 'group', ?, ?, 1, ?, 'SCHEDULED', ?)`,
          [2, groups[2][pair[0]].id, groups[2][pair[1]].id, orderPitch1++, year]
        );

        // II. PÁLYA: C csoport meccse
        await connection.query(
          `INSERT INTO matches (group_id, stage, home_team, away_team, field, order_by_field, status, year)
           VALUES (?, 'group', ?, ?, 2, ?, 'SCHEDULED', ?)`,
          [3, groups[3][pair[0]].id, groups[3][pair[1]].id, orderPitch2++, year]
        );

        // II. PÁLYA: D csoport meccse
        await connection.query(
          `INSERT INTO matches (group_id, stage, home_team, away_team, field, order_by_field, status, year)
           VALUES (?, 'group', ?, ?, 2, ?, 'SCHEDULED', ?)`,
          [4, groups[4][pair[0]].id, groups[4][pair[1]].id, orderPitch2++, year]
        );
      }
    }

    
    await connection.commit();

    res.json({
      success: true,
      message: `A ${year}-es menetrend sikeresen legenerálva (24 csoportmérkőzés)!`,
    });
  } catch (error) {
    await connection.rollback();
    console.error('Hiba a menetrend generálásakor:', error);
    res.status(500).json({ success: false, error: 'Szerverhiba a menetrend generálása során.' });
  } finally {
    connection.release();
  }
};

const createManualMatch = async (req, res) => {
  try {
    const { group_id, stage, home_team, away_team, field, order_by_field, year } = req.body;

    // 1. Kötelező adatok meglétének ellenőrzése
    if (!home_team || !away_team || !field || !order_by_field || !year) {
      return res.status(400).json({ success: false, error: 'Minden mező kitöltése kötelező!' });
    }

    if (home_team === away_team) {
      return res.status(400).json({ success: false, error: 'Egy csapat nem játszhat önmaga ellen!' });
    }

    // 2. ÜZLETI SZABÁLY: Duplikált párosítás ellenőrzése (felcserélt hazai-vendég szerepekkel is!)
    const [duplicateMatches] = await pool.query(
      `SELECT id FROM matches 
       WHERE year = ? AND (
         (home_team = ? AND away_team = ?) OR 
         (home_team = ? AND away_team = ?)
       )`,
      [year, home_team, away_team, away_team, home_team]
    );

    if (duplicateMatches.length > 0) {
      return res.status(400).json({ 
        success: false, 
        error: 'Ez a párosítás már létezik ebben a szezonban (akár felcserélt hazai-vendég szerepekkel is)!' 
      });
    }

    // 3. ÜZLETI SZABÁLY: Időpont-ütközés ellenőrzése (ugyanaz a pálya + idősáv/sorrend)
    const [timeClash] = await pool.query(
      `SELECT id FROM matches 
       WHERE year = ? AND field = ? AND order_by_field = ?`,
      [year, field, order_by_field]
    );

    if (timeClash.length > 0) {
      return res.status(400).json({ 
        success: false, 
        error: `Ezen a pályán (${field === 1 ? 'I.' : 'II.'}) ebben az idősávban (${order_by_field}. meccs) már rögzítve van egy mérkőzés!` 
      });
    }

    // 4. Ha minden ellenőrzés sikeres, rögzítjük az adatbázisban
    await pool.query(
      `INSERT INTO matches (group_id, stage, home_team, away_team, field, order_by_field, year) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [group_id, stage || 'group', home_team, away_team, field, order_by_field, year]
    );

    res.status(201).json({ success: true, message: 'Mérkőzés kézzel sikeresen rögzítve!' });
  } catch (error) {
    console.error('Hiba a kézi mérkőzés rögzítésekor:', error);
    res.status(500).json({ success: false, error: 'Szerverhiba a mérkőzés rögzítésekor.' });
  }
};


const deleteSchedule = async (req, res) => {
  try {
    const year = req.body.year || 2027;
    await pool.query('DELETE FROM matches WHERE year = ?', [year]);
    res.json({ success: true, message: 'A menetrend sikeresen törölve!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Szerverhiba a menetrend törlésekor.' });
  }
};

const deleteMatch = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query('DELETE FROM matches WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, error: 'Mérkőzés nem található.' });
    }
    res.json({ success: true, message: 'Mérkőzés sikeresen törölve!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Szerverhiba a mérkőzés törlésekor.' });
  }
};

const getMatchScorers = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(
      'SELECT id, player, team_id, goals FROM scorers WHERE match_id = ?',
      [id]
    );
    res.json({ success: true, scorers: rows });
  } catch (error) {
    console.error('Hiba a mérkőzés góllövőinek lekérésekor:', error);
    res.status(500).json({ success: false, error: 'Szerverhiba a góllövők lekérésekor.' });
  }
};

module.exports = {
  getMatches,
  saveMatchResult,
  generateSchedule,
  createManualMatch,
  deleteSchedule,
  deleteMatch,
  getMatchScorers
}