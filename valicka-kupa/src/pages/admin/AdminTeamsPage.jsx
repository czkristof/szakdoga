import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Plus, 
  Trash2, 
  Edit2, 
  Check, 
  X, 
  AlertCircle, 
  Loader2,
  CheckCircle2
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { teamsService } from '../../services/teamsService';

export const AdminTeamsPage = () => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Új csapat űrlap állapot (group_id nélkül!)
  const [newTeamName, setNewTeamName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Szerkesztés alatt álló sor állapot
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');

  const [selectedYear, setSelectedYear] = useState(2027)

  const groupLetters = { 1: 'A', 2: 'B', 3: 'C', 4: 'D' };
  const groupColors = {
    1: 'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300 border-blue-300 dark:border-blue-800',
    2: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800',
    3: 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 border-amber-300 dark:border-amber-800',
    4: 'bg-purple-100 text-purple-800 dark:bg-purple-950/70 dark:text-purple-300 border-purple-300 dark:border-purple-800',
  };

  const loadTeams = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await teamsService.getTeams(selectedYear);
      if (data.success) {
        setTeams(data.teams);
      }
    } catch (err) {
      setError(err.message || 'Nem sikerült betölteni a csapatokat.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTeams();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newTeamName.trim()) return;

    if (teams.length >= 16) {
      setError('A maximális létszám (16 csapat) megtelt!');
      return;
    }

    try {
      setIsSubmitting(true);
      setError('');
      setSuccessMsg('');

      // Csoport nélkül mentjük el, a sorsolás osztja majd be
      await teamsService.saveTeam({
        team: newTeamName.trim(),
        group_id: null,
        year: 2027
      });

      setNewTeamName('');
      setSuccessMsg('Csapat sikeresen hozzáadva (Sorsolásra vár)!');
      await loadTeams();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const startEdit = (team) => {
    setEditingId(team.id);
    setEditName(team.team);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName('');
  };

  const handleUpdate = async (id) => {
    if (!editName.trim()) return;

    try {
      setError('');
      setSuccessMsg('');
      const teamToUpdate = teams.find(t => t.id === id);

      await teamsService.saveTeam({
        id,
        team: editName.trim(),
        group_id: teamToUpdate ? teamToUpdate.group_id : null,
        year: 2027
      });

      setEditingId(null);
      setSuccessMsg('Csapat sikeresen frissítve!');
      await loadTeams();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Biztosan törölni szeretnéd a(z) "${name}" csapatot?`)) return;

    try {
      setError('');
      setSuccessMsg('');
      await teamsService.deleteTeam(id);
      setSuccessMsg('Csapat törölve!');
      await loadTeams();
    } catch (err) {
      setError(err.message);
    }
  };

  // Csoportonkénti létszám számítás (csak azokat számolja, akiknek már van csoportjuk)
  const groupCounts = { 1: 0, 2: 0, 3: 0, 4: 0 };
  let unsortedCount = 0;
  teams.forEach(t => {
    if (t.group_id && groupCounts[t.group_id] !== undefined) {
      groupCounts[t.group_id]++;
    } else {
      unsortedCount++;
    }
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Fejléc */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-navy-900 dark:text-white flex items-center gap-2">
            <Users className="h-7 w-7 text-pitch-500" />
            Csapatok Kezelése
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Résztvevő csapatok felvétele. A csoportbeosztás a Sorsolás menüpontban történik.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {unsortedCount > 0 && (
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 border border-amber-500/30">
              {unsortedCount} sorsolásra vár
            </span>
          )}
          <Badge variant="navy" className="text-sm font-mono px-3 py-1 self-start sm:self-auto">
            Összesen: {teams.length} / 16 csapat
          </Badge>
        </div>
      </div>

      {/* Visszajelző üzenetek */}
      {error && (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 text-sm flex items-center gap-2">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 text-sm flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* 4 Csoport Létszám Kártyák */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map(gId => (
          <Card key={gId} className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs border ${groupColors[gId]}`}>
                {groupLetters[gId]}
              </span>
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                  {groupLetters[gId]} Csoport
                </span>
                <span className="text-lg font-black font-mono text-navy-900 dark:text-white">
                  {groupCounts[gId]} / 4
                </span>
              </div>
            </div>
            {groupCounts[gId] === 4 ? (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 border border-emerald-500/30">
                Kész
              </span>
            ) : (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 border border-amber-500/30">
                {groupCounts[gId] === 0 ? 'Üres' : 'Hiányos'}
              </span>
            )}
          </Card>
        ))}
      </div>

      {/* Új csapat felvétele űrlap */}
      <Card className="p-5 border border-slate-200/90 dark:border-darkSurface-border shadow-md">
        <h2 className="text-sm font-black uppercase tracking-wider text-navy-900 dark:text-white flex items-center gap-2 mb-4">
          <Plus className="h-4 w-4 text-pitch-500" />
          Új Csapat Hozzáadása (2027)
        </h2>

        <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-9 space-y-1">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400">
              Csapat Neve
            </label>
            <input
              type="text"
              placeholder="pl. Arany Ászok FC"
              value={newTeamName}
              onChange={(e) => setNewTeamName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl text-sm border border-slate-300 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-pitch-500"
              required
            />
          </div>

          <div className="sm:col-span-3">
            <button
              type="submit"
              disabled={isSubmitting || teams.length >= 16}
              className="w-full py-2.5 px-4 rounded-xl bg-pitch-500 hover:bg-pitch-600 text-navy-950 font-bold text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-50 shadow-sm"
            >
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              <span>Mentés</span>
            </button>
          </div>
        </form>
      </Card>

      {/* Regisztrált csapatok táblázata */}
      <Card className="p-0 overflow-hidden border border-slate-200/90 dark:border-darkSurface-border shadow-md">
        <div className="p-4 bg-slate-50 dark:bg-navy-900/40 border-b border-slate-200/80 dark:border-darkSurface-border flex items-center justify-between">
          <span className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Regisztrált Csapatok Listája
          </span>
          <span className="text-xs font-mono text-slate-400 font-semibold">
            {teams.length} rekord
          </span>
        </div>

        {loading ? (
          <div className="py-12 flex flex-col items-center justify-center gap-2 text-slate-400">
            <Loader2 className="h-8 w-8 animate-spin text-pitch-500" />
            <span className="text-xs">Csapatok betöltése...</span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-navy-900 text-white text-xs uppercase font-extrabold tracking-wider border-b border-navy-800">
                  <th className="py-3 px-4 w-16 text-center">ID</th>
                  <th className="py-3 px-4">Csapatnév</th>
                  <th className="py-3 px-4 w-32 text-center">Csoport</th>
                  <th className="py-3 px-4 w-24 text-center">Év</th>
                  <th className="py-3 px-4 w-32 text-right">Műveletek</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-darkSurface-border">
                {teams.length > 0 ? (
                  teams.map((t) => {
                    const isEditing = editingId === t.id;

                    return (
                      <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-navy-900/30 transition-colors">
                        {/* ID */}
                        <td className="py-3 px-4 text-center font-mono text-xs text-slate-400 font-bold">
                          #{t.id}
                        </td>

                        {/* Csapatnév */}
                        <td className="py-3 px-4">
                          {isEditing ? (
                            <input
                              type="text"
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              className="w-full px-2.5 py-1 rounded-lg border text-xs sm:text-sm bg-white dark:bg-navy-800 dark:border-navy-700 text-slate-900 dark:text-white outline-none focus:ring-1 focus:ring-pitch-500"
                            />
                          ) : (
                            <span className="font-bold text-navy-950 dark:text-white">
                              {t.team}
                              {t.team === 'Majd Jövőre' && <span className="ml-1.5 text-xs" title="Házigazda">🏠</span>}
                            </span>
                          )}
                        </td>

                        {/* Csoport */}
                        <td className="py-3 px-4 text-center">
                          {t.group_id ? (
                            <span className={`inline-block px-2.5 py-0.5 rounded-lg text-xs font-black border ${groupColors[t.group_id]}`}>
                              {groupLetters[t.group_id]}
                            </span>
                          ) : (
                            <span className="inline-block px-2 py-0.5 rounded-lg text-[10px] font-bold bg-amber-500/10 text-amber-600 border border-amber-500/30">
                              Sorsolásra vár
                            </span>
                          )}
                        </td>

                        {/* Év */}
                        <td className="py-3 px-4 text-center font-mono text-xs text-slate-400">
                          {t.year}
                        </td>

                        {/* Műveletek */}
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {isEditing ? (
                              <>
                                <button
                                  onClick={() => handleUpdate(t.id)}
                                  className="p-1.5 rounded-lg bg-pitch-500 text-navy-950 hover:bg-pitch-600 transition-colors"
                                  title="Mentés"
                                >
                                  <Check className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={cancelEdit}
                                  className="p-1.5 rounded-lg bg-slate-200 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-300 transition-colors"
                                  title="Mégse"
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() => startEdit(t)}
                                  className="p-1.5 rounded-lg bg-navy-50 dark:bg-navy-800/80 text-navy-700 dark:text-slate-300 hover:text-pitch-500 transition-colors"
                                  title="Szerkesztés"
                                >
                                  <Edit2 className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => handleDelete(t.id, t.team)}
                                  className="p-1.5 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors"
                                  title="Törlés"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-xs text-slate-400">
                      Nincsenek rögzített csapatok a 7-os évben.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};
