import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Clock, Shield } from 'lucide-react';
import { FavoriteStar } from '../ui/FavoriteStar';

export const PitchScheduleTable = ({
  pitchTitle,
  pitchSubtitle,
  matches = [],
  favoriteMatchIds = [],
  favoriteTeamIds = [],
  onToggleFavorite,
}) => {
  return (
    <Card className="p-0 overflow-hidden border border-slate-200/90 dark:border-darkSurface-border shadow-md">
      {/* Pálya Fejléc */}
      <div className="bg-gradient-to-r from-navy-800 to-navy-900 text-white p-4 sm:p-5 flex items-center justify-between border-b border-navy-700">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-navy-700/80 border border-navy-600 text-pitch-400 shadow-inner">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-black uppercase tracking-wider text-white">
              {pitchTitle}
            </h2>
            <p className="text-xs text-slate-300 font-medium">
              {pitchSubtitle}
            </p>
          </div>
        </div>

        <Badge variant="navy" className="bg-navy-950/80 border-navy-600 text-pitch-400 font-mono text-[11px]">
          {matches.length} mérkőzés
        </Badge>
      </div>

      {/* Meccsek Listája */}
      <div className="divide-y divide-slate-100 dark:divide-darkSurface-border bg-white dark:bg-darkSurface-card">
        {matches.map((m) => {
          const isFinished = m.status === 'FINISHED';
          const hasScore = isFinished && m.scoreA !== null && m.scoreB !== null;

          // Csoport betűjel stílusok
          const groupBadgeStyles = {
            A: 'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300 border-blue-300 dark:border-blue-800',
            B: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800',
            C: 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 border-amber-300 dark:border-amber-800',
            D: 'bg-purple-100 text-purple-800 dark:bg-purple-950/70 dark:text-purple-300 border-purple-300 dark:border-purple-800',
          };

          const isMatchStarred = favoriteMatchIds.includes(m.id);
          const isTeamStarred =
            (m.homeTeamId && favoriteTeamIds.includes(m.homeTeamId)) ||
            (m.awayTeamId && favoriteTeamIds.includes(m.awayTeamId));
          const isFav = isMatchStarred || isTeamStarred;

          return (
            <div
              key={m.id}
              className={`p-3.5 sm:p-4 transition-colors hover:bg-slate-50/80 dark:hover:bg-navy-900/40 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 ${
                isFinished ? '' : 'opacity-95'
              }`}
            >
              {/* Bal oszlop: Idősáv és mellette a Csoport betűjele egy vonalban */}
              <div className="flex items-center justify-between sm:justify-start w-full sm:w-auto shrink-0 gap-2 border-b sm:border-b-0 pb-2 sm:pb-0 border-slate-100 dark:border-darkSurface-border">
                <span className="flex items-center gap-1.5 text-xs font-bold font-mono text-slate-700 dark:text-slate-300">
                  <Clock className="h-3.5 w-3.5 text-pitch-600 dark:text-pitch-400" />
                  {m.timeSlot}
                </span>

                {/* Csak a csoport betűjele (pl. A, B, C, D) */}
                <span
                  className={`w-6 h-6 flex items-center justify-center text-xs font-black rounded-lg border ${
                    groupBadgeStyles[m.group] || 'bg-slate-100 text-slate-700 border-slate-300'
                  }`}
                  title={`${m.group} csoport`}
                >
                  {m.group}
                </span>
              </div>

              {/* Közép-Jobb oszlop: Hazai | Eredmény | Vendég */}
              <div className="flex-1 w-full grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
                {/* Hazai Csapat */}
                <div className="text-right">
                  <span
                    className={`block text-xs sm:text-sm truncate ${
                      favoriteTeamIds.includes(m.homeTeamId)
                        ? 'text-amber-500 dark:text-amber-400 font-black'
                        : hasScore && m.scoreA > m.scoreB
                        ? 'text-navy-950 dark:text-white font-black'
                        : 'text-slate-700 dark:text-slate-300 font-bold'
                    }`}
                    title={m.teamA}
                  >
                    {m.teamA}
                  </span>
                </div>

                {/* Eredmény doboz */}
                <div className="shrink-0 flex justify-center">
                  {hasScore ? (
                    <div className="px-3 py-1 rounded-xl bg-navy-50 dark:bg-navy-900/90 border border-navy-200 dark:border-navy-700 text-navy-950 dark:text-pitch-400 font-mono font-black text-sm sm:text-base tracking-wider min-w-[70px] text-center shadow-inner">
                      {m.scoreA} - {m.scoreB}
                    </div>
                  ) : (
                    <div className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-navy-950/60 border border-slate-200 dark:border-navy-800 text-slate-400 dark:text-slate-500 font-mono font-semibold text-xs min-w-[70px] text-center">
                      {"—"}
                    </div>
                  )}
                </div>

                {/* Vendég Csapat */}
                <div className="text-left">
                  <span
                    className={`block text-xs sm:text-sm truncate ${
                      favoriteTeamIds.includes(m.awayTeamId)
                        ? 'text-amber-500 dark:text-amber-400 font-black'
                        : hasScore && m.scoreB > m.scoreA
                        ? 'text-navy-950 dark:text-white font-black'
                        : 'text-slate-700 dark:text-slate-300 font-bold'
                    }`}
                    title={m.teamB}
                  >
                    {m.teamB}
                  </span>
                </div>
              </div>

              {/* Jobb szél: Kedvencnek jelölő csillag gomb */}
              {onToggleFavorite && (
                <div className="shrink-0 self-end sm:self-center">
                  <FavoriteStar
                    isFavorite={isFav}
                    onToggle={() => onToggleFavorite(m.id)}
                    title={
                      isFav
                        ? 'Eltávolítás a kedvencek közül'
                        : 'Értesítés kérése erről a mérkőzésről'
                    }
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
};
