import { getClientUuid } from '../services/clientStorage';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const authHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

export const favoriteService = {
  getFavorites: async () => {
    try {
      const clientUuid = getClientUuid();
      const res = await fetch(`${API_BASE_URL}/favorites?client_uuid=${clientUuid}`, {
        headers: authHeaders()
      });
      if (!res.ok) throw new Error('Nem sikerült lekérni a kedvenceket.');
      return await res.json();
    } catch (err) {
      console.error('Hiba a getFavorites hívásakor:', err);
      return { success: true, teams: [], matches: [] };
    }
  },

  toggleFavoriteTeam: async (teamId) => {
    const clientUuid = getClientUuid();
    const res = await fetch(`${API_BASE_URL}/favorites/team`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ team_id: teamId, client_uuid: clientUuid })
    });
    if (!res.ok) throw new Error('Hiba a csapat kedvencelésekor.');
    return await res.json();
  },

  toggleFavoriteMatch: async (matchId) => {
    const clientUuid = getClientUuid();
    const res = await fetch(`${API_BASE_URL}/favorites/match`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ match_id: matchId, client_uuid: clientUuid })
    });
    if (!res.ok) throw new Error('Hiba a meccs kedvencelésekor.');
    return await res.json();
  },

  // Bejelentkezéskor automatikusan meghívandó szinkronizáció
  syncGuestFavoritesToUser: async (userId) => {
    try {
      const clientUuid = getClientUuid();
      const res = await fetch(`${API_BASE_URL}/favorites/sync`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ client_uuid: clientUuid, user_id: userId })
      });
      return await res.json();
    } catch (err) {
      console.error('Hiba a szinkronizáció során:', err);
    }
  }
};
