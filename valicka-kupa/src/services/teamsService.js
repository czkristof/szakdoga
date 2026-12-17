const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const teamsService = {
  // Csapatok listázása évszám alapján
  getTeams: async (year = 2027) => {
    const res = await fetch(`${API_BASE_URL}/teams?year=${year}`);
    if (!res.ok) throw new Error('Nem sikerült betölteni a csapatokat.');
    return await res.json();
  },

  // Új csapat vagy meglévő mentése
  saveTeam: async (teamData) => {
    const token = localStorage.getItem('token');
    const isEdit = Boolean(teamData.id);
    const url = isEdit ? `${API_BASE_URL}/teams/${teamData.id}` : `${API_BASE_URL}/teams`;

    const res = await fetch(url, {
      method: isEdit ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(teamData)
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Hiba a csapat mentésekor.');
    return data;
  },

  // Csapat törlése
  deleteTeam: async (id) => {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE_URL}/teams/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Hiba a csapat törlésekor.');
    return data;
  }
};
