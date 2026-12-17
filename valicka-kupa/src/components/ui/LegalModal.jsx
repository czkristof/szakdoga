import React, { useState } from 'react';
import { Card } from './Card';
import { X, FileText, Info, ShieldCheck } from 'lucide-react';

export const LegalModal = ({ isOpen, onClose, initialTab = 'impressum' }) => {
  const [activeTab, setActiveTab] = useState(initialTab);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-sm animate-fadeIn">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col p-0 bg-white dark:bg-darkSurface-card border border-slate-200 dark:border-darkSurface-border shadow-2xl">
        
        {/* Fejléc */}
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-darkSurface-border flex items-center justify-between bg-slate-50 dark:bg-navy-900/40">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-pitch-500" />
            <h3 className="font-extrabold text-base text-navy-950 dark:text-white">Jogi Információk</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-navy-950 dark:hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Fülek */}
        <div className="flex border-b border-slate-100 dark:border-darkSurface-border px-4 sm:px-6 bg-white dark:bg-darkSurface-card">
          <button
            onClick={() => setActiveTab('impressum')}
            className={`py-3 px-4 text-xs font-bold border-b-2 flex items-center gap-1.5 transition-all ${
              activeTab === 'impressum'
                ? 'border-pitch-500 text-pitch-600 dark:text-pitch-400'
                : 'border-transparent text-slate-500 hover:text-navy-900 dark:hover:text-slate-300'
            }`}
          >
            <Info className="h-4 w-4" /> Impresszum
          </button>
          <button
            onClick={() => setActiveTab('privacy')}
            className={`py-3 px-4 text-xs font-bold border-b-2 flex items-center gap-1.5 transition-all ${
              activeTab === 'privacy'
                ? 'border-pitch-500 text-pitch-600 dark:text-pitch-400'
                : 'border-transparent text-slate-500 hover:text-navy-900 dark:hover:text-slate-300'
            }`}
          >
            <FileText className="h-4 w-4" /> Adatkezelési Tájékoztató (GDPR)
          </button>
        </div>

        {/* Tartalom */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {activeTab === 'impressum' ? (
            <div className="space-y-4 animate-fadeIn">
              <h4 className="font-extrabold text-navy-950 dark:text-white text-base">A rendezvény és az oldal adatai</h4>
              <p>
                A weboldal a hivatalos <strong>Válicka Kupa Kispályás Labdarúgó Torna</strong> eredménykövető és információs rendszere, amely szakdolgozati munka keretében készült el.
              </p>
              
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-navy-900/30 border border-slate-200 dark:border-navy-800 space-y-2 font-mono text-xs">
                <div><strong>Rendezvény neve:</strong> Válicka Kupa Kispályás Labdarúgó Torna</div>
                <div><strong>Helyszín:</strong> Várfölde Szabadidőközpont</div>
                <div><strong>Főrendező / Kapcsolattartó:</strong> Torna Szervezőbizottság</div>
                <div><strong>E-mail:</strong> info@valickakupa.hu</div>
                <div><strong>Tárhelyszolgáltató:</strong> Helyi szerver / CPanel Hosting</div>
              </div>

              <p className="text-xs text-slate-400">
                A weboldalon közzétett mérkőzésadatok, tabellák és játékvezetői jegyzőkönyvek a torna hivatalos eredményeit tükrözik.
              </p>
            </div>
          ) : (
            <div className="space-y-4 animate-fadeIn">
              <h4 className="font-extrabold text-navy-950 dark:text-white text-base">Adatvédelmi és Adatkezelési Tájékoztató</h4>
              
              <p>
                Az oldal üzemeltetője elkötelezett a felhasználók személyes adatainak védelme iránt a 2016/679/EU rendelet (GDPR) előírásainak megfelelően.
              </p>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-navy-900/30 border border-slate-200 dark:border-navy-800">
                  <h5 className="font-bold text-navy-950 dark:text-white mb-1">1. Kezelt adatok köre</h5>
                  <ul className="list-disc pl-5 space-y-1 text-xs">
                    <li><strong>Regisztráció nélküli látogatók:</strong> véletlenszerű eszközazonosító (`client_uuid`), mentett kedvenc csapatok és meccsek ID-i.</li>
                    <li><strong>Web Push feliratkozás:</strong> böngésző által generált titkosított push endpoint és kulcsok (nem tartalmaz nevet vagy közvetlen személyes adatot).</li>
                    <li><strong>Adminisztrátorok:</strong> felhasználónév, jelszó hash, munkamenet token (JWT).</li>
                  </ul>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-navy-900/30 border border-slate-200 dark:border-navy-800">
                  <h5 className="font-bold text-navy-950 dark:text-white mb-1">2. Az adatkezelés célja és jogalapja</h5>
                  <p className="text-xs">
                    Az adatok kezelése kizárólag a bajnokság eredményeinek közvetítését, a mérkőzésértesítések eljuttatását, valamint az adminisztrátori jogosultságok ellenőrzését szolgálja (GDPR 6. cikk (1) a) és f) pontok).
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-navy-900/30 border border-slate-200 dark:border-navy-800">
                  <h5 className="font-bold text-navy-950 dark:text-white mb-1">3. Adattovábbítás és leiratkozás</h5>
                  <p className="text-xs">
                    Személyes adatokat harmadik félnek vagy marketing ügynökségeknek nem továbbítunk. A Web Push értesítésekről a fejlécben található harang ikonnal a látogató bármikor, egyetlen kattintással leiratkozhat.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Lábléc gomb */}
        <div className="p-4 border-t border-slate-100 dark:border-darkSurface-border bg-slate-50 dark:bg-navy-900/30 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-navy-800 hover:bg-navy-900 dark:bg-navy-700 dark:hover:bg-navy-600 text-white font-bold text-xs transition-all shadow-sm"
          >
            Bezárás
          </button>
        </div>
      </Card>
    </div>
  );
};
