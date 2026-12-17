import React, { useState, useEffect } from 'react';
import { ScorersTable } from '../../components/scorers/ScorersTable';
import { Trophy, Flame, Users, Loader2 } from 'lucide-react';
import { scorersService } from '../../services/scorersService';

export const ScorersPage = () => {
  const [scorers, setScorers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadScorers = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await scorersService.getTopScorers(100);
        if (res.success) {
          setScorers(res.scorers || []);
        }
      } catch (err) {
        setError(err.message || 'Nem sikerült betölteni a góllövőlistát.');
      } finally {
        setLoading(false);
      }
    };

    loadScorers();
  }, []);

  const totalGoals = scorers.reduce((acc, curr) => acc + (Number(curr.goals) || 0), 0);

  if (loading) {
    return (
      <div className="py-16 flex flex-col items-center justify-center gap-2 text-slate-400">
        <Loader2 className="h-8 w-8 animate-spin text-pitch-500" />
        <span className="text-xs">Góllövőlista betöltése...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 rounded-xl bg-red-50 text-red-600 border border-red-200 text-sm text-center">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8 animate-fadeIn">
      {/* 1. FEJLÉC */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-navy-900 dark:text-white flex items-center gap-2">
            <Trophy className="h-7 w-7 text-amber-500" />
            Góllövőlista
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            A Válicka Kupa hivatalos góllövőlistája a bírói jegyzőkönyvek alapján.
          </p>
        </div>

        {/* Gyors statisztika kártyák */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-darkSurface-card border border-slate-200 dark:border-darkSurface-border shadow-sm">
            <Flame className="h-4 w-4 text-pitch-500" />
            <div>
              <span className="text-[10px] text-slate-400 block uppercase font-bold leading-tight">Összes gól</span>
              <span className="text-sm font-black font-mono text-navy-900 dark:text-white">{totalGoals}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-darkSurface-card border border-slate-200 dark:border-darkSurface-border shadow-sm">
            <Users className="h-4 w-4 text-navy-600 dark:text-pitch-400" />
            <div>
              <span className="text-[10px] text-slate-400 block uppercase font-bold leading-tight">Gólszerzők</span>
              <span className="text-sm font-black font-mono text-navy-900 dark:text-white">{scorers.length} fő</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. TÁBLÁZAT ÉS DOBOGÓ KOMPONENS */}
      <ScorersTable scorers={scorers} />
    </div>
  );
};
