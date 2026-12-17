import React, { useState, useEffect } from "react";
import {
  Calendar,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Plus,
  Clock,
  Shield,
} from "lucide-react";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { teamsService } from "../../services/teamsService";
import { matchesService } from "../../services/matchesService";

export const AdminSchedulePage = () => {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [selectedYear, setSelectedYear] = useState(2027);

  const [teams, setTeams] = useState([]);
  const [pitch1Matches, setPitch1Matches] = useState([]);
  const [pitch2Matches, setPitch2Matches] = useState([]);
  const [allMatches, setAllMatches] = useState([]);

  const [manualGroupId, setManualGroupId] = useState(1);
  const [manualHomeTeam, setManualHomeTeam] = useState("");
  const [manualAwayTeam, setManualAwayTeam] = useState("");
  const [manualField, setManualField] = useState(1);
  const [manualOrderByField, setManualOrderByField] = useState(1);

  const groupLetters = { 1: "A", 2: "B", 3: "C", 4: "D" };
  const groupColors = {
    1: "bg-blue-100 border-blue-300 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300 dark:border-blue-800",
    2: "bg-emerald-100 border-emerald-300 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800",
    3: "bg-amber-100 border-amber-300 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800",
    4: "bg-purple-100 border-purple-300 text-purple-800 dark:bg-purple-950/70 dark:text-purple-300 dark:border-purple-800",
  };

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [teamsRes, matchesRes] = await Promise.all([
        teamsService.getTeams(selectedYear),
        matchesService.getMatches(selectedYear),
      ]);

      if (teamsRes.success) setTeams(teamsRes.teams || []);
      if (matchesRes.success) {
        setAllMatches(matchesRes.allMatches || []);

        const formatMatch = (m) => ({
          id: m.id,
          timeSlot: m.time_slot,
          group: m.group_letter,
          teamA: m.team_a,
          teamB: m.team_b,
          stage: m.stage,
          status: m.status,
          order: m.order_by_field,
        });

        const groupPitch1 = (matchesRes.pitch1 || []).filter(
          (m) => m.stage === "group"
        );
        const groupPitch2 = (matchesRes.pitch2 || []).filter(
          (m) => m.stage === "group"
        );

        setPitch1Matches(groupPitch1.map(formatMatch));
        setPitch2Matches(groupPitch2.map(formatMatch));
      }
    } catch (err) {
      setError("Sikertelen adatok betöltése.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [selectedYear]);

  useEffect(() => {
    const nextOrder = getNextAvailableOrder(manualField);
    setManualOrderByField(nextOrder);
  }, [manualField, allMatches]);

  const getNextAvailableOrder = (fieldId) => {
    const takenOrders = allMatches
      .filter((m) => m.stage === "group" && m.field === fieldId)
      .map((m) => m.order_by_field);

    let next = 1;
    while (takenOrders.includes(next)) {
      next++;
    }
    return next <= 12 ? next : 12;
  };

  const getMatchTimeSlot = (orderId) => {
    let startHour = 8;
    let startMinute = 30 + (orderId - 1) * 30;

    while (startMinute >= 60) {
      startHour += 1;
      startMinute -= 60;
    }

    let endHour = startHour;
    let endMinute = startMinute + 30;

    while (endMinute >= 60) {
      endHour += 1;
      endMinute -= 60;
    }

    const startTime = `${startHour.toString().padStart(2, "0")}:${startMinute
      .toString()
      .padStart(2, "0")}`;
    const endTime = `${endHour.toString().padStart(2, "0")}:${endMinute
      .toString()
      .padStart(2, "0")}`;

    return `${startTime} - ${endTime}`;
  };

  const handleGroupChange = (groupId) => {
    setManualGroupId(groupId);
    const defaultField = groupId === 1 || groupId === 3 ? 1 : 2;
    setManualField(defaultField);
    setManualHomeTeam("");
    setManualAwayTeam("");
  };

  const getTeamGroupMatchCount = (teamId) => {
    return allMatches.filter(
      (m) =>
        m.stage === "group" &&
        (m.home_team === teamId || m.away_team === teamId)
    ).length;
  };

  const getAlreadyPlayedOpponents = (teamId) => {
    const parsedId = parseInt(teamId, 10); // Számmá alakítjuk a kapott String ID-t
    const opponents = [];

    allMatches.forEach((m) => {
      if (m.stage === "group") {
        if (m.home_team === parsedId && m.away_team) {
          opponents.push(m.away_team);
        } else if (m.away_team === parsedId && m.home_team) {
          opponents.push(m.home_team);
        }
      }
    });
    return opponents;
  };

  const handleGenerate = async () => {
    try {
      setSubmitting(true);
      setError("");
      setSuccessMsg("");
      const res = await matchesService.generateSchedule(selectedYear);
      if (res.success) {
        setSuccessMsg(res.message);
        await loadData();
      }
    } catch (err) {
      setError(err.message || "Hiba a generálás során.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetSchedule = async () => {
    if (
      !window.confirm(
        "Biztosan törölni szeretnéd a menetrendet? Minden mérkőzés elvész!"
      )
    )
      return;
    try {
      setSubmitting(true);
      setError("");
      setSuccessMsg("");
      const res = await matchesService.deleteSchedule(selectedYear);
      if (res.success) {
        setSuccessMsg(res.message);
        setPitch1Matches([]);
        setPitch2Matches([]);
        setAllMatches([]);
      }
    } catch (err) {
      setError(err.message || "Hiba a törlés során.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleManualMatchSubmit = async (e) => {
    e.preventDefault();
    if (!manualHomeTeam || !manualAwayTeam) {
      setError("Mindkét csapat kiválasztása kötelező.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      setSuccessMsg("");

      const res = await matchesService.createManualMatch({
        group_id: manualGroupId,
        stage: "group",
        home_team: parseInt(manualHomeTeam, 10),
        away_team: parseInt(manualAwayTeam, 10),
        field: parseInt(manualField, 10),
        order_by_field: parseInt(manualOrderByField, 10),
        year: selectedYear,
      });

      if (res.success) {
        setSuccessMsg(res.message);
        setManualHomeTeam("");
        setManualAwayTeam("");
        await loadData();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteSingleMatch = async (id) => {
    if (!window.confirm("Biztosan törölni szeretnéd ezt a mérkőzést?")) return;
    try {
      setError("");
      setSuccessMsg("");
      const res = await matchesService.deleteMatch(id);
      if (res.success) {
        setSuccessMsg(res.message);
        await loadData();
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const isOrderTaken = (orderId) => {
    return allMatches.some(
      (m) =>
        m.stage === "group" &&
        m.field === manualField &&
        m.order_by_field === orderId
    );
  };

  // Csapat szűrés: Csak az adott csoporthoz tartozóak, akiknek még van 3-nál kevesebb meccsük
  const availableTeams = teams.filter(
    (t) => t.group_id === manualGroupId && getTeamGroupMatchCount(t.id) < 3
  );

  const homeId = manualHomeTeam ? parseInt(manualHomeTeam, 10) : null;
  const playedOpponents = homeId ? getAlreadyPlayedOpponents(homeId) : [];
  const availableOpponents = availableTeams.filter(
    (t) => t.id !== homeId && !playedOpponents.includes(t.id)
  );

  const totalMatchesCount = pitch1Matches.length + pitch2Matches.length;

  const renderMatchRow = (m) => (
    <div
      key={m.id}
      className="p-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-navy-900/20 transition-colors"
    >
      <div className="flex items-center gap-2 w-32 shrink-0">
        <span className="font-mono text-slate-400 font-bold">
          {m.timeSlot || "08:30"}
        </span>
        <span
          className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-black border ${
            groupColors[m.group || 1]
          }`}
        >
          {groupLetters[m.group || 1]}
        </span>
      </div>
      <div className="flex-1 text-center font-bold text-navy-950 dark:text-white truncate px-2">
        {m.teamA}{" "}
        <span className="text-slate-300 dark:text-navy-700 mx-1">vs</span>{" "}
        {m.teamB}
      </div>
      <button
        onClick={() => handleDeleteSingleMatch(m.id)}
        className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg transition-colors"
        title="Mérkőzés törlése"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* FEJLÉC */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-navy-900 dark:text-white flex items-center gap-2">
            <Calendar className="h-7 w-7 text-pitch-500" />
            Menetrend Kezelő
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Automata körmérkőzés generálás Berger-módszerrel vagy mérkőzések
            kézi rögzítése.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-bold text-navy-900 outline-none"
          >
            <option value={2026}>2026</option>
            <option value={2027}>2027</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 text-sm flex items-center gap-2">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 text-sm flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* RÁCS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* VEZÉRLŐK (BAL OLDAL) */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="p-5 border-t-4 border-t-pitch-500">
            <h2 className="font-bold text-base mb-4 text-navy-900 dark:text-white flex items-center gap-2">
              <Plus className="h-4 w-4 text-pitch-500" /> Kézi mérkőzés
              felvitele
            </h2>
            <form onSubmit={handleManualMatchSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">
                  Csoport
                </label>
                <select
                  value={manualGroupId}
                  onChange={(e) => handleGroupChange(Number(e.target.value))}
                  className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 outline-none"
                >
                  <option value={1}>A Csoport</option>
                  <option value={2}>B Csoport</option>
                  <option value={3}>C Csoport</option>
                  <option value={4}>D Csoport</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">
                  Hazai Csapat
                </label>
                <select
                  value={manualHomeTeam}
                  onChange={(e) => {
                    setManualHomeTeam(e.target.value);
                    setManualAwayTeam(""); // nullázzuk a vendéget a szűrés miatt
                  }}
                  className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 outline-none"
                  required
                >
                  <option value="">-- Válassz csapatot --</option>
                  {availableTeams.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.team}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">
                  Vendég Csapat
                </label>
                <select
                  value={manualAwayTeam}
                  disabled={!manualHomeTeam}
                  onChange={(e) => setManualAwayTeam(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                  required
                >
                  <option value="">-- Válassz ellenfelet --</option>
                  {availableOpponents.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.team}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase">
                    Pálya
                  </label>
                  <select
                    value={manualField}
                    onChange={(e) => setManualField(Number(e.target.value))}
                    className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 outline-none"
                  >
                    <option value={1}>I. Pálya</option>
                    <option value={2}>II. Pálya</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase">
                    Sorrend (Sorszám)
                  </label>
                  <select
                    value={manualOrderByField}
                    onChange={(e) =>
                      setManualOrderByField(Number(e.target.value))
                    }
                    className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((orderId) => (
                      <option
                        key={orderId}
                        value={orderId}
                        disabled={isOrderTaken(orderId)}
                      >
                        {orderId}. meccs ({getMatchTimeSlot(orderId)}){" "}
                        {isOrderTaken(orderId) ? "(Foglalt)" : ""}{" "}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 rounded-xl bg-navy-800 hover:bg-navy-900 text-white font-bold text-sm transition-all disabled:opacity-50"
              >
                Mérkőzés Hozzáadása
              </button>
            </form>
          </Card>

          {/* AUTOMATA GENERÁLÓ PANEL */}
          <Card className="p-5 border-t-4 border-t-amber-500 space-y-4">
            <h2 className="font-bold text-base text-navy-900 dark:text-white">
              Automata Generálás
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              A 16 sorsolt csapat alapján legenerálja a 24 csoportmeccset és a 4
              negyeddöntő üres sablonját.
            </p>
            {totalMatchesCount > 0 ? (
              <button
                onClick={handleResetSchedule}
                disabled={submitting}
                className="w-full py-2.5 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs transition-colors flex items-center justify-center gap-2"
              >
                <Trash2 className="h-4 w-4" /> Menetrend Törlése & Reset
              </button>
            ) : (
              <button
                onClick={handleGenerate}
                disabled={submitting || teams.length !== 16}
                className="w-full py-2.5 rounded-xl bg-pitch-500 hover:bg-pitch-600 text-navy-950 font-bold text-sm transition-all shadow-md flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                <Calendar className="h-4 w-4" /> Generálás Berger-módszerrel
              </button>
            )}
          </Card>
        </div>

        {/* MENETREND LISTA (JOBB OLDAL) */}
        <div className="lg:col-span-2 grid grid-cols-1 gap-6">
          {/* I. PÁLYA */}
          <Card className="p-0 overflow-hidden shadow-md">
            <div className="bg-gradient-to-r from-navy-800 to-navy-900 text-white p-4 flex items-center gap-3 border-b border-navy-700">
              <Shield className="h-5 w-5 text-pitch-500" />
              <div>
                <h2 className="font-bold text-sm uppercase tracking-wider">
                  I. Pálya
                </h2>
                <p className="text-[11px] text-slate-300">
                  A és B csoport mérkőzései váltakozva
                </p>
              </div>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-darkSurface-border">
              {pitch1Matches.map(renderMatchRow)}
              {pitch1Matches.length === 0 && (
                <div className="p-8 text-center text-xs text-slate-400 italic">
                  Nincsenek kiírt mérkőzések ezen a pályán.
                </div>
              )}
            </div>
          </Card>

          {/* II. PÁLYA */}
          <Card className="p-0 overflow-hidden shadow-md">
            <div className="bg-gradient-to-r from-navy-800 to-navy-900 text-white p-4 flex items-center gap-3 border-b border-navy-700">
              <Shield className="h-5 w-5 text-pitch-500" />
              <div>
                <h2 className="font-bold text-sm uppercase tracking-wider">
                  II. Pálya
                </h2>
                <p className="text-[11px] text-slate-300">
                  C és D csoport mérkőzései váltakozva
                </p>
              </div>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-darkSurface-border">
              {pitch2Matches.map(renderMatchRow)}
              {pitch2Matches.length === 0 && (
                <div className="p-8 text-center text-xs text-slate-400 italic">
                  Nincsenek kiírt mérkőzések ezen a pályán.
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
