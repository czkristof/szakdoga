import React, { useState, useMemo } from "react";
import { Card } from "../ui/Card";
import { Trophy, Medal, Search, Flame, Award, Users } from "lucide-react";

export const ScorersTable = ({ scorers = [] }) => {
  const [searchTerm, setSearchTerm] = useState("");

  // Keresés szűrés játékos és csapatnév alapján
  const filteredScorers = useMemo(() => {
    return scorers.filter(
      (s) =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.team.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [scorers, searchTerm]);

  // A top 3 játékos a dobogóhoz (ha nincs aktív keresés)
  const topThree = useMemo(() => {
    return scorers.slice(0, 3);
  }, [scorers]);

  return (
    <div className="space-y-6">
      {/* 1. TOP 3 DOBOGÓ (PODIUM) */}
      {!searchTerm && topThree.length >= 3 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {/* 2. Helyezett (Ezüst) */}
          <Card className="order-2 md:order-1 relative overflow-hidden border-slate-300 dark:border-slate-700 bg-gradient-to-b from-slate-100/60 dark:from-slate-800/40 to-transparent flex flex-col justify-between p-5">
            <div className="flex justify-between items-start">
              <span className="w-8 h-8 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-black flex items-center justify-center text-sm shadow-inner">
                2.
              </span>
              <Medal className="h-6 w-6 text-slate-400 dark:text-slate-300" />            </div>
            <div className="mt-4">
              <h3
                className="font-black text-lg text-navy-950 dark:text-white truncate"
                title={topThree[1].name}
              >
                {topThree[1].name}
              </h3>
              <p
                className="text-xs text-slate-500 dark:text-slate-400 font-medium truncate"
                title={topThree[1].team}
              >
                {topThree[1].team}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-darkSurface-border flex items-baseline justify-between">
              <span className="text-xs text-slate-500 font-semibold">
                Gólok száma
              </span>
              <span className="text-2xl font-black font-mono text-navy-900 dark:text-white">
                {topThree[1].goals}{" "}
                <span className="text-xs font-sans text-slate-400">gól</span>
              </span>
            </div>
          </Card>

          {/* 1. Helyezett (Aranycipő / Kiemelt) */}
          <Card className="order-1 md:order-2 relative overflow-hidden border-amber-400 dark:border-amber-500 bg-gradient-to-b from-amber-500/10 to-transparent shadow-lg shadow-amber-500/5 flex flex-col justify-between p-6 -mt-0 md:-mt-3">
            <div className="flex justify-between items-start">
              <span className="w-9 h-9 rounded-xl bg-amber-400 text-navy-950 font-black flex items-center justify-center text-base shadow-md">
                1.
              </span>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-600 dark:text-amber-400 text-xs font-extrabold uppercase tracking-wider">
                <Medal className="h-6 w-6 text-amber-500 dark:text-amber-400" />              </div>
            </div>
            <div className="mt-4">
              <h3
                className="font-black text-xl text-navy-950 dark:text-white truncate"
                title={topThree[0].name}
              >
                {topThree[0].name}
              </h3>
              <p
                className="text-xs sm:text-sm text-pitch-600 dark:text-pitch-400 font-bold truncate mt-0.5"
                title={topThree[0].team}
              >
                {topThree[0].team}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-amber-200 dark:border-amber-500/30 flex items-baseline justify-between">
              <span className="text-xs text-slate-600 dark:text-slate-300 font-bold flex items-center gap-1">
                <Flame className="h-3.5 w-3.5 text-amber-500" /> Gólok száma
              </span>
              <span className="text-3xl font-black font-mono text-amber-600 dark:text-amber-400">
                {topThree[0].goals}{" "}
                <span className="text-xs font-sans text-slate-400">gól</span>
              </span>
            </div>
          </Card>

          {/* 3. Helyezett (Bronz) */}
          <Card className="order-3 relative overflow-hidden border-amber-700/30 dark:border-amber-700/40 bg-gradient-to-b from-amber-700/5 to-transparent flex flex-col justify-between p-5">
            <div className="flex justify-between items-start">
              <span className="w-8 h-8 rounded-xl bg-amber-700/20 text-amber-800 dark:text-amber-400 font-black flex items-center justify-center text-sm">
                3.
              </span>
              <Medal className="h-6 w-6 text-orange-700 dark:text-orange-500" />            </div>
            <div className="mt-4">
              <h3
                className="font-black text-lg text-navy-950 dark:text-white truncate"
                title={topThree[2].name}
              >
                {topThree[2].name}
              </h3>
              <p
                className="text-xs text-slate-500 dark:text-slate-400 font-medium truncate"
                title={topThree[2].team}
              >
                {topThree[2].team}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-darkSurface-border flex items-baseline justify-between">
              <span className="text-xs text-slate-500 font-semibold">
                Gólok száma
              </span>
              <span className="text-2xl font-black font-mono text-navy-900 dark:text-white">
                {topThree[2].goals}{" "}
                <span className="text-xs font-sans text-slate-400">gól</span>
              </span>
            </div>
          </Card>
        </div>
      )}

      {/* 2. KERESŐ ÉS TÁBLÁZAT FEJLÉC */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-pitch-500" />
          <h2 className="text-lg font-black text-navy-900 dark:text-white uppercase tracking-wider">
            Teljes Ranglista
          </h2>
          <span className="text-xs font-mono text-slate-500 bg-slate-200 dark:bg-navy-800 px-2 py-0.5 rounded-lg">
            {filteredScorers.length} játékos
          </span>
        </div>

        {/* Keresőmező */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Játékos vagy csapat keresése..."
            className="w-full pl-9 pr-4 py-2 rounded-xl text-xs sm:text-sm bg-white dark:bg-darkSurface-card border border-slate-200 dark:border-darkSurface-border text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pitch-500"
          />
        </div>
      </div>

      {/* 3. TÁBLÁZAT */}
      <Card className="p-0 overflow-hidden border border-slate-200/90 dark:border-darkSurface-border shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-navy-900 text-white text-xs uppercase font-extrabold tracking-wider border-b border-navy-800">
                <th className="py-3.5 px-4 text-center w-16">#</th>
                <th className="py-3.5 px-4">Játékos Neve</th>
                <th className="py-3.5 px-4">Csapat</th>
                <th className="py-3.5 px-6 text-center w-28">Gólok</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-darkSurface-border text-xs sm:text-sm">
              {filteredScorers.length > 0 ? (
                filteredScorers.map((scorer, index) => {
                  const rank = index + 1;
                  return (
                    <tr
                      key={scorer.id || index}
                      className="hover:bg-slate-50 dark:hover:bg-navy-900/30 transition-colors"
                    >
                      {/* Helyezés */}
                      <td className="py-3 px-4 text-center font-bold font-mono">
                        {rank === 1 ? (
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-400 text-navy-950 text-xs font-black shadow-sm">
                            1
                          </span>
                        ) : rank === 2 ? (
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-300 dark:bg-slate-600 text-navy-950 dark:text-white text-xs font-black shadow-sm">
                            2
                          </span>
                        ) : rank === 3 ? (
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-700 text-white text-xs font-black shadow-sm">
                            3
                          </span>
                        ) : (
                          <span className="text-slate-500 dark:text-slate-400">
                            {rank}.
                          </span>
                        )}
                      </td>

                      {/* Játékos Név */}
                      <td className="py-3 px-4 font-black text-navy-950 dark:text-white">
                        {scorer.name}
                      </td>

                      {/* Csapat */}
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-300 font-semibold">
                        {scorer.team}
                      </td>

                      {/* Gólok száma */}
                      <td className="py-3 px-6 text-center whitespace-nowrap">
                        <span className="inline-block px-3 py-1 rounded-xl bg-pitch-500/15 dark:bg-pitch-500/20 text-pitch-700 dark:text-pitch-400 font-mono font-black text-sm border border-pitch-500/30">
                          {scorer.goals}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="py-8 text-center text-slate-400 text-sm"
                  >
                    Nem található a keresésnek megfelelő játékos.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
