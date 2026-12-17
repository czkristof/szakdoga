const pool = require('../config/db');

// AUTOMATA CSOPORTSORSOLÁS
// Szabály: "Majd Jövőre" fixen az A csoport 1. csapata, a maradék 15 csapat véletlenszerűen oszlik el
const autoDrawGroups = async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const year = req.body.year || 2027;

    const [teams] = await connection.query(
      'SELECT ID AS id, team FROM teams WHERE year = ?',
      [year]
    );

    if (teams.length !== 16) {
      return res.status(400).json({
        success: false,
        error: `A sorsoláshoz pontosan 16 csapat szükséges! Jelenleg ${teams.length} csapat van rögzítve.`
      });
    }

    const HOST_TEAM_NAME = 'Majd Jövőre';
    const hostTeam = teams.find(t => t.team.trim().toLowerCase() === HOST_TEAM_NAME.toLowerCase());
    const otherTeams = teams.filter(t => t.team.trim().toLowerCase() !== HOST_TEAM_NAME.toLowerCase());

    const shuffled = [...otherTeams];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    // Csoportok felépítése (1=A, 2=B, 3=C, 4=D)
    // A csoport: Házigazda + 3 véletlen csapat
    const groupA = hostTeam ? [hostTeam, ...shuffled.splice(0, 3)] : shuffled.splice(0, 4);
    const groupB = shuffled.splice(0, 4);
    const groupC = shuffled.splice(0, 4);
    const groupD = shuffled.splice(0, 4);

    await connection.beginTransaction();

    const saveGroup = async (groupTeams, groupId) => {
      for (const t of groupTeams) {
        await connection.query('UPDATE teams SET group_id = ? WHERE ID = ?', [groupId, t.id]);
      }
    };

    await saveGroup(groupA, 1);
    await saveGroup(groupB, 2);
    await saveGroup(groupC, 3);
    await saveGroup(groupD, 4);

    await connection.commit();

    res.json({
      success: true,
      message: 'Automata sorsolás sikeresen lefutott és mentésre került!',
      groups: {
        1: groupA,
        2: groupB,
        3: groupC,
        4: groupD
      }
    });

  } catch (error) {
    await connection.rollback();
    console.error('Hiba az automata sorsolás során:', error);
    res.status(500).json({ success: false, error: 'Szerverhiba a sorsolás során.' });
  } finally {
    connection.release();
  }
};

// KÉZI SORSOLÁS MENTÉSE
const saveManualDraw = async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const { groups, year } = req.body;
    if (!groups || !groups[1] || !groups[2] || !groups[3] || !groups[4]) {
      return res.status(400).json({ success: false, error: 'Hiányos csoportadatok!' });
    }

    const currentYear = year || 2027;

    await connection.beginTransaction();

    for (let groupId = 1; groupId <= 4; groupId++) {
      const teamList = groups[groupId] || [];
      for (const team of teamList) {
        const teamId = typeof team === 'object' ? team.id : team;
        await connection.query(
          'UPDATE teams SET group_id = ? WHERE ID = ? AND year = ?',
          [groupId, teamId, currentYear]
        );
      }
    }

    await connection.commit();

    res.json({
      success: true,
      message: 'Csoportbeosztás sikeresen elmentve!'
    });

  } catch (error) {
    await connection.rollback();
    console.error('Hiba a kézi sorsolás mentésekor:', error);
    res.status(500).json({ success: false, error: 'Szerverhiba a sorsolás mentésekor.' });
  } finally {
    connection.release();
  }
};

// SORSOLÁS ALAPHELYZETBE ÁLLÍTÁSA 
const resetDraw = async (req, res) => {
  try {
    const year = req.body.year || 2027;
    await pool.query('UPDATE teams SET group_id = NULL WHERE year = ?', [year]);
    res.json({ success: true, message: 'Csoportbeosztások sikeresen törölve, a csapatok sorsolásra várnak.' });
  } catch (error) {
    console.error('Hiba a sorsolás törlésekor:', error);
    res.status(500).json({ success: false, error: 'Szerverhiba a sorsolás törlésekor.' });
  }
};



module.exports = {
  autoDrawGroups,
  saveManualDraw,
  resetDraw
};