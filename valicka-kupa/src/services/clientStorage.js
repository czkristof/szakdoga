const CLIENT_UUID_KEY = 'valicka_client_uuid';

export const getClientUuid = () => {
  let uuid = localStorage.getItem(CLIENT_UUID_KEY);
  if (!uuid) {
    uuid = 'guest_' + Math.random().toString(36).substring(2, 11) + '_' + Date.now();
    localStorage.setItem(CLIENT_UUID_KEY, uuid);
  }
  return uuid;
};
