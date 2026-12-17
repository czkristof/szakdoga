require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Köztes rétegek (Middleware)
app.use(cors());
app.use(express.json());

// Útvonalak (Routes)
const standingsRoutes = require('./routes/standingsRoutes');
app.use('/api/standings', standingsRoutes);

const matchesRoutes = require('./routes/matchesRoutes')
app.use('/api/matches', matchesRoutes)

const scorersRoutes = require('./routes/scorersRoutes'); 
app.use('/api/scorers', scorersRoutes);

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

const teamRoutes = require('./routes/teamsRoutes');
app.use('/api/teams', teamRoutes);

const drawRoutes = require('./routes/drawRoutes');
app.use('/api/draw', drawRoutes);

const pushRoutes = require('./routes/pushRoutes');
app.use('/api/push', pushRoutes);

const favoriteRoutes = require('./routes/favoriteRoutes');
app.use('/api/favorites', favoriteRoutes);



// Alapvető állapot-ellenőrző végpont
app.get('/', (req, res) => {
  res.send('Válicka Kupa API fut 🚀');
});

// Szerver indítása
app.listen(PORT, () => {
  console.log(`🚀 Válicka Kupa Backend fut a következő porton: ${PORT}`);
});
