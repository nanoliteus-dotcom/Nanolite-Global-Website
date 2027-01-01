// Runs the real server on this computer: node --test test/live.test.mjs (needs `wrangler dev` on 8787, see README)
import test from 'node:test'; import assert from 'node:assert/strict'; import { serve, token, GID } from './fake-google.mjs';
const O = 'http://localhost:8787', A = O + '/apartment11061/api/', CODE = 'test-setup-code';
const SEED = { name: 'Test house', people: [{ name: 'Ana', room: 'A', admin: true }, { name: 'Ben', room: 'A' }, { name: 'Cy', room: 'B', rent: 70000 }, { name: 'Dev', room: 'B', rent: 80000 }] };
class Phone { jar = {};
  async go(path, body, o = {}) { const r = await fetch(A + path, { method: body === undefined ? 'GET' : 'POST', headers: { cookie: Object.entries(this.jar).map(x => x.join('=')).join('; '), ...(body === undefined ? {} : { origin: O, 'content-type': o.raw ? 'image/jpeg' : 'application/json' }), ...o.headers }, body: body === undefined ? undefined : o.raw ? body : JSON.stringify(body) });
    for (const c of r.headers.getSetCookie()) { const [k, v] = c.split(';')[0].split(/=(.*)/s); if (v) this.jar[k] = v; else delete this.jar[k]; } this.status = r.status; this.last = r; const t = await r.arrayBuffer(); try { return this.d = JSON.parse(Buffer.from(t).toString()); } catch { return this.d = Buffer.from(t); } }
  async login(n, code, over = {}) { const { url } = await this.go('login', { code }), q = new URL(url).searchParams; assert.equal(q.get('client_id'), GID); assert.equal(q.get('redirect_uri'), O + '/apartment11061/'); return this.go('session', { state: q.get('state'), id_token: await token({ sub: 'g-' + n, email: n + '@gmail.com', name: n, nonce: q.get('nonce'), ...over }) }); }
  act(type, a = {}) { return this.go('act', { type, a }); } }
