import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { X, Trash2, Save, Award, AlertTriangle, Plus } from 'lucide-react';

export const MatchResultModal = ({ match, onClose, onSaved }) => {
  const [homeGoals, setHomeGoals] = useState(match.home_goals !== null ? match.home_goals : 0);
  const [awayGoals, setAwayGoals] = useState(match.away_goals !== null ? match.away_goals : 0);
  const [homePenalties, setHomePenalties] = useState(match.home_penalties || '');
  const [awayPenalties, setAwayPenalties] = useState(match.away_penalties || '');

  const [scorers, setScorers] = useState(match.scorers_data || []);
  const [validationError, setValidationError] = useState(null);

  const parsedHomeGoals = Math.max(0, parseInt(homeGoals) || 0);
  const parsedAwayGoals = Math.max(0, parseInt(awayGoals) || 0);
  const totalMatchGoals = parsedHomeGoals + parsedAwayGoals;

  const enteredHomeGoals = scorers
    .filter((s) => s.team_type === 'home')
    .reduce((sum, s) => sum + (parseInt(s.goals) || 0), 0);

  const enteredAwayGoals = scorers
    .filter((s) => s.team_type === 'away')
    .reduce((sum, s) => sum + (parseInt(s.goals) || 0), 0);

  const handleAddScorer = (teamType) => {
    if (totalMatchGoals === 0) {
      setValidationError('0 - 0-s mérkőzéshez nem rögzíthető gólszerző!');
      return;
    }

    if (teamType === 'home' && enteredHomeGoals >= parsedHomeGoals) {
      setValidationError(`A hazai csapatnak már kiosztottad mind a ${parsedHomeGoals} gólját!`);
      return;
    }
    if (teamType === 'away' && enteredAwayGoals >= parsedAwayGoals) {
      setValidationError(`A vendég csapatnak már kiosztottad mind a ${parsedAwayGoals} gólját!`);
      return;
    }

    setValidationError(null);
    setScorers([
      ...scorers,
      {
        id: Date.now() + Math.random(),
        player: '',
        team_id: teamType === 'home' ? match.home_team : match.away_team,
        team_name: teamType === 'home' ? match.home_team_name : match.away_team_name,
        team_type: teamType,
        goals: 1,
      },
    ]);
  };

  const handleRemoveScorer = (id) => {
    setScorers(scorers.filter((s) => s.id !== id));
    setValidationError(null);
  };

  const handleUpdateScorer = (id, field, value) => {
    setValidationError(null);
    setScorers(scorers.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (totalMatchGoals === 0 && scorers.length > 0) {
      setValidationError('0 - 0-s végeredménynél nem lehet gólszerzőt megadni! Töröld a felvitt játékosokat.');
      return;
    }

    if (enteredHomeGoals !== parsedHomeGoals) {
      setValidationError(
        `A hazai gólszerzők góljainak összege (${enteredHomeGoals}) nem egyezik a végeredménnyel (${parsedHomeGoals})!`
      );
      return;
    }

    if (enteredAwayGoals !== parsedAwayGoals) {
      setValidationError(
        `A vendég gólszerzők góljainak összege (${enteredAwayGoals}) nem egyezik a végeredménnyel (${parsedAwayGoals})!`
      );
      return;
    }

    const hasEmptyName = scorers.some((s) => !s.player || s.player.trim() === '');
    if (hasEmptyName) {
      setValidationError('Kérlek töltsd ki az összes gólszerző játékos nevét!');
      return;
    }

    const updatedMatch = {
      ...match,
      home_goals: parsedHomeGoals,
      away_goals: parsedAwayGoals,
      home_penalties: match.stage !== 'group' && homePenalties !== '' ? Number(homePenalties) : null,
      away_penalties: match.stage !== 'group' && awayPenalties !== '' ? Number(awayPenalties) : null,
      status: 'FINISHED',
      scorers_data: scorers,
    };

    onSaved(updatedMatch);
    onClose();
  };

  const isKnockout = match.stage && match.stage !== 'group';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-955/75 backdrop-blur-sm animate-fadeIn">
      <Card className="w-full max-w-2xl max-h-[92vh] overflow-y-auto p-6 bg-white dark:bg-darkSurface-card border border-slate-200 dark:border-darkSurface-border shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-darkSurface-border">
          <div>
            <span className="text-[10px] font-black tracking-widest text-pitch-500 uppercase">
              Hivatalos Meccseredmény és Jegyzőkönyv
            </span>
            <h2 className="text-lg font-black text-navy-900 dark:text-white">
              {match.home_team_name} vs {match.away_team_name}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="mt-5 space-y-6">
          <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-navy-900/40 border border-slate-200/80 dark:border-navy-800">
            <div className="text-center">
              <label className="block text-xs font-extrabold text-navy-950 dark:text-white mb-1 truncate">
                {match.home_team_name} (Hazai)
              </label>
              <input
                type="number"
                min="0"
                required
                value={homeGoals}
                onChange={(e) => {
                  setHomeGoals(e.target.value);
                  setValidationError(null);
                }}
                className="w-24 text-center font-mono font-black text-2xl py-2 rounded-xl bg-white dark:bg-navy-800 border border-slate-300 dark:border-navy-700 text-navy-900 dark:text-pitch-400 focus:ring-2 focus:ring-pitch-500"
              />
              <span className="block text-[11px] font-medium text-slate-400 mt-1">
                Kiosztott gól: {enteredHomeGoals} / {parsedHomeGoals}
              </span>
            </div>

            <div className="text-center">
              <label className="block text-xs font-extrabold text-navy-950 dark:text-white mb-1 truncate">
                {match.away_team_name} (Vendég)
              </label>
              <input
                type="number"
                min="0"
                required
                value={awayGoals}
                onChange={(e) => {
                  setAwayGoals(e.target.value);
                  setValidationError(null);
                }}
                className="w-24 text-center font-mono font-black text-2xl py-2 rounded-xl bg-white dark:bg-navy-800 border border-slate-300 dark:border-navy-700 text-navy-900 dark:text-pitch-400 focus:ring-2 focus:ring-pitch-500"
              />
              <span className="block text-[11px] font-medium text-slate-400 mt-1">
                Kiosztott gól: {enteredAwayGoals} / {parsedAwayGoals}
              </span>
            </div>
          </div>

          {isKnockout && parsedHomeGoals === parsedAwayGoals && (
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
              <span className="text-xs font-bold text-amber-700 dark:text-amber-400 block">
                Döntetlen kieséses mérkőzés! Büntetőpárbaj állása:
              </span>
              <div className="flex items-center justify-center gap-4">
                <input
                  type="number"
                  min="0"
                  placeholder="Hazai"
                  value={homePenalties}
                  onChange={(e) => setHomePenalties(e.target.value)}
                  className="w-28 text-center py-1.5 rounded-lg text-sm bg-white dark:bg-navy-900 border border-amber-300 dark:border-amber-700"
                />
                <span className="font-bold text-slate-400">-</span>
                <input
                  type="number"
                  min="0"
                  placeholder="Vendég"
                  value={awayPenalties}
                  onChange={(e) => setAwayPenalties(e.target.value)}
                  className="w-28 text-center py-1.5 rounded-lg text-sm bg-white dark:bg-navy-900 border border-amber-300 dark:border-amber-700"
                />
              </div>
            </div>
          )}

          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <label className="text-xs font-black uppercase text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                <Award className="h-4 w-4 text-pitch-500" />
                Góllövők rögzítése
              </label>

              {totalMatchGoals > 0 && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleAddScorer('home')}
                    disabled={enteredHomeGoals >= parsedHomeGoals}
                    className="px-2.5 py-1 rounded-lg bg-blue-100 hover:bg-blue-200 dark:bg-blue-950/60 dark:hover:bg-blue-900 disabled:opacity-40 text-blue-900 dark:text-blue-300 text-xs font-bold flex items-center gap-1 transition-all"
                  >
                    <Plus className="h-3 w-3" /> Hazai gól ({match.home_team_name})
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAddScorer('away')}
                    disabled={enteredAwayGoals >= parsedAwayGoals}
                    className="px-2.5 py-1 rounded-lg bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-950/60 dark:hover:bg-emerald-900 disabled:opacity-40 text-emerald-900 dark:text-emerald-300 text-xs font-bold flex items-center gap-1 transition-all"
                  >
                    <Plus className="h-3 w-3" /> Vendég gól ({match.away_team_name})
                  </button>
                </div>
              )}
            </div>

            {totalMatchGoals === 0 ? (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-navy-900/30 border border-slate-200 dark:border-navy-800 text-center text-xs text-slate-500 dark:text-slate-400">
                A végeredmény 0 - 0. Gól nélküli mérkőzéshez nem rögzíthető góllövő.
              </div>
            ) : scorers.length === 0 ? (
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 text-center text-xs text-amber-700 dark:text-amber-300">
                Összesen {totalMatchGoals} gól született. Kérlek add hozzá a góllövőket a fenti gombokkal!
              </div>
            ) : (
              <div className="space-y-2">
                {scorers.map((s) => {
                  // DINAMIKUS MAXIMÁLIS KORLÁT SZÁMÍTÁSA JÁTÉKOSONKÉNT
                  const maxAllowed = s.team_type === 'home'
                    ? parsedHomeGoals - (enteredHomeGoals - s.goals)
                    : parsedAwayGoals - (enteredAwayGoals - s.goals);

                  return (
                    <div
                      key={s.id}
                      className={`flex items-center gap-2 p-2 rounded-xl border ${
                        s.team_type === 'home'
                          ? 'bg-blue-50/60 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900'
                          : 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900'
                      }`}
                    >
                      <span className="w-32 truncate text-xs font-extrabold uppercase text-slate-700 dark:text-slate-300">
                        {s.team_name}
                      </span>

                      <input
                        type="text"
                        required
                        placeholder="Játékos neve..."
                        value={s.player}
                        onChange={(e) => handleUpdateScorer(s.id, 'player', e.target.value)}
                        className="flex-1 py-1.5 px-3 rounded-lg text-xs bg-white dark:bg-navy-900 border border-slate-300 dark:border-navy-700 text-slate-900 dark:text-white outline-none"
                      />

                      <input
                        type="number"
                        min="1"
                        max={maxAllowed} // DINAMIKUS MAX ÉRTÉK!
                        value={s.goals}
                        onChange={(e) => {
                          const val = Math.min(maxAllowed, Math.max(1, parseInt(e.target.value, 10) || 1));
                          handleUpdateScorer(s.id, 'goals', val);
                        }}
                        className="w-16 py-1.5 px-2 text-center rounded-lg text-xs font-mono font-bold bg-white dark:bg-navy-900 border border-slate-300 dark:border-navy-700 outline-none"
                      />

                      <button
                        type="button"
                        onClick={() => handleRemoveScorer(s.id)}
                        className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition-colors"
                        title="Gólszerző törlése"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {validationError && (
            <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-xs font-bold flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-red-500" />
              <span>{validationError}</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-darkSurface-border">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
            >
              Mégse
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-pitch-500 hover:bg-pitch-600 text-navy-950 font-black text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md shadow-pitch-500/20 transition-all"
            >
              <Save className="h-4 w-4" />
              <span>Jegyzőkönyv Mentése</span>
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
};
