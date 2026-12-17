import React from 'react';
import { Card } from '../ui/Card';
import { Clock, Trophy } from 'lucide-react';

export const BracketMatchCard = ({ match, isFinal = false, isBronze = false }) => {
  if (!match) return null;

  const isFinished = match.status === 'FINISHED';
  const hasScore = isFinished && match.scoreA !== null && match.scoreB !== null;

  const teamAName = match.teamA || 'Ismeretlen';
  const teamBName = match.teamB || 'Ismeretlen';

  const isPlaceholderA = match.teamA && (match.teamA.includes('csoport') || match.teamA.includes('győztese') || match.teamA.includes('vesztese'));
  const isPlaceholderB = match.teamB && (match.teamB.includes('csoport') || match.teamB.includes('győztese') || match.teamB.includes('vesztese'));

  const hGoals = Number(match.scoreA) || 0;
  const aGoals = Number(match.scoreB) || 0;
  const hPens = Number(match.home_penalties) || 0;
  const aPens = Number(match.away_penalties) || 0;

  const isHomeWinner = hasScore && (hGoals > aGoals || (hGoals === aGoals && hPens > aPens));
  const isAwayWinner = hasScore && (aGoals > hGoals || (hGoals === aGoals && aPens > hPens));

  return (
    <Card
      className={`relative p-3.5 sm:p-4 border transition-all duration-200 ${
        isFinal
          ? 'border-amber-400 dark:border-amber-500 shadow-glow-navy bg-gradient-to-b from-amber-500/5 to-transparent'
          : isBronze
          ? 'border-amber-700/40 dark:border-amber-600/40'
          : isPlaceholderA && isPlaceholderB
          ? 'border-dashed border-slate-300 dark:border-navy-800 bg-slate-50/30 dark:bg-darkSurface-bg/10'
          : 'border-solid border-slate-200 dark:border-darkSurface-border shadow-sm'
      }`}
    >
      <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-slate-100 dark:border-darkSurface-border text-[11px] font-mono text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-1.5 font-bold text-navy-900 dark:text-pitch-400">
          {isFinal ? (
            <span className="flex items-center gap-1 text-amber-500 font-black">
              <Trophy className="h-3.5 w-3.5" /> DÖNTŐ
            </span>
          ) : isBronze ? (
            <span className="text-amber-700 dark:text-amber-400 font-bold">
              3. HELYÉRT
            </span>
          ) : (
            <span>{match.matchNumber}. Meccs</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3 text-pitch-500" />
            {match.timeSlot || '15:00'}
          </span>
          <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-300 font-semibold">
            {match.pitch}
          </span>
        </div>
      </div>

      <div className="space-y-1.5 text-xs sm:text-sm font-semibold">
        {/* Hazai */}
        <div
          className={`flex items-center justify-between p-1.5 rounded-lg transition-colors ${
            isHomeWinner
              ? 'bg-pitch-500/10 text-navy-950 dark:text-pitch-400 font-black'
              : isPlaceholderA
              ? 'text-slate-400 dark:text-slate-500 italic font-medium'
              : 'text-slate-700 dark:text-slate-200'
          }`}
        >
          <span className="truncate pr-2" title={teamAName}>
            {teamAName}
          </span>
          {hasScore && (
            <div className="flex items-center gap-1">
             
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700">
                {match.scoreA}
              </span>
              {match.home_penalties !== null && match.home_penalties !== undefined && (
                <span className="text-[10px] text-amber-500 font-black">
                  ({match.home_penalties})
                </span>
              )}
            </div>
          )}
        </div>

        {/* Vendég */}
        <div
          className={`flex items-center justify-between p-1.5 rounded-lg transition-colors ${
            isAwayWinner
              ? 'bg-pitch-500/10 text-navy-950 dark:text-pitch-400 font-black'
              : isPlaceholderB
              ? 'text-slate-400 dark:text-slate-500 italic font-medium'
              : 'text-slate-700 dark:text-slate-200'
          }`}
        >
          <span className="truncate pr-2" title={teamBName}>
            {teamBName}
          </span>
          {hasScore && (
            <div className="flex items-center gap-1">
              
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700">
                {match.scoreB}
              </span>
              {match.away_penalties !== null && match.away_penalties !== undefined && (
                <span className="text-[10px] text-amber-500 font-black">
                  ({match.away_penalties})
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};
