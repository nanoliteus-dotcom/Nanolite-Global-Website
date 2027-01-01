import { DurableObject } from 'cloudflare:workers';
import { act, tick, viewOf, notices, newState } from '../src/core.js';
import { newKeys, goodSub, send, b64u } from './push.mjs';
import { googleUrl, checkToken } from './google.mjs';

// The website is plain files. Only /apartment11061/api/* runs code, and all of it goes to one small database: the apartment.
export default {
  async fetch(req, env) {
    if (new URL(req.url).pathname.startsWith('/apartment11061/api/')) return env.HOME.get(env.HOME.idFromName('home')).fetch(req);
    return env.ASSETS.fetch(req);
  },
};

const DAY = 86400000, SESSION = 180 * DAY, te = new TextEncoder();
const rand = (n = 32) => b64u(crypto.getRandomValues(new Uint8Array(n)));
const hash = async s => b64u(await crypto.subtle.digest('SHA-256', te.encode(s)));
const PHOTO = /^p[0-9a-f]{32}$/, CHUNK = 400000;
class Stop extends Error { constructor(status, msg) { super(msg); this.status = status; } }

export class Apartment extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.db = ctx.storage.sql;
    for (const t of ['kv(k TEXT PRIMARY KEY, v TEXT)', 'state(k TEXT, i INTEGER, v TEXT, PRIMARY KEY(k, i))', 'photos(id TEXT PRIMARY KEY, by TEXT, at INTEGER, data BLOB)', 'sessions(h TEXT PRIMARY KEY, sub TEXT, exp INTEGER, info TEXT)',
      'accounts(sub TEXT PRIMARY KEY, member TEXT UNIQUE, email TEXT)', 'guests(sub TEXT PRIMARY KEY, email TEXT, name TEXT, picture TEXT, member TEXT, free TEXT, at INTEGER, asks INTEGER, noes INTEGER)', 'past(sub TEXT, member TEXT, PRIMARY KEY(sub, member))', 'subs(endpoint TEXT PRIMARY KEY, member TEXT, sub TEXT, sess TEXT)', 'sent(member TEXT, id TEXT, at INTEGER, PRIMARY KEY(member, id))']) this.db.exec('CREATE TABLE IF NOT EXISTS ' + t);
    const parts = {}; for (const r of this.db.exec('SELECT k, v FROM state ORDER BY k, i')) parts[r.k] = (parts[r.k] || '') + r.v;
    this.saved = parts; this.S = parts.members ? Object.fromEntries(Object.entries(parts).map(([k, v]) => [k, JSON.parse(v)])) : null;
    this.rev = +(this.kv('rev') || 0);
  }
  one(q, ...a) { return this.db.exec(q, ...a).toArray()[0]; }
  kv(k, v) { if (v === undefined) return this.one('SELECT v FROM kv WHERE k = ?', k)?.v; this.db.exec('INSERT OR REPLACE INTO kv VALUES (?, ?)', k, String(v)); return v; }

  // Writes only the parts that changed, all or nothing.
  store(S) {
    const next = {}; for (const [k, v] of Object.entries(S)) if (v !== undefined) next[k] = JSON.stringify(v);
    const diff = Object.keys(next).filter(k => next[k] !== this.saved[k]);
    if (diff.length) {
      this.ctx.storage.transactionSync(() => {
        for (const k of diff) { this.db.exec('DELETE FROM state WHERE k = ?', k); for (let i = 0; i * CHUNK < next[k].length; i++) this.db.exec('INSERT INTO state VALUES (?, ?, ?)', k, i, next[k].slice(i * CHUNK, (i + 1) * CHUNK)); }
        this.kv('rev', this.rev + 1);
      });
      this.rev++; this.saved = next;
    }
    this.S = S;
  }
  tick(now = Date.now()) { if (!this.S || !this.kv('open')) return; const S = structuredClone(this.S); tick(S, now); this.store(S); }

  /* ---------- requests ---------- */
  async fetch(req) {
    if (!this.kv('vapid')) { const k = await newKeys(); if (!this.kv('vapid')) this.kv('vapid', JSON.stringify(k)); }
    const url = new URL(req.url), path = url.pathname.slice('/apartment11061/api/'.length), secure = url.protocol === 'https:', local = ['localhost', '127.0.0.1'].includes(url.hostname);
    const cookies = Object.fromEntries((req.headers.get('cookie') || '').split(/;\s*/).map(c => { const i = c.indexOf('='); return [c.slice(0, i), c.slice(i + 1)]; }));
    const out = (o, status = 200, set = []) => { const h = new Headers({ 'content-type': 'application/json', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' }); for (const c of set) h.append('set-cookie', c); return new Response(status === 204 ? null : JSON.stringify(o), { status, headers: h }); };
    const cookie = (n, v, age) => `${n}=${v}; Path=/apartment11061; Max-Age=${age}; HttpOnly; SameSite=Lax${secure ? '; Secure' : ''}`;
    try {
      if (!secure && !local) throw new Stop(400, 'Open this with https');
      const post = req.method === 'POST'; if (!post && req.method !== 'GET') throw new Stop(405, 'Not allowed');
      if (post && req.headers.get('origin') !== url.origin) throw new Stop(403, 'Not allowed');
      const me = await this.session(cookies.dera);

      if (path.startsWith('photo/') && !post) return this.photo(me, path.slice(6));
      if (path === 'state' && !post) {
        if (me.member) { this.tick(); if (url.searchParams.get('v') === `${this.rev}`) return out(null, 204); }
        return out(this.payload(me));
      }
      if (!post) throw new Stop(404, 'Not found');
      if (path === 'photo') return out({ id: await this.addPhoto(me, req) });
      if (!(req.headers.get('content-type') || '').startsWith('application/json')) throw new Stop(415, 'Not allowed');
      const raw = await req.text(); if (raw.length > 64000) throw new Stop(413, 'That is too long');
      let a; try { a = JSON.parse(raw); } catch { throw new Stop(400, 'Not allowed'); } if (!a || typeof a !== 'object' || Array.isArray(a)) throw new Stop(400, 'Not allowed');

      if (path === 'setup') { await this.setup(a); return out(this.payload(me)); }
      if (path === 'login') { // hands back Google's address, and remembers what to expect in return
        const gid = this.kv('gid'); if (!gid) throw new Stop(400, 'Google sign-in is not set up yet');
        const state = rand(18), nonce = rand(18), code = String(a.code || '').replace(/[^\w-]/g, '').slice(0, 64);
        return out({ url: googleUrl(gid, url.origin + '/apartment11061/', state, nonce) }, 200, [cookie('dera_in', [state, nonce, code].join('.'), 900)]);
      }
      if (path === 'session') {
        const [state, nonce, code] = (cookies.dera_in || '').split('.'); if (!state || state !== a.state) throw new Stop(400, 'That sign-in took too long. Try again.');
        const who = await checkToken(a.id_token, { gid: this.kv('gid'), nonce, certs: local ? this.env.GOOGLE_CERTS : undefined }), token = rand(), h = await hash(token);
        const boss = ((!!code && await this.isSetup(code)) || await hash('admin:' + who.email.toLowerCase()) === this.env.ADMIN_HASH);
        this.db.exec('DELETE FROM sessions WHERE exp < ?', Date.now()); this.db.exec('INSERT INTO sessions VALUES (?, ?, ?, ?)', h, who.sub, Date.now() + SESSION, JSON.stringify({ email: who.email, name: who.name, picture: who.picture, boss }));
        return out(this.payload(await this.session(token)), 200, [cookie('dera', token, SESSION / 1000), cookie('dera_in', '', 0)]);
      }
      if (path === 'logout') { if (me.h) { this.db.exec('DELETE FROM subs WHERE sess = ?', me.h); this.db.exec('DELETE FROM sessions WHERE h = ?', me.h); if (me.member && !this.one('SELECT 1 FROM sessions WHERE sub = ? AND exp > ?', me.sub, Date.now())) this.release(me.sub, me.member); } return out(this.payload({}), 200, [cookie('dera', '', 0)]); }
      if (!me.sub) throw new Stop(401, 'Sign in first');
      if (path === 'claim') { await this.claim(me, a); return out(this.payload(await this.session(cookies.dera))); }
      if (path === 'cancel') { if (!me.member) { this.db.exec('UPDATE guests SET member = NULL WHERE sub = ?', me.sub); if (this.S) this.bump(); } return out(this.payload(me, true)); }

      if (!me.member) throw new Stop(401, 'Sign in first');
      if (path === 'act') { this.act(me, String(a.type), a.a); this.ctx.waitUntil(this.alerts()); return out(this.payload(me)); }
      if (path === 'push') { // this phone wants alerts, or no longer does
        if (a.off) { this.db.exec('DELETE FROM subs WHERE endpoint = ? AND member = ?', String(a.off), me.member); return out({ ok: true }); }
        if (!goodSub(a.sub)) throw new Stop(400, 'This phone cannot get alerts');
        const sub = JSON.stringify({ endpoint: a.sub.endpoint, keys: { p256dh: a.sub.keys.p256dh, auth: a.sub.keys.auth } }), had = this.one('SELECT member FROM subs WHERE endpoint = ?', a.sub.endpoint);
        if (this.one('SELECT count(*) n FROM subs WHERE member = ?', me.member).n > 9) this.db.exec('DELETE FROM subs WHERE member = ?', me.member);
        this.db.exec('INSERT OR REPLACE INTO subs VALUES (?, ?, ?, ?)', a.sub.endpoint, me.member, sub, me.h);
        if (had?.member !== me.member) { this.mark(me.member); this.ctx.waitUntil(this.push(me.member, { title: 'Alerts are on', body: 'Your jobs, rent and money will show up here', go: 'today', tag: 'hello' })); }
        return out({ ok: true });
      }
      if (path === 'log') return out({ log: this.S.log || [] }); // jobs older than 60 days
      const boss = this.S.members.find(m => m.id === me.member)?.admin; if (!boss) throw new Stop(403, 'Only the admin can do that');
      if (path === 'guest') { // the admin lets someone in, or not
        const g = this.one('SELECT * FROM guests WHERE sub = ? AND member IS NOT NULL', String(a.id)); if (!g) throw new Stop(400, 'They changed their mind, or it is already decided');
        if (a.yes) { if (a.member !== g.member) throw new Stop(400, 'They picked a different name since. Check again.'); await this.moveIn(g, g.member, JSON.parse(g.free)); }
        else { this.db.exec('UPDATE guests SET member = NULL, noes = noes + 1 WHERE sub = ?', g.sub); this.bump(); } return out(this.payload(me));
      }
      if (path === 'phones') { // the admin sees whose alerts are on, and can send everyone a test
        if (a.test) await Promise.all(this.S.members.filter(m => !m.gone).map(m => this.push(m.id, { title: 'Test from Dera', body: 'Alerts work on this phone', go: 'today', tag: 'test' })));
        return out({ phones: this.S.members.filter(m => !m.gone).map(m => ({ id: m.id, joined: !!this.one('SELECT 1 FROM accounts WHERE member = ?', m.id), n: this.one('SELECT count(*) n FROM subs WHERE member = ?', m.id).n, ok: +this.kv('ok:' + m.id) || 0, bad: +this.kv('bad:' + m.id) || 0 })) });
      }
      if (path === 'unlink') { // frees a person so the right Google account can pick them
        const m = this.S.members.find(m => m.id === a.member); if (!m || m.id === me.member) throw new Stop(400, 'You cannot do that');
        const S = structuredClone(this.S); Object.assign(S.members.find(x => x.id === m.id), { ready: false, joined: true }); this.drop(m.id); this.db.exec('DELETE FROM past WHERE member = ?', m.id); this.store(S); this.bump(); return out(this.payload(me));
      }
      throw new Stop(404, 'Not found');
    } catch (e) {
      const known = e instanceof Stop || (e?.constructor === Error && e.message.length < 120); if (!known) console.error(e);
      return out({ error: known ? e.message : 'Something went wrong. Try again.' }, e.status || (known ? 400 : 500));
    }
  }

  /* ---------- who is asking ---------- */
  async session(token) {
    if (!token) return {}; const h = await hash(token), s = this.one('SELECT * FROM sessions WHERE h = ? AND exp > ?', h, Date.now()); if (!s) return {};
    const member = this.one('SELECT member FROM accounts WHERE sub = ?', s.sub)?.member, m = member && this.S?.members.find(m => m.id === member);
    return { h, sub: s.sub, info: JSON.parse(s.info), member: m && !m.gone ? m.id : null, gone: !!m?.gone };
  }
  // Signed out on every device: the name is free again. Jobs, money and days stay with the name.
  release(sub, id) {
    this.db.exec('INSERT OR IGNORE INTO past VALUES (?, ?)', sub, id); this.db.exec('DELETE FROM accounts WHERE sub = ?', sub); this.db.exec('DELETE FROM subs WHERE member = ?', id);
    const S = structuredClone(this.S); Object.assign(S.members.find(m => m.id === id), { ready: false, joined: true }); this.store(S); this.bump();
  }
  drop(id) { this.db.exec('DELETE FROM sessions WHERE sub IN (SELECT sub FROM accounts WHERE member = ?)', id); this.db.exec('DELETE FROM accounts WHERE member = ?', id); this.db.exec('DELETE FROM subs WHERE member = ?', id); }
  bump() { this.rev++; this.kv('rev', this.rev); }
  isSetup = async code => await hash(code) === this.env.SETUP_HASH;
  async setup(a) {
    if (this.kv('open') || !await this.isSetup(String(a.code || ''))) throw new Stop(403, 'This setup link was already used');
    if (a.seed) { const p = a.seed.people; if (typeof a.seed.name !== 'string' || !Array.isArray(p) || p.length < 2 || p.length > 30 || p.filter(x => x.admin).length !== 1 || !p.every(x => typeof x.name === 'string' && typeof x.room === 'string' && (x.rent === undefined || Number.isInteger(x.rent)))) throw new Stop(400, 'Check the people list'); this.store(newState(a.seed)); }
    if (a.gid) { const g = String(a.gid).trim(); if (!/^\d+-[a-z0-9]+\.apps\.googleusercontent\.com$/.test(g)) throw new Stop(400, 'That is not a Google Client ID. It ends with .apps.googleusercontent.com'); this.kv('gid', g); }
  }
  // Picking who you are. The admin goes straight in with the setup link, everyone else waits for the admin's yes.
  async claim(me, a) {
    if (me.member || me.gone) throw new Stop(400, 'You already picked who you are'); const boss = this.canBoss(me); if (!boss && !this.kv('open')) throw new Stop(403, 'The admin is still setting up the apartment');
    const m = this.free(a.id, me.sub, boss); act(this.S, m.id, 'welcome', { free: a.free }, Date.now()); // checks the days, changes nothing yet
    // Someone who was this person before, with the same Google account, does not have to ask again.
    if (boss || this.one('SELECT 1 FROM past WHERE sub = ? AND member = ?', me.sub, m.id)) return this.moveIn({ sub: me.sub, email: me.info.email, picture: me.info.picture }, m.id, a.free, boss);
    const g = this.one('SELECT * FROM guests WHERE sub = ?', me.sub); if (g && (g.noes >= 3 || g.asks >= 12)) throw new Stop(429, 'You asked too many times. Talk to the admin.');
    if (!g?.member && this.one('SELECT count(*) n FROM guests WHERE member IS NOT NULL').n >= 25) throw new Stop(429, 'Too many people are waiting. Talk to the admin.');
    this.db.exec('INSERT OR REPLACE INTO guests VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', me.sub, me.info.email, me.info.name, me.info.picture, m.id, JSON.stringify(a.free ?? null), Date.now(), (g?.asks || 0) + 1, g?.noes || 0); this.bump();
    const admin = this.S.members.find(m => m.admin && !m.gone); this.ctx.waitUntil(this.push(admin.id, { title: `Let ${m.name} in?`, body: `Signed in as ${me.info.email}`, go: 'today', tag: 'guest' }));
  }
  // The admin's place can only be taken by the owner's Google account or the setup link, and only while it is empty.
  canBoss(me) { return !!me.info.boss && !this.S?.members.find(m => m.admin && !m.gone)?.ready; }
  free(id, sub, boss) {
    const m = this.S.members.find(m => m.id === id && !m.gone); if (!m || !!boss !== !!m.admin) throw new Stop(400, 'You cannot pick this person');
    if (m.ready || this.one('SELECT 1 FROM accounts WHERE member = ? OR sub = ?', m.id, sub)) throw new Stop(400, 'Someone already picked this person'); return m;
  }
  // From here a person belongs to one Google account, for good.
  async moveIn(g, id, free, boss) {
    const pic = await this.googlePic(g.picture); // nothing below waits, so two people can never get the same name
    const m = this.free(id, g.sub, boss), now = Date.now(), S = act(this.S, m.id, 'welcome', { free }, now), x = S.members.find(x => x.id === m.id); x.seen = now;
    if (pic && !x.pic) x.pic = this.keep(pic, m.id);
    this.db.exec('INSERT INTO accounts VALUES (?, ?, ?)', g.sub, m.id, g.email); this.db.exec('DELETE FROM guests WHERE sub = ?', g.sub); this.db.exec('UPDATE guests SET member = NULL WHERE member = ?', m.id);
    if (boss) { this.kv('open', 1); this.ctx.waitUntil(this.ctx.storage.setAlarm(now + 1000)); }
    this.store(S); this.bump(); this.mark(m.id);
  }
  async googlePic(url) { // their Google profile picture, copied here
    if (!url) return null; try { const r = await fetch(url.replace(/=s\d+-c$/, '=s256-c'), { signal: AbortSignal.timeout(5000) }), b = await r.arrayBuffer(); return r.ok && b.byteLength < 900000 && this.kind(b) ? b : null; } catch { return null; }
  }

  /* ---------- what they get back ---------- */
  payload(me, again) {
    const now = Date.now(), base = { now, email: me.info?.email };
    if (me.member) { this.tick(now); const adm = this.S.members.find(m => m.id === me.member).admin;
      return { ...base, st: 'in', me: me.member, v: this.rev, S: viewOf(this.S, me.member), vapid: this.kv('vapid') && JSON.parse(this.kv('vapid')).pub, accts: adm ? Object.fromEntries(this.db.exec('SELECT member, email FROM accounts').toArray().map(r => [r.member, r.email])) : undefined, guests: adm ? this.db.exec('SELECT sub id, email, name, member, at FROM guests WHERE member IS NOT NULL ORDER BY at').toArray() : undefined }; }
    if (!me.sub) return { ...base, st: this.kv('open') ? 'out' : 'new', gid: !!this.kv('gid'), seeded: !!this.S };
    if (me.gone) return { ...base, st: 'gone' };
    const boss = this.canBoss(me), g = this.one('SELECT member, noes FROM guests WHERE sub = ?', me.sub); if (!boss && !this.kv('open')) return { ...base, st: 'new' };
    // Only first names here: this person is not in the apartment yet.
    const S = { members: this.S.members.filter(m => !m.gone && (!boss || m.admin)).map(({ id, name, color, ready }) => ({ id, name, color, ready })), settings: { tz: this.S.settings.tz } };
    if (g?.member) return { ...base, st: 'wait', S, as: g.member }; if (g?.noes && !again) return g.noes < 3 ? { ...base, st: 'no', S } : { ...base, st: 'no' };
    return { ...base, st: 'pick', S };
  }
  act(me, type, a) {
    if (type === 'welcome') throw new Stop(400, 'Unknown action'); a = a && typeof a === 'object' ? a : {};
    if (a.photo !== undefined && a.photo !== null) { // only photos this person took, or could already see
      if (!PHOTO.test(a.photo) || !(this.one('SELECT by FROM photos WHERE id = ?', a.photo)?.by === me.member || this.sees(me, a.photo))) throw new Stop(400, 'Add the photo again'); }
    const S = act(this.S, me.member, type, a, Date.now()); this.store(S);
    if (type === 'removeMember') { this.db.exec('DELETE FROM subs WHERE member = ?', a.id);}
  }

  /* ---------- photos ---------- */
  sees(me, id) { return (this.S.log || []).some(x => x.photo === id) || JSON.stringify(viewOf(this.S, me.member)).includes(`"${id}"`); }
  kind(b) { const x = new Uint8Array(b); return x[0] === 0xff && x[1] === 0xd8 ? 'image/jpeg' : x[0] === 0x89 && x[1] === 0x50 ? 'image/png' : x[0] === 0x52 && x[8] === 0x57 && x[9] === 0x45 ? 'image/webp' : null; }
  keep(b, by) { const id = 'p' + [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join(''); this.db.exec('INSERT INTO photos VALUES (?, ?, ?, ?)', id, by, Date.now(), b); return id; }
  async addPhoto(me, req) {
    if (!me.member) throw new Stop(401, 'Sign in first'); if (+req.headers.get('content-length') > 1500000) throw new Stop(413, 'That photo is too big');
    const b = await req.arrayBuffer(); if (b.byteLength > 1500000) throw new Stop(413, 'That photo is too big'); if (this.kind(b) !== 'image/jpeg') throw new Stop(400, 'That is not a photo');
    if (this.one('SELECT count(*) n FROM photos WHERE by = ? AND at > ?', me.member, Date.now() - DAY).n >= 80) throw new Stop(429, 'Too many photos today'); return this.keep(b, me.member);
  }
  photo(me, id) {
    const p = me.member && PHOTO.test(id) && this.one('SELECT by, data FROM photos WHERE id = ?', id); if (!p || (p.by !== me.member && !this.sees(me, id))) throw new Stop(404, 'Not found');
    return new Response(p.data, { headers: { 'content-type': this.kind(p.data), 'cache-control': 'private, max-age=31536000, immutable', 'x-content-type-options': 'nosniff', 'content-security-policy': "default-src 'none'" } });
  }

  /* ---------- phone alerts ---------- */
  async alarm() { // every 5 minutes: moves the clock on and sends what is new
    try { this.tick(); await this.alerts(); this.tidy(); } catch (e) { console.error(e); }
    await this.ctx.storage.setAlarm((Math.floor(Date.now() / 300000) + 1) * 300000 + 500);
  }
  due(id, now) { return notices(this.S, id, now).filter(x => x.at > now - (x.nag ? 1 : x.title.startsWith('Tomorrow') ? 4 : 12) * 3600000); }
  mark(id) { const now = Date.now(); for (const x of this.due(id, now)) this.db.exec('INSERT OR IGNORE INTO sent VALUES (?, ?, ?)', id, x.id, now); }
  async alerts() {
    if (!this.kv('open')) return; const now = Date.now(), jobs = [];
    for (const { member } of this.db.exec('SELECT DISTINCT member FROM subs').toArray()) {
      const m = this.S.members.find(m => m.id === member); if (!m || m.gone) continue;
      const L = this.due(member, now).filter(x => !this.one('SELECT 1 FROM sent WHERE member = ? AND id = ?', member, x.id)); this.mark(member);
      for (const x of L.slice(0, 4).reverse()) jobs.push(this.push(member, { title: x.title, body: x.body, go: x.go, tag: x.id })); if (L.length > 4) jobs.push(this.push(member, { title: `${L.length - 4} more in Dera`, body: 'Open the app to see them', go: 'today', tag: 'more' }));
    }
    await Promise.all(jobs);
  }
  async push(member, msg) {
    let keys = this.kv('vapid'); if (!keys) return; keys = JSON.parse(keys);
    await Promise.all(this.db.exec('SELECT endpoint, sub FROM subs WHERE member = ?', member).toArray().map(async r => { try { const s = await send(keys, JSON.parse(r.sub), msg, this.env.CONTACT || 'https://www.nanoliteglobal.com/apartment11061/'); if (s < 300) this.kv('ok:' + member, Date.now()); else this.kv('bad:' + member, Date.now()); if (s === 404 || s === 410) this.db.exec('DELETE FROM subs WHERE endpoint = ?', r.endpoint); else if (s >= 400) console.warn('push', new URL(r.endpoint).host, s); } catch (e) { console.warn('push', e.message); } }));
  }
  tidy() { // once a day: old alerts, dead logins, and photos nothing points to any more
    const now = Date.now(); if (now - (this.kv('tidy') || 0) < DAY) return; this.kv('tidy', now);
    this.db.exec('DELETE FROM sent WHERE at < ?', now - 6 * DAY); this.db.exec('DELETE FROM sessions WHERE exp < ?', now);
    const used = JSON.stringify(this.S); for (const { id } of this.db.exec('SELECT id FROM photos WHERE at < ?', now - DAY).toArray()) if (!used.includes(id)) this.db.exec('DELETE FROM photos WHERE id = ?', id);
  }
}
