/* ---------- signing in, getting in, and phone alerts ---------- */
const GLOGO = '<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.7 1.2 9.2 3.6l6.9-6.9C35.9 2.4 30.5 0 24 0 14.6 0 6.5 5.4 2.6 13.2l8 6.2C12.500 13.700 17.700 9.500 24 9.500z"/><path fill="#4285F4" d="M46.500 24.500c0-1.600-.1-3.100-.4-4.500H24v9h12.700c-.6 3-2.300 5.500-4.800 7.200l7.700 6c4.500-4.200 6.900-10.300 6.900-17.700z"/><path fill="#FBBC05" d="M10.500 28.600a14.500 14.500 0 0 1 0-9.200l-8-6.200a24 24 0 0 0 0 21.600z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.700-6c-2.200 1.400-4.900 2.300-8.200 2.300-6.300 0-11.600-4.200-13.500-9.900l-8 6.200C6.500 42.600 14.600 48 24 48z"/></svg>';
const standalone = () => matchMedia('(display-mode:standalone)').matches || navigator.standalone === true, isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const keep = (k, v) => { try { return v === undefined ? localStorage.getItem('dera-' + k) : localStorage.setItem('dera-' + k, v); } catch { return null; } };
let setupCode = null, installEvent = null, alertsOn = null;
const gateBox = (title, text, more = '') => `<div id="hi"><div class="enter gate"><span class="logo">${LOGO}Dera</span><h1>${title}</h1><p class="dim">${text}</p></div><div class="push"></div>${more}</div>`;
const signBtn = label => `<div class="btns"><button class="btn soft google" id="gs">${GLOGO}${label}</button></div>`;
async function signIn() { const b = $('#gs'); if (b) b.disabled = true; try { location.href = (await call('login', { code: setupCode || '' })).url; } catch (e) { toast(e.message); if (b) b.disabled = false; } }
const signOut = async () => { try { const s = await subNow(); if (s) await s.unsubscribe(); } catch {} try { Store.take(await call('logout', {})); } catch (e) { return toast(e.message); } hi = null; close(); render(); };

// Every screen before someone is in the apartment. Returns true while one is showing.
function gate() {
  const s = Store.st, app = $('#app'); if (s === 'in') { if (setupCode) { setupCode = null; try { sessionStorage.removeItem('dera-setup'); } catch {} } return false; }
  const other = `<button class="btn mv2" id="so">Use another Google account</button>`;
  if (s === 'load') { app.innerHTML = gateBox('Dera', 'Opening…'); return true; }
  if (s === 'offline') { app.innerHTML = gateBox('No internet', 'Check your connection, then try again.', '<div class="btns"><button class="btn" id="re">Try again</button></div>'); $('#re').onclick = boot; return true; }
  if (setupCode && s === 'new') return setupScreen(), true;
  if (s === 'pick') { welcome(); const b = $('#so'); if (b) b.onclick = signOut; return true; }
  app.innerHTML = s === 'wait' ? gateBox(`Almost in, ${esc(who(Store.as).name)}`, 'The admin has your request. The app opens by itself once they say yes.', `<p class="dim sm" style="overflow-wrap:anywhere">Signed in as ${esc(Store.email)}</p><div class="btns"><button class="btn soft" id="cx">Change name</button><button class="btn" id="ck">Check again</button></div>${other}`)
    : s === 'no' ? gateBox('You were not let in', `The admin declined ${esc(Store.email)}. If that is a mistake, talk to them.`, (Store.S ? '<div class="btns"><button class="btn" id="cx">Pick your name again</button></div>' : '') + other) : s === 'gone' ? gateBox('You have moved out', 'The admin removed you from this apartment.', other)
    : s === 'new' ? gateBox('Almost ready', Store.email ? 'The admin has to sign in first. Come back soon.' : 'If you are the admin, sign in to open the apartment.', Store.email ? other : signBtn('Continue with Google'))
    : gateBox('Jobs, bills and plans for the whole apartment', 'Sign in with Google, then pick your name and your days.', `${isIOS && !standalone() ? `<p class="tipbox">${ico('share')}<span>First tap Share, then <b>Add to Home Screen</b>. Open Dera from there and sign in.</span></p>` : ''}${signBtn('Continue with Google')}`);
  if ($('#gs')) $('#gs').onclick = signIn; if ($('#so')) $('#so').onclick = signOut; if ($('#cx')) $('#cx').onclick = async () => { const as = Store.as; try { Store.take(await call('cancel', {})); hi = as ? { step: 0, id: as } : null; render(); } catch (e) { toast(e.message); } }; if ($('#ck')) $('#ck').onclick = async () => { try { await Store.refresh(); render(); if (Store.st === 'wait') toast('Not yet'); } catch (e) { toast(e.message); } };
  return true;
}
function setupScreen() { // the admin's one-time link
  const need1 = !Store.seeded, need2 = !Store.gid;
  $('#app').innerHTML = need1 || need2 ? gateBox('Set up the apartment', need1 ? 'Paste the apartment details.' : 'Paste the Google Client ID.', `<label class="f">${need1 ? 'Apartment details' : 'Google Client ID'}<textarea class="in" id="sx" rows="${need1 ? 8 : 3}" autocapitalize="off" spellcheck="false"></textarea></label><div class="btns"><button class="btn" id="sv">Save</button></div>`) : gateBox('Welcome, admin', 'Sign in with your own Google account. This link works once, and only that account will be the admin.', signBtn('Continue with Google'));
  if ($('#gs')) $('#gs').onclick = signIn;
  if ($('#sv')) $('#sv').onclick = async () => { try { const v = $('#sx').value.trim(); Store.take(await call('setup', { code: setupCode, ...(need1 ? { seed: JSON.parse(v) } : { gid: v }) })); render(); } catch (e) { toast(e instanceof SyntaxError ? 'Those details are not complete' : e.message); } };
}

