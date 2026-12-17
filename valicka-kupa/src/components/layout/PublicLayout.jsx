import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import {
  Trophy,
  Sun,
  Moon,
  Calendar,
  Award,
  Users,
  GitBranch,
} from "lucide-react";
import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { NotificationBell } from "../../components/ui/NotificationBell";

import { CookieBanner } from "../../components/ui/CookieBanner";
import { LegalModal } from "../../components/ui/LegalModal";

export const PublicLayout = () => {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalInitialTab, setLegalInitialTab] = useState("impressum");

  const handleOpenLegal = (tab) => {
    setLegalInitialTab(tab);
    setLegalModalOpen(true);
  };

  const navLinks = [
    { to: "/", label: "Főoldal", icon: Trophy },
    { to: "/meccsek", label: "Meccsek", icon: Calendar },
    { to: "/tabella", label: "Tabellák", icon: Award },
    { to: "/agrajz", label: "Ágrajz", icon: GitBranch },
    { to: "/gollövok", label: "Gólok", icon: Users },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-darkSurface-bg transition-colors duration-200">
      {/* 1. Felső információs sáv */}
      <div className="bg-navy-900 border-b border-navy-800 text-[11px] text-slate-300 py-1.5 px-4 sm:px-8">
        <div className="max-w-[1700px] mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-pitch-500 animate-pulse"></span>
            <span className="font-medium tracking-wide">
              Válicka Kupa {new Date().getFullYear()} • Hivatalos Eredménykövető
            </span>
          </div>
          <div className="hidden sm:block text-slate-400">
            Kispályás Labdarúgó Torna
          </div>
        </div>
      </div>

      {/* 2. Fő Asztali Fejléc (Header) */}
      <header className="sticky top-0 z-40 bg-navy-800/95 backdrop-blur-md text-white border-b border-navy-700/80 shadow-md">
        <div className="max-w-[1700px] mx-auto flex items-center justify-between px-4 sm:px-8 h-16">
          {/* Brand & Logó */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="p-2 rounded-xl bg-navy-700/90 border border-navy-600 group-hover:border-pitch-500 transition-all duration-300 shadow-inner">
              <Trophy className="h-6 w-6 text-pitch-400 group-hover:scale-110 transition-transform" />
            </div>
            <div>
              <span className="font-black text-xl tracking-wider uppercase block leading-none">
                Válicka <span className="text-pitch-400">Kupa</span>
              </span>
              <span className="text-[10px] text-slate-400 tracking-widest font-mono uppercase block mt-0.5">
                Tournament Hub
              </span>
            </div>
          </Link>

          {/* Asztali menüpontok */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-navy-700 text-pitch-400 shadow-sm border border-navy-600"
                      : "text-slate-300 hover:text-white hover:bg-navy-700/50"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${
                      isActive ? "text-pitch-400" : "text-slate-400"
                    }`}
                  />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Jobb oldali akciók: Értesítés harang, Témaváltó és Login */}
          <div className="flex items-center gap-2.5">
            <NotificationBell />

            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-navy-700/80 text-slate-200 hover:text-white hover:bg-navy-600 border border-navy-600 transition-all shadow-sm"
              title={isDark ? "Váltás világos módra" : "Váltás sötét módra"}
              aria-label="Téma váltás"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-blue-300" />
              )}
            </button>

            <Link
              to="/admin/login"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-navy-700 hover:bg-pitch-500 hover:text-navy-900 text-slate-200 border border-navy-600 transition-all shadow-sm"
            >
              <span>Login</span>
            </Link>
          </div>
        </div>
      </header>

      {/* 3. Dinamikus Oldaltartalom (mobilon pb-28, hogy a lebegő alsó menü ne takarja ki az alját) */}
      <main className="flex-1 max-w-[1700px] w-full mx-auto px-4 sm:px-8 py-6 sm:py-8 pb-28 md:pb-8">
        <Outlet />
      </main>

      {/* 4. LEBEGŐ "LIQUID GLASS" MOBIL ALSÓ NAVIGÁCIÓ (Instagram / iOS stílus) */}
      <div className="md:hidden fixed bottom-4 inset-x-4 max-w-sm mx-auto z-50">
        <nav className="relative flex items-center justify-around px-2 py-2.5 rounded-2xl bg-navy-900/85 dark:bg-black/80 backdrop-blur-xl border border-white/15 dark:border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.to;

            return (
              <Link
                key={link.to}
                to={link.to}
                className={`relative flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "text-pitch-400 font-bold"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {/* Aktív háttérfény */}
                {isActive && (
                  <span className="absolute inset-0 rounded-xl bg-white/10 dark:bg-white/5 pointer-events-none"></span>
                )}

                <Icon
                  className={`h-5 w-5 transition-transform duration-200 ${
                    isActive ? "scale-110 text-pitch-400" : ""
                  }`}
                />
                <span className="text-[10px] tracking-tight mt-0.5 leading-none">
                  {link.label}
                </span>

                {/* Apró aktív pont alul */}
                {isActive && (
                  <span className="w-1 h-1 rounded-full bg-pitch-400 mt-1"></span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* 5. Lábjéc */}
      <footer className="bg-navy-900 border-t border-navy-800 text-slate-400 py-8 text-sm pb-24 md:pb-8">
        <div className="max-w-[1700px] mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-pitch-400" />
            <span className="font-semibold text-slate-200">Válicka Kupa</span>
            <span className="text-slate-500">
              • Minden jog fenntartva © {new Date().getFullYear()}
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <button
              onClick={() => handleOpenLegal("impressum")}
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Impresszum
            </button>
            <span>•</span>
            <button
              onClick={() => handleOpenLegal("privacy")}
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Adatkezelés & GDPR
            </button>

            <CookieBanner onOpenLegal={handleOpenLegal} />
            <LegalModal
              isOpen={legalModalOpen}
              onClose={() => setLegalModalOpen(false)}
              initialTab={legalInitialTab}
            />
          </div>
        </div>
      </footer>
    </div>
  );
};