const jpg = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(3000, 7)]);
test('the whole apartment, end to end', async () => {
  const g = await serve(9111); try {
  const ana = new Phone(), ben = new Phone(), cy = new Phone(), dev = new Phone(), spy = new Phone();
  // setup
  assert.equal((await spy.go('state')).st, 'new'); await spy.go('setup', { code: 'wrong', seed: SEED }); assert.equal(spy.status, 403);
  assert.equal((await ana.go('setup', { code: CODE, seed: SEED })).seeded, true); await ana.go('setup', { code: CODE, gid: 'nope' }); assert.equal(ana.status, 400); assert.equal((await ana.go('setup', { code: CODE, gid: GID })).gid, true);
  // tokens that must not work
  for (const bad of [{ aud: 'other' }, { iss: 'https://evil.com' }, { exp: 1 }, { nonce: 'x' }, { email_verified: false }]) { await spy.login('spy', CODE, bad); assert.equal(spy.status, 400, JSON.stringify(bad)); }
  assert.ok(!spy.jar.dera);
  const early = new Phone(); assert.equal((await early.login('early')).st, 'new'); assert.equal(early.d.S, undefined);
  // the owner's Google account needs no link, but only while there is no admin
  const own = new Phone(); await own.login('owner'); assert.equal(own.d.st, 'pick'); assert.deepEqual(own.d.S.members.map(m => m.name), ['Ana']);
  // admin
  assert.equal((await ana.login('ana', CODE)).st, 'pick'); assert.deepEqual(ana.d.S.members.map(m => m.name), ['Ana']); assert.equal((await ana.go('claim', { id: 'm1', free: null })).st, 'in'); assert.equal(ana.d.S.members[0].admin, true); await own.go('claim', { id: 'm1', free: null }); assert.equal(own.status, 400);
  await spy.go('setup', { code: CODE, gid: GID }); assert.equal(spy.status, 403);
  // roommates: name, days, then the admin's yes
  assert.equal((await ben.login('ben')).st, 'pick'); assert.ok(ben.d.S.members.every(m => !('rent' in m) && !('room' in m))); assert.equal(ben.d.S.members.length, 4);
  await ben.go('claim', { id: 'm1', free: null }); assert.equal(ben.status, 400); await ben.go('claim', { id: 'm2', free: { 1: ['00:00', '00:00'] } }); assert.match(ben.d.error, /at least 3/);
  assert.equal((await ben.go('claim', { id: 'm3', free: null })).st, 'wait'); assert.equal((await ben.go('cancel', {})).st, 'pick'); assert.equal((await ben.go('claim', { id: 'm2', free: null })).st, 'wait');
  await ben.act('seen'); assert.equal(ben.status, 401); await ben.go('guest', { id: 'g-ben', member: 'm2', yes: true }); assert.equal(ben.status, 401);
  await ana.go('state'); assert.deepEqual(ana.d.guests.map(x => [x.member, x.email]), [['m2', 'ben@gmail.com']]); await ana.go('guest', { id: 'g-ben', member: 'm3', yes: true }); assert.equal(ana.status, 400);
  await ana.go('guest', { id: 'g-ben', member: 'm2', yes: true }); assert.equal(ana.d.guests.length, 0); assert.equal((await ben.go('state')).me, 'm2'); assert.equal(ben.d.guests, undefined); assert.equal(ben.d.accts, undefined);
  // a second device with the same account goes straight in; the name is only free once every device is signed out
  const ben2 = new Phone(); assert.equal((await ben2.login('ben')).me, 'm2'); await ben.go('logout', {}); assert.equal((await ben2.go('state')).st, 'in'); await ben2.go('logout', {});
  const other = new Phone(); await other.login('other'); assert.equal(other.d.S.members.find(m => m.id === 'm2').ready, false); assert.equal((await ana.go('state')).accts.m2, undefined);
  await ben.login('ben'); assert.equal(ben.d.st, 'pick'); assert.equal((await ben.go('claim', { id: 'm2', free: null })).st, 'in'); await other.go('claim', { id: 'm2', free: null }); assert.equal(other.status, 400);
  // the admin can change device or account, and nobody else can take that place
  await ana.go('logout', {}); await other.go('claim', { id: 'm1', free: null }); assert.equal(other.status, 400); assert.equal((await other.go('state')).d?.S, undefined); await ana.login('ana2', CODE); assert.deepEqual(ana.d.S.members.map(m => m.name), ['Ana']); assert.equal((await ana.go('claim', { id: 'm1', free: null })).st, 'in'); assert.equal((await ben.go('state')).st, 'in');
  await spy.login('spy', CODE); assert.equal(spy.d.st, 'pick'); await spy.go('claim', { id: 'm1', free: null }); assert.equal(spy.status, 400); spy.jar = {};
  // two people want the same name at once
  await cy.login('cy'); await spy.login('spy'); await cy.go('claim', { id: 'm3', free: null }); await spy.go('claim', { id: 'm3', free: null });
  await Promise.all([ana.go('guest', { id: 'g-cy', member: 'm3', yes: true }), new Phone().go('state')]); assert.equal((await cy.go('state')).st, 'in'); assert.equal((await spy.go('state')).st, 'pick'); assert.equal(spy.d.S.members.find(m => m.id === 'm3').ready, true);
  await spy.go('claim', { id: 'm3', free: null }); assert.equal(spy.status, 400); await spy.go('claim', { id: 'm4', free: null }); await ana.go('guest', { id: 'g-spy' }); assert.equal((await spy.go('state')).st, 'no');
  await dev.login('dev'); await dev.go('claim', { id: 'm4', free: null }); await ana.go('guest', { id: 'g-dev', member: 'm4', yes: true }); assert.equal((await dev.go('state')).me, 'm4');
  // rent and money stay private on the wire
  assert.deepEqual([...new Set(dev.d.S.members.filter(m => 'rent' in m).map(m => m.id))], ['m4']); assert.ok(!JSON.stringify(dev.d).includes('70000')); assert.equal((await ana.go('state')).S.members[2].rent, 70000);
  await ben.act('settle', { from: 'm2', to: 'm3', cents: 777 }); assert.equal((await ana.go('state')).S.pays.length, 0); assert.equal((await cy.go('state')).S.pays.length, 1);
  await ben.go('state'); const rc = (await ben.go('photo', jpg, { raw: true })).id; await ben.act('expense', { desc: 'Milk', cents: 400, paidBy: 'm2', split: { m3: 400 }, photo: rc }); assert.equal(ben.status, 200);
  for (const [p, want] of [[ben, 200], [cy, 200], [ana, 404], [dev, 404], [spy, 404], [new Phone(), 404]]) { await p.go('photo/' + rc); assert.equal(p.status, want); }
  await dev.act('mess', { who: 'm2', note: 'x', photo: rc }); assert.equal(dev.status, 400); await ben.go('photo', Buffer.from('<svg onload=alert(1)>'), { raw: true }); assert.equal(ben.status, 400);
  // only the admin, only from this site
  for (const [t, a] of [['rent', { member: 'm2', cents: 1 }], ['away', { member: 'm3', on: true }], ['welcome', { free: null }], ['jobOn', { id: 'j1', on: false }], ['job', { id: 'j1', name: 'x', from: '00:00', to: '12:00', mins: 10, days: [1] }], ['delJob', { id: 'j1' }], ['shuffle', {}], ['split', { date: '2026-12-29' }], ['assign', { id: (await ana.go('state')).S.tasks[0].id, to: 'm3' }], ['can', { member: 'm2', job: 'j1', on: false }], ['load', { member: 'm2', light: true }], ['settings', { name: 'x', fine: 1 }], ['nope', {}], ['constructor', {}]]) { await ben.act(t, a); assert.equal(ben.status, 400, t); } await ben.go('unlink', { member: 'm3' }); assert.equal(ben.status, 403);
  await ben.go('act', { type: 'seen', a: {} }, { headers: { origin: 'https://evil.com' } }); assert.equal(ben.status, 403);
  // a mess, by anyone: fined at once
  const ph = (await dev.go('photo', jpg, { raw: true })).id; await dev.act('mess', { who: 'm2', note: 'Plates', photo: ph }); assert.equal(dev.status, 200); assert.equal((await cy.go('state')).S.fines.length, 1); await cy.go('photo/' + ph); assert.equal(cy.status, 200);
  // many at once: nothing is lost
  await Promise.all(Array.from({ length: 30 }, (_, i) => [ana, ben, cy, dev][i % 4].go('act', { type: 'chip', a: { cents: 100 + i } }))); assert.equal((await ana.go('state')).S.fund.length, 30);
  const v = ana.d.v; await ana.go('state?v=' + v); assert.equal(ana.status, 204);
  // away, leaving, resetting a login, signing out
  await ana.act('away', { member: 'm4', on: true, until: null }); assert.ok(ana.d.S.tasks.every(t => t.who !== 'm4' || t.st !== 'todo'));
  await ana.go('unlink', { member: 'm3' }); assert.equal((await cy.go('state')).st, 'out'); assert.equal((await cy.login('cy')).st, 'pick'); await ana.act('removeMember', { id: 'm4' }); assert.equal((await dev.go('state')).st, 'gone'); await dev.act('seen'); assert.equal(dev.status, 401);
  { const L = (await ana.go('phones', { test: true })).phones; assert.ok(L.length > 1 && L.every(p => p.id && p.n === 0)); assert.ok(L.some(p => p.joined)); await ben.go('phones', {}); assert.equal(ben.status, 403); }
  assert.deepEqual((await ben.go('log', {})).log, []); assert.equal(ben.status, 200); assert.equal((await ben.go('state')).S.log, undefined);
  await ben.go('push', { sub: { endpoint: 'http://169.254.169.254/x', keys: {} } }); assert.equal(ben.status, 400); await ben.go('logout', {}); assert.equal((await ben.go('state')).st, 'out');
  assert.equal((await fetch(O + '/')).status, 200); assert.equal((await fetch(O + '/nothing-here')).status, 404); assert.match(await (await fetch(O + '/apartment11061/')).text(), /<title>Dera/);
  } finally { g.close(); }
});
