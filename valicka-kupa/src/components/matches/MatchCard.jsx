import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Clock, MapPin } from 'lucide-react';

export const MatchCard = ({ match }) => {
  const isFinished = match.status === 'FINISHED';

  return (
    <Card className="hover:border-slate-300 dark:hover:border-navy-600 transition-all p-4 sm:p-5">
      {/* Meccs fejléc */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-darkSurface-border text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-navy-900 dark:text-slate-200">{match.groupName}</span>
          <span className="text-slate-400">•</span>
          <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
            <MapPin className="h-3 w-3" /> {match.pitch || '1-es pálya'}
          </span>
        </div>

        {isFinished ? (
          <Badge variant="finished">Végeredmény</Badge>
        ) : (
          <Badge variant="scheduled" className="flex items-center gap-1">
            <Clock className="h-3 w-3" /> {match.time}
          </Badge>
        )}
      </div>

      {/* Meccs fő sáv: Csapatok & Eredmény */}
      <div className="py-4 flex items-center justify-between gap-4">
        {/* Hazai csapat */}
        <div className="flex-1 text-left">
          <span className={`block font-bold text-sm sm:text-base ${
            isFinished && match.scoreA > match.scoreB
              ? 'text-navy-950 dark:text-white font-extrabold'
              : 'text-slate-800 dark:text-slate-300'
          }`}>
            {match.teamA}
          </span>
        </div>

        {/* Eredmény vagy Kezdési idő */}
        <div className="shrink-0">
          {isFinished ? (
            <div className="px-3.5 py-1.5 bg-slate-100 dark:bg-navy-900 rounded-xl font-mono text-lg sm:text-xl font-black text-navy-900 dark:text-pitch-400 border border-slate-200 dark:border-navy-700">
              {match.scoreA} - {match.scoreB}
            </div>
          ) : (
            <div className="px-3 py-1 bg-slate-100 dark:bg-navy-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-navy-700">
              vs
            </div>
          )}
        </div>

        {/* Vendég csapat */}
        <div className="flex-1 text-right">
          <span className={`block font-bold text-sm sm:text-base ${
            isFinished && match.scoreB > match.scoreA
              ? 'text-navy-950 dark:text-white font-extrabold'
              : 'text-slate-800 dark:text-slate-300'
          }`}>
            {match.teamB}
          </span>
        </div>
      </div>

      {/* Jegyzőkönyvi góllövők listája (csak ha befejezett és van rögzített gól) */}
      {isFinished && (match.scorersA?.length > 0 || match.scorersB?.length > 0) && (
        <div className="pt-3 border-t border-slate-100 dark:border-darkSurface-border grid grid-cols-2 text-[11px] text-slate-500 dark:text-slate-400 gap-2">
          <div className="text-left space-y-0.5">
            {match.scorersA?.map((scorer, i) => (
              <div key={i} className="truncate">⚽ {scorer}</div>
            ))}
          </div>
          <div className="text-right space-y-0.5">
            {match.scorersB?.map((scorer, i) => (
              <div key={i} className="truncate">{scorer} ⚽</div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};