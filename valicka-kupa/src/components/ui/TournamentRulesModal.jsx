import React, { useState } from "react";
import {
  FileText,
  X,
  MapPin,
  Medal,
  UserCheck,
  Shield,
  Trophy,
} from "lucide-react";

export const TournamentRulesModal = ({ isOpen, onClose }) => {
  const [modalActiveTab, setModalActiveTab] = useState("info"); // 'info' | 'prizes' | 'rules'

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white dark:bg-darkSurface-card rounded-3xl shadow-2xl border border-slate-200 dark:border-darkSurface-border overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Fejléc */}
        <div className="bg-gradient-to-r from-navy-800 to-navy-900 text-white p-5 sm:p-6 flex items-center justify-between border-b border-navy-700">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-navy-700/80 text-pitch-400 border border-navy-600">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black uppercase tracking-wider text-white">
                Válicka Kupa – Versenykiírás & Szabályzat
              </h2>
              <p className="text-xs text-slate-300 font-medium">
                Hivatalos bajnoki feltételek és játékszabályok
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-navy-700/80 text-slate-300 hover:text-white hover:bg-navy-600 transition-colors"
            title="Bezárás"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Fülválasztó (Tabs) */}
        <div className="flex border-b border-slate-200 dark:border-darkSurface-border bg-slate-50 dark:bg-navy-900/40 px-5 pt-3 gap-2 overflow-x-auto">
          <button
            onClick={() => setModalActiveTab("info")}
            className={`pb-3 px-3 text-xs sm:text-sm font-bold border-b-2 flex items-center gap-2 transition-all ${
              modalActiveTab === "info"
                ? "border-pitch-500 text-pitch-600 dark:text-pitch-400"
                : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            <MapPin className="h-4 w-4" />
            Információk & Nevezés
          </button>

          <button
            onClick={() => setModalActiveTab("prizes")}
            className={`pb-3 px-3 text-xs sm:text-sm font-bold border-b-2 flex items-center gap-2 transition-all ${
              modalActiveTab === "prizes"
                ? "border-pitch-500 text-pitch-600 dark:text-pitch-400"
                : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            <Medal className="h-4 w-4" />
            Díjazás & Különdíjak
          </button>

          <button
            onClick={() => setModalActiveTab("rules")}
            className={`pb-3 px-3 text-xs sm:text-sm font-bold border-b-2 flex items-center gap-2 transition-all ${
              modalActiveTab === "rules"
                ? "border-pitch-500 text-pitch-600 dark:text-pitch-400"
                : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            <Shield className="h-4 w-4" />
            Játékszabályok & Holtverseny
          </button>
        </div>

        {/* Modal Tartalom (Görgethető) */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-700 dark:text-slate-300 h-[400px] max-h-[40vh]">
          {/* FÜL 1: Információk és Nevezési feltételek */}
          {modalActiveTab === "info" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-900/30 border border-slate-200/80 dark:border-navy-800 space-y-3">
                <h3 className="font-black text-sm uppercase text-navy-900 dark:text-white flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-pitch-500" />
                  Alapadatok
                </h3>
                <div className="space-y-2 text-xs sm:text-sm">
                  <div>
                    <span className="text-slate-400 text-[11px] block uppercase font-bold">
                      Helyszín
                    </span>
                    <strong className="text-navy-950 dark:text-slate-100">
                      Várfölde, Szabadidőközpont
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[11px] block uppercase font-bold">
                      Időpont
                    </span>
                    <strong className="text-navy-950 dark:text-slate-100">
                      2026. július 11. (szombat)
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[11px] block uppercase font-bold">
                      Kezdés
                    </span>
                    <strong className="text-pitch-600 dark:text-pitch-400 font-mono text-base">
                      08:30
                    </strong>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-900/30 border border-slate-200/80 dark:border-navy-800 space-y-3">
                <h3 className="font-black text-sm uppercase text-navy-900 dark:text-white flex items-center gap-2">
                  <UserCheck className="h-4 w-4 text-pitch-500" />
                  Nevezési Feltételek
                </h3>
                <div className="space-y-2 text-xs sm:text-sm">
                  <div>
                    <span className="text-slate-400 text-[11px] block uppercase font-bold">
                      Határidő
                    </span>
                    <strong className="text-navy-950 dark:text-slate-100">
                      2026. július 03.
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[11px] block uppercase font-bold">
                      Nevezési díj
                    </span>
                    <strong className="text-navy-950 dark:text-slate-100 font-mono">
                      18 000 Ft / csapat
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[11px] block uppercase font-bold">
                      Létszám
                    </span>
                    <span className="text-slate-700 dark:text-slate-200">
                      Max 11 fő / csapat (min. 6 fő)
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[11px] block uppercase font-bold">
                      Létszámkorlát
                    </span>
                    <span className="text-pitch-600 dark:text-pitch-400 font-bold">
                      Maximum 16 csapat
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* FÜL 2: Díjazás */}
          {modalActiveTab === "prizes" && (
            <div className="space-y-4 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-amber-600 dark:text-amber-400 uppercase">
                      1. Helyezett
                    </span>
                    <Trophy className="h-5 w-5 text-amber-500" />
                  </div>
                  <div className="font-bold text-navy-950 dark:text-white text-base">
                    Vándorkupa & Serleg
                  </div>
                  <div className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400">
                    45 000 Ft utalvány
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-100 dark:bg-navy-900/40 border border-slate-300 dark:border-navy-700 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-600 dark:text-slate-300 uppercase">
                      2. Helyezett
                    </span>
                    <Medal className="h-5 w-5 text-slate-400" />
                  </div>
                  <div className="font-bold text-navy-950 dark:text-white text-base">
                    Serleg
                  </div>
                  <div className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
                    35 000 Ft utalvány
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-amber-800/10 border border-amber-700/20 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-amber-800 dark:text-amber-500 uppercase">
                      3. Helyezett
                    </span>
                    <Medal className="h-5 w-5 text-amber-700/60" />
                  </div>
                  <div className="font-bold text-navy-950 dark:text-white text-base">
                    Serleg
                  </div>
                  <div className="text-xs font-mono font-bold text-amber-800 dark:text-amber-500">
                    30 000 Ft utalvány
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-900/30 border border-slate-200/80 dark:border-navy-800">
                <h4 className="font-black text-xs uppercase tracking-wider text-navy-900 dark:text-white mb-2">
                  Különdíjak
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Gólkirály • Legjobb kapus • Legjobb mezőnyjátékos •
                  Legsportszerűbb csapat
                </p>
              </div>
            </div>
          )}

          {/* FÜL 3: Játékszabályok */}
          {modalActiveTab === "rules" && (
            <div className="space-y-4 animate-fadeIn text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-900/30 border border-slate-200/80 dark:border-navy-800 space-y-2">
                <h4 className="font-black text-xs uppercase tracking-wider text-pitch-600 dark:text-pitch-400">
                  Játékidő & Lebonyolítás
                </h4>
                <p>
                  A benevezett 16 csapat 4 db 4-es csoportban közmérkőzést
                  játszik 2 x 12 perc játékidővel.
                </p>
                <p>
                  A csapatokból az 1. és 2. helyezettek jutnak tovább, ahol
                  egyenes kieséses rendszerben jutnak el a döntőig.
                </p>
                <p>A negyeddöntőktől a játékidő 2 x 15 percre módosul.</p>
                <p>
                  Rendkívüli időjárási viszonyok miatt (hőség, esős idő) a
                  mérkőzések játékideje a csapatok és játékvezetők kölcsönös
                  beleegyezésével módosulhat.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-900/30 border border-slate-200/80 dark:border-navy-800 space-y-2">
                <h4 className="font-black text-xs uppercase tracking-wider text-pitch-600 dark:text-pitch-400">
                  Helyezések eldöntése (Csoportkör)
                </h4>
                <ol className="list-decimal pl-5 space-y-1">
                  <li>
                    Megszerzett pontok (Győzelem 3, Döntetlen 1, Vereség 0)
                  </li>
                  <li>Egymás elleni mérkőzés eredménye</li>
                  <li>Gólkülönbség</li>
                  <li>Több rúgott gól</li>
                  <li>
                    Amennyiben az 1-4 pontok alapján nem dönthető el a
                    továbbjutás, a csapatok 7 m-es rúgásokkal döntik el azt.
                    (Csapatonként 3-3 7 m-es rúgás, ha ez sem dönt, akkor a
                    csapatok felváltva rúgnak büntetőt mindaddig, amíg a
                    továbbjutás el nem dől).
                  </li>
                </ol>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-900/30 border border-slate-200/80 dark:border-navy-800 space-y-2">
                <h4 className="font-black text-xs uppercase tracking-wider text-pitch-600 dark:text-pitch-400">
                  Felszerelés
                </h4>
                <p className="leading-relaxed">
                  Pályára szabályos szerelésben lehet lépni (lehetőség szerint egyszínű mez vagy póló, nadrág, cipő, <em>sípcsontvédő használata</em>).
                </p>
                <div className="space-y-1.5 pt-1">
                  <span className="font-semibold block text-slate-800 dark:text-slate-200">Cipő típusa:</span>
                  <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300">
                    <li>sportcipő</li>
                    <li>terem (IC)</li>
                    <li>műfüves (TF) cipők</li>
                    <li>stoplis</li>
                    <li>
                      <strong className="text-black-600 dark:text-red-400">éles stoplis NEM használható!</strong>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-900/30 border border-slate-200/80 dark:border-navy-800 space-y-2">
                <h4 className="font-black text-xs uppercase tracking-wider text-pitch-600 dark:text-pitch-400">
                  Egyéb szabályok
                </h4>
                <p>Becsúszó szerelés NEM megengedett!</p>
                <p>
                  Kiállítás: 2, 5 perc és végleges lehet A véglegesen kiállított
                  játékos a soron következő fordulóban nem szerepelhet. A
                  véglegesen kiállított játékos helyére 5 perc elteltével léphet
                  pályára más játékos
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Modal Lábjéc */}
        <div className="p-4 bg-slate-50 dark:bg-navy-900/60 border-t border-slate-200 dark:border-darkSurface-border flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-navy-800 hover:bg-navy-700 text-white font-bold text-xs transition-colors"
          >
            Bezárás
          </button>
        </div>
      </div>
    </div>
  );
};
