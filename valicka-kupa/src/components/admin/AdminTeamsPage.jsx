import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Users, Plus, Trash2, Shield, CheckCircle2 } from 'lucide-react';

export const AdminTeamsPage = () => {
  const [teams, setTeams] = useState([
    { id: 1, team: 'Majd Jövőre', group_id: 1, year: 2025 },
    { id: 2, team: 'Police-Ola LSK', group_id: 1, year: 2025 },
    { id: 3, team: 'Malibu Beach', group_id: 1, year: 2025 },
    { id: 4, team: 'JägMasterek FC', group_id: 1, year: 2025 },
    { id: 5, team: 'Pusztamagyaród', group_id: 2, year: 2025 },
    { id: 6, team: 'Zalai Főnix', group_id: 2, year: 2025 },
    { id: 7, team: 'Totesz FC', group_id: 2, year: 2025 },
    { id: 8, team: 'Kokány Bt.', group_id: 2, year: 2025 },
    { id: 9, team: 'Kanizsa Futsal U19', group_id: 3, year: 2025 },
    { id: 10, team: 'Kőbányai FC', group_id: 3, year: 2025 },
    { id: 11, team: 'Szentpéterfölde', group_id: 3, year: 2025 },
    { id: 12, team: 'Verdel Brével', group_id: 3, year: 2025 },
    { id: 13, team: 'Bánokszentgyörgy', group_id: 4, year: 2025 },
    { id: 14, team: 'Raptors Zalakoamár', group_id: 4, year: 2025 },
    { id: 15, team: 'Esélyetek SE', group_id: 4, year: 2025 },
    { id: 16, team: 'Egy Gólt SE', group_id: 4, year: 2025 },
  ]);

  const [newTeamName, setNewTeamName] = useState('');
  const [newTeamGroup, setNewTeamGroup] = useState(1);
  const [feedback, setFeedback] = useState(null);

  const groupLabels = { 1: 'A Csoport', 2: 'B Csoport', 3: 'C Csoport', 4: 'D Csoport' };

  const handleAddTeam = (e) => {
    e.preventDefault();
    if (!newTeamName.trim()) return;

    const newTeam = {
      id: Date.now(),
      team: newTeamName.trim(),
      group_id: Number(newTeamGroup),
      year: 2025,
    };

    setTeams([...teams, newTeam]);
    setNewTeamName('');
    setFeedback({ type: 'success', msg: `A(z) "${newTeam.team}" csapat sikeresen regisztrálva!` });
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleDeleteTeam = (id, name) => {
    if (window.confirm(`Biztosan törölni szeretnéd a(z) "${name}" csapatot?`)) {
      setTeams(teams.filter((t) => t.id !== id));
      setFeedback({ type: 'info', msg: `"${name}" törölve.` });
      setTimeout(() => setFeedback(null), 3000);
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-navy-900 dark:text-white flex items-center gap-2">
            <Users className="h-7 w-7 text-pitch-500" />
            Csapatok & Csoportbeosztás
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Nevezett csapatok hozzáadása, törlése és csoportba sorolása a torna sorsolásához.
          </p>
        </div>

        <div className="px-3.5 py-1.5 rounded-xl bg-navy-50 dark:bg-navy-900 text-navy-900 dark:text-pitch-400 border border-navy-200 dark:border-navy-700 text-xs font-bold">
          Összes csapat: <strong className="font-mono">{teams.length}</strong> / 16
        </div>
      </div>

      {feedback && (
        <div className="p-4 rounded-xl text-xs font-bold flex items-center gap-2 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 text-emerald-800 dark:text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback.msg}</span>
        </div>
      )}

      {/* ÚJ CSAPAT ŰRLAP */}
      <Card className="p-5 border border-slate-200/90 dark:border-darkSurface-border">
        <h2 className="text-sm font-black uppercase text-navy-900 dark:text-white mb-3">
          Új csapat felvétele
        </h2>
        <form onSubmit={handleAddTeam} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            required
            placeholder="Csapat neve (pl. Alsónemesapáti SE)..."
            value={newTeamName}
            onChange={(e) => setNewTeamName(e.target.value)}
            className="flex-1 py-2 px-3 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-navy-900 border border-slate-300 dark:border-navy-700 text-slate-900 dark:text-white"
          />

          <select
            value={newTeamGroup}
            onChange={(e) => setNewTeamGroup(e.target.value)}
            className="py-2 px-3 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-navy-900 border border-slate-300 dark:border-navy-700 text-slate-900 dark:text-white font-bold"
          >
            <option value={1}>A Csoport (I. pálya)</option>
            <option value={2}>B Csoport (I. pálya)</option>
            <option value={3}>C Csoport (II. pálya)</option>
            <option value={4}>D Csoport (II. pálya)</option>
          </select>

          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-pitch-500 hover:bg-pitch-600 text-navy-950 font-black text-xs uppercase flex items-center justify-center gap-1.5 shadow-sm"
          >
            <Plus className="h-4 w-4" /> Csapat Rögzítése
          </button>
        </form>
      </Card>

      {/* CSOPORTOKRA BONTOTT LISTA */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {[1, 2, 3, 4].map((grp) => {
          const groupTeams = teams.filter((t) => t.group_id === grp);
          return (
            <Card key={grp} className="p-0 overflow-hidden border border-slate-200/90 dark:border-darkSurface-border">
              <div className="p-3.5 bg-navy-900 text-white flex items-center justify-between">
                <span className="font-black text-xs uppercase tracking-wider text-pitch-400">
                  {groupLabels[grp]}
                </span>
                <span className="text-[11px] font-mono text-slate-300">
                  {groupTeams.length} csapat
                </span>
              </div>

              <div className="p-3 divide-y divide-slate-100 dark:divide-darkSurface-border">
                {groupTeams.length > 0 ? (
                  groupTeams.map((t) => (
                    <div key={t.id} className="py-2 flex items-center justify-between text-xs font-bold text-navy-900 dark:text-slate-200">
                      <span className="truncate pr-2">{t.team}</span>
                      <button
                        onClick={() => handleDeleteTeam(t.id, t.team)}
                        className="p-1 text-slate-400 hover:text-red-500 rounded"
                        title="Törlés"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="py-4 text-center text-xs text-slate-400">Nincs még csapat ebben a csoportban.</p>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
