// src/services/pushNotificationService.js

import { getClientUuid } from './clientStorage';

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

export const pushNotificationService = {
  // Feliratkozás indítása és mentése
  subscribeUser: async () => {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
      throw new Error('A böngésződ nem támogatja a Push értesítéseket.');
    }

    // 1. Engedély kérése a felhasználótól
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      throw new Error('Az értesítések nincsenek engedélyezve a böngészőben.');
    }

    // 2. Service Worker felkészítése
    const registration = await navigator.serviceWorker.ready;

    // 3. VAPID publikus kulcs lekérése
    const keyRes = await fetch(`${API_BASE_URL}/push/public-key`);
    const { publicKey } = await keyRes.json();

    // 4. Feliratkozás létrehozása
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(publicKey),
    });

    // 5. Küldés a saját backendünknek a kliens UUID-val
    const token = localStorage.getItem('token');
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const saveRes = await fetch(`${API_BASE_URL}/push/subscribe`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        subscription,
        client_uuid: getClientUuid(),
      }),
    });

    return await saveRes.json();
  },

  // Állapot ellenőrzése (fel van-e iratkozva a jelenlegi eszköz)
  isSubscribed: async () => {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) return false;
    if (Notification.permission !== 'granted') return false;
    const registration = await navigator.serviceWorker.ready;
    const sub = await registration.pushManager.getSubscription();
    return sub !== null;
  },
};
