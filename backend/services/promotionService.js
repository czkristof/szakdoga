const promoteGroupTeams = async (connection, year, groupId) => {
  const [unfinished] = await connection.query(
    'SELECT COUNT(*) as count FROM matches WHERE year = ? AND group_id = ? AND status != "FINISHED" AND stage = "group"',
    [year, groupId]
  );

  if (unfinished[0].count > 0) return;

  const [standings] = await connection.query(
    'SELECT team_id, place FROM view_standings WHERE year = ? AND group_id = ? ORDER BY place ASC LIMIT 2',
    [year, groupId]
  );

  if (standings.length < 2) return;

  const firstPlaceId = standings[0].team_id;
  const secondPlaceId = standings[1].team_id;

  const upsertQF = async (matchNum, teamId, isHome, fieldVal, orderVal, pHome, pAway) => {
    const [existing] = await connection.query(
      'SELECT id FROM matches WHERE stage = "qf" AND match_number = ? AND year = ?',
      [matchNum, year]
    );

    if (existing.length > 0) {
      const fieldName = isHome ? 'home_team' : 'away_team';
      await connection.query(
        `UPDATE matches SET ${fieldName} = ? WHERE id = ?`,
        [teamId, existing[0].id]
      );
    } else {
      const homeTeamVal = isHome ? teamId : null;
      const awayTeamVal = isHome ? null : teamId;
      await connection.query(
        `INSERT INTO matches (match_number, stage, home_team, away_team, placeholder_home, placeholder_away, field, order_by_field, year) 
         VALUES (?, 'qf', ?, ?, ?, ?, ?, ?, ?)`,
        [matchNum, homeTeamVal, awayTeamVal, pHome, pAway, fieldVal, orderVal, year]
      );
    }
  };

  if (groupId === 1) {
    await upsertQF(1, firstPlaceId, true, 1, 13, 'A csoport I.', 'C csoport II.');
    await upsertQF(3, secondPlaceId, true, 1, 14, 'A csoport II.', 'C csoport I.');
  } else if (groupId === 2) {
    await upsertQF(2, firstPlaceId, true, 2, 13, 'B csoport I.', 'D csoport II.');
    await upsertQF(4, secondPlaceId, true, 2, 14, 'B csoport II.', 'D csoport I.');
  } else if (groupId === 3) {
    await upsertQF(3, firstPlaceId, false, 1, 14, 'A csoport II.', 'C csoport I.');
    await upsertQF(1, secondPlaceId, false, 1, 13, 'A csoport I.', 'C csoport II.');
  } else if (groupId === 4) {
    await upsertQF(4, firstPlaceId, false, 2, 14, 'B csoport II.', 'D csoport I.');
    await upsertQF(2, secondPlaceId, false, 2, 13, 'B csoport I.', 'D csoport II.');
  }
};

const promoteKnockoutTeams = async (connection, year, match) => {
  const { stage, match_number, home_goals, away_goals, home_team, away_team, home_penalties, away_penalties } = match;
  
  if (home_goals === null || away_goals === null) return;

  const hGoals = parseInt(home_goals, 10);
  const aGoals = parseInt(away_goals, 10);
  const hPens = home_penalties !== null ? parseInt(home_penalties, 10) : 0;
  const aPens = away_penalties !== null ? parseInt(away_penalties, 10) : 0;

  let winner = null;
  let loser = null;

  if (hGoals > aGoals || (hGoals === aGoals && hPens > aPens)) {
    winner = home_team;
    loser = away_team;
  } else {
    winner = away_team;
    loser = home_team;
  }

  const upsertMatch = async (targetStage, matchNum, teamId, isHome, fieldVal, orderVal, pHome, pAway) => {
    const [existing] = await connection.query(
      'SELECT id FROM matches WHERE stage = ? AND match_number = ? AND year = ?',
      [targetStage, matchNum, year]
    );

    if (existing.length > 0) {
      const fieldName = isHome ? 'home_team' : 'away_team';
      await connection.query(
        `UPDATE matches SET ${fieldName} = ? WHERE id = ?`,
        [teamId, existing[0].id]
      );
    } else {
      const homeTeamVal = isHome ? teamId : null;
      const awayTeamVal = isHome ? null : teamId;
      await connection.query(
        `INSERT INTO matches (match_number, stage, home_team, away_team, placeholder_home, placeholder_away, field, order_by_field, year) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [matchNum, targetStage, homeTeamVal, awayTeamVal, pHome, pAway, fieldVal, orderVal, year]
      );
    }
  };

  if (stage === 'qf') {
    if (match_number === 1) {
      await upsertMatch('sm', 1, winner, true, 1, 15, '1. meccs győztese', '4. meccs győztese');
    }
    if (match_number === 4) {
      await upsertMatch('sm', 1, winner, false, 1, 15, '1. meccs győztese', '4. meccs győztese');
    }
    if (match_number === 2) {
      await upsertMatch('sm', 2, winner, true, 1, 16, '2. meccs győztese', '3. meccs győztese');
    }
    if (match_number === 3) {
      await upsertMatch('sm', 2, winner, false, 1, 16, '2. meccs győztese', '3. meccs győztese');
    }
  } else if (stage === 'sm') {
    if (match_number === 1) {
      await upsertMatch('final', 1, winner, true, 1, 18, 'Elődöntő 1 győztese', 'Elődöntő 2 győztese');
      await upsertMatch('third-place', 1, loser, true, 1, 17, 'Elődöntő 1 vesztese', 'Elődöntő 2 vesztese');
    }
    if (match_number === 2) {
      await upsertMatch('final', 1, winner, false, 1, 18, 'Elődöntő 1 győztese', 'Elődöntő 2 győztese');
      await upsertMatch('third-place', 1, loser, false, 1, 17, 'Elődöntő 1 vesztese', 'Elődöntő 2 vesztese');
    }
  }
};

module.exports = { promoteGroupTeams, promoteKnockoutTeams };

