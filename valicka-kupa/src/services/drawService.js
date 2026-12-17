const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const drawService = {
  // Automata sorsolás futtatása a backend motorral
  runAutoDraw: async (year = 2027) => {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE_URL}/draw/groups/auto`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ year })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Hiba az automata sorsolás során.');
    return data;
  },

  // Kézi sorsolási eredmény mentése
  saveManualDraw: async (groups, year = 2027) => {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE_URL}/draw/groups/manual`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ groups, year })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Hiba a csoportok mentésekor.');
    return data;
  },

  // Sorsolás visszaállítása
  resetDraw: async (year = 2027) => {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE_URL}/draw/groups/reset`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ year })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Hiba a visszaállításkor.');
    return data;
  }
};