/* people asking to come in: admin only */
const guestCards = one => [one].map(g => `<div class="ask"><b>Let ${esc(who(g.member).name)} in?</b><p class="dim sm" style="overflow-wrap:anywhere">Google account: ${esc(g.name)}, ${esc(g.email)}</p><div class="btns"><button class="btn" data-do="guest" data-id="${esc(g.id)}" data-m="${esc(g.member)}" data-yes="1">Let in</button><button class="btn soft" data-do="guest" data-id="${esc(g.id)}">Decline</button></div></div>`).join('');
async function direct(path, body, ok) { try { Store.take(await call(path, body)); close(); render(); toast(ok); } catch (e) { toast(e.message); } }
async function shareLink() { const url = location.origin + '/apartment11061/'; try { if (navigator.share) return await navigator.share({ title: 'Dera', url }); } catch (e) { if (e.name === 'AbortError') return; } try { await navigator.clipboard.writeText(url); toast('Link copied'); } catch { toast(url); } }

/* alerts on this phone */
const canPush = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const subNow = async () => canPush() ? (await navigator.serviceWorker.getRegistration('/apartment11061/'))?.pushManager.getSubscription() : null;
const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function subscribe() { const r = await navigator.serviceWorker.ready, s = await r.pushManager.getSubscription() || await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(Store.vapid) }); await call('push', { sub: s.toJSON() }); alertsOn = true; }
async function checkAlerts() { if (!canPush()) return alertsOn = false; if (Notification.permission !== 'granted') return alertsOn = false; try { await subscribe(); } catch (e) { console.warn(e); alertsOn = false; } }
async function turnOn() {
  if (isIOS && !standalone()) return sheet('Alerts on iPhone', `<ol class="steps"><li>Tap ${ico('share')} <b>Share</b> in Safari</li><li>Tap <b>Add to Home Screen</b></li><li>Open Dera from your home screen</li><li>Sign in, then turn on alerts</li></ol>`);
  if (!canPush()) return toast('This browser cannot show alerts. Use Chrome or Safari.');
  const p = await Notification.requestPermission(); if (p !== 'granted') return sheet('Alerts are blocked', '<p>Allow notifications for Dera in your phone’s settings, then come back here.</p>');
  try { await subscribe(); close(); render(); toast('Alerts are on'); } catch (e) { console.warn(e); toast('Alerts did not turn on. Try again.'); }
}
function alertCard(inBell) { // a nudge on Today and in Notifications, only while alerts are off
  if (alertsOn === null) return ''; if (inBell && !alertsOn) return `<div class="ask" style="margin:0 0 10px"><div class="hd2"><span class="g"><b>Alerts are off on this phone</b><span class="dim sm">You could miss a job</span></span><button class="btn mini" data-do="alerts">Turn on</button></div></div>`; if (inBell) return '';
  if (alertsOn || +keep('later') > Date.now()) return '';
  return `<div class="ask"><b>Turn on alerts</b><p class="dim sm">Get your jobs and deadlines on this phone.</p><div class="btns"><button class="btn" data-do="alerts">Turn on</button><button class="btn soft fit" data-do="later">Later</button></div></div>`;
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; });

