const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const matchesService = {
  getMatches: async (year = null) => {
    const url = year ? `${API_BASE_URL}/matches?year=${year}` : `${API_BASE_URL}/matches`;
    const res = await fetch(url, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `Szerverhiba: ${res.status}`);
    return data;
  },

  generateSchedule: async (year = 2027) => {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE_URL}/matches/schedule/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ year })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Hiba a menetrend generálásakor.');
    return data;
  },

  createManualMatch: async (matchData) => {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE_URL}/matches/schedule/manual`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(matchData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Hiba a mérkőzés létrehozásakor.');
    return data;
  },

  deleteSchedule: async (year = 2027) => {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE_URL}/matches/schedule/delete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ year })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Hiba a menetrend törlésekor.');
    return data;
  },

  saveMatchResult: async (matchId, resultData) => {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE_URL}/matches/${matchId}/result`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(resultData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Hiba a jegyzőkönyv mentésekor.');
    return data;
  },

  deleteMatch: async (id) => {
    const token = localStorage.getItem('token');

    const res = await fetch(`${API_BASE_URL}/matches/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ id })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Hiba a mérkőzés törlésekor.');
    return data;
  },

  getMatchScorers: async (matchId) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/matches/${matchId}/scorers`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    if (!response.ok) {
      throw new Error('Nem sikerült betölteni a mérkőzés góllövőit.');
    }
    return await response.json();
  },

};
