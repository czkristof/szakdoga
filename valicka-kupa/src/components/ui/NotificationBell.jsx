import React, { useState, useEffect } from 'react';
import { Bell, BellOff, Loader2 } from 'lucide-react';
import { getClientUuid } from '../../services/clientStorage';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export const NotificationBell = () => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSubscription = async () => {
      if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
        setLoading(false);
        return;
      }

      try {
        const reg = await navigator.serviceWorker.ready;
        const sub = await reg.pushManager.getSubscription();
        setIsSubscribed(!!sub);
      } catch (err) {
        console.error('Hiba a feliratkozás ellenőrzésekor:', err);
      } finally {
        setLoading(false);
      }
    };

    checkSubscription();
  }, []);

  const handleToggle = async () => {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
      alert('A böngésződ nem támogatja a Web Push értesítéseket.');
      return;
    }

    try {
      setLoading(true);
      const reg = await navigator.serviceWorker.ready;
      const existingSub = await reg.pushManager.getSubscription();

      // KIKAPCSOLÁS (LEIRATKOZÁS)
      if (existingSub) {
        const endpoint = existingSub.endpoint;
        await existingSub.unsubscribe();

        await fetch(`${API_BASE_URL}/push/unsubscribe`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ endpoint }),
        });

        setIsSubscribed(false);
        return;
      }

      // BEKAPCSOLÁS (FELIRATKOZÁS)
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        alert('Az értesítések nincsenek engedélyezve a böngésződben.');
        return;
      }

      const keyRes = await fetch(`${API_BASE_URL}/push/public-key`);
      const { publicKey } = await keyRes.json();

      const newSub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey),
      });

      const clientUuid = getClientUuid();
      const token = localStorage.getItem('token');

      await fetch(`${API_BASE_URL}/push/subscribe`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          subscription: newSub,
          client_uuid: clientUuid,
        }),
      });

      setIsSubscribed(true);
    } catch (err) {
      console.error('Hiba az értesítések módosításakor:', err);
      alert('Nem sikerült módosítani az értesítési beállításokat.');
    } finally {
      setLoading(false);
    }
  };

  if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
    return null;
  }

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`relative p-2.5 rounded-xl border transition-all duration-200 shadow-sm ${
        isSubscribed
          ? 'bg-pitch-500/15 text-pitch-400 border-pitch-500/40 hover:bg-pitch-500/25'
          : 'bg-navy-700/80 text-slate-300 hover:text-white hover:bg-navy-600 border-navy-600'
      }`}
      title={isSubscribed ? 'Értesítések kikapcsolása' : 'Értesítések bekapcsolása'}
      aria-label="Értesítések kezelése"
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : isSubscribed ? (
        <Bell className="h-4 w-4" />
      ) : (
        <BellOff className="h-4 w-4 opacity-70" />
      )}

      {isSubscribed && (
        <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pitch-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-pitch-500"></span>
        </span>
      )}
    </button>
  );
};
