import React, { useState, useEffect } from 'react';
import { Calendar, Loader2, AlertCircle, CheckCircle2, Edit3, Plus, Shield } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { MatchResultModal } from '../../components/admin/MatchResultModal';
import { matchesService } from '../../services/matchesService';

export const AdminMatchesPage = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  
  const [pitch1Matches, setPitch1Matches] = useState([]);
  const [pitch2Matches, setPitch2Matches] = useState([]);
  
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const selectedYear = 2027;

  const loadMatches = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await matchesService.getMatches(selectedYear);

      if (res.success) {
        const formatMatch = (m) => ({
          id: m.id,
          timeSlot: m.time_slot,
          group: m.group_letter,
          group_id: m.group_id,
          stage: m.stage,
          home_team: m.home_team_id,
          away_team: m.away_team_id,
          home_team_name: m.team_a || m.placeholder_home,
          away_team_name: m.team_b || m.placeholder_away,
          home_goals: m.score_a !== undefined && m.score_a !== null ? m.score_a : null,
          away_goals: m.score_b !== undefined && m.score_b !== null ? m.score_b : null,
          home_penalties: m.home_penalties,
          away_penalties: m.away_penalties,
          status: m.status,
          scorers_data: m.scorers_data || []
        });

        setPitch1Matches((res.pitch1 || []).map(formatMatch));
        setPitch2Matches((res.pitch2 || []).map(formatMatch));
      }
    } catch (err) {
      setError('Nem sikerült betölteni a mérkőzéseket.');
      console.error('Hiba a mérkőzések betöltésekor:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMatches();
  }, [selectedYear]);

  const handleOpenModal = async (match) => {
    try {
      setLoading(true);
      const res = await matchesService.getMatchScorers(match.id);
      
      if (res.success) {
        const formattedScorers = res.scorers.map(s => ({
          id: s.id,
          player: s.player,
          team_id: s.team_id,
          team_name: s.team_id === match.home_team ? match.home_team_name : match.away_team_name,
          team_type: s.team_id === match.home_team ? 'home' : 'away',
          goals: s.goals
        }));

        setSelectedMatch({
          ...match,
          scorers_data: formattedScorers
        });
      } else {
        setSelectedMatch({ ...match, scorers_data: [] });
      }
      setIsModalOpen(true);
    } catch (err) {
      console.error('Hiba a gólszerzők betöltésekor:', err);
      setSelectedMatch({ ...match, scorers_data: [] });
      setIsModalOpen(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveResult = async (updatedMatch) => {
    try {
      setError('');
      setSuccessMsg('');

      const res = await matchesService.saveMatchResult(updatedMatch.id, {
        home_goals: updatedMatch.home_goals,
        away_goals: updatedMatch.away_goals,
        home_penalties: updatedMatch.home_penalties,
        away_penalties: updatedMatch.away_penalties,
        scorers_data: updatedMatch.scorers_data,
        year: selectedYear,
        group_id: updatedMatch.group_id,
        stage: updatedMatch.stage
      });

      if (res.success) {
        setSuccessMsg(res.message || 'Jegyzőkönyv sikeresen elmentve!');
        await loadMatches();
      }
    } catch (err) {
      setError(err.message || 'Hiba a mentés során.');
    }
  };

  const renderMatchRow = (m) => {
    const isFinished = m.status === 'FINISHED';
    const hasScore = m.home_goals !== null && m.away_goals !== null;

    return (
      <div key={m.id} className="p-3 sm:p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-navy-900/30 transition-colors">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-bold text-slate-500 w-12">{m.timeSlot || '08:30'}</span>
          {m.group ? (
            <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-navy-800 text-[10px] font-black border border-slate-200 dark:border-navy-700">
              {m.group}
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded bg-amber-50 dark:bg-navy-950 text-[10px] font-bold border border-amber-200 dark:border-navy-900 uppercase">
              {m.stage}
            </span>
          )}
        </div>

        <div className="flex-1 px-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2 max-w-md mx-auto">
          <span className="text-right text-xs sm:text-sm font-bold truncate text-navy-950 dark:text-white">
            {m.home_team_name}
          </span>
          <span className="px-3 py-1 rounded-xl bg-navy-50 dark:bg-navy-900/90 border border-navy-200 dark:border-navy-700 font-mono font-black text-xs sm:text-sm min-w-[60px] text-center">
            {hasScore ? `${m.home_goals} - ${m.away_goals}` : '—'}
          </span>
          <span className="text-left text-xs sm:text-sm font-bold truncate text-navy-950 dark:text-white">
            {m.away_team_name}
          </span>
        </div>

        <button
          onClick={() => handleOpenModal(m)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
            isFinished
              ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-navy-800 dark:text-slate-300'
              : 'bg-pitch-500 hover:bg-pitch-600 text-navy-950'
          }`}
        >
          {isFinished ? <Edit3 className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
          <span>{isFinished ? 'Módosít' : 'Rögzít'}</span>
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-navy-900 dark:text-white flex items-center gap-2">
          <Calendar className="h-7 w-7 text-pitch-500" />
          Mérkőzések & Jegyzőkönyvek
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Mérkőzések lezárása, végeredmények és gólszerzők beírása.
        </p>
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

      {loading ? (
        <div className="py-12 flex flex-col items-center justify-center gap-2 text-slate-400">
          <Loader2 className="h-8 w-8 animate-spin text-pitch-500" />
          <span className="text-xs">Mérkőzések betöltése...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-0 overflow-hidden shadow-md">
            <div className="bg-gradient-to-r from-navy-800 to-navy-900 text-white p-4 flex items-center gap-3 border-b border-navy-700">
              <Shield className="h-5 w-5 text-pitch-500" />
              <div>
                <h2 className="font-bold text-sm uppercase tracking-wider">I. Pálya</h2>
                <p className="text-[11px] text-slate-300">A és B csoport mérkőzései</p>
              </div>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-darkSurface-border">
              {pitch1Matches.map(renderMatchRow)}
            </div>
          </Card>

          <Card className="p-0 overflow-hidden shadow-md">
            <div className="bg-gradient-to-r from-navy-800 to-navy-900 text-white p-4 flex items-center gap-3 border-b border-navy-700">
              <Shield className="h-5 w-5 text-pitch-500" />
              <div>
                <h2 className="font-bold text-sm uppercase tracking-wider">II. Pálya</h2>
                <p className="text-[11px] text-slate-300">C és D csoport mérkőzései</p>
              </div>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-darkSurface-border">
              {pitch2Matches.map(renderMatchRow)}
            </div>
          </Card>
        </div>
      )}

      {isModalOpen && selectedMatch && (
        <MatchResultModal
          match={selectedMatch}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedMatch(null);
          }}
          onSaved={handleSaveResult}
        />
      )}
    </div>
  );
};
