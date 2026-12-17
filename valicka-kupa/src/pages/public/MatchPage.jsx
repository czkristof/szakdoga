import React, { useState, useEffect } from 'react';
import { PitchScheduleTable } from '../../components/matches/PitchScheduleTable';
import { matchesService } from '../../services/matchesService';
import { favoriteService } from '../../services/favoriteService';
import { Calendar, Star } from 'lucide-react';

export const MatchesPage = () => {
  const [statusFilter, setStatusFilter] = useState('ALL'); // 'ALL' | 'FINISHED' | 'UPCOMING' | 'FAVORITES'
  const [pitch1Matches, setPitch1Matches] = useState([]);
  const [pitch2Matches, setPitch2Matches] = useState([]);
  const [favoriteMatchIds, setFavoriteMatchIds] = useState([]);
  const [favoriteTeamIds, setFavoriteTeamIds] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      const [matchesRes, favsRes] = await Promise.all([
        matchesService.getMatches(),
        favoriteService.getFavorites(),
      ]);

      if (favsRes && favsRes.success) {
        setFavoriteMatchIds(favsRes.matches || []);
        setFavoriteTeamIds(favsRes.teams || []);
      }

      if (matchesRes.success) {
        const formatMatch = (m) => ({
          id: m.id,
          timeSlot: m.time_slot,
          group: m.group_letter,
          homeTeamId: m.home_team,
          awayTeamId: m.away_team,
          teamA: m.team_a,
          teamB: m.team_b,
          scoreA: m.score_a,
          scoreB: m.score_b,
          status: m.status,
        });

        setPitch1Matches((matchesRes.pitch1 || []).map(formatMatch));
        setPitch2Matches((matchesRes.pitch2 || []).map(formatMatch));
      }
    } catch (err) {
      console.error('Hiba az adatok betöltésekor:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleToggleFavoriteMatch = async (matchId) => {
    // Kliensoldali azonnali optimista frissítés
    setFavoriteMatchIds((prev) =>
      prev.includes(matchId) ? prev.filter((id) => id !== matchId) : [...prev, matchId]
    );
    try {
      await favoriteService.toggleFavoriteMatch(matchId);
    } catch (err) {
      console.error('Mentési hiba:', err);
      // Visszaállítás hiba esetén
      setFavoriteMatchIds((prev) =>
        prev.includes(matchId) ? prev.filter((id) => id !== matchId) : [...prev, matchId]
      );
    }
  };

  const isMatchFavorite = (m) => {
    return (
      favoriteMatchIds.includes(m.id) ||
      favoriteTeamIds.includes(m.homeTeamId) ||
      favoriteTeamIds.includes(m.awayTeamId)
    );
  };

  const filterList = (list) => {
    if (statusFilter === 'FINISHED') return list.filter((m) => m.status === 'FINISHED');
    if (statusFilter === 'UPCOMING') return list.filter((m) => m.status === 'SCHEDULED');
    if (statusFilter === 'FAVORITES') return list.filter(isMatchFavorite);
    return list;
  };

  const filteredPitch1 = filterList(pitch1Matches);
  const filteredPitch2 = filterList(pitch2Matches);

  return (
    <div className="space-y-6 sm:space-y-8 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-navy-900 dark:text-white flex items-center gap-2">
            <Calendar className="h-7 w-7 text-pitch-500" />
            Mérkőzések & Menetrend
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Jelöld csillaggal a kedvenc meccseidet és csapataidat az azonnali értesítésekhez!
          </p>
        </div>

        {/* Állapot és Kedvencek szűrő */}
        <div className="flex items-center gap-1 bg-slate-200/80 dark:bg-navy-800 p-1 rounded-xl border border-slate-300 dark:border-navy-700 self-start sm:self-auto flex-wrap">
          <button
            onClick={() => setStatusFilter('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              statusFilter === 'ALL'
                ? 'bg-white dark:bg-navy-700 text-navy-900 dark:text-pitch-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
            }`}
          >
            Összes
          </button>
          <button
            onClick={() => setStatusFilter('UPCOMING')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              statusFilter === 'UPCOMING'
                ? 'bg-white dark:bg-navy-700 text-navy-900 dark:text-pitch-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
            }`}
          >
            Következő
          </button>
          <button
            onClick={() => setStatusFilter('FINISHED')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              statusFilter === 'FINISHED'
                ? 'bg-white dark:bg-navy-700 text-navy-900 dark:text-pitch-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
            }`}
          >
            Befejezett
          </button>
          <button
            onClick={() => setStatusFilter('FAVORITES')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-all ${
              statusFilter === 'FAVORITES'
                ? 'bg-amber-400 text-navy-950 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-amber-500'
            }`}
          >
            <Star className="h-3.5 w-3.5 fill-current" />
            <span>Kedvencek ({favoriteMatchIds.length})</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
        <PitchScheduleTable
          pitchTitle="I. Pálya"
          pitchSubtitle="A és B csoport mérkőzései váltakozva"
          matches={filteredPitch1}
          favoriteMatchIds={favoriteMatchIds}
          favoriteTeamIds={favoriteTeamIds}
          onToggleFavorite={handleToggleFavoriteMatch}
        />
        <PitchScheduleTable
          pitchTitle="II. Pálya"
          pitchSubtitle="C és D csoport mérkőzései váltakozva"
          matches={filteredPitch2}
          favoriteMatchIds={favoriteMatchIds}
          favoriteTeamIds={favoriteTeamIds}
          onToggleFavorite={handleToggleFavoriteMatch}
        />
      </div>
    </div>
  );
};
