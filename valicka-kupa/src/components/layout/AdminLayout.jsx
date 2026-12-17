import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Flame, 
  GitBranch, 
  LogOut, 
  Trophy, 
  ExternalLink 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const AdminLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const navItems = [
    { to: '/admin/dashboard', label: 'Áttekintés', icon: LayoutDashboard },
    { to: '/admin/teams', label: 'Csapatok', icon: Users },
    { to: '/admin/draw', label: 'Sorsolás', icon: GitBranch },
    { to: '/admin/schedule', label: 'Menetrend Generálás', icon: Calendar },
    { to: '/admin/matches', label: 'Mérkőzések', icon: Calendar },
  ];

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-darkSurface-bg text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Sötétkék felső admin sáv */}
      <header className="bg-navy-900 border-b border-navy-800 text-white sticky top-0 z-40 shadow-md">
        <div className="max-w-[1700px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/admin/dashboard" className="flex items-center gap-2 font-black text-lg tracking-wider">
              <span className="p-1.5 rounded-lg bg-pitch-500 text-navy-950">
                <Trophy className="h-5 w-5" />
              </span>
              <span>VÁLICKA KUPA <span className="text-pitch-400">ADMIN</span></span>
            </Link>

          </div>

          <div className="flex items-center gap-3">
            <Link 
              to="/" 
              target="_blank" 
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-navy-800 text-slate-300 hover:text-white hover:bg-navy-700 border border-navy-700 transition-colors"
            >
              <span>Publikus oldal</span>
              <ExternalLink className="h-3 w-3" />
            </Link>

            <div className="h-6 w-px bg-navy-800 hidden md:block"></div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-400">Belépve:</span>
              <span className="font-bold text-pitch-400 font-mono">{user?.username || 'admin'}</span>
            </div>

            <button
              onClick={logout}
              className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/30 transition-colors"
              title="Kijelentkezés"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Al-navigáció / fülek */}
        <div className="bg-navy-950/70 border-t border-navy-800/80 px-4 sm:px-8">
          <div className="max-w-[1700px] mx-auto flex gap-1 overflow-x-auto py-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-pitch-500 text-navy-950 shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-navy-800'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      {/* Dinamikus belső tartalom */}
      <main className="flex-1 max-w-[1700px] w-full mx-auto p-4 sm:p-8">
        <Outlet />
      </main>
    </div>
  );
};
