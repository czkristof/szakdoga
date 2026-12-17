const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const scorersService = {
  getTopScorers: async (limit = 100) => {
    try {
      const response = await fetch(`${API_BASE_URL}/scorers`, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Szerverhiba: ${response.status}`);
      }

      const data = await response.json();
      
      // JAVÍTÁS: Ellenőrizzük, hogy tömb jött-e. Ha nem, megpróbáljuk kihúzni belőle a tömböt!
      const rawScorers = Array.isArray(data) 
        ? data 
        : (data.scorers || data.allScorers || []);

      const formattedScorers = rawScorers.map(s => ({
        id: s.id,
        name: s.player || s.player_name || s.name,
        team: s.team || s.team_name,
        goals: s.goals
      }));

      const scorers = formattedScorers.slice(0, limit);

      return {
        success: true,
        scorers
      };
    } catch (error) {
      console.error('Hiba a scorersService hívásakor:', error);
      throw error;
    }
  }
};
