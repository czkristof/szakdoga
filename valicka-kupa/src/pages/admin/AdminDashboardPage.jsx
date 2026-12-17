import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Calendar, 
  Flame, 
  GitBranch, 
  Trophy, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  Activity,
  ShieldCheck
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { standingsService } from '../../services/standingsService';
import { matchesService } from '../../services/matchesService';
import { scorersService } from '../../services/scorersService';

export const AdminDashboardPage = () => {
  const [stats, setStats] = useState({
    totalTeams: 0,
    totalMatches: 0,
    finishedMatches: 0,
    scheduledMatches: 0,
    totalGoals: 0,
    totalScorers: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        setLoading(true);
        const [standingsRes, matchesRes, scorersRes] = await Promise.all([
          standingsService.getStandings(),
          matchesService.getMatches(2027),
          scorersService.getTopScorers(100)
        ]);

        let teamCount = 0;
        if (standingsRes.success && standingsRes.groups) {
          Object.values(standingsRes.groups).forEach(grp => {
            teamCount += grp.length;
          });
        }

        let finished = 0;
        let scheduled = 0;
        let goalsSum = 0;

        if (matchesRes.success) {
          const allMatches = [...(matchesRes.pitch1 || []), ...(matchesRes.pitch2 || [])];
          allMatches.forEach(m => {
            if (m.status === 'FINISHED') {
              finished++;
              goalsSum += (Number(m.score_a) || 0) + (Number(m.score_b) || 0);
            } else {
              scheduled++;
            }
          });
        }

        const scorerCount = (scorersRes.success && scorersRes.scorers) ? scorersRes.scorers.length : 0;

        setStats({
          totalTeams: teamCount || 0,
          totalMatches: finished + scheduled,
          finishedMatches: finished,
          scheduledMatches: scheduled,
          totalGoals: goalsSum,
          totalScorers: scorerCount
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  const adminModules = [
    {
      title: 'Csapatok Kezelése',
      desc: 'Csapatok regisztrációja, létszám-ellenőrzés, névváltoztatás és törlés.',
      icon: Users,
      link: '/admin/teams',
      badge: `${stats.totalTeams} csapat`,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10'
    },
    {
      title: 'Csoportsorsolás',
      desc: 'A regisztrált csapatok A, B, C, D csoportokba sorsolása automatikusan vagy kézzel.',
      icon: GitBranch,
      link: '/admin/draw',
      badge: 'Sorsolás',
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10'
    },
    {
      title: 'Menetrend Generálás',
      desc: 'A sorsolt csoportok alapján automata Berger-menetrend generálása vagy kézi párosítás.',
      icon: Calendar,
      link: '/admin/schedule',
      badge: 'Menetrend',
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/10'
    },
    {
      title: 'Mérkőzések & Eredmények',
      desc: 'Eredmények és góllövők rögzítése.',
      icon: Trophy,
      link: '/admin/matches',
      badge: `${stats.finishedMatches}/${stats.totalMatches} kész`,
      color: 'text-pitch-500',
      bgColor: 'bg-pitch-500/10'
    }
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-navy-900 dark:text-white flex items-center gap-2">
            <Activity className="h-7 w-7 text-pitch-500" />
            Adminisztrációs Vezérlőpult
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Válicka Kupa hivatalos szervezői és adminisztrátori irányítópultja.
          </p>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-pitch-500/10 border border-pitch-500/30 text-pitch-600 dark:text-pitch-400 text-xs font-bold self-start sm:self-auto">
          <ShieldCheck className="h-4 w-4" />
          <span>Biztonságos kapcsolat (JWT Aktív)</span>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <Card className="p-4 sm:p-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase block">Csapatok</span>
            <span className="text-xl sm:text-2xl font-black font-mono text-navy-900 dark:text-white">
              {stats.totalTeams}
            </span>
          </div>
        </Card>
        <Card className="p-4 sm:p-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-pitch-50 dark:bg-pitch-950/40 text-pitch-600 dark:text-pitch-400">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase block">Lezárt Meccs</span>
            <span className="text-xl sm:text-2xl font-black font-mono text-navy-900 dark:text-white">
              {stats.finishedMatches}
            </span>
          </div>
        </Card>
        <Card className="p-4 sm:p-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400">
            <Clock className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase block">Hátralévő</span>
            <span className="text-xl sm:text-2xl font-black font-mono text-navy-900 dark:text-white">
              {stats.scheduledMatches}
            </span>
          </div>
        </Card>
        <Card className="p-4 sm:p-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400">
            <Flame className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase block">Összes gól</span>
            <span className="text-xl sm:text-2xl font-black font-mono text-navy-900 dark:text-white">
              {stats.totalGoals}
            </span>
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-sm font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Kezelési modulok
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {adminModules.map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <Link key={idx} to={mod.link}>
                <Card hover={true} className="group p-6 h-full flex flex-col justify-between border border-slate-200/90 dark:border-darkSurface-border">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className={`p-3 rounded-2xl ${mod.bgColor} ${mod.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <Badge variant="navy" className="text-xs font-mono font-bold">
                        {mod.badge}
                      </Badge>
                    </div>
                    <h3 className="text-lg font-black text-navy-900 dark:text-white mt-4 group-hover:text-pitch-600 dark:group-hover:text-pitch-400 transition-colors">
                      {mod.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                      {mod.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-darkSurface-border flex items-center justify-between text-xs font-bold text-pitch-600 dark:text-pitch-400">
                    <span>Megnyitás</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};
            