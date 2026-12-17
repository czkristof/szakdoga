import React, { useState, useEffect } from 'react';
import { 
  GitBranch, 
  RotateCw, 
  Save, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  RefreshCcw,
  Sparkles
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { teamsService } from '../../services/teamsService';
import { drawService } from '../../services/drawService';

export const AdminDrawPage = () => {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [selectedYear, setSelectedYear] = useState(2027);

  const [unsortedTeams, setUnsortedTeams] = useState([]);
  const [drawResult, setDrawResult] = useState({ 1: [], 2: [], 3: [], 4: [] });

    const loadTeams = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await teamsService.getTeams(selectedYear);
      if (res.success) {
        const allTeams = res.teams;

        const initialDraw = { 1: [], 2: [], 3: [], 4: [] };
        const unsorted = [];

        allTeams.forEach((team) => {
          if (team.group_id && initialDraw[team.group_id]) {
            initialDraw[team.group_id].push(team);
          } else {
            unsorted.push(team);
          }
        });

        // JAVÍTÁS: Kényszerítjük, hogy az A csoportban (1) a "Majd Jövőre" legyen a legelső (A1) elem betöltéskor!
        const hostIndex = initialDraw[1].findIndex(
          (t) => t.team.trim().toLowerCase() === 'majd jövőre'
        );
        if (hostIndex > -1) {
          const [hostTeam] = initialDraw[1].splice(hostIndex, 1);
          initialDraw[1].unshift(hostTeam); // Az első helyre helyezzük
        }

        setDrawResult(initialDraw);
        setUnsortedTeams(unsorted);
      }
    } catch (err) {
      setError(
        err.message || "Nem sikerült betölteni a csapatokat a sorsoláshoz."
      );
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    loadTeams();
  }, [selectedYear]);

  const handleAutoDraw = async () => {
    try {
      setSubmitting(true);
      setError('');
      setSuccessMsg('');

      const res = await drawService.runAutoDraw(selectedYear);
      if (res.success) {
        setSuccessMsg(res.message);
        setDrawResult(res.groups);
        setUnsortedTeams([]);
      }
    } catch (err) {
      setError(err.message || 'Hiba az automata sorsolás során.');
    } finally {
      setSubmitting(false);
    }
  };

  const assignTeamToGroup = (teamId, groupId) => {
    if (drawResult[groupId].length >= 4) {
      setError('Ez a csoport már betelt (max 4 csapat)!');
      return;
    }

    const teamToMove = unsortedTeams.find((t) => t.id === teamId);
    if (!teamToMove) return;

    if (teamToMove.team.trim() === 'Majd Jövőre' && groupId !== 1) {
      if (!window.confirm('A "Majd Jövőre" csapat a házigazda, az A csoportban van a helye. Biztosan máshova teszed?')) {
        return;
      }
    }

    setDrawResult((prev) => ({
      ...prev,
      [groupId]: [...prev[groupId], teamToMove],
    }));
    setUnsortedTeams((prev) => prev.filter((t) => t.id !== teamId));
    setError('');
    setSuccessMsg('');
  };

  const removeTeamFromGroup = (team, groupId) => {
    setDrawResult((prev) => ({
      ...prev,
      [groupId]: prev[groupId].filter((t) => t.id !== team.id),
    }));
    setUnsortedTeams((prev) => [...prev, team]);
    setError('');
    setSuccessMsg('');
  };

  const handleSaveManualDraw = async () => {
    if (unsortedTeams.length > 0) {
      setError('Minden csapatot be kell osztani egy csoportba a mentéshez!');
      return;
    }

    try {
      setSubmitting(true);
      setError('');
      setSuccessMsg('');

      const res = await drawService.saveManualDraw(drawResult, selectedYear);
      if (res.success) {
        setSuccessMsg(res.message);
        await loadTeams();
      }
    } catch (err) {
      setError(err.message || 'Hiba a csoportok mentésekor.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetDraw = async () => {
    if (!window.confirm('Biztosan nullázni szeretnéd a csoportbeosztásokat? Minden csapat sorsolásra váró állapotba kerül.')) {
      return;
    }

    try {
      setSubmitting(true);
      setError('');
      setSuccessMsg('');

      const res = await drawService.resetDraw(selectedYear);
      if (res.success) {
        setSuccessMsg(res.message);
        await loadTeams();
      }
    } catch (err) {
      setError(err.message || 'Hiba a visszaállításkor.');
    } finally {
      setSubmitting(false);
    }
  };

  const groupLabels = { 1: 'A Csoport', 2: 'B Csoport', 3: 'C Csoport', 4: 'D Csoport' };
  const groupColors = {
    1: 'bg-blue-100 border-blue-300 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300 dark:border-blue-800',
    2: 'bg-emerald-100 border-emerald-300 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800',
    3: 'bg-amber-100 border-amber-300 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800',
    4: 'bg-purple-100 border-purple-300 text-purple-800 dark:bg-purple-950/70 dark:text-purple-300 dark:border-purple-800',
  };

  if (loading) {
    return (
      <div className="py-16 flex flex-col items-center justify-center gap-2 text-slate-400">
        <Loader2 className="h-8 w-8 animate-spin text-pitch-500" />
        <span className="text-xs">Csapatok betöltése a sorsoláshoz...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-navy-900 dark:text-white flex items-center gap-2">
            <GitBranch className="h-7 w-7 text-pitch-500" />
            Csoportsorsolás
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Csoportok beosztása kézzel, vagy automata generálással.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-bold text-navy-900 outline-none"
          >
            <option value={2026}>2026</option>
            <option value={2027}>2027</option>
          </select>

          <button
            onClick={handleResetDraw}
            disabled={submitting}
            title="Sorsolás nullázása"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 font-bold transition-colors text-xs border border-slate-300"
          >
            <RefreshCcw className="h-3.5 w-3.5" />
          </button>

          <button
            onClick={handleAutoDraw}
            disabled={submitting}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-100 text-navy-800 hover:bg-navy-200 font-bold transition-colors text-sm border border-navy-200"
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4 text-pitch-500" />}
            <span>Automata Sorsolás</span>
          </button>

          <button
            onClick={handleSaveManualDraw}
            disabled={submitting || unsortedTeams.length > 0}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-pitch-500 hover:bg-pitch-600 text-navy-950 font-bold transition-colors text-sm disabled:opacity-50"
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            <span>Mentés</span>
          </button>
        </div>
      </div>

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

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Card className="p-0 border-dashed border-2 border-slate-300 dark:border-navy-700 bg-slate-50/50 dark:bg-darkSurface-bg/50">
            <div className="p-4 bg-slate-100 dark:bg-navy-800 border-b border-slate-200 dark:border-navy-700 flex justify-between items-center">
              <h3 className="font-bold text-sm text-slate-700 dark:text-slate-300 uppercase tracking-wider">Sorsolásra vár</h3>
              <Badge variant="navy" className="font-mono text-xs">
                {unsortedTeams.length} csapat
              </Badge>
            </div>
            <div className="p-3 space-y-2 max-h-[600px] overflow-y-auto">
              {unsortedTeams.length === 0 ? (
                <div className="text-center py-10 text-xs text-slate-400 italic">Minden csapat be van sorsolva!</div>
              ) : (
                unsortedTeams.map((team) => (
                  <div key={team.id} className="p-3 text-sm bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 rounded-xl shadow-sm hover:border-pitch-500 transition-colors">
                    <div className="font-bold text-navy-900 dark:text-white mb-3 flex items-center gap-1.5">
                      {team.team.trim() === "Majd Jövőre" && <span title="Házigazda">🏠</span>}
                      <span>{team.team}</span>
                    </div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {[1, 2, 3, 4].map((gId) => (
                        <button
                          key={gId}
                          onClick={() => assignTeamToGroup(team.id, gId)}
                          disabled={drawResult[gId].length >= 4}
                          className="text-[10px] font-black py-1.5 rounded-lg bg-slate-200 dark:bg-navy-700 hover:bg-pitch-500 hover:text-navy-950 text-slate-600 dark:text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                          {String.fromCharCode(64 + gId)}
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-5">
          {[1, 2, 3, 4].map((groupId) => (
            <Card key={groupId} className="p-0 overflow-hidden shadow-sm border border-slate-200/90 dark:border-darkSurface-border">
              <div className={`p-3.5 border-b flex justify-between items-center ${groupColors[groupId]}`}>
                <h3 className="font-black uppercase tracking-wider text-sm flex items-center gap-2">
                  <span className="bg-white/50 dark:bg-black/20 w-6 h-6 rounded-md flex items-center justify-center">
                    {String.fromCharCode(64 + groupId)}
                  </span>
                  Csoport
                </h3>
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-white/50 dark:bg-black/20">
                  {drawResult[groupId].length}/4
                </span>
              </div>
              <div className="p-3 min-h-[220px] space-y-2 bg-slate-50 dark:bg-navy-900/20">
                {drawResult[groupId].map((team, idx) => (
                  <div key={team.id} className="flex items-center justify-between p-3 bg-white dark:bg-navy-800 border border-slate-200 dark:border-navy-700 rounded-xl shadow-sm">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded bg-slate-100 dark:bg-navy-900 text-slate-500 dark:text-slate-400 font-mono text-[10px] flex items-center justify-center font-black border border-slate-200 dark:border-navy-700">
                        {String.fromCharCode(64 + groupId)}{idx + 1}
                      </span>
                      <span className={`text-sm font-bold ${team.team.trim() === "Majd Jövőre" ? "text-pitch-600 dark:text-pitch-400" : "text-navy-900 dark:text-white"}`}>
                        {team.team} {team.team.trim() === "Majd Jövőre" && "🏠"}
                      </span>
                    </div>
                    <button
                      onClick={() => removeTeamFromGroup(team, groupId)}
                      className="text-[10px] uppercase tracking-wider font-bold text-slate-400 hover:text-red-500 dark:hover:text-red-400 bg-slate-100 dark:bg-navy-900 hover:bg-red-50 dark:hover:bg-red-900/30 px-2 py-1 rounded transition-colors"
                    >
                      Kivesz
                    </button>
                  </div>
                ))}
                {drawResult[groupId].length === 0 && (
                  <div className="h-full flex items-center justify-center text-slate-400 text-xs italic py-16">
                    A csoport jelenleg üres
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
