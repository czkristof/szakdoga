const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'valickakupa_dev',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000,
});

// Kapcsolat ellenőrzése szerverindításkor
pool.getConnection()
  .then((conn) => {
    console.log(`✅ Sikeres MySQL kapcsolat! [DB: ${process.env.DB_NAME || 'valickakupa_dev'}]`);
    conn.release();
  })
  .catch((err) => {
    console.error('❌ Hiba a MySQL kapcsolódáskor:', err.message);
  });

module.exports = pool;
