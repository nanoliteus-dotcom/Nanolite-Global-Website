// Live storage: everything is on the server. The screens use this exactly like the trial's store.
const API = '/apartment11061/api/';
const call = async (path, body, raw) => {
  let r; try { r = await fetch(API + path, body === undefined ? {} : { method: 'POST', headers: { 'content-type': raw ? 'image/jpeg' : 'application/json' }, body: raw ? body : JSON.stringify(body) }); } catch { throw new Error('No internet. Try again.'); }
  if (r.status === 204) return null; const d = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(d.error || 'Something went wrong. Try again.'), { status: r.status }); return d;
};
const Store = { S: null, me: null, st: 'load', skew: 0, v: -1, mine: {}, accts: {}, guests: [], now: () => Date.now() + Store.skew,
  take(d) { if (!d) return false; Store.st = d.st; Store.skew = d.now - Date.now(); Store.email = d.email; Store.gid = d.gid; Store.seeded = d.seeded; if (d.S) Store.S = d.S; Store.me = d.me || null; Store.as = d.as; Store.v = d.v ?? -1; Store.accts = d.accts || {}; Store.guests = d.guests || []; Store.vapid = d.vapid || Store.vapid; return true; },
  async refresh() { const v = Store.v, d = await call('state' + (Store.st === 'in' ? '?v=' + v : '')); return Store.v === v && Store.take(d); },
  async do(type, a) { Store.take(type === 'welcome' ? await call('claim', { id: Store.me || hi?.id, free: a.free }) : await call('act', { type, a })); },
  async addPhoto(url) { const b = await (await fetch(url)).blob(), { id } = await call('photo', b, true); Store.mine[id] = url; return id; },
  photo: id => id ? Store.mine[id] || API + 'photo/' + id : '',
  log: async () => (await call('log', {})).log,
  tick() {}, save() {},
};
