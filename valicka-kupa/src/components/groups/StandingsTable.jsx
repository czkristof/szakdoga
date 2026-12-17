import React from "react";
import { Card } from "../ui/Card";
import { FavoriteStar } from "../ui/FavoriteStar";

export const StandingsTable = ({
  groupName,
  teams = [],
  favoriteTeamIds = [],
  onToggleFavoriteTeam,
}) => {
  return (
    <Card className="p-0 overflow-hidden shadow-sm">
      {/* Csoport fejléc */}
      <div className="bg-navy-800 text-white px-3 sm:px-5 py-2.5 sm:py-3.5 flex items-center justify-between border-b border-navy-700">
        <h3 className="font-extrabold text-sm sm:text-base tracking-wide flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-pitch-400"></span>
          {groupName}
        </h3>
      </div>

      {/* Táblázat: mobilon table-fixed görgetés nélkül, sm-től az eredeti tágas table-auto */}
      <div className="w-full overflow-hidden">
        <table className="w-full table-fixed sm:table-auto text-left text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-100/80 dark:bg-darkSurface-bg text-slate-600 dark:text-slate-400 text-[10px] sm:text-xs uppercase font-bold border-b border-slate-200 dark:border-darkSurface-border">
              <th className="py-2.5 sm:py-3 px-1 sm:px-3 text-center w-[7%] sm:w-12">#</th>
              <th className="py-2.5 sm:py-3 px-1 sm:px-3 w-[33%] sm:w-auto">Csapat</th>
              <th className="py-2.5 sm:py-3 px-0.5 sm:px-2.5 text-center w-[8%] sm:w-auto" title="Lejátszott mérkőzés">M</th>
              <th className="py-2.5 sm:py-3 px-0.5 sm:px-2.5 text-center w-[7%] sm:w-auto" title="Győzelem">GY</th>
              <th className="py-2.5 sm:py-3 px-0.5 sm:px-2.5 text-center w-[7%] sm:w-auto" title="Döntetlen">D</th>
              <th className="py-2.5 sm:py-3 px-0.5 sm:px-2.5 text-center w-[7%] sm:w-auto" title="Vereség">V</th>
              <th className="py-2.5 sm:py-3 px-0.5 sm:px-2.5 text-center w-[15%] sm:w-auto" title="Gólok">GÓLOK</th>
              <th className="py-2.5 sm:py-3 px-0.5 sm:px-2.5 text-center w-[8%] sm:w-auto" title="Gólkülönbség">GK</th>
              <th className="py-2.5 sm:py-3 px-1 sm:px-3 text-center w-[8%] sm:w-14 bg-slate-200/50 dark:bg-navy-900/50 font-black text-navy-900 dark:text-pitch-400">P</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-darkSurface-border">
            {teams.map((team, index) => {
              const place = team.place || index + 1;
              const isQualifying = place <= 2;
              const teamId = team.team_id || team.id;
              const isFavorite = favoriteTeamIds.includes(teamId);

              return (
                <tr
                  key={teamId || index}
                  className={`transition-colors hover:bg-slate-50 dark:hover:bg-navy-900/40 ${
                    isQualifying ? "bg-pitch-500/[0.02]" : ""
                  }`}
                >
                  {/* Helyezés */}
                  <td className="py-2 sm:py-3 px-1 sm:px-3 text-center font-bold">
                    <span
                      className={`inline-flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full text-[10px] sm:text-xs ${
                        isQualifying
                          ? "bg-pitch-500 text-navy-950 font-black"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {place}
                    </span>
                  </td>

                  {/* Csapatnév + Fix méretű csillagtartó (sosem csúsztatja el a sorokat) */}
                  <td className="py-2 sm:py-3 px-1 sm:px-3 font-semibold text-navy-900 dark:text-white">
                    <div className="flex items-center gap-1.5 sm:gap-2 overflow-hidden">
                      <div className="w-4 sm:w-5 shrink-0 flex items-center justify-center">
                        <FavoriteStar
                          isFavorite={isFavorite}
                          onToggle={() => onToggleFavoriteTeam && onToggleFavoriteTeam(teamId)}
                          title={isFavorite ? "Csapat eltávolítása" : "Csapat követése"}
                        />
                      </div>
                      <span className="truncate text-[11px] sm:text-sm" title={team.team}>
                        {team.team}
                      </span>
                    </div>
                  </td>

                  {/* Lejátszott meccs */}
                  <td className="py-2 sm:py-3 px-0.5 sm:px-2.5 text-center text-slate-700 dark:text-slate-300 font-medium text-[11px] sm:text-sm">
                    {team.played}
                  </td>

                  {/* Győzelem */}
                  <td className="py-2 sm:py-3 px-0.5 sm:px-2.5 text-center text-slate-500 dark:text-slate-400 text-[10px] sm:text-xs">
                    {team.wins}
                  </td>

                  {/* Döntetlen */}
                  <td className="py-2 sm:py-3 px-0.5 sm:px-2.5 text-center text-slate-500 dark:text-slate-400 text-[10px] sm:text-xs">
                    {team.draws}
                  </td>

                  {/* Vereség */}
                  <td className="py-2 sm:py-3 px-0.5 sm:px-2.5 text-center text-slate-500 dark:text-slate-400 text-[10px] sm:text-xs">
                    {team.losses}
                  </td>

                  {/* Gólok (RG:KG) */}
                  <td className="py-2 sm:py-3 px-0.5 sm:px-2.5 text-center text-slate-500 dark:text-slate-400 font-mono text-[9px] sm:text-xs">
                    {team.goals_for}:{team.goals_against}
                  </td>

                  {/* Gólkülönbség */}
                  <td className="py-2 sm:py-3 px-0.5 sm:px-2.5 text-center font-semibold text-[10px] sm:text-xs">
                    <span
                      className={
                        team.goalDifference > 0
                          ? "text-pitch-600 dark:text-pitch-400"
                          : team.goalDifference < 0
                          ? "text-rose-500"
                          : "text-slate-500 dark:text-slate-400"
                      }
                    >
                      {team.goalDifference > 0 ? `+${team.goalDifference}` : team.goalDifference}
                    </span>
                  </td>

                  {/* Pontszám */}
                  <td className="py-2 sm:py-3 px-1 sm:px-3 text-center bg-slate-50 dark:bg-navy-900/30 font-black text-navy-900 dark:text-pitch-400 text-xs sm:text-base font-mono">
                    {team.points}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Jelmagyarázat */}
      <div className="bg-slate-50 dark:bg-darkSurface-bg px-3 sm:px-5 py-2 sm:py-2.5 border-t border-slate-100 dark:border-darkSurface-border flex items-center gap-2 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
        <span className="w-2 h-2 rounded-full bg-pitch-500 shrink-0"></span>
        <span>Továbbjutó hely (Negyeddöntő)</span>
      </div>
    </Card>
  );
};
