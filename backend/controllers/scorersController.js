const db = require('../config/db');

/**
 * GET /api/scorers
 * Lekéri a góllövőlistát a view_top_scorers nézetből
 */
exports.getScorers = async (req, res) => {
  try {
    const year = req.query.year ? parseInt(req.query.year, 10) : null;
    const limit = req.query.limit ? parseInt(req.query.limit, 10) : 50;

    let query = 'SELECT * FROM view_top_scorers';
    const params = [];

    if (year) {
      query += ' WHERE year = ?';
      params.push(year);
    } else {
      query += ' WHERE year = (SELECT MAX(year) FROM matches)';
    }

    query += ' LIMIT ?';
    params.push(limit);

    const [rows] = await db.query(query, params);

    res.json({
      success: true,
      count: rows.length,
      scorers: rows,
    });
  } catch (error) {
    console.error('Hiba a góllövők lekérdezésekor:', error);
    res.status(500).json({
      success: false,
      message: 'Nem sikerült lekérdezni a góllövőket',
      error: error.message,
    });
  }
};
