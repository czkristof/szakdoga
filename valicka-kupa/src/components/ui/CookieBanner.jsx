import React, { useState, useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';

export const CookieBanner = ({ onOpenLegal }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('valicka_cookie_consent');
    if (!consent) {
      // Kis késleltetéssel jelenítjük meg az animáció miatt
      const timer = setTimeout(() => setIsVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('valicka_cookie_consent', 'accepted');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-20 sm:bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 animate-fadeIn">
      <div className="p-4 rounded-2xl bg-navy-900/95 dark:bg-navy-950/95 backdrop-blur-xl border border-navy-700/80 shadow-2xl text-white flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-pitch-500/15 border border-pitch-500/30 text-pitch-400 shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h4 className="font-extrabold text-sm text-slate-100">Adatvédelem és Helyi Tárolás</h4>
          </div>
          <button
            onClick={handleAccept}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
            aria-label="Bezárás"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          Az oldal működéséhez szükséges technikai adatokat (kedvenc csapatok beállítása, push értesítések azonosítója, téma) a böngésződben tároljuk. Marketing célú sütiket nem alkalmazunk.
        </p>

        <div className="flex items-center justify-between pt-1 gap-2">
          <button
            type="button"
            onClick={() => onOpenLegal && onOpenLegal('privacy')}
            className="text-xs text-pitch-400 hover:underline font-semibold"
          >
            Tájékoztató megtekintése
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="px-4 py-1.5 rounded-xl bg-pitch-500 hover:bg-pitch-600 text-navy-950 font-black text-xs transition-all shadow-md"
          >
            Megértettem
          </button>
        </div>
      </div>
    </div>
  );
};
