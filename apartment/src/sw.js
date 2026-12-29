// Shows phone alerts, and opens the right screen when one is tapped.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => { let m = {}; try { m = e.data.json(); } catch {} e.waitUntil(self.registration.showNotification(m.title || 'Dera', { body: m.body || '', tag: m.tag, icon: '/apartment11061/icon-192.png', badge: '/apartment11061/badge.png', data: { go: m.go || 'today' } })); });
self.addEventListener('notificationclick', e => { e.notification.close(); const go = e.notification.data?.go || 'today';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(L => { const w = L.find(c => new URL(c.url).pathname.startsWith('/apartment11061')); if (w) { w.postMessage({ go }); return w.focus(); } return self.clients.openWindow('/apartment11061/#go=' + go); })); });
