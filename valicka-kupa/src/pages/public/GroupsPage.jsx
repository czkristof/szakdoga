import React, { useState, useEffect } from 'react';
import { StandingsTable } from '../../components/groups/StandingsTable';
import { standingsService } from '../../services/standingsService';
import { favoriteService } from '../../services/favoriteService';
import { Award } from 'lucide-react';

export const GroupsPage = () => {
  const [selectedGroup, setSelectedGroup] = useState('ALL');
  const [groupsData, setGroupsData] = useState({
    groupA: [],
    groupB: [],
    groupC: [],
    groupD: [],
  });
  const [favoriteTeamIds, setFavoriteTeamIds] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      const [standingsRes, favsRes] = await Promise.all([
        standingsService.getStandings(2027),
        favoriteService.getFavorites(),
      ]);

      if (favsRes && favsRes.success) {
        setFavoriteTeamIds(favsRes.teams || []);
      }

      if (standingsRes.success && standingsRes.groups) {
        const mapTeam = (t) => ({
          team_id: t.team_id || t.id,
          id: t.team_id || t.id,
          team: t.team || t.name,
          played: t.played,
          wins: t.wins ?? t.won ?? 0,
          draws: t.draws ?? t.drawn ?? 0,
          losses: t.losses ?? t.lost ?? 0,
          goals_for: t.goals_for ?? t.goalsFor ?? 0,
          goals_against: t.goals_against ?? t.goalsAgainst ?? 0,
          goalDifference: t.goal_difference ?? t.goalDifference ?? 0,
          points: t.points,
          place: t.place,
        });

        setGroupsData({
          groupA: (standingsRes.groups[1] || []).map(mapTeam),
          groupB: (standingsRes.groups[2] || []).map(mapTeam),
          groupC: (standingsRes.groups[3] || []).map(mapTeam),
          groupD: (standingsRes.groups[4] || []).map(mapTeam),
        });
      }
    } catch (err) {
      console.error('Hiba a tabellák betöltésekor:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleToggleFavoriteTeam = async (teamId) => {
    setFavoriteTeamIds((prev) =>
      prev.includes(teamId) ? prev.filter((id) => id !== teamId) : [...prev, teamId]
    );
    try {
      await favoriteService.toggleFavoriteTeam(teamId);
    } catch (err) {
      console.error('Hiba a csapat követésekor:', err);
      setFavoriteTeamIds((prev) =>
        prev.includes(teamId) ? prev.filter((id) => id !== teamId) : [...prev, teamId]
      );
    }
  };

  const groupTabs = [
    { key: 'ALL', label: 'Összes csoport' },
    { key: 'A', label: 'A Csoport' },
    { key: 'B', label: 'B Csoport' },
    { key: 'C', label: 'C Csoport' },
    { key: 'D', label: 'D Csoport' },
  ];

  if (loading) {
    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-navy-900 dark:text-white flex items-center gap-2">
              <Award className="h-7 w-7 text-pitch-500" />
              Csoport Tabellák
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
              A 4 csoport hivatalos állása a leadott mérkőzés-jegyzőkönyvek alapján.
            </p>
          </div>
        </div>
        <div className="text-center py-12 text-slate-500 text-sm">
          Tabellák betöltése az adatbázisból...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-navy-900 dark:text-white flex items-center gap-2">
            <Award className="h-7 w-7 text-pitch-500" />
            Csoport Tabellák
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 text-sm mt-1">
            A 4 csoport hivatalos állása a leadott mérkőzés-jegyzőkönyvek alapján.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-200/80 dark:bg-navy-800 p-1 rounded-xl overflow-x-auto border border-slate-300 dark:border-navy-700">
          {groupTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setSelectedGroup(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                selectedGroup === tab.key
                  ? 'bg-white dark:bg-navy-700 text-navy-900 dark:text-pitch-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {(selectedGroup === 'ALL' || selectedGroup === 'A') && (
          <StandingsTable
            groupName="A Csoport"
            teams={groupsData.groupA}
            favoriteTeamIds={favoriteTeamIds}
            onToggleFavoriteTeam={handleToggleFavoriteTeam}
          />
        )}
        {(selectedGroup === 'ALL' || selectedGroup === 'B') && (
          <StandingsTable
            groupName="B Csoport"
            teams={groupsData.groupB}
            favoriteTeamIds={favoriteTeamIds}
            onToggleFavoriteTeam={handleToggleFavoriteTeam}
          />
        )}
        {(selectedGroup === 'ALL' || selectedGroup === 'C') && (
          <StandingsTable
            groupName="C Csoport"
            teams={groupsData.groupC}
            favoriteTeamIds={favoriteTeamIds}
            onToggleFavoriteTeam={handleToggleFavoriteTeam}
          />
        )}
        {(selectedGroup === 'ALL' || selectedGroup === 'D') && (
          <StandingsTable
            groupName="D Csoport"
            teams={groupsData.groupD}
            favoriteTeamIds={favoriteTeamIds}
            onToggleFavoriteTeam={handleToggleFavoriteTeam}
          />
        )}
      </div>
    </div>
  );
};
