import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Trophy,
  Calendar,
  Award,
  Users,
  ChevronRight,
  Clock,
  Flame,
  ArrowUpRight,
  Shield,
  FileText,
} from "lucide-react";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { TournamentRulesModal } from "../../components/ui/TournamentRulesModal";
import { standingsService } from "../../services/standingsService";
import { matchesService } from "../../services/matchesService";
import { scorersService } from "../../services/scorersService";

export const HomePage = () => {
  // 1. Állapotok a dinamikus adatokhoz
  const [standings, setStandings] = useState({ 1: [], 2: [], 3: [], 4: [] });
  const [activeGroupIndex, setActiveGroupIndex] = useState(1); // 1 = A, 2 = B, 3 = C, 4 = D
  const [pitch1Data, setPitch1Data] = useState({
    lastFinished: null,
    nextUpcoming: null,
  });
  const [pitch2Data, setPitch2Data] = useState({
    lastFinished: null,
    nextUpcoming: null,
  });
  const [topScorers, setTopScorers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRulesModalOpen, setIsRulesModalOpen] = useState(false);

  const groupLetters = { 1: "A", 2: "B", 3: "C", 4: "D" };

  // 2. Adatok betöltése
  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);

        const [standingsRes, matchesRes, scorersRes] = await Promise.all([
          standingsService.getStandings(2027),
          matchesService.getMatches(2027),
          scorersService.getTopScorers(5),
        ]);

        // Tabellák feltöltése
        if (standingsRes.success && standingsRes.groups) {
          setStandings(standingsRes.groups);
        }

        // Pályák előző és következő meccsének szétválogatása
        if (matchesRes.success) {
          const processPitch = (matches) => {
            const finished = matches.filter((m) => m.status === "FINISHED");
            const scheduled = matches.filter((m) => m.status === "SCHEDULED");

            // Az utoljára befejezett meccs (a legnagyobb order_by_field szerinti)
            const lastFinished =
              finished.length > 0 ? finished[finished.length - 1] : null;
            // A legközelebbi meccs (a legkisebb order_by_field a kiírtak közül)
            const nextUpcoming = scheduled.length > 0 ? scheduled[0] : null;

            return { lastFinished, nextUpcoming };
          };

          setPitch1Data(processPitch(matchesRes.pitch1 || []));
          setPitch2Data(processPitch(matchesRes.pitch2 || []));
        }

        // Top 5 góllövő
        if (scorersRes.success && scorersRes.scorers) {
          setTopScorers(scorersRes.scorers);
        }
      } catch (err) {
        console.error("Hiba a főoldali adatok betöltésekor:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  // 3. Automatikus 10 másodperces tabella rotáció
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveGroupIndex((prev) => (prev >= 4 ? 1 : prev + 1));
    }, 10000); // 10 mp

    return () => clearInterval(interval);
  }, []);

  const currentGroupTeams = standings[activeGroupIndex] || [];

  const quickStats = [
    {
      label: "Résztvevő Csapatok",
      val: "16 csapat (4 csoport)",
      icon: Users,
      link: "/tabella",
    },
    {
      label: "Mérkőzések & Menetrend",
      val: "2 pálya • 8:30 – 19:00",
      icon: Calendar,
      link: "/meccsek",
    },
    {
      label: "Kieséses Szakasz",
      val: "8 csapatos ágrajz",
      icon: Trophy,
      link: "/agrajz",
    },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* 1. HERO SZEKCIÓ */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-800 via-navy-700 to-navy-900 text-white p-6 sm:p-10 shadow-xl border border-navy-600/60">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-pitch-500/10 blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl">
          <Badge variant="live" className="mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-pitch-400"></span>
            Hivatalos Bajnokság
          </Badge>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Válicka Kupa{" "}
            <span className="text-pitch-400">{new Date().getFullYear()}</span>
          </h1>

          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
            Kövesd élőben a 4 csoport hivatalos mérkőzéseit, a tabellák
            folyamatos állását és a góllövőlistát a bírói jegyzőkönyvek alapján.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/tabella"
              className="px-5 py-2.5 rounded-xl bg-pitch-500 hover:bg-pitch-600 text-navy-950 font-bold text-sm flex items-center gap-2 shadow-lg shadow-pitch-500/20 transition-all hover:scale-[1.02]"
            >
              <Award className="h-4 w-4" />
              Tabellák
            </Link>

            <Link
              to="/meccsek"
              className="px-5 py-2.5 rounded-xl bg-navy-700/80 hover:bg-navy-600 text-white font-semibold text-sm flex items-center gap-2 border border-navy-500/50 transition-all"
            >
              <Calendar className="h-4 w-4" />
              Eredmények & Meccsek
            </Link>

            <button
              onClick={() => setIsRulesModalOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-navy-900/90 hover:bg-navy-950 text-pitch-400 font-bold text-sm flex items-center gap-2 border border-pitch-500/40 shadow-sm tansition-all hover:border-pitch-400"
            >
              <FileText className="h-4 w-4 text-pitch-400" />
              Versenykiírás & Szabályzat
            </button>
          </div>
        </div>
      </div>

      {/* 2. HÁROMOSZLOPOS DINAMIKUS TARTALMI SÁV */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* A) 1. KÁRTYA: 10 MÁSODPERCENKÉNT ROTÁLÓ CSOPORT TABELLA */}
        <Card className="flex flex-col justify-between p-5 border border-slate-200/90 dark:border-darkSurface-border shadow-md">
          <div>
            {/* Fejléc csoportváltó pontokkal */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-darkSurface-border">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-navy-50 dark:bg-navy-800 text-pitch-500">
                  <Award className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-sm font-black text-navy-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                    <span>{groupLetters[activeGroupIndex]} Csoport</span>
                  </h2>
                </div>
              </div>
            </div>

            {/* Kompakt Minitabella */}
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="text-[10px] text-slate-400 font-extrabold uppercase border-b border-slate-100 dark:border-darkSurface-border pb-1">
                    <th className="py-2 text-center w-6">#</th>
                    <th className="py-2">Csapat</th>
                    <th className="py-2 text-center">M</th>
                    <th className="py-2 text-center">Gk</th>
                    <th className="py-2 text-right">P</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-darkSurface-border font-medium">
                  {currentGroupTeams.length > 0 ? (
                    currentGroupTeams.map((team, idx) => {
                      const isTop2 = idx < 2;
                      return (
                        <tr
                          key={team.team_id || idx}
                          className="hover:bg-slate-50/80 dark:hover:bg-navy-900/30 transition-colors"
                        >
                          <td className="py-2 text-center">
                            {isTop2 ? (
                              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-pitch-500 text-navy-950 font-black text-[10px]">
                                {team.place || idx + 1}
                              </span>
                            ) : (
                              <span className="text-slate-400 font-mono text-[11px]">
                                {team.place || idx + 1}
                              </span>
                            )}
                          </td>
                          <td className="py-2 font-bold text-navy-950 dark:text-slate-100 truncate max-w-[130px]">
                            {team.team}
                          </td>
                          <td className="py-2 text-center text-slate-500 dark:text-slate-400 font-mono">
                            {team.played}
                          </td>
                          <td className="py-2 text-center text-slate-500 dark:text-slate-400 font-mono">
                            {team.goal_difference > 0
                              ? `+${team.goal_difference}`
                              : team.goal_difference}
                          </td>
                          <td className="py-2 text-right font-black font-mono text-navy-900 dark:text-pitch-400">
                            {team.points}
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-6 text-center text-slate-400 text-xs"
                      >
                        Adatok betöltése...
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="pt-3 mt-2 border-t border-slate-100 dark:border-darkSurface-border">
            <Link
              to="/tabella"
              className="text-xs font-bold text-pitch-600 dark:text-pitch-400 hover:underline flex items-center justify-between"
            >
              <span>Teljes tabellák</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Card>

        {/* B) 2. KÁRTYA: 2 PÁLYA AKTUÁLIS ÁLLAPOTA (Előző befejezett + Következő) */}
        <Card className="flex flex-col justify-between p-5 border border-slate-200/90 dark:border-darkSurface-border shadow-md">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-darkSurface-border">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-navy-50 dark:bg-navy-800 text-pitch-500">
                  <Calendar className="h-4 w-4" />
                </div>
                <h2 className="text-sm font-black text-navy-900 dark:text-white uppercase tracking-wider">
                  Menetrend
                </h2>
              </div>
            </div>

            {/* Pálya blokkok */}
            <div className="mt-3 space-y-4">
              {/* I. PÁLYA */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-900/40 border border-slate-200/70 dark:border-darkSurface-border space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-navy-900 dark:text-slate-200">
                  <span className="flex items-center gap-1.5">
                    <Shield className="h-3.5 w-3.5 text-pitch-500" /> I. Pálya
                    (A-B)
                  </span>
                  {pitch1Data.lastFinished && (
                    <span className="text-[10px] text-slate-400 font-mono">
                      {pitch1Data.lastFinished.time_slot}
                    </span>
                  )}
                </div>

                {/* Utolsó befejezett meccs eredménye */}
                {pitch1Data.lastFinished ? (
                  <div className="flex items-center justify-between text-xs bg-white dark:bg-navy-800/80 p-2 rounded-lg border border-slate-200/60 dark:border-navy-700">
                    <span className="font-bold truncate max-w-[90px] text-right">
                      {pitch1Data.lastFinished.team_a}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-navy-50 dark:bg-navy-950 font-mono font-black text-pitch-600 dark:text-pitch-400">
                      {pitch1Data.lastFinished.score_a} -{" "}
                      {pitch1Data.lastFinished.score_b}
                    </span>
                    <span className="font-bold truncate max-w-[90px] text-left">
                      {pitch1Data.lastFinished.team_b}
                    </span>
                  </div>
                ) : (
                  <div className="text-[11px] text-slate-400 text-center py-1">
                    Még nincs befejezett meccs az I. pályán
                  </div>
                )}

                {/* Következő mérkőzés */}
                {pitch1Data.nextUpcoming && (
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-pitch-500" />
                      Következő: {pitch1Data.nextUpcoming.team_a} vs{" "}
                      {pitch1Data.nextUpcoming.team_b}
                    </span>
                    <span className="font-mono text-[10px]">
                      {pitch1Data.nextUpcoming.time_slot}
                    </span>
                  </div>
                )}
              </div>

              {/* II. PÁLYA */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-900/40 border border-slate-200/70 dark:border-darkSurface-border space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-navy-900 dark:text-slate-200">
                  <span className="flex items-center gap-1.5">
                    <Shield className="h-3.5 w-3.5 text-pitch-500" /> II. Pálya
                    (C-D)
                  </span>
                  {pitch2Data.lastFinished && (
                    <span className="text-[10px] text-slate-400 font-mono">
                      {pitch2Data.lastFinished.time_slot}
                    </span>
                  )}
                </div>

                {pitch2Data.lastFinished ? (
                  <div className="flex items-center justify-between text-xs bg-white dark:bg-navy-800/80 p-2 rounded-lg border border-slate-200/60 dark:border-navy-700">
                    <span className="font-bold truncate max-w-[90px] text-right">
                      {pitch2Data.lastFinished.team_a}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-navy-50 dark:bg-navy-950 font-mono font-black text-pitch-600 dark:text-pitch-400">
                      {pitch2Data.lastFinished.score_a} -{" "}
                      {pitch2Data.lastFinished.score_b}
                    </span>
                    <span className="font-bold truncate max-w-[90px] text-left">
                      {pitch2Data.lastFinished.team_b}
                    </span>
                  </div>
                ) : (
                  <div className="text-[11px] text-slate-400 text-center py-1">
                    Még nincs befejezett meccs a II. pályán
                  </div>
                )}

                {pitch2Data.nextUpcoming && (
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-pitch-500" />
                      Következő: {pitch2Data.nextUpcoming.team_a} vs{" "}
                      {pitch2Data.nextUpcoming.team_b}
                    </span>
                    <span className="font-mono text-[10px]">
                      {pitch2Data.nextUpcoming.time_slot}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="pt-3 mt-2 border-t border-slate-100 dark:border-darkSurface-border">
            <Link
              to="/meccsek"
              className="text-xs font-bold text-pitch-600 dark:text-pitch-400 hover:underline flex items-center justify-between"
            >
              <span>Összes mérkőzés megtekintése</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Card>

        {/* C) 3. KÁRTYA: TOP 5 GÓLLÖVŐ */}
        <Card className="flex flex-col justify-between p-5 border border-slate-200/90 dark:border-darkSurface-border shadow-md">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-darkSurface-border">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-navy-50 dark:bg-navy-800 text-amber-500">
                  <Flame className="h-4 w-4" />
                </div>
                <h2 className="text-sm font-black text-navy-900 dark:text-white uppercase tracking-wider">
                  Góllövőlista (Top 5)
                </h2>
              </div>
            </div>

            {/* Lista */}
            <div className="mt-3 divide-y divide-slate-100 dark:divide-darkSurface-border">
              {topScorers.length > 0 ? (
                topScorers.map((s, idx) => {
                  const rank = idx + 1;
                  return (
                    <div
                      key={s.id || idx}
                      className="py-2.5 flex items-center justify-between text-xs hover:bg-slate-50 dark:hover:bg-navy-900/30 px-1 rounded-lg transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-5 h-5 rounded-md flex items-center justify-center font-mono text-[11px] font-black ${
                            rank === 1
                              ? "bg-amber-400 text-navy-950 shadow-sm"
                              : rank === 2
                              ? "bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200"
                              : rank === 3
                              ? "bg-amber-700/20 text-amber-800 dark:text-amber-400"
                              : "text-slate-400"
                          }`}
                        >
                          {rank}.
                        </span>
                        <div>
                          <span className="font-bold text-navy-950 dark:text-white block">
                            {s.name}
                          </span>
                          <span className="text-[10px] text-slate-400 block truncate max-w-[140px]">
                            {s.team}
                          </span>
                        </div>
                      </div>

                      <span className="px-2 py-0.5 rounded bg-navy-50 dark:bg-navy-900 border border-navy-200/60 dark:border-navy-700 font-mono font-black text-navy-950 dark:text-pitch-400 text-xs">
                        {s.goals} gól
                      </span>
                    </div>
                  );
                })
              ) : (
                <div className="py-8 text-center text-slate-400 text-xs">
                  Még nincs rögzített gólszerző.
                </div>
              )}
            </div>
          </div>

          <div className="pt-3 mt-2 border-t border-slate-100 dark:border-darkSurface-border">
            <Link
              to="/gollövok"
              className="text-xs font-bold text-pitch-600 dark:text-pitch-400 hover:underline flex items-center justify-between"
            >
              <span>Teljes góllövőlista</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Card>
      </div>

      {/* 3. GYORS MENÜKÁRTYÁK */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {quickStats.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Link key={idx} to={item.link}>
              <Card
                hover={true}
                className="group h-full flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 w-fit rounded-xl bg-navy-50 dark:bg-navy-800/60 text-navy-700 dark:text-pitch-400 group-hover:bg-pitch-500 group-hover:text-navy-950 transition-colors">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-bold text-base text-navy-900 dark:text-slate-100 group-hover:text-pitch-600 dark:group-hover:text-pitch-400 transition-colors">
                    {item.label}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {item.val}
                  </p>
                </div>
                <div className="mt-4 flex items-center text-xs font-semibold text-slate-400 group-hover:text-navy-900 dark:group-hover:text-white transition-colors">
                  <span>Megnyitás</span>
                  <ArrowUpRight className="h-3.5 w-3.5 ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
      {/* 4. MODÁLIS VERSENYKIÍRÁS ÖNÁLLÓ KOMPONENS HÍVÁSA */}
      <TournamentRulesModal
        isOpen={isRulesModalOpen}
        onClose={() => setIsRulesModalOpen(false)}
      />
    </div>
  );
};
