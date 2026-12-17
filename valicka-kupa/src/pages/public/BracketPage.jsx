import React, { useState, useEffect } from 'react';
import { BracketMatchCard } from '../../components/bracket/BracketMatchCard';
import { GitBranch, Trophy, Award, Loader2 } from 'lucide-react';
import { matchesService } from '../../services/matchesService';

export const BracketPage = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 1. STATIKUS SKELETON ALAPHELYZETBEN
  const [quarterFinals, setQuarterFinals] = useState([
    { id: 'qf1', matchNumber: 1, timeSlot: '15:00 - 15:30', pitch: 'I. pálya', teamA: 'A csoport I.', teamB: 'C csoport II.', scoreA: null, scoreB: null, status: 'SCHEDULED' },
    { id: 'qf2', matchNumber: 2, timeSlot: '15:00 - 15:30', pitch: 'II. pálya', teamA: 'B csoport I.', teamB: 'D csoport II.', scoreA: null, scoreB: null, status: 'SCHEDULED' },
    { id: 'qf3', matchNumber: 3, timeSlot: '15:35 - 16:05', pitch: 'I. pálya', teamA: 'A csoport II.', teamB: 'C csoport I.', scoreA: null, scoreB: null, status: 'SCHEDULED' },
    { id: 'qf4', matchNumber: 4, timeSlot: '15:35 - 16:05', pitch: 'II. pálya', teamA: 'B csoport II.', teamB: 'D csoport I.', scoreA: null, scoreB: null, status: 'SCHEDULED' },
  ]);

  const [semiFinals, setSemiFinals] = useState([
    { id: 'sf1', matchNumber: 1, timeSlot: '16:20 - 16:50', pitch: 'I. pálya', teamA: '1. meccs győztese', teamB: '4. meccs győztese', scoreA: null, scoreB: null, status: 'SCHEDULED' },
    { id: 'sf2', matchNumber: 2, timeSlot: '17:00 - 17:30', pitch: 'I. pálya', teamA: '2. meccs győztese', teamB: '3. meccs győztese', scoreA: null, scoreB: null, status: 'SCHEDULED' },
  ]);

  const [bronzeMatch, setBronzeMatch] = useState({
    id: 'bronze', matchNumber: 1, timeSlot: '17:45 - 18:15', pitch: 'I. pálya', teamA: 'Elődöntő 1 vesztese', teamB: 'Elődöntő 2 vesztese', scoreA: null, scoreB: null, status: 'SCHEDULED'
  });

  const [finalMatch, setFinalMatch] = useState({
    id: 'final', matchNumber: 1, timeSlot: '18:20 - 19:00', pitch: 'I. pálya', teamA: 'Elődöntő 1 győztese', teamB: 'Elődöntő 2 győztese', scoreA: null, scoreB: null, status: 'SCHEDULED'
  });

  const selectedYear = 2027;

  useEffect(() => {
    const fetchAndMergeBracket = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await matchesService.getMatches(selectedYear);

        if (res.success && res.allMatches) {
          const dbMatches = res.allMatches;

          // ÖSSZEFÉSÜLÉSI (MERGE) STRATÉGIA
          const mergeMatch = (staticMatch, stageName, matchNum = 1) => {
            const dbMatch = dbMatches.find(m => 
              m.stage === stageName && 
              (stageName === 'third-place' || stageName === 'final' || m.match_number === matchNum)
            );
            
            if (dbMatch) {
              return {
                ...staticMatch,
                id: dbMatch.id,
                teamA: dbMatch.team_a || staticMatch.teamA,
                teamB: dbMatch.team_b || staticMatch.teamB,
                scoreA: dbMatch.score_a,
                scoreB: dbMatch.score_b,
                status: dbMatch.status,
                home_penalties: dbMatch.home_penalties,
                away_penalties: dbMatch.away_penalties,
                home_team: dbMatch.home_team,
                away_team: dbMatch.away_team,
                home_goals: dbMatch.score_a,
                away_goals: dbMatch.score_b
              };
            }
            return staticMatch;
          };

          setQuarterFinals(prev => prev.map(m => mergeMatch(m, 'qf', m.matchNumber)));
          setSemiFinals(prev => prev.map(m => mergeMatch(m, 'sm', m.matchNumber)));
          setBronzeMatch(prev => mergeMatch(prev, 'third-place'));
          setFinalMatch(prev => mergeMatch(prev, 'final'));
        }
      } catch (err) {
        setError('Nem sikerült betölteni az ágrajzot.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAndMergeBracket();
  }, [selectedYear]);

  if (loading) {
    return (
      <div className="py-16 flex flex-col items-center justify-center gap-2 text-slate-400">
        <Loader2 className="h-8 w-8 animate-spin text-pitch-500" />
        <span className="text-xs">Ágrajz betöltése...</span>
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
      {/* Fejléc */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-navy-900 dark:text-white flex items-center gap-2">
            <GitBranch className="h-7 w-7 text-pitch-500" />
            Kieséses Szakasz Ágrajz
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Negyeddöntők, Elődöntők és a Helyosztók (15:00 – 19:00).
          </p>
        </div>

        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold self-start sm:self-auto">
          <Trophy className="h-4 w-4" />
          <span>Döntő: 18:20 (I. pálya)</span>
        </div>
      </div>

      {/* Ágrajz Rács */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
        
        {/* 1. OSZLOP: NEGYEDDÖNTŐK */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-navy-700/20 dark:border-navy-700 pb-2">
            <h2 className="text-sm font-black uppercase tracking-wider text-navy-900 dark:text-slate-200 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-pitch-500"></span>
              Negyeddöntők (1-4)
            </h2>
            <span className="text-xs font-mono text-slate-400">15:00 - 16:05</span>
          </div>

          <div className="space-y-4">
            {/* Felső ág negyeddöntői */}
            <div className="space-y-3 p-3 rounded-2xl bg-slate-100/60 dark:bg-navy-900/30 border border-slate-200/60 dark:border-navy-800">
              <span className="text-[10px] font-black tracking-widest text-slate-400 uppercase">
                Felső Ág
              </span>
              <BracketMatchCard match={quarterFinals[0]} />
              <BracketMatchCard match={quarterFinals[3]} />
            </div>

            {/* Alsó ág negyeddöntői */}
            <div className="space-y-3 p-3 rounded-2xl bg-slate-100/60 dark:bg-navy-900/30 border border-slate-200/60 dark:border-navy-800">
              <span className="text-[10px] font-black tracking-widest text-slate-400 uppercase">
                Alsó Ág
              </span>
              <BracketMatchCard match={quarterFinals[1]} />
              <BracketMatchCard match={quarterFinals[2]} />
            </div>
          </div>
        </div>

        {/* 2. OSZLOP: ELŐDÖNTŐK */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-navy-700/20 dark:border-navy-700 pb-2">
            <h2 className="text-sm font-black uppercase tracking-wider text-navy-900 dark:text-slate-200 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-pitch-500"></span>
              Elődöntők
            </h2>
            <span className="text-xs font-mono text-slate-400">16:20 - 17:30</span>
          </div>

          <div className="space-y-6 pt-2 sm:pt-6">
            <div className="space-y-2">
              <span className="text-[10px] font-black tracking-widest text-pitch-600 dark:text-pitch-400 uppercase">
                1. Győztes vs 4. Győztes
              </span>
              <BracketMatchCard match={semiFinals[0]} />
            </div>

            <div className="space-y-2 pt-4">
              <span className="text-[10px] font-black tracking-widest text-pitch-600 dark:text-pitch-400 uppercase">
                2. Győztes vs 3. Győztes
              </span>
              <BracketMatchCard match={semiFinals[1]} />
            </div>
          </div>
        </div>

        {/* 3. OSZLOP: DÖNTŐ ÉS BRONZMECCS */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-navy-700/20 dark:border-navy-700 pb-2">
            <h2 className="text-sm font-black uppercase tracking-wider text-navy-900 dark:text-slate-200 flex items-center gap-2">
              <Award className="h-4 w-4 text-amber-500" />
              Helyosztók
            </h2>
            <span className="text-xs font-mono text-slate-400">17:45 - 19:00</span>
          </div>

          <div className="space-y-6 pt-2">
            {/* DÖNTŐ */}
            <div className="space-y-2">
              <span className="text-[10px] font-black tracking-widest text-amber-500 uppercase flex items-center gap-1">
                <Trophy className="h-3 w-3" /> Döntő (1. helyért)
              </span>
              <BracketMatchCard match={finalMatch} isFinal={true} />
            </div>

            {/* BRONZMÉRKŐZÉS */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-black tracking-widest text-slate-500 dark:text-slate-400 uppercase">
                3. helyért
              </span>
              <BracketMatchCard match={bronzeMatch} isBronze={true} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
