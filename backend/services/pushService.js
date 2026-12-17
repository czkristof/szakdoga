const webpush = require('web-push');
const pool = require('../config/db');

// VAPID kulcsok beállítása a .env-ből
const vapidPublicKey = process.env.VAPID_PUBLIC_KEY;
const vapidPrivateKey = process.env.VAPID_PRIVATE_KEY;
const mailto = process.env.EMAIL_SUPPORT || 'mailto:admin@valickakupa.hu';

if (vapidPublicKey && vapidPrivateKey) {
  webpush.setVapidDetails(mailto, vapidPublicKey, vapidPrivateKey);
} else {
  console.warn('FIGYELEM: A VAPID_PUBLIC_KEY vagy VAPID_PRIVATE_KEY hiányzik a .env fájlból!');
}

/**
 * Egyetlen feliratkozónak push üzenet küldése
 * Ha a token érvénytelen (410 vagy 404), automatikusan törli az adatbázisból
 */
const sendPushToSubscription = async (subscriptionRow, payload) => {
  const pushSubscription = {
    endpoint: subscriptionRow.endpoint,
    keys: {
      p256dh: subscriptionRow.p256dh,
      auth: subscriptionRow.auth,
    },
  };

  try {
    await webpush.sendNotification(pushSubscription, JSON.stringify(payload));
    return true;
  } catch (error) {
    // 404 vagy 410 = a felhasználó visszavonta az engedélyt vagy lejárt az eszköz tokenje
    if (error.statusCode === 404 || error.statusCode === 410) {
      await pool.query('DELETE FROM push_subscriptions WHERE id = ?', [subscriptionRow.id]);
    } else {
      console.error(`Hiba a push küldésekor (subId: ${subscriptionRow.id}):`, error.message);
    }
    return false;
  }
};

/**
 * Adott mérkőzés összes követőjének értesítése:
 * - akik a konkrét mérkőzést jelölték kedvencnek (vendég vagy bejelentkezett)
 * - akik a hazai vagy vendég csapatot jelölték kedvencnek
 */
const notifyMatchFollowers = async (matchId, payload) => {
  try {
    // 1. Lekérjük a mérkőzés adatait (év, hazai/vendég csapat ID)
    const [matches] = await pool.query(
      'SELECT id, home_team, away_team, year FROM matches WHERE id = ?',
      [matchId]
    );

    if (matches.length === 0) return { success: false, error: 'Mérkőzés nem található' };
    const match = matches[0];

    // 2. Összegyűjtjük az érintett feliratkozásokat:
    // a) Konkrét meccs kedvelői (user_id vagy client_uuid alapján)
    // b) Hazai vagy vendég csapat kedvelői (user_favorite_teams vagy guest_favorite_teams)
    const [subscribers] = await pool.query(
      `SELECT DISTINCT ps.id, ps.endpoint, ps.p256dh, ps.auth
       FROM push_subscriptions ps
       WHERE 
         -- Konkrét meccset kedvelők
         (ps.user_id IS NOT NULL AND ps.user_id IN (
            SELECT user_id FROM user_favorite_matches WHERE match_id = ?
         ))
         OR (ps.client_uuid IS NOT NULL AND ps.client_uuid IN (
            SELECT client_uuid FROM user_favorite_matches WHERE match_id = ?
         ))
         -- Hazai vagy vendég csapatot kedvelő bejelentkezett felhasználók
         OR (ps.user_id IS NOT NULL AND ps.user_id IN (
            SELECT user_id FROM user_favorite_teams WHERE team_id IN (?, ?)
         ))
         -- Hazai vagy vendég csapatot kedvelő vendégek
         OR (ps.client_uuid IS NOT NULL AND ps.client_uuid IN (
            SELECT client_uuid FROM guest_favorite_teams WHERE team_id IN (?, ?)
         ))`,
      [matchId, matchId, match.home_team, match.away_team, match.home_team, match.away_team]
    );

    // 3. Párhuzamos üzenetküldés az összes érintett eszközre
    const sendPromises = subscribers.map((sub) => sendPushToSubscription(sub, payload));
    await Promise.allSettled(sendPromises);

    return { success: true, count: subscribers.length };
  } catch (error) {
    console.error('Hiba a meccskövetők értesítésekor:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Teszt push küldése egy megadott client_uuid eszközre
 */
const sendTestPush = async (clientUuid, payload) => {
  try {
    const [subs] = await pool.query(
      'SELECT id, endpoint, p256dh, auth FROM push_subscriptions WHERE client_uuid = ? ORDER BY id DESC LIMIT 1',
      [clientUuid]
    );

    if (subs.length === 0) {
      return { success: false, error: 'Nem található feliratkozás ehhez az eszközhöz!' };
    }

    const result = await sendPushToSubscription(subs[0], payload);
    return { success: result };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

module.exports = {
  vapidPublicKey,
  sendPushToSubscription,
  notifyMatchFollowers,
  sendTestPush,
};
