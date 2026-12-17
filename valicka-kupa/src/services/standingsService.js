const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const standingsService = {
  /**
   * Lekéri a tabella adatait a megadott évre (alapértelmezetten a legfrissebb évre)
   * @param {number|null} year 
   */
  getStandings: async (year = null) => {
    try {
      const url = year ? `${API_BASE_URL}/standings?year=${year}` : `${API_BASE_URL}/standings`;
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Szerverhiba: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Hiba a standingsService hívásakor:', error);
      throw error;
    }
  },
};