const goTab = h => { const t = /go=(today|money|house)/.exec(h)?.[1]; if (t) { tab = t; fresh = true; } };
async function boot() {
  // One address only, so the sign-in and the home-screen app always match.
  if (/^nanoliteglobal\.com$|\.workers\.dev$/.test(location.hostname)) return location.replace('https://www.nanoliteglobal.com/apartment11061/' + location.hash);
  const h = new URLSearchParams(location.hash.slice(1)); goTab(location.hash); if (h.get('setup')) { setupCode = h.get('setup'); try { sessionStorage.setItem('dera-setup', setupCode); } catch {} } else try { setupCode = sessionStorage.getItem('dera-setup'); } catch {}
  if (location.hash || location.search) history.replaceState(null, '', location.pathname);
  if (canPush()) navigator.serviceWorker.register('/apartment11061/sw.js', { scope: '/apartment11061/' }).catch(e => console.warn(e));
  try { Store.take(h.get('id_token') ? await call('session', { id_token: h.get('id_token'), state: h.get('state') }) : await call('state')); if (h.get('error')) toast('Sign-in was cancelled'); }
  catch (e) { if (e.message.startsWith('No internet')) Store.st = 'offline'; else { toast(e.message); try { Store.take(await call('state')); } catch { Store.st = 'offline'; } } }
  pinged = now(); render(); if (Store.st === 'in') { await checkAlerts(); if (!dlg.open) render(); }
}
// Has a newer Dera been put online since this one was opened?
let version = null; const verNow = async () => { const r = await fetch('/apartment11061/app.js', { method: 'HEAD', cache: 'no-store' }); return r.ok ? r.headers.get('etag') : null; };
const newVersion = async () => { try { const v = await verNow(); if (!version) { version = v; return false; } return !!v && v !== version; } catch { return false; } };
newVersion(); let lastLook = Date.now();
document.addEventListener('visibilitychange', async () => { if (document.hidden || Date.now() - lastLook < 600000) return; lastLook = Date.now(); if (await newVersion() && !dlg.open && !document.hidden) location.replace(location.pathname + '?v=' + Date.now() + '#go=' + tab); });
// Fresh data every 10 seconds while the app is on screen, and right away when it is opened again.
let syncing = false, lastDraw = 0;
async function sync() {
  if (document.hidden || syncing || run.busy || ['load', 'offline', 'pick', 'out', 'new'].includes(Store.st)) return; syncing = true; const was = Store.st;
  try { const got = await Store.refresh(); if (!dlg.open && (got || Date.now() - lastDraw > 30000)) { lastDraw = Date.now(); render(); } if (Store.st === 'in') { if (was !== 'in') { pinged = now(); hi = null; await checkAlerts(); if (!dlg.open) render(); } ping(); } } catch {} syncing = false;
}
setInterval(sync, 10000); document.addEventListener('visibilitychange', sync);
navigator.serviceWorker?.addEventListener('message', e => { if (e.data?.go) { goTab('go=' + e.data.go); close(); if (Store.st === 'in') render(); sync(); } });
async function phonesSheet(test) { // admin only: whose alerts are on
  let L; try { L = (await call('phones', { test })).phones; } catch (e) { return toast(e.message); }
  const say = p => !p.joined ? 'Has not joined yet' : !p.n ? 'Off. They need to turn it on in Dera' : p.bad > p.ok ? 'On, but the last alert failed' : p.ok ? `On, last alert ${ago(p.ok)}` : 'On, nothing sent yet';
  sheet(backT('Who gets alerts'), `<div class="cbs">${L.map(p => `<div class="row">${av(who(p.id))}<span class="g"><b class="cut">${esc(who(p.id).name)}</b><span class="dim sm">${say(p)}</span></span><span class="sm ${p.n && p.bad <= p.ok ? '' : 'bad'}">${p.n ? 'On' : 'Off'}</span></div>`).join('')}</div><p class="dim sm" style="margin:12px 0">To turn alerts on, open Dera from the home screen icon, tap the bell, then Turn on.</p><div class="btns"><button class="btn" id="pt">Send everyone a test</button></div>`, r => $('#pt', r).onclick = async e => { e.target.disabled = true; await phonesSheet(true); toast('Test sent'); });
}
Object.assign(DO, { phones: () => phonesSheet(), alerts: turnOn, later: () => { keep('later', Date.now() + 2 * DAY); render(); }, signOut: () => sure('Sign out?', 'Your name becomes free to pick again. Your jobs and money stay.', 'Sign out', signOut), share: shareLink, install: async () => { installEvent?.prompt(); installEvent = null; close(); }, guest: (id, b) => direct('guest', { id, member: b.dataset.m, yes: !!b.dataset.yes }, b.dataset.yes ? 'They are in' : 'Declined') });
render(); boot();
