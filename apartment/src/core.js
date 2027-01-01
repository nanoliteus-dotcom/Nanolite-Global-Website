// Dera rules engine. No browser or server code in here, so the same file runs in both.
const MIN = 60000, HOUR = 60 * MIN, DAY = 24 * HOUR;
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
const need = (ok, msg) => { if (!ok) throw new Error(msg); };
const pad = n => String(n).padStart(2, '0');
const mins = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };

/* ---------- time in the apartment's own time zone ---------- */
const fmtCache = {};
function parts(ms, tz) {
  const f = fmtCache[tz] ||= new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const o = {}; for (const p of f.formatToParts(ms)) o[p.type] = +p.value; return o;
}
const dateOf = (ms, tz) => { const p = parts(ms, tz); return `${p.year}-${pad(p.month)}-${pad(p.day)}`; };
const addDays = (d, n) => { const t = new Date(d + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
const addMonths = (d, n) => { const m = +d.slice(5, 7) - 1 + n, y = +d.slice(0, 4) + Math.floor(m / 12); return `${y}-${pad(((m % 12) + 12) % 12 + 1)}${d.slice(7)}`; };
const weekday = d => new Date(d + 'T12:00:00Z').getUTCDay();
function at(date, minute, tz) {
  const want = Date.parse(date + 'T00:00:00Z') + minute * MIN;
  let t = want;
  for (let i = 0; i < 2; i++) { const p = parts(t, tz); t += want - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second); }
  return t;
}

/* ---------- starting data ---------- */
const JOBS = [
  // name, what it means, icon, weekdays / day of the month / 'alt' for every other day / 'alt2' for the days between, opens, deadline, minutes, on, extras
  ['Trash', 'Take the trash and recycling out, put in fresh bags', 'trash-2', 'alt', '00:00', '12:00', 15, true, { first: true }],
  ['Morning dishes', 'Sink and drying rack empty for the day', 'utensils', 'alt2', '00:00', '12:00', 20, true, { maybe: true }],
  ['Morning setup', 'Living room and kitchen in order, nothing lying around', 'sun', [0,1,2,3,4,5,6], '00:00', '12:00', 30, true],
  ['Sweeping', 'Living room, kitchen and hallway floors', 'brush', [0,1,2,3,4,5,6], '00:00', '23:59', 30, true],
  ['Mopping', 'Living room, kitchen and hallway floors', 'droplets', 'alt', '00:00', '23:59', 30, true],
  ['Main bathroom', 'Toilet, sink, shower, mirror and floor', 'shower-head', 1, '00:00', '23:59', 45, true, { twice: true }],
  ['Groceries', 'Buy what is low before cooking. Already stocked? Photo that.', 'shopping-cart', [0,1,2,3,4,5,6], '00:00', '23:59', 45, true, { near: '12:00' }],
  ['Cooking', 'Cook dinner for the apartment', 'cooking-pot', [0,1,2,3,4,5,6], '00:00', '23:59', 60, true, { near: '15:00', cook: true }],
  ['Night dishes', 'No dishes left in the sink at bedtime', 'moon-star', [0,1,2,3,4,5,6], '20:00', '23:59', 20, true],
  ['Stove and oven', 'Degrease the stove and oven, inside and out', 'flame', 8, '00:00', '23:59', 40, true, { two: 1 }],
  ['Microwave', 'Wipe the inside, plate, door and buttons', 'microwave', 22, '00:00', '23:59', 20, true, { two: 1 }],
  ['Fridge clean-out', 'Throw out old food, wipe every shelf', 'refrigerator', 8, '00:00', '23:59', 40, true, { two: 0 }],
  ['Sofa', 'Vacuum under the cushions, wipe off stains', 'sofa', 22, '00:00', '23:59', 30, true, { two: 0 }],
];
const RULES = ['Wash your dishes after eating', 'Clean up after yourself', 'Clear shared areas before you sleep', 'Shoes on the rack or in the cabinet', 'Coats on the hanger, not on chairs', 'Put things back in their place', 'After bedtime, your mess is yours'];

// Who lives there is passed in, never written in this file. seed: { name, start: 'YYYY-MM-DD', people: [{ name, room, admin, rent, light, noOut, noBuy, can: [job icons] }] }
function newState(seed) {
  const jobs = JOBS.map(([name, detail, icon, days, from, to, m, on, more], i) => ({ ...more, id: 'j' + (i + 1), name, detail, icon, days: Array.isArray(days) ? days : [], monthly: +days > 0 ? days : 0, alt: days === 'alt' ? 1 : days === 'alt2' ? 2 : 0, from, to, mins: m, on }));
  for (const j of jobs) if (seed.week?.[j.icon]) { j.alt = 0; j.days = seed.week[j.icon]; } // other weekdays than the usual ones
  if (seed.deep) for (const j of jobs) if (j.monthly) { j.start = seed.deep; if (!j.twice) for (let d = seed.start || seed.deep; d < seed.deep; d = addDays(d, 1)) if (runsOn({ ...j, start: null }, d)) j.once = addDays(seed.deep, 3); }
  return {
    v: 7,
    settings: { name: seed.name, address: '', tz: 'America/New_York', fine: 2000, messTo: 'reporter', bedtime: '23:00', outDays: [6], rev: 3, ...(seed.start ? { start: seed.start } : {}) },
    members: seed.people.map((p, i) => ({ id: 'm' + (i + 1), name: p.name, room: p.room, admin: !!p.admin, color: i, free: null, away: p.away ? { until: p.away } : null, ready: false, rent: p.rent || 0, ...(p.light ? { light: true } : {}), ...(p.noOut ? { noOut: true } : {}), ...(p.noBuy ? { noBuy: true } : {}), ...(p.can ? { can: jobs.filter(j => p.can.includes(j.icon)).map(j => j.id) } : {}) })),
    jobs, tasks: [], handoffs: [], fines: [], messes: [], chances: [], rents: [], rentPays: [], outings: [], fund: [], exps: [], pays: [],
  };
}
const fineShares = (S, id, cents) => share(cents, Object.fromEntries((() => { const all = S.members.filter(m => !m.gone && m.id !== id), here = all.filter(m => !m.away); return (here.length ? here : all).map(m => [m.id, 1]); })()));
const dayNo = d => Math.round(Date.parse(d + 'T00:00:00Z') / DAY);
// j.start: not before this day. j.once: one extra day, for a turn that fell before the start.
const runsOn = (j, date) => j.start && date < j.start ? false : j.once === date ? true : j.alt ? dayNo(date) % 2 === j.alt - 1 : j.monthly ? (+date.slice(8) === j.monthly || (j.twice && +date.slice(8) === j.monthly + 14)) && (j.two == null || +date.slice(5, 7) % 2 === j.two) : j.days.includes(weekday(date));

// The next date a job comes round.
function nextRun(j, from) { for (let i = 0; i < 70; i++) { const d = addDays(from, i); if (runsOn(j, d)) return d; } return null; }

/* ---------- who is free ---------- */
// m.free is null (home any time) or { weekday: [from, to] } for the days a person can do jobs. 17:00 to 09:00 means out from 9 to 5 and home before and after, 00:00 to 00:00 is the whole day.
const MIN_DAYS = 3, MAX_WEEK = 6; // everyone gives at least 3 days, and gets at least one day off in any 7
const ALLDAY = ['00:00', '00:00'];
function homeSpans(m, date) {
  if (!m.free) return [[0, 1440]]; const h = m.free[weekday(date)]; if (!h) return []; const a = mins(h[0]), b = mins(h[1]);
  if (a === b) return [[0, 1440]]; if (a < b) return [[a, b]];
  return [[0, b], [a, 1440]].filter(x => x[1] > x[0]); // out in the middle of the day: home before and after
}
// Longest unbroken stretch at home (in minutes) inside a window on a date.
const freeStretch = (m, date, from, to) => Math.max(0, ...homeSpans(m, date).map(([a, b]) => Math.min(b, to) - Math.max(a, from)));
const jobDay = (m, date) => !m.free || !!m.free[weekday(date)];
// Turns the older "work hours and days off" answers into days and times at home.
function toFree(work, off = []) {
  if (!work && !off.length) return null; const out = {};
  for (let d = 0; d < 7; d++) if (!off.includes(d)) out[d] = work?.days.includes(d) ? [work.to, work.from] : ALLDAY;
  return out;
}
const isAway = (m, date) => !!m.away && (!m.away.until || date < m.away.until);

// A job can be done any time it is open. This is when it makes sense: used to match people's hours and to time the reminder.
const nudgeAt = j => Math.max(mins(j.near || j.from), Math.min(420, mins(j.to) - j.mins));
const canDo = (m, job) => !m.can || m.can.includes(job.id);
function eligible(S, job, date, now) {
  const tz = S.settings.tz; let from = nudgeAt(job); const to = mins(job.to);
  if (date === dateOf(now, tz)) { const p = parts(now, tz); from = Math.max(from, p.hour * 60 + p.minute); }
  return S.members.filter(m => !m.gone && !isAway(m, date) && jobDay(m, date) && canDo(m, job) && freeStretch(m, date, from, to) >= job.mins);
}
// Random, but fair. Work is counted in minutes, so cooking weighs more than trash, and it is evened out over two weeks.
const SPAN = 14;
const effort = (S, t) => t.mins || S.jobs.find(j => j.id === t.jobId)?.mins || 30;
function loadOf(S, m, date) {
  const from = addDays(date, -SPAN); let sum = 0;
  for (const t of S.tasks) if (t.who === m.id && t.date > from && t.date <= date) sum += effort(S, t);
  // Someone who just moved in or came back is not made to catch up on what they missed.
  const here = m.since ? Math.min(SPAN, Math.max(3, dayNo(date) - dayNo(m.since) + 1)) : SPAN;
  const span = Math.min(SPAN, Math.max(1, dayNo(date) - Math.min(dayNo(date), ...S.tasks.map(t => dayNo(t.date))) + 1));
  return sum * Math.max(1, span / Math.min(here, span));
}
const job = (S, t) => S.jobs.find(j => j.id === t.jobId);
function rank(S, job, date, now, rnd) { // everyone who could do this job, best choice first
  const from = addDays(date, -SPAN);
  return eligible(S, job, date, now).map(m => {
    let score = (!m.light ? loadOf(S, m, date) : lately(S, m.id, date) ? 900 : -400) + rnd() * 25; // light people take about one job a week, the rest is shared by everyone else
    // Days off are staggered, and people who can only do a few jobs or days get theirs before the others are used up.
    score += lately(S, m.id, date) * 15; if (m.can && !m.light) score -= 60 * (S.jobs.length - m.can.length) / S.jobs.length * 2; if (m.free) score -= (7 - Object.keys(m.free).length) * 20;
    for (const t of S.tasks) if (t.who === m.id && t.jobId === job.id && t.date <= date) {
      // Once-a-month jobs go round the whole apartment before anyone gets a second turn.
      if (job.monthly) score += 1000; else if (t.date > from) score += t.date === addDays(date, -1) ? 40 : 10;
    }
    return [score, m.id];
  }).sort((a, b) => a[0] - b[0]).map(x => x[1]);
}
// People free most of the week get one job a day. With fewer days, the same share of work lands on those days: up to 3 jobs.
const perDay = m => { const n = m.free ? Object.keys(m.free).length : 7; return n >= 6 || m.light ? 1 : Math.min(3, Math.ceil(6 / n)); };
const MAX_DAY = 135; // minutes, for someone with few days
const maxWeek = m => m.light ? 2 : MAX_WEEK, // a lighter load is one job at a time, twice a week at most
  member = (S, id) => S.members.find(m => m.id === id);
const jobsOn = (S, id, date, not) => S.tasks.filter(x => x !== not && x.who === id && x.date === date);
// How many of the 6 days before this one a person already worked.
const lately = (S, id, date) => { const from = addDays(date, -7); return new Set(S.tasks.filter(t => t.who === id && !t.double && t.date > from && t.date < date).map(t => t.date)).size; };
// How much work a week holds, and how many turns there are to do it.
function weekOf(S, date) {
  const here = S.members.filter(m => !m.gone && !isAway(m, date));
  return { workers: here.filter(m => !m.light), turns: here.reduce((n, m) => n + Math.min(maxWeek(m), (m.free ? Object.keys(m.free).length : 7) * perDay(m)), 0),
    weekly: S.jobs.filter(j => j.on && !j.gone && !j.maybe).reduce((n, j) => n + (j.alt ? 3.5 : j.monthly ? (j.two != null ? .12 : j.twice ? .5 : .25) : j.days.length), 0) };
}
// In a busy apartment everyone who is free all week gets a fixed day off, spread out so two people are not off together.
function restDay(S, id, date) {
  const w = weekOf(S, date); if (w.weekly <= w.turns) return false;
  const full = w.workers.filter(m => !m.free || Object.keys(m.free).length === 7), i = full.findIndex(m => m.id === id);
  return i >= 0 && dayNo(date) % 7 === Math.floor(i * 7 / full.length);
}
// Fill one job. If everyone suited to a job is taken, someone swaps to another job that day to make it fit.
function place(S, t, date, now, rnd, swap, seen = new Set(), lightOnly = false) {
  const job = S.jobs.find(j => j.id === t.jobId), list = rank(S, job, date, now, rnd).filter(id => !restDay(S, id, date) && lately(S, id, date) < maxWeek(member(S, id)) && (!lightOnly || (member(S, id).light && !lately(S, id, date))));
  const main = id => jobsOn(S, id, date, t).filter(x => !x.double), fits = id => { const L = main(id); return L.length < perDay(member(S, id)) && (!L.length || L.reduce((n, x) => n + effort(S, x), effort(S, t)) <= MAX_DAY); };
  const free = list.find(id => fits(id) && !seen.has(id)); if (free) { t.who = free; return true; }
  if (swap) for (const id of list) {
    const u = main(id)[0]; if (!u || seen.has(id) || perDay(member(S, id)) > 1 || u.st !== 'todo' || u.pay || u.set || u.monthly || jobsOn(S, id, date).some(x => x.double) || S.handoffs.some(h => h.taskId === u.id && h.st === 'open')) continue;
    seen.add(id); if (place(S, u, date, now, rnd, swap, seen)) { t.who = id; return true; }
  }
  return false;
}
// A second job for someone already on duty that day. Kept rare: at most once a week each, and never more than cooking plus the bathroom.
const MAX_TOGETHER = 105;
// Two jobs in a day should be one heavy and one light, and the turn for two goes round everyone before it comes back.
const HEAVY = 40, heavy = (S, t) => effort(S, t) >= HEAVY;
const lastTwo = (S, id, not) => S.tasks.reduce((d, t) => t !== not && t.double && t.who === id && t.date > d ? t.date : d, '');
const twoOrder = (S, t, date, rnd) => (a, b) => { const k = id => { const L = jobsOn(S, id, date, t); return [L.length, heavy(S, t) && L.some(x => heavy(S, x)) ? 1 : 0, lastTwo(S, id, t)]; }, x = k(a), y = k(b); return x[0] - y[0] || x[1] - y[1] || (x[2] < y[2] ? -1 : x[2] > y[2] ? 1 : 0); };
// Nothing that has to be done is ever left without a name on it, as long as one person is in the apartment.
function force(S, t, date, now, rnd) {
  const j = S.jobs.find(j => j.id === t.jobId), able = rank(S, j, date, now, rnd), any = S.members.filter(m => !m.gone && !isAway(m, date) && canDo(m, j)).map(m => m.id);
  const pick = [able.filter(id => !member(S, id).light), any.filter(id => !member(S, id).light), any].find(L => L.length); if (!pick) return false;
  t.who = [...pick].sort(twoOrder(S, t, date, rnd))[0]; if (jobsOn(S, t.who, date, t).length) t.double = true; return true;
}
function placeSecond(S, t, date, now, rnd, must, often = 1) {
  const job = S.jobs.find(j => j.id === t.jobId), from = addDays(date, -7), on = id => S.tasks.filter(x => x !== t && x.who === id && x.date === date);
  const extra = id => S.tasks.filter(x => x.double && x.who === id && x.date > from && x.date < date).length;
  const ok = rank(S, job, date, now, rnd).filter(id => { const L = on(id); return !member(S, id).light && !restDay(S, id, date) && L.length && L.length < 3 && !L.some(x => x.double || (x.monthly && !must)) && L.length <= perDay(member(S, id)) && (must || (extra(id) < often && L.reduce((n, x) => n + effort(S, x), effort(S, t)) <= (L.length > 1 ? MAX_DAY : MAX_TOGETHER))); });
  const id = ok.sort(twoOrder(S, t, date, rnd))[0]; if (!id) return false;
  t.who = id; t.double = true; return true;
}
// Everyday jobs are musts: they are filled first and never skipped.
const daily = j => !j.alt && !j.monthly && j.days.length === 7;
// Jobs with set weekdays happen on those days too, they do not slide to the next one.
const fixed = j => !j.alt && !j.monthly && j.days.length > 0;
function fill(S, date, now, rnd) {
  if (S.settings.start && date < S.settings.start) return; // the first day jobs are given out
  const tz = S.settings.tz, tomorrow = date > dateOf(now, tz);
  const todo = S.jobs.filter(j => j.on && !j.gone && (runsOn(j, date) || j.carry) && !j.skip?.includes(date) && !S.tasks.some(t => t.jobId === j.id && (t.date === date || t.orig === date))
    && at(date, mins(j.to), tz) - now >= Math.max(60, j.mins) * MIN);
  const fresh = !S.tasks.some(t => t.date === date);
  // Turns left in a week once everyday jobs are covered. Other jobs only use those, so cooking and dishes never go short.
  const { turns, weekly, workers } = weekOf(S, date), spare = turns - (turns < 42 ? 1 : 0) - 7 * S.jobs.filter(j => j.on && !j.gone && daily(j)).length, week = addDays(date, -7);
  // When there are more jobs than turns, second jobs are shared out evenly instead of piling up.
  const often = Math.max(1, Math.ceil((weekly - turns) / Math.max(1, workers.length) + .4));
  const extras = (from = week) => S.tasks.filter(t => t.who && !t.double && t.date > from && t.date <= date && !daily(S.jobs.find(j => j.id === t.jobId))).length;
  // Someone came back or freed up: give them a job for tomorrow that nobody had.
  for (const t of S.tasks) if (t.date === date && t.st === 'todo' && !t.who) place(S, t, date, now, rnd, tomorrow) || placeSecond(S, t, date, now, rnd, true) || force(S, t, date, now, rnd);
    for (const j of todo.map(j => [j.monthly ? -1 : daily(j) ? 0 : j.first ? .5 : j.maybe ? 2 : 1, -j.mins + rnd() * 10, j]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2])) {
    const must = fixed(j), t = { id: uid(), date, jobId: j.id, name: j.name, detail: j.detail, icon: j.icon, mins: j.mins, monthly: j.monthly || 0, who: null, start: at(date, mins(j.from), tz), due: at(date, mins(j.to), tz), st: 'todo' };
    S.tasks.push(t);
    // Anything that is not a must only takes a whole turn when the week has turns to spare.
    const room = must || j.monthly || (extras() < Math.max(0, spare) && extras(addDays(date, -1)) < 1);
    let ok = room ? place(S, t, date, now, rnd, tomorrow || fresh) : place(S, t, date, now, rnd, false, new Set(), true);
    if (!must) j.wait ||= date;
    // Everyday jobs get done whatever happens: a second job for someone on duty, and only then someone's day off.
    if (!ok && must) ok = placeSecond(S, t, date, now, rnd, true) || force(S, t, date, now, rnd);
    // A second job is the last resort: only for a must, for trash, or for mopping and the bathroom once they have already waited a day.
    const rare = j.maybe && !S.tasks.some(x => x !== t && x.jobId === j.id && x.date > week); // morning dishes: at least once a week
    if (!ok && !j.monthly && (!j.maybe || rare) && (rare || must || j.first || date > j.wait)) ok = placeSecond(S, t, date, now, rnd, must, often + (date >= addDays(j.wait || date, 2) ? 1 : 0));
    // A once-a-month job waits up to a week for someone who has not had it yet, instead of going to the same person twice.
    if (ok && j.monthly) {
      const had = id => S.tasks.filter(x => x !== t && x.jobId === j.id && x.who === id).length, least = Math.min(...S.members.filter(m => !m.gone && !isAway(m, date) && canDo(m, j)).map(m => had(m.id)));
      if (had(t.who) > least && date < addDays(j.wait, 7)) ok = false;
    }
    if (ok) { delete j.carry; delete j.wait; continue; }
    if (must) continue; // everyone is away
    S.tasks.pop(); if (j.maybe) delete j.wait; else j.carry = true; // tries again the next day
  }
  if (todo.length) trade(S, date, now, rnd);
}
// Nobody carries two heavy jobs while someone else that day has only a light one: they trade.
const loose = (S, t) => t.st === 'todo' && t.who && !t.pay && !t.moved && !t.set && !S.handoffs.some(h => h.taskId === t.id && h.st === 'open');
function trade(S, date, now, rnd) {
  const day = S.tasks.filter(t => t.date === date), of = id => day.filter(t => t.who === id), able = t => rank(S, S.jobs.find(j => j.id === t.jobId), date, now, rnd);
  for (const h of day) {
    if (!heavy(S, h) || !loose(S, h) || !of(h.who).some(x => x !== h && heavy(S, x))) continue; const to = able(h);
    const u = day.find(u => !heavy(S, u) && u.who !== h.who && loose(S, u) && !member(S, u.who).light && !of(u.who).some(x => heavy(S, x)) && to.includes(u.who) && able(u).includes(h.who)); if (!u) continue;
    [h.who, u.who] = [u.who, h.who]; const d = h.double; if (u.double) h.double = true; else delete h.double; if (d) u.double = true; else delete u.double;
  }
}
// Ends a job with no fine: 'off' is waived by the admin, 'away' means the person was not home.
function excuse(S, t, as, now) {
  const f = S.fines.find(f => f.id === t.fineId); if (f?.st === 'on') f.st = 'waived'; for (const c of S.chances) if (c.taskId === t.id && c.st === 'open') { c.st = 'expired'; c.end = now; }
  delete t.fineId; delete t.dispute; delete t.closed; delete t.pay; Object.assign(t, { st: as, mark: now });
}
// Nobody who is away keeps a job. Today's goes to someone else if at least 2 hours are left, otherwise it is only marked as away.
function clearAway(S, m, now, rnd) {
  const today = dateOf(now, S.settings.tz); let any = false;
  for (const t of S.tasks) if (t.who === m.id) {
    if (t.st === 'missed' && t.date === today && !t.fineId) excuse(S, t, 'away', now);
    else if (t.st === 'todo' && (t.date < today || (isAway(m, t.date) && t.due - now < 2 * HOUR))) excuse(S, t, 'away', now);
    else if (t.st === 'todo' && isAway(m, t.date)) any = true;
  }
  if (any) for (const d of [...new Set(S.tasks.filter(t => t.who === m.id && t.st === 'todo' && isAway(m, t.date)).map(t => t.date))]) release(S, m.id, d, now, rnd, false, d);
}
// Hand a person's upcoming jobs to others when they leave, go away or change hours.
function release(S, id, fromDate, now, rnd, onlyIfBusy, toDate) {
  const today = dateOf(now, S.settings.tz);
  for (const t of [...S.tasks]) {
    if (t.who !== id || t.st !== 'todo' || t.date < fromDate || (toDate && t.date > toDate)) continue;
    const job = S.jobs.find(j => j.id === t.jobId);
    if (onlyIfBusy && eligible(S, job, t.date, now).some(m => m.id === id)) continue;
    t.who = null; delete t.pay; delete t.moved; delete t.set;
    delete t.double; if (!place(S, t, t.date, now, rnd, t.date > today) && !placeSecond(S, t, t.date, now, rnd, fixed(job)) && !(fixed(job) && force(S, t, t.date, now, rnd)) && !fixed(job)) { S.tasks = S.tasks.filter(x => x !== t); job.carry = true; }
  }
}

/* ---------- bills that repeat ---------- */
// A separate group and a separate balance. A bill with a fixed amount adds itself on its day. One that changes waits for the amount.
const billGroup = S => S.members.filter(m => m.bills && !m.gone).map(m => m.id);
function postBill(S, b, date, cents, now) {
  const group = billGroup(S), who = b.who.filter(id => group.includes(id)); if (!group.includes(b.payer) || !who.some(id => id !== b.payer)) return false;
  S.exps.push({ id: 'b' + b.id + date, at: Math.min(now, at(date, 540, S.settings.tz)), made: now, by: b.payer, desc: b.name, cents, paidBy: b.payer, split: share(cents, Object.fromEntries(who.map(id => [id, 1]))), mode: 'equal', photo: null, bill: true, rep: b.id }); return true;
}
function runBills(S, today, now) {
  for (const b of S.bills) for (let i = 0; i < 24 && b.next <= today; i++) { if (b.cents) postBill(S, b, b.next, b.cents, now); else (b.wait ||= []).push(b.next); b.last = b.next; b.next = addMonths(b.next, b.every); }
}

/* ---------- the clock: call before reading or changing anything ---------- */
function tick(S, now, rnd = Math.random) {
  const tz = S.settings.tz, today = dateOf(now, tz);
  for (const k of ['bills', 'swaps', 'shop', 'meals', 'log']) S[k] ||= []; // added after the first version
  if (S.settings.rev !== 3) { // once: setup is an everyday job, sweeping and mopping are Tuesday, Thursday and Saturday, and the first day moved up by one
    S.settings.rev = 3; if (S.settings.start === '2027-01-01') S.settings.start = '2026-12-31';
    for (const j of S.jobs) { const d = { sun: [0, 1, 2, 3, 4, 5, 6], brush: [2, 4, 6], droplets: [2, 4, 6] }[j.icon]; if (d) { j.alt = 0; j.days = d; delete j.carry; delete j.wait; } }
    for (const m of S.members) if (m.admin && !m.can) m.can = S.jobs.filter(j => !j.gone && j.icon !== 'shower-head').map(j => j.id); // the admin does not do the main bathroom
  }
  if (!S.settings.awayFix) { // once: jobs missed while someone was marked away are not theirs to answer for
    S.settings.awayFix = 1; for (const t of S.tasks) { const m = t.st === 'missed' && t.date < today && member(S, t.who); if (m && (m.away || (m.since && m.since >= t.date))) excuse(S, t, 'away', now); }
  }
  S.shop = S.shop.filter(x => x.date >= addDays(today, -1)); S.meals = S.meals.filter(x => x.id >= addDays(today, -1)); runBills(S, today, now);
  for (const w of S.swaps) if (w.st === 'open' && [w.mine, w.theirs].some(id => S.tasks.find(t => t.id === id)?.st !== 'todo')) w.st = 'expired';
  S.swaps = S.swaps.filter(w => w.at > now - 60 * DAY);
  for (const m of S.members) if (m.away?.until && today >= m.away.until) { m.away = null; m.since = today; }
  const month = today.slice(0, 7);
  const nextMonth = addDays(month + '-28', 5).slice(0, 7);
  for (const m of S.members) if (m.rent > 0) m.rentFrom ||= +today.slice(8) > +RENT_LAST ? nextMonth : month; // starting late in a month? Rent begins on the next 1st
  for (const m of S.members) if (!m.gone && m.rent > 0 && month >= m.rentFrom && !S.rents.some(x => x.who === m.id && x.month === month)) S.rents.push({ who: m.id, month, cents: m.rent, made: today });
  const boss = S.members.find(m => m.admin && !m.gone);
  for (const x of S.rents) {
    x.made ||= today; const last = `${x.month}-${RENT_LAST}`; // a rent first set after the 10th is not fined that month
    if (x.fined || today <= last || x.made > last || x.who === boss?.id || !rentLeft(S, x)) continue;
    const f = { id: uid(), rent: x.month, name: 'Late rent', icon: 'rent', who: x.who, cents: S.settings.fine, at: at(addDays(last, 1), 0, tz), by: null, photo: null, st: 'on', shares: { [boss.id]: S.settings.fine } };
    S.fines.push(f); x.fined = f.id;
  }
  for (let i = 0; i < 7; i++) { const d = addDays(today, i); if (S.settings.outDays.includes(weekday(d)) && !S.outings.some(o => o.id === d)) S.outings.push({ id: d, going: {}, ideas: [] }); }
  S.outings = S.outings.filter(o => o.id > addDays(today, -60) && (o.id < today || planOf(o) || S.settings.outDays.includes(weekday(o.id))));
  for (const t of S.tasks) if (t.st === 'todo' && now > t.due) t.st = t.who ? 'missed' : 'open'; // not done, but no fine until someone reports it
  // A request closes when the job gets done or after 2 days. Someone leaving can complete the vote.
  for (const c of S.chances) if (c.st === 'open') { const t = S.tasks.find(t => t.id === c.taskId); if (!t || t.st === 'done' || now > c.at + 2 * DAY) { c.st = 'expired'; c.end = now; } else grantChance(S, c, now); }
  for (const h of S.handoffs) if (h.st === 'open' && S.tasks.find(t => t.id === h.taskId)?.st !== 'todo') h.st = 'expired';
  // A job someone is not allowed to have any more goes to somebody else.
  for (const t of S.tasks) if (t.st === 'todo' && t.who && t.date >= today && !t.set && !t.pay) { const m = member(S, t.who), j = S.jobs.find(j => j.id === t.jobId); if (m && j && !canDo(m, j)) { t.who = null; delete t.double; } }
  fill(S, today, now, rnd); fill(S, addDays(today, 1), now, rnd);
  for (const m of S.members) if (m.away && !m.gone) clearAway(S, m, now, rnd);
  // After 60 days a job moves to the log, which keeps everything for good and is only loaded when someone opens the history.
  const old = addDays(today, -60), stays = t => t.date >= old || S.jobs.some(j => j.id === t.jobId && j.monthly);
  for (const t of S.tasks) if (!stays(t) && t.st !== 'todo') { const f = S.fines.find(f => f.id === t.fineId); S.log.push({ id: t.id, date: t.date, name: t.name, icon: t.icon, who: t.who, st: t.st, due: t.due, ...(t.photo && { photo: t.photo }), ...(t.doneAt && { doneAt: t.doneAt }), ...(t.late && { late: true }), ...(f && { fine: f.st === 'on' ? f.cents : 0 }) }); }
  S.tasks = S.tasks.filter(stays);
}

// From bedtime until 6 AM the night cleanup is over: whoever makes a mess owns it.
const isNight = (S, ms) => { const p = parts(ms, S.settings.tz), n = p.hour * 60 + p.minute, b = mins(S.settings.bedtime); return b >= 360 ? n >= b || n < 360 : n >= b && n < 360; };

/* ---------- outings and the shared fund ---------- */
const fundOf = S => S.fund.reduce((s, x) => s + (x.wait ? 0 : x.cents), 0);
// The start time, on the hour, when most people have two free hours.
function bestTime(S, date) {
  let best = { n: -1 };
  for (const h of [19, 18, 20, 17, 16, 15, 14, 13, 12, 21]) { const n = S.members.filter(m => !m.gone && !m.noOut && !isAway(m, date) && freeStretch(m, date, h * 60, h * 60 + 120) >= 120).length; if (n > best.n) best = { h, n }; }
  return best;
}
// The suggestion with the most votes is the plan. A tie goes to the one suggested first.
const topIdea = o => [...(o.ideas || [])].sort((a, b) => b.votes.length - a.votes.length)[0];
const dayOf = o => topIdea(o)?.day || o.id; // people can suggest another date than the usual one
// Tonight's dinner page. With `make`, starts one when nobody has yet.
function mealOf(S, now, make) { const id = dateOf(now, S.settings.tz); let o = S.meals.find(x => x.id === id); if (!o) { o = { id, ideas: [], going: {} }; if (make) S.meals.push(o); } return o; }
const planOf = o => topIdea(o)?.text || '', payOf = o => topIdea(o)?.pay || 'split';

/* ---------- everything a person can do ---------- */
const REPORT_WINDOW = 2 * DAY, LATE_WINDOW = DAY;
const canFinish = (t, me, now) => t.who === me && !t.fineId && !t.closed && now >= t.start && (t.st === 'todo' || (t.st === 'missed' && now < t.due + LATE_WINDOW));
// A missed job, or one marked done that is not really done.
const canReport = (t, me, now) => !!t.who && t.who !== me && now < t.due + REPORT_WINDOW && ((t.st === 'missed' && !t.fineId) || (t.st === 'done' && !t.dispute && !t.judged));
// The fine is shared equally between everyone else.
function addFine(S, t, by, photo, now) {
  const f = { id: uid(), taskId: t.id, name: t.name, icon: t.icon, who: t.who, cents: S.settings.fine, at: now, by, photo, st: 'on', shares: fineShares(S, t.who, S.settings.fine) };
  S.fines.push(f); t.fineId = f.id;
}
// A reported mess: the fine is shared equally by everyone except the person who left it.
// Another chance: one per job, for a job that is due today, missed or fined in the last 2 days.
// Dinner is different: no second chance, and from 8 PM whoever cooks instead gets the money.
const isCook = (S, t) => S.jobs.find(j => j.id === t.jobId)?.cook === true, COOK_FROM = 1200;
const canCook = (S, t, me, now) => !!t && isCook(S, t) && !!t.who && t.who !== me && ['todo', 'missed'].includes(t.st) && now >= (t.more ? t.due : at(t.date, COOK_FROM, S.settings.tz)) && now < t.due + LATE_WINDOW;
// Both jobs still open, not paid for, and each person is allowed to do the other's job.
// The admin can move the deadline of an open or missed job, up to the end of tomorrow. A job finished late can be counted as on time.
const canExtend = (t, now) => !!t.who && now >= t.start && now < t.due + 3 * DAY && (['todo', 'missed'].includes(t.st) || (t.st === 'done' && !!t.late && !t.dispute));
const canMark = (t, now) => !!t.who && now >= t.start && ['todo', 'missed'].includes(t.st);
const canSwap = (S, x, y, me, now) => { if (!x || !y || x.who !== me || !y.who || y.who === me) return false; const ok = (t, id) => { const m = member(S, id), j = S.jobs.find(j => j.id === t.jobId); return m && j && !m.gone && !isAway(m, t.date) && canDo(m, j); }; return [x, y].every(t => t.st === 'todo' && now < t.due && !t.pay && !t.chance) && ok(x, y.who) && ok(y, me); };
const canAsk = (S, t, me, now) => !!t && !isCook(S, t) && t.who === me && !t.chance && ['todo', 'missed'].includes(t.st) && now >= t.start && now < t.due + REPORT_WINDOW && !S.chances.some(c => c.taskId === t.id);
// Three yeses are enough, even if someone says no. People with a lighter load are not asked.
const YES = 3, yesNeed = (S, c, now) => Math.min(YES, voters(S, c, now).length);
const voters = (S, c, now) => S.members.filter(m => !m.gone && m.ready !== false && !m.light && m.id !== c.by && (c.yes.includes(m.id) || !isAway(m, dateOf(now, S.settings.tz)))).map(m => m.id);
function messFine(S, x, now) {
  const f = { id: uid(), mess: x.id, name: x.note, icon: 'spill', who: x.who, cents: S.settings.fine, at: now, by: x.by, photo: x.photo, st: 'on', shares: fineShares(S, x.who, S.settings.fine) };
  S.fines.push(f); x.st = 'fined'; x.fineId = f.id;
}
function notDone(S, t, by, photo, now) {
  if (t.expId) find(S.exps, t.expId).del = true;
  t.st = now > t.due ? 'missed' : 'todo'; for (const k of ['photo', 'doneAt', 'expId', 'late', 'dispute']) delete t[k];
  if (t.st === 'missed') addFine(S, t, by, photo, now);
}

function settleHandoff(S, h) {
  if (!h.accepted || !h.approved) return;
  const t = S.tasks.find(x => x.id === h.taskId); need(t.st === 'todo', 'That deadline has passed');
  h.st = 'ok'; t.who = h.to; t.pay = { from: h.from, cents: h.cents };
}
const isCents = n => Number.isInteger(n) && n > 0 && n < 1e8;
const text = (s, max, msg) => { s = String(s ?? '').trim().slice(0, max); need(s, msg); return s; };
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/, DATE = /^\d{4}-\d\d-\d\d$/;
const days = d => { need(Array.isArray(d) && d.length && d.every(x => Number.isInteger(x) && x >= 0 && x < 7), 'Pick at least one day'); return [...new Set(d)].sort(); };

function grantChance(S, c, now) {
  if (!c.yes.length || c.yes.length < yesNeed(S, c, now)) return;
  const t = find(S.tasks, c.taskId), tz = S.settings.tz, f = S.fines.find(f => f.id === t.fineId);
  c.st = 'yes'; c.end = now; if (f) { f.st = 'waived'; f.chance = true; }
  delete t.fineId; delete t.dispute; t.chance = true; t.st = 'todo'; t.due = Math.max(t.due, at(addDays(dateOf(now, tz), 1), 1439, tz));
}
// Money records are never erased. Deleting marks them, and every change is written down with who did it.
const inExp = (e, id) => e.paidBy === id || e.by === id || (id in e.split);
const inPay = (p, id) => p.from === id || p.to === id;
const note = (x, me, k, now, who, was) => (x.log ||= []).push({ k, by: me.id, at: now, who: [...new Set(who)], ...was });
const people = e => [e.by, e.paidBy, ...Object.keys(e.split)];
const ACTIONS = {
  finish(S, me, a, now) {
    const t = find(S.tasks, a.id); need(canFinish(t, me.id, now), now < t.start ? 'This job has not opened yet' : 'You can no longer finish this job');
    need(a.photo, 'A photo is required');
    t.late = t.st === 'missed'; t.st = 'done'; t.photo = a.photo; t.doneAt = now;
    if (t.pay) { t.expId = uid(); S.exps.push({ id: t.expId, at: now, by: me.id, desc: 'Covered ' + t.name.toLowerCase(), cents: t.pay.cents, paidBy: me.id, split: { [t.pay.from]: t.pay.cents }, mode: 'full', sys: true }); }
  },
  cooked(S, me, a, now) { // someone else made dinner: the whole fine is theirs
    const t = find(S.tasks, a.id); need(canCook(S, t, me.id, now), 'You can do this from 8 PM, if dinner is not cooked yet'); need(a.photo, 'A photo is required'); joined(person(S, t.who, true));
    if (!t.fineId) addFine(S, t, me.id, a.photo, now); const f = find(S.fines, t.fineId); if (f.st === 'on') Object.assign(f, { shares: { [me.id]: f.cents }, by: me.id, photo: a.photo, cook: me.id }); delete f.auto;
    for (const h of S.handoffs) if (h.taskId === t.id && h.st === 'open') h.st = 'no';
    for (const k of ['fineId', 'pay', 'dispute', 'double']) delete t[k]; if (jobsOn(S, me.id, t.date, t).length) t.double = true; Object.assign(t, { who: me.id, st: 'done', photo: a.photo, doneAt: now, late: false });
  },
  report(S, me, a, now) {
    const t = find(S.tasks, a.id); need(canReport(t, me.id, now), 'This job cannot be reported'); joined(person(S, t.who, true)); const photo = a.photo || null; // a photo is optional
    if (t.st === 'missed') addFine(S, t, me.id, photo, now);
    else if (me.admin) notDone(S, t, me.id, photo, now);
    else t.dispute = { by: me.id, at: now, photo };
  },
  judge(S, me, a, now) { // admin compares the two photos
    admin(me); const t = find(S.tasks, a.id); need(t.dispute, 'Already decided');
    if (a.fine) notDone(S, t, t.dispute.by, t.dispute.photo, now); else { delete t.dispute; t.judged = true; }
  },
  // Once-a-month jobs can be moved by whoever has them, up to a week past the first date.
  move(S, me, a, now) {
    const t = find(S.tasks, a.id), tz = S.settings.tz, orig = t.orig || t.date; need(t.monthly && t.who === me.id && t.st === 'todo', 'Only once-a-month jobs can be moved');
    need(DATE.test(a.date) && a.date > dateOf(now, tz) && a.date <= addDays(orig, 7), 'You can move it up to a week');
    const j = find(S.jobs, t.jobId); need(jobDay(me, a.date) && freeStretch(me, a.date, mins(j.from), mins(j.to)) >= t.mins && !isAway(me, a.date), 'You are not home long enough that day');
    need(!S.tasks.some(x => x !== t && x.who === me.id && x.date === a.date && !x.double), 'You already have a job that day');
    for (const h of S.handoffs) if (h.taskId === t.id && h.st === 'open') h.st = 'no';
    Object.assign(t, { orig, moved: true, date: a.date, start: at(a.date, mins(j.from), tz), due: at(a.date, mins(j.to), tz) });
  },
  handoff(S, me, a, now) {
    const t = find(S.tasks, a.id); need(t.who === me.id && t.st === 'todo' && now < t.due, 'You can only hand off your own open job');
    need(!t.pay, 'You took this job for payment, so you cannot pass it on');
    need(!S.handoffs.some(h => h.taskId === t.id && h.st === 'open'), 'You already asked someone');
    const to = person(S, a.to); need(to.id !== me.id && !isAway(to, t.date), 'Pick someone who is home'); need(canDo(to, find(S.jobs, t.jobId)), `${to.name} does not do this job`);
    S.handoffs.push({ id: uid(), taskId: t.id, from: me.id, to: to.id, cents: S.settings.fine, accepted: false, approved: me.admin, st: 'open', at: now });
  },
  // Two people trade jobs, for free. The other person only has to say yes.
  swap(S, me, a, now) {
    const x = find(S.tasks, a.mine), y = find(S.tasks, a.theirs); need(canSwap(S, x, y, me.id, now), 'These two jobs cannot be swapped');
    need(!S.swaps.some(w => w.st === 'open' && w.mine === x.id), 'You already asked someone'); need(!S.handoffs.some(h => h.taskId === x.id && h.st === 'open'), 'You already asked someone');
    S.swaps.push({ id: uid(), mine: x.id, theirs: y.id, from: me.id, to: y.who, st: 'open', at: now });
  },
  swapAnswer(S, me, a, now) {
    const w = find(S.swaps, a.id); need(w.st === 'open' && w.to === me.id, 'This request is closed'); w.end = now; if (!a.yes) { w.st = 'no'; return; }
    const x = find(S.tasks, w.mine), y = find(S.tasks, w.theirs); need(x.who === w.from && canSwap(S, x, y, w.from, now) && y.who === me.id, 'These jobs have changed');
    give(S, x, w.to); give(S, y, w.from); for (const [t, o] of [[x, y], [y, x]]) { t.set = true; if (jobsOn(S, t.who, t.date, t).length) t.double = true; else delete t.double; }
    w.st = 'yes'; for (const o of S.swaps) if (o !== w && o.st === 'open' && [o.mine, o.theirs].some(k => k === x.id || k === y.id)) o.st = 'expired';
  },
  swapCancel(S, me, a) { const w = find(S.swaps, a.id); need(w.st === 'open' && w.from === me.id, 'This request is closed'); w.st = 'no'; },
  // Bills: only for the people the admin picked.
  billPeople(S, me, a) { admin(me); need(Array.isArray(a.list) && a.list.length !== 1, 'Pick at least 2 people'); const L = a.list.map(id => person(S, id).id); for (const m of S.members) if (L.includes(m.id)) m.bills = true; else delete m.bills; },
  bill(S, me, a, now) {
    const G = billGroup(S); need(me.bills, 'You are not in the bills group'); const who = [...new Set(Array.isArray(a.who) ? a.who : [])]; need(who.every(id => G.includes(id)) && G.includes(a.payer), 'Only people in the bills group'); need(who.some(id => id !== a.payer), 'Include someone besides the payer');
    need(!a.cents || isCents(a.cents), 'Enter an amount'); need(Number.isInteger(a.day) && a.day >= 1 && a.day <= 28, 'Pick a day from 1 to 28'); need([1, 2, 3, 6, 12].includes(a.every), 'Pick how often');
    const rec = { name: text(a.name, 40, 'Name the bill'), cents: a.cents || 0, day: a.day, every: a.every, payer: a.payer, who }, today = dateOf(now, S.settings.tz), old = a.id && find(S.bills, a.id);
    let next = today.slice(0, 8) + pad(a.day); if (next < today) next = addMonths(next, 1); if (old) { if (old.day === a.day && old.every === a.every) next = old.next; else if (old.last && next.slice(0, 7) <= old.last.slice(0, 7)) next = addMonths(next, 1); }
    if (old) { Object.assign(old, rec, { next }); if (rec.cents) delete old.wait; } else S.bills.push({ id: uid(), ...rec, next, by: me.id });
  },
  delBill(S, me, a) { need(me.bills, 'You are not in the bills group'); find(S.bills, a.id); S.bills = S.bills.filter(b => b.id !== a.id); },
  billAmount(S, me, a, now) { const b = find(S.bills, a.id); need(me.bills, 'You are not in the bills group'); need(b.wait?.length, 'Already added'); need(isCents(a.cents), 'Enter an amount'); need(postBill(S, b, b.wait[0], a.cents, now), 'Check who shares this bill'); b.wait.shift(); if (!b.wait.length) delete b.wait; },
  // Shopping list: a clean page every day.
  shopAdd(S, me, a, now) { const date = dateOf(now, S.settings.tz), L = S.shop.filter(x => x.date === date); need(L.length < 60, 'The list is full'); const t = text(a.text, 40, 'What do we need?'); need(!L.some(x => !x.done && x.text.toLowerCase() === t.toLowerCase()), 'Already on the list'); S.shop.push({ id: uid(), text: t, by: me.id, at: now, date }); },
  shopDone(S, me, a, now) { const x = find(S.shop, a.id); if (x.done) delete x.done; else x.done = { by: me.id, at: now }; },
  shopDel(S, me, a) { const x = find(S.shop, a.id); need(x.by === me.id || me.admin, 'Only who added it can remove it'); S.shop = S.shop.filter(y => y !== x); },
  shopAgain(S, me, a, now) { const date = dateOf(now, S.settings.tz); for (const x of S.shop.filter(x => x.date < date && !x.done)) if (!S.shop.some(y => y.date === date && y.text.toLowerCase() === x.text.toLowerCase())) { x.date = date; } },
  // Tonight's dinner: suggest, vote, and say if you are eating.
  mealAdd(S, me, a, now) { const o = mealOf(S, now, true), t = text(a.text, 40, 'What should we eat?'); need(o.ideas.length < 3, 'Three ideas is the limit. Vote for one.'); need(!o.ideas.some(i => i.text.toLowerCase() === t.toLowerCase()), 'Someone already suggested that'); for (const i of o.ideas) i.votes = i.votes.filter(v => v !== me.id); o.ideas.push({ id: uid(), by: me.id, text: t, votes: [me.id] }); o.going[me.id] = true; },
  mealVote(S, me, a, now) { const o = mealOf(S, now, true), i = find(o.ideas, a.idea), had = i.votes.includes(me.id); for (const x of o.ideas) x.votes = x.votes.filter(v => v !== me.id); if (!had) { i.votes.push(me.id); o.going[me.id] = true; } },
  mealDel(S, me, a, now) { const o = mealOf(S, now, true), i = find(o.ideas, a.idea); need(i.by === me.id || me.admin, 'Not your idea'); o.ideas = o.ideas.filter(x => x !== i); },
  mealIn(S, me, a, now) { mealOf(S, now, true).going[me.id] = !!a.yes; },
  askChance(S, me, a, now) {
    const t = find(S.tasks, a.id); need(canAsk(S, t, me.id, now), 'You can only ask once, within 2 days'); const c = { id: uid(), taskId: t.id, by: me.id, note: String(a.note || '').trim().slice(0, 80), at: now, yes: [], st: 'open' };
    need(voters(S, c, now).length, 'Nobody else is home to approve'); S.chances.push(c);
  },
  voteChance(S, me, a, now) {
    const c = find(S.chances, a.id); need(c.st === 'open', 'Already decided'); need(voters(S, c, now).includes(me.id), 'You cannot vote on this'); need(!c.yes.includes(me.id), 'You already said yes');
    if (a.yes) { c.nos = (c.nos || []).filter(x => x !== me.id); c.yes.push(me.id); (c.when ||= {})[me.id] = now; return grantChance(S, c, now); }
    need(!c.nos?.includes(me.id), 'You already said no'); (c.nos ||= []).push(me.id);
    if (voters(S, c, now).filter(id => !c.nos.includes(id)).length < yesNeed(S, c, now)) { c.st = 'no'; c.end = now; } // three yeses are out of reach
  },
  cancelHandoff(S, me, a) { const h = openHandoff(S, a.id); need(h.from === me.id, 'Not your request'); h.st = 'no'; },
  answer(S, me, a) { const h = openHandoff(S, a.id); need(h.to === me.id, 'Not your request'); if (a.yes) { h.accepted = true; settleHandoff(S, h); } else h.st = 'no'; },
  approve(S, me, a) { admin(me); const h = openHandoff(S, a.id); if (a.yes) { h.approved = true; settleHandoff(S, h); } else h.st = 'no'; },
  waive(S, me, a, now) { admin(me); const f = find(S.fines, a.id); need(f.st === 'on', 'Already waived'); f.st = 'waived'; f.forgiven = now; for (const c of S.chances) if (c.st === 'open' && S.tasks.find(t => t.id === c.taskId)?.fineId === f.id) { c.st = 'expired'; c.end = now; } },
  expense(S, me, a, now) {
    const desc = text(a.desc, 60, 'Add a description'); need(isCents(a.cents), 'Enter an amount'); person(S, a.paidBy, true);
    const today = dateOf(now, S.settings.tz), day = a.date || today; need(DATE.test(day) && day <= today && day > addDays(today, -366), 'Pick a date that is not in the future');
    const split = {}; let sum = 0;
    for (const [k, v] of Object.entries(a.split || {})) { person(S, k, true); need(Number.isInteger(v) && v >= 0, 'Shares must be amounts'); if (v) split[k] = v; sum += v; }
    need(sum === a.cents, 'The shares do not add up to the total'); need(Object.keys(split).some(k => k !== a.paidBy), 'Include someone besides the payer');
    const rec = { desc, cents: a.cents, paidBy: a.paidBy, split, mode: String(a.mode || 'equal').slice(0, 10), photo: a.photo || null };
    if (a.id) { const e = find(S.exps, a.id); need(inExp(e, me.id) && !e.sys && !e.del, 'Only people in this expense can change it'); const before = people(e), was = { cents: e.cents, desc: e.desc }; Object.assign(e, rec, { editedAt: now }); note(e, me, 'edit', now, [...before, ...people(e)], was); if (dateOf(e.at, S.settings.tz) !== day) e.at = day === today ? now : at(day, 720, S.settings.tz); }
    else { if (a.bill) { const G = billGroup(S); need([me.id, a.paidBy, ...Object.keys(split)].every(id => G.includes(id)), 'Only people in the bills group'); rec.bill = true; } S.exps.push({ id: uid(), at: day === today ? now : at(day, 720, S.settings.tz), made: now, by: me.id, ...rec }); }
  },
  delExpense(S, me, a, now) { const e = find(S.exps, a.id); need(inExp(e, me.id) && !e.sys && !e.del, 'Only people in this expense can delete it'); e.del = true; note(e, me, 'del', now, people(e)); },
  backExpense(S, me, a, now) { const e = find(S.exps, a.id); need(inExp(e, me.id) && !e.sys && e.del, 'This expense is not deleted'); delete e.del; note(e, me, 'back', now, people(e)); },
  settle(S, me, a, now) {
    need(isCents(a.cents), 'Enter an amount'); person(S, a.from, true); person(S, a.to, true);
    need(a.from !== a.to && [a.from, a.to].includes(me.id), 'You can only record your own payments');
    S.pays.push({ id: uid(), at: now, by: me.id, from: a.from, to: a.to, cents: a.cents, ...(a.bill && person(S, a.from, true).bills && person(S, a.to, true).bills ? { bill: true } : {}) });
  },
  editPay(S, me, a, now) { const p = find(S.pays, a.id); need(inPay(p, me.id) && !p.del, 'This is not your payment'); need(isCents(a.cents), 'Enter an amount'); const was = { cents: p.cents }; p.cents = a.cents; note(p, me, 'edit', now, [p.from, p.to], was); },
  delPay(S, me, a, now) { const p = find(S.pays, a.id); need(inPay(p, me.id) && !p.del, 'This is not your payment'); p.del = true; note(p, me, 'del', now, [p.from, p.to]); },
  backPay(S, me, a, now) { const p = find(S.pays, a.id); need(inPay(p, me.id) && p.del, 'This payment is not deleted'); delete p.del; note(p, me, 'back', now, [p.from, p.to]); },
  hours(S, me, a, now, rnd) {
    const m = person(S, a.member || me.id); need(m.id === me.id || me.admin, 'Only the admin can change other people');
    if (a.free) {
      const f = {}; for (const [d, h] of Object.entries(a.free)) { need(/^[0-6]$/.test(d) && Array.isArray(h) && TIME.test(h[0]) && TIME.test(h[1]), 'Check the times'); f[d] = [h[0], h[1]]; }
      need(Object.keys(f).length >= MIN_DAYS, `Pick at least ${MIN_DAYS} days`); m.free = f;
    } else m.free = null;
    release(S, m.id, addDays(dateOf(now, S.settings.tz), 1), now, rnd, true);
  },
  // Someone left a mess: photo, who did it, and the fine lands right away. The admin can cancel a wrong one.
  mess(S, me, a, now) {
    need(a.photo, 'A photo is required'); const m = person(S, a.who); need(m.id !== me.id, 'Pick someone else'); joined(m);
    const x = { id: uid(), by: me.id, who: m.id, note: text(a.note, 60, 'Say what the mess is'), photo: a.photo, at: now, night: isNight(S, now), st: 'open' };
    S.messes.push(x); messFine(S, x, now);
  },
  judgeMess(S, me, a, now) { admin(me); const x = find(S.messes, a.id); need(x.st === 'open', 'Already decided'); if (a.yes) messFine(S, x, now); else x.st = 'no'; },
  // Admin only: a lighter load, which jobs someone does, and what they take part in.
  load(S, me, a, now, rnd) {
    admin(me); const m = person(S, a.member); need(m.id !== me.id, 'You cannot change your own load'); if (a.light !== undefined) m.light = !!a.light; if (a.noOut !== undefined) m.noOut = !!a.noOut; if (a.noBuy !== undefined) m.noBuy = !!a.noBuy;
    release(S, m.id, addDays(dateOf(now, S.settings.tz), 1), now, rnd, true);
  },
  suggest(S, me, a, now) {
    const o = find(S.outings, a.id); need(['fund', 'split'].includes(a.pay), 'Pick who pays'); need(!o.cents, 'Already paid for'); o.ideas ||= []; need(o.ideas.length < 3, 'Three plans is the limit. Vote for one.');
    const t = text(a.text, 40, 'Type where to go'), today = dateOf(now, S.settings.tz), d = a.day || o.id; need(DATE.test(d) && d >= today && d <= addDays(today, 14), 'Pick a day in the next 2 weeks'); need(!o.ideas.some(i => i.text.toLowerCase() === t.toLowerCase() && (i.day || o.id) === d), 'Someone already suggested that');
    for (const i of o.ideas) i.votes = i.votes.filter(v => v !== me.id); o.ideas.push({ id: uid(), by: me.id, text: t, day: d, pay: a.pay, votes: [me.id] }); o.going[me.id] = true;
  },
  vote(S, me, a) { const o = find(S.outings, a.id); need(!o.cents, 'Already paid for'); const i = find(o.ideas || [], a.idea), had = i.votes.includes(me.id); for (const x of o.ideas) x.votes = x.votes.filter(v => v !== me.id); if (!had) i.votes.push(me.id); },
  unsuggest(S, me, a) { const o = find(S.outings, a.id), i = find(o.ideas || [], a.idea); need(i.by === me.id || me.admin, 'Not your suggestion'); o.ideas = o.ideas.filter(x => x !== i); },
  going(S, me, a) { find(S.outings, a.id).going[me.id] = !!a.yes; },
  outBill(S, me, a, now) { // admin pays an outing out of the fund
    admin(me); const o = find(S.outings, a.id); need(payOf(o) === 'fund' && !o.cents, 'This outing is not paid from the fund'); need(isCents(a.cents), 'Enter an amount'); need(a.cents <= fundOf(S), 'The fund does not have that much');
    o.cents = a.cents; S.fund.push({ id: uid(), who: me.id, at: now, cents: -a.cents, label: planOf(o) || 'Outing' });
  },
  chip(S, me, a, now) { need(isCents(a.cents), 'Enter an amount'); S.fund.push({ id: uid(), who: me.id, at: now, cents: a.cents, label: 'Added money', wait: !me.admin }); },
  chipOk(S, me, a) { admin(me); const x = find(S.fund, a.id); need(x.wait, 'Already confirmed'); if (a.yes) delete x.wait; else S.fund = S.fund.filter(y => y !== x); },
  // Admin only: untick jobs a person should never get.
  can(S, me, a, now, rnd) {
    admin(me); const m = person(S, a.member), j = find(S.jobs, a.job), all = S.jobs.filter(x => !x.gone).map(x => x.id), set = new Set(m.can || all);
    a.on ? set.add(j.id) : set.delete(j.id); need(S.jobs.some(x => x.on && !x.gone && set.has(x.id)), 'Leave at least one job, or mark them away');
    m.can = all.every(id => set.has(id)) ? null : [...set]; release(S, m.id, addDays(dateOf(now, S.settings.tz), 1), now, rnd, true);
  },
  // Rent is private: only the person and the admin see it. The admin sets it and records what came in.
  rent(S, me, a, now) {
    admin(me); const m = person(S, a.member); need(Number.isInteger(a.cents) && a.cents >= 0 && a.cents < 1e8, 'Enter an amount'); m.rent = a.cents;
    const month = dateOf(now, S.settings.tz).slice(0, 7); m.rentFrom = m.rentFrom && m.rentFrom < month ? m.rentFrom : month; const x = S.rents.find(x => x.who === m.id && x.month === month); if (x) x.cents = a.cents;
  },
  rentPay(S, me, a, now) {
    admin(me); const m = person(S, a.member, true); need(isCents(a.cents), 'Enter an amount'); need(a.cents <= rentOf(S, m.id, now).owed, 'That is more than they owe');
    S.rentPays.push({ id: uid(), who: m.id, cents: a.cents, at: now, by: me.id });
  },
  delRentPay(S, me, a) { admin(me); find(S.rentPays, a.id); S.rentPays = S.rentPays.filter(x => x.id !== a.id); },
  seen(S, me, a, now) { me.seen = now; },
  rules(S, me, a) { admin(me); const L = (Array.isArray(a.list) ? a.list : []).map(x => String(x).trim().slice(0, 90)).filter(Boolean).slice(0, 30); need(L.length, 'Write at least one rule'); S.settings.rules = L; },
  pic(S, me, a) { me.pic = a.photo || null; if (Number.isInteger(a.icon) && a.icon >= 0 && a.icon < 24) me.icon = a.icon; },
  welcome(S, me, a, now, rnd) { // first login: this person is now taken, for good
    need(!me.ready, 'Someone already picked this person');
    me.ready = true; ACTIONS.hours(S, me, { free: a.free }, now, rnd);
  },
  away(S, me, a, now, rnd) {
    const m = person(S, a.member || me.id); need(m.id === me.id || me.admin, 'Only the admin can change other people');
    const today = dateOf(now, S.settings.tz);
    if (!a.on) { m.away = null; m.since = today; return; }
    need(!a.until || (DATE.test(a.until) && a.until > today), 'The return date must be after today');
    m.away = { until: a.until || null }; for (const o of S.outings) if (o.id >= today) delete o.going[m.id];
    clearAway(S, m, now, rnd); // today's job goes too
  },
  member(S, me, a, now, rnd) {
    admin(me); const name = text(a.name, 24, 'Enter a name'), room = text(a.room, 8, 'Enter a room').toUpperCase();
    need(!S.members.some(m => !m.gone && m.id !== a.id && m.name.toLowerCase() === name.toLowerCase()), 'Someone already has that name');
    if (a.id) Object.assign(person(S, a.id), { name, room }); else S.members.push({ id: uid(), name, room, admin: false, color: S.members.length, free: null, away: null, ready: false, since: dateOf(now, S.settings.tz) });
  },
  removeMember(S, me, a, now, rnd) { admin(me); const m = person(S, a.id); need(m.id !== me.id, 'You cannot remove yourself'); m.gone = true; release(S, m.id, dateOf(now, S.settings.tz), now, rnd); for (const h of S.handoffs) if (h.st === 'open' && [h.from, h.to].includes(m.id)) h.st = 'no'; },
  job(S, me, a, now) {
    admin(me); need(TIME.test(a.from) && TIME.test(a.to) && a.to > a.from, 'The deadline must be after the start');
    need(Number.isInteger(a.mins) && a.mins >= 5 && a.mins <= mins(a.to) - mins(a.from), 'The job does not fit between start and deadline');
    const rec = { name: text(a.name, 30, 'Name the job'), detail: String(a.detail || '').trim().slice(0, 90), alt: a.alt ? +a.alt : 0, monthly: a.alt ? 0 : a.monthly || 0, twice: !!a.twice && !a.alt, two: a.two === 0 || a.two === 1 ? a.two : null, days: a.monthly || a.alt ? [] : days(a.days), from: a.from, to: a.to, mins: a.mins };
    need(Number.isInteger(rec.monthly) && rec.monthly >= 0 && rec.monthly <= (rec.twice ? 14 : 28), rec.twice ? 'Pick a day from 1 to 14' : 'Pick a day from 1 to 28');
    let j; if (a.id) { j = find(S.jobs, a.id); Object.assign(j, rec); } else S.jobs.push(j = { id: uid(), icon: 'sparkles', on: true, ...rec });
    redo(S, j, now);
  },
  jobOn(S, me, a, now) { admin(me); const j = find(S.jobs, a.id); j.on = !!a.on; redo(S, j, now); },
  delJob(S, me, a, now) { admin(me); const j = find(S.jobs, a.id); j.on = false; j.gone = true; redo(S, j, now); },
  shuffle(S, me, a, now) { admin(me); const d = addDays(dateOf(now, S.settings.tz), 1); S.tasks = S.tasks.filter(t => t.date !== d || t.pay || t.moved || t.set); },
  // The admin hands out a day by hand: any open job to anyone who is around, as many as needed.
  // By hand, today or tomorrow: put a job on a day, or take it off that day.
  addTask(S, me, a, now) {
    admin(me); const j = find(S.jobs, a.job), to = person(S, a.to), tz = S.settings.tz, today = dateOf(now, tz); need(!j.gone && [today, addDays(today, 1)].includes(a.date), 'Pick today or tomorrow'); need(!S.tasks.some(t => t.jobId === j.id && t.date === a.date), 'This job is already on that day'); need(!isAway(to, a.date), `${to.name} is away`);
    let due = at(a.date, mins(j.to), tz); if (due < now + HOUR) due = at(a.date, 1439, tz); need(due > now, 'It is too late for today');
    if (j.skip) j.skip = j.skip.filter(d => d !== a.date); delete j.carry; delete j.wait; const start = at(a.date, mins(j.from), tz);
    const t = { id: uid(), date: a.date, jobId: j.id, name: j.name, detail: j.detail, icon: j.icon, mins: j.mins, monthly: j.monthly || 0, who: null, start, due, st: 'todo' }; S.tasks.push(t); give(S, t, to.id); t.set = true;
  },
  extend(S, me, a, now) {
    admin(me); const t = find(S.tasks, a.id), tz = S.settings.tz; need(canExtend(t, now), 'This job cannot get more time');
    if (t.st === 'done') { t.late = false; return; }
    const due = +a.due; need(due > now && due > t.due && due <= at(addDays(dateOf(now, tz), 1), 1439, tz), 'Pick a later time, up to tomorrow night');
    const f = S.fines.find(f => f.id === t.fineId); if (f?.st === 'on') f.st = 'waived'; for (const c of S.chances) if (c.taskId === t.id && c.st === 'open') { c.st = 'expired'; c.end = now; }
    delete t.fineId; delete t.dispute; delete t.closed; Object.assign(t, { st: 'todo', due, more: { at: now, free: f?.st === 'waived' } });
  },
  // The admin settles a job without a fine: waived, was away, not done, or back to how it was.
  mark(S, me, a, now) {
    admin(me); const t = find(S.tasks, a.id); need(t.who && now >= t.start, 'This job has not opened yet');
    if (a.as === 'back') { need(['off', 'away'].includes(t.st), 'Nothing to undo'); t.st = now > t.due ? 'missed' : 'todo'; delete t.mark; return; }
    if (a.as === 'no') {
      need(t.st === 'done' || (t.st === 'missed' && !t.closed), 'It is already marked as not done'); if (t.expId) find(S.exps, t.expId).del = true;
      for (const k of ['photo', 'doneAt', 'expId', 'late', 'dispute']) delete t[k]; Object.assign(t, { st: 'missed', closed: true, mark: now }); return;
    }
    need(['off', 'away'].includes(a.as) && ['todo', 'missed'].includes(t.st), 'This job is already closed'); excuse(S, t, a.as, now);
  },
  dropTask(S, me, a, now) {
    admin(me); const t = find(S.tasks, a.id), j = find(S.jobs, t.jobId), today = dateOf(now, S.settings.tz); need(t.st === 'todo' && now < t.due, 'This job is already closed'); need(!t.pay && !t.chance, 'This one was already promised to someone');
    j.skip = [...(j.skip || []).filter(d => d >= today), t.date]; delete j.carry; delete j.wait; S.tasks = S.tasks.filter(x => x !== t); const L = jobsOn(S, t.who, t.date); if (L.length === 1) delete L[0].double;
  },
  assign(S, me, a, now) {
    admin(me); const t = find(S.tasks, a.id), to = person(S, a.to); need(t.st === 'todo' && now < t.due, 'This job is already closed'); need(!isAway(to, t.date), `${to.name} is away`); give(S, t, to.id); t.set = true;
  },
  // Or splits what is still open that day evenly, counted in minutes.
  split(S, me, a, now, rnd) {
    admin(me); need(DATE.test(a.date), 'Pick a day'); const L = S.tasks.filter(t => t.date === a.date && t.st === 'todo' && now < t.due).sort((x, y) => effort(S, y) - effort(S, x)); need(L.length, 'No open jobs that day');
    const busy = {}; for (const t of S.tasks) if (t.date === a.date && t.who && !L.includes(t)) busy[t.who] = (busy[t.who] || 0) + effort(S, t);
    for (const t of L) { const j = find(S.jobs, t.jobId), all = S.members.filter(m => !m.gone && !isAway(m, a.date)), can = all.filter(m => canDo(m, j)), home = can.filter(m => freeStretch(m, a.date, 0, mins(j.to)) >= t.mins), P = home.length ? home : can; if (!P.length) continue;
      const to = P.map(m => [busy[m.id] || 0, rnd(), m.id]).sort((x, y) => x[0] - y[0] || x[1] - y[1])[0][2]; busy[to] = (busy[to] || 0) + effort(S, t); give(S, t, to); t.set = true; }
  },
  settings(S, me, a) { admin(me); need(isCents(a.fine), 'Enter a fine amount'); S.settings.name = text(a.name, 30, 'Enter a name'); S.settings.address = String(a.address || '').trim().slice(0, 100); S.settings.fine = a.fine; if (a.outDays) S.settings.outDays = days(a.outDays); if (a.bedtime) { need(TIME.test(a.bedtime), 'Check the bedtime'); S.settings.bedtime = a.bedtime; } },
};
function give(S, t, id) {
  if (t.who === id) return; for (const h of S.handoffs) if (h.taskId === t.id && h.st === 'open') h.st = 'no';
  t.who = id; delete t.pay; if (jobsOn(S, id, t.date, t).length) t.double = true; else delete t.double;
}
function find(list, id) { const x = list.find(y => y.id === id); need(x, 'Not found'); return x; }
function person(S, id, pastToo) { const m = find(S.members, id); need(pastToo || !m.gone, 'That person has left'); return m; }
function joined(m) { need(m.ready || m.joined, `${m.name} has not joined the app yet`); }
function admin(me) { need(me.admin, 'Only the admin can do that'); }
function openHandoff(S, id) { const h = find(S.handoffs, id); need(h.st === 'open', 'This request is closed'); return h; }
// A changed job is drawn again for tomorrow. Switching it off also clears it from today.
function redo(S, j, now) { const today = dateOf(now, S.settings.tz); S.tasks = S.tasks.filter(t => !(t.jobId === j.id && t.st === 'todo' && !t.moved && (t.date > today || !j.on))); }

// Runs one action. Returns the new state, or throws and leaves the old one untouched.
function act(S, meId, type, a, now, rnd = Math.random) {
  const next = structuredClone(S); tick(next, now, rnd);
  const me = person(next, meId); need(Object.hasOwn(ACTIONS, type), 'Unknown action');
  ACTIONS[type](next, me, a || {}, now, rnd); tick(next, now, rnd); return next;
}

/* ---------- privacy: what one person may see ---------- */
// The server only ever sends this. Rent goes to its owner and the admin, expenses and payments to the people in them.
function viewOf(S, id) {
  const me = person(S, id), adm = !!me.admin, mine = x => adm || x.who === id;
  return { ...S, log: undefined,
    members: S.members.map(m => { if (m.id === id) return m; const { seen, rent, rentFrom, ...o } = m; return adm ? { ...o, rent, rentFrom } : o; }),
    handoffs: S.handoffs.filter(h => adm || h.from === id || h.to === id),
    tasks: S.tasks.map(t => { if (!t.pay || adm || t.who === id || t.pay.from === id) return t; const { pay, expId, ...o } = t; return o; }),
    fines: S.fines.filter(f => !f.rent || mine(f)), rents: S.rents.filter(mine), rentPays: S.rentPays.filter(mine),
    bills: me.bills || adm ? S.bills : [], swaps: S.swaps.filter(w => w.from === id || w.to === id),
    exps: S.exps.filter(e => inExp(e, id)), pays: S.pays.filter(p => inPay(p, id)),
  };
}

/* ---------- money ---------- */
// What each person owes `me` (negative: I owe them), in cents.
function balances(S, me, bill = false) {
  const b = {}; const add = (k, v) => { b[k] = (b[k] || 0) + v; };
  for (const e of S.exps) if (!e.del && !!e.bill === bill) for (const [k, v] of Object.entries(e.split)) {
    if (k === e.paidBy) continue;
    if (e.paidBy === me) add(k, v); else if (k === me) add(e.paidBy, -v);
  }
  if (!bill) for (const f of S.fines) if (f.st === 'on') for (const [k, v] of Object.entries(f.shares || {})) { if (f.who === me) add(k, -v); else if (k === me) add(f.who, v); }
  for (const p of S.pays) if (!p.del && !!p.bill === bill) { if (p.from === me) add(p.to, p.cents); else if (p.to === me) add(p.from, -p.cents); }
  return b;
}
const RENT_LAST = '10';
// What is still unpaid of one month's rent.
function rentLeft(S, x) { let left = S.rentPays.filter(p => p.who === x.who).reduce((s, p) => s + p.cents, 0); for (const y of S.rents.filter(y => y.who === x.who && y.month < x.month)) left -= y.cents; return Math.max(0, x.cents - Math.max(0, left)); }
// Rent for one person. Payments clear the oldest month first.
function rentOf(S, id, now) {
  const month = dateOf(now, S.settings.tz).slice(0, 7); let left = S.rentPays.filter(p => p.who === id).reduce((s, p) => s + p.cents, 0), owed = 0, cur = { cents: 0, paid: 0 };
  for (const x of S.rents.filter(x => x.who === id).sort((a, b) => a.month < b.month ? -1 : 1)) { const paid = Math.min(left, x.cents); left -= paid; owed += x.cents - paid; if (x.month === month) cur = { cents: x.cents, paid }; }
  return { ...cur, owed, late: owed - (cur.cents - cur.paid), fined: S.rents.some(x => x.who === id && x.month === month && x.fined && rentLeft(S, x)), day: +dateOf(now, S.settings.tz).slice(8), state: !cur.cents && !owed ? 'none' : !owed ? 'clear' : cur.paid || left ? 'part' : 'due' };
}
// Split cents by weight with no penny lost.
function share(cents, weights) {
  const ids = Object.keys(weights).filter(k => weights[k] > 0), total = ids.reduce((s, k) => s + weights[k], 0), out = {};
  let left = cents; for (const k of ids) { out[k] = Math.floor(cents * weights[k] / total); left -= out[k]; }
  for (let i = 0; left > 0; i = (i + 1) % ids.length) { out[ids[i]]++; left--; }
  return out;
}
// One person's month, from what only they can see.
function monthOf(S, id, month) {
  const tz = S.settings.tz, inM = ms => dateOf(ms, tz).startsWith(month), sum = (L, f) => L.reduce((n, x) => n + f(x), 0), E = S.exps.filter(e => !e.del && !e.sys && inM(e.at) && (e.split[id] || e.paidBy === id)), part = b => { const L = E.filter(e => !!e.bill === b); return { n: L.length, total: sum(L, e => e.cents), share: sum(L, e => e.split[id] || 0), paid: sum(L.filter(e => e.paidBy === id), e => e.cents) }; };
  const F = S.fines.filter(f => f.st === 'on' && inM(f.at)), T = S.tasks.filter(t => t.who === id && t.date.startsWith(month)), done = T.filter(t => t.st === 'done');
  return { food: part(false), bills: part(true), fined: sum(F.filter(f => f.who === id), f => f.cents), got: sum(F, f => f.shares?.[id] || 0), rent: sum(S.rentPays.filter(p => p.who === id && inM(p.at)), p => p.cents), done: done.length, missed: T.filter(t => t.st === 'missed').length, mins: sum(done, t => effort(S, t)), jobs: T.length > 0 };
}
/* ---------- notifications ---------- */
// Everything a person should be told, worked out from the data. The phone alerts will send exactly these.
function notices(S, id, now) {
  const m = person(S, id, true), tz = S.settings.tz, out = [], today = dateOf(now, tz), days = {}, name = x => x === id ? 'You' : S.members.find(y => y.id === x)?.name || 'Someone';
  const clock = ms => { const p = parts(ms, tz); return `${p.hour % 12 || 12}${p.minute ? ':' + pad(p.minute) : ''} ${p.hour < 12 ? 'AM' : 'PM'}`; }, usd = c => '$' + (c / 100).toFixed(c % 100 ? 2 : 0);
  const add = (k, t, title, body, go, icon, nag) => { if (t <= now && t > now - 3 * DAY) out.push({ id: k, at: t, title, body, go, icon, ...(nag && { nag }) }); };
  for (const t of S.tasks) {
    if (t.who !== id || t.due < now - 3 * DAY) continue; if (t.st === 'off' || t.st === 'away') { if (!m.admin) add(t.id + 'w' + t.mark / MIN, t.mark, t.st === 'off' ? `Waived: ${t.name.toLowerCase()}` : `Marked away: ${t.name.toLowerCase()}`, 'You do not have to do it, and there is no fine', 'today', t.icon); continue; } const open = x => !(t.doneAt <= x), by = clock(t.due), low = t.name.toLowerCase();
    const eve = at(addDays(t.date, -1), 1200, tz); if (open(eve)) add(t.id + 'e', eve, `Tomorrow: ${low}`, `Your job, by ${by}`, 'today', t.icon);
    // The nudge comes when the job opens and the person is home, never before 7 AM.
    const from = nudgeAt(S.jobs.find(j => j.id === t.jobId) || { from: '09:00', to: '20:00', mins: 30 }), span = homeSpans(m, t.date).find(([a, b]) => b > from && at(t.date, Math.max(a, from), tz) < t.due), go = at(t.date, Math.max(span ? span[0] : 0, from), tz);
    if (go < t.due && open(go)) add(t.id + 's', go, `${t.name} today by ${by}`, t.detail || 'Finish it with a photo', 'today', t.icon);
{ // the rest of the day's reminders are gathered per day, below
      const D = dateOf(t.due, tz), late = D !== t.date, first = late ? at(D, Math.max(from, 540), tz) : go, early = at(D, Math.max(from, 540), tz); (days[D] ||= []).push({ t, first, from: first - early >= 2 * HOUR ? early : first, own: !late });
    }
    if (open(t.due) && !t.closed) add(t.id + 'd' + (t.more ? t.due / MIN : ''), t.due, `You missed ${low}`, `Do it now, or a roommate can report it for ${usd(S.settings.fine)}`, 'today', t.icon);
    if (t.closed && !m.admin) add(t.id + 'k' + t.mark / MIN, t.mark, `Marked not done: ${low}`, 'The admin closed it. There is no fine.', 'today', t.icon);
    if (t.more && !m.admin) add(t.id + 'm' + t.more.at / MIN, t.more.at, `You got more time: ${low}`, `Finish it by ${dateOf(t.due, tz) === dateOf(t.more.at, tz) ? 'today' : 'tomorrow'}, ${by}${t.more.free ? '. The fine is waived.' : ''}`, 'today', t.icon);
    if (t.dispute) add(t.id + 'q', t.dispute.at, `${t.name} was reported`, `${name(t.dispute.by)} says it is not done. The admin will decide.`, 'today', t.icon);
  }
  // Three or four reminders on the day a job is due, until it is done. Two jobs share them, so nobody gets everything twice.
  for (const [D, L] of Object.entries(days)) {
    const X = new Set(); for (const o of L) { X.add(o.from); X.add(o.first); if (o.t.due - HOUR > o.first + 30 * MIN) X.add(o.t.due - HOUR); } let A = [...X].sort((a, b) => a - b);
const max = L.length > 1 ? 5 : 4;
    for (;;) { let k = -1, gap = 0; for (let i = 1; i < A.length; i++) if (A[i] - A[i - 1] > gap) { gap = A[i] - A[i - 1]; k = i; } if (k < 0 || !(A.length < 4 ? gap >= 2.5 * HOUR : A.length < max && gap > 6 * HOUR)) break; const n = A.length === 2 && gap >= 5 * HOUR ? 3 : 2; A.splice(k, 0, ...Array.from({ length: n - 1 }, (_, i) => A[k - 1] + Math.round(gap * (i + 1) / n / (15 * MIN)) * 15 * MIN)); }
    for (const x of A) {
      if (x < now - DAY) continue; const open = L.filter(o => o.from <= x && x < o.t.due && !(o.own && o.first === x) && !(o.t.doneAt <= x)).map(o => o.t).sort((a, b) => a.due - b.due), soon = open.filter(t => t.due - x <= HOUR), Q = soon.length ? soon : open; if (!Q.length) continue;
      add('n' + D + '-' + x / MIN, x, `${soon.length ? '1 hour left' : 'Still to do'}: ${Q.map(t => t.name.toLowerCase()).join(' and ')}`, `Finish ${Q.length > 1 ? 'them' : 'it'} with a photo by ${clock(Q[0].due)}`, 'today', Q[0].icon, true);
    }
  }
  for (const h of S.handoffs) { const t = S.tasks.find(x => x.id === h.taskId); if (h.st !== 'open' || !t) continue; if (h.to === id && !h.accepted) add(h.id, h.at, `${name(h.from)} will pay you ${usd(h.cents)}`, `To do ${t.name.toLowerCase()} by ${clock(t.due)}`, 'today', t.icon); else if (m.admin && !h.approved) add(h.id + 'a', h.at, 'Approve a handoff', `${t.name}: ${name(h.from)} to ${name(h.to)}`, 'today', t.icon); }
  for (const w of S.swaps || []) { const x = S.tasks.find(t => t.id === w.mine), y = S.tasks.find(t => t.id === w.theirs); if (!x || !y) continue;
    if (w.to === id && w.st === 'open') add(w.id, w.at, `${name(w.from)} wants to swap jobs`, `You do ${x.name.toLowerCase()}, they do ${y.name.toLowerCase()}`, 'today', x.icon); if (w.from === id && w.st === 'yes') add(w.id + 'y', w.end, `${name(w.to)} swapped with you`, `You now have ${y.name.toLowerCase()}`, 'today', y.icon); if (w.from === id && w.st === 'no' && w.end) add(w.id + 'n', w.end, `${name(w.to)} said no to the swap`, `You still have ${x.name.toLowerCase()}`, 'today', x.icon); }
  if (m.bills) for (const b of S.bills || []) { if (b.payer !== id) continue; const eve = at(addDays(b.next, -1), 600, tz); add(b.id + b.next + 'e', eve, `${b.name} is due tomorrow`, b.cents ? `${usd(b.cents)}, it gets split by itself` : 'You will be asked for the amount', 'money', 'money'); for (const d of b.wait || []) add(b.id + d + 'w', at(d, 600, tz), `Add the ${b.name.toLowerCase()} amount`, 'So it can be split', 'money', 'money'); }
  for (const e of S.exps) if (e.rep && !e.del && e.paidBy === id) add(e.id + 'p', e.made, `${e.desc} was split`, `${usd(e.cents)}, you get ${usd(e.cents - (e.split[id] || 0))} back`, 'money', 'money');
  { const mine = icon => S.tasks.find(t => t.date === today && t.who === id && t.icon === icon && t.st === 'todo'), L = (S.shop || []).filter(x => x.date === today && !x.done && x.by !== id), o = mealOf({ meals: [], ...S }, now), n = Object.values(o.going).filter(Boolean).length;
    if (mine('shopping-cart') && L.length) add('sl' + today, Math.max(L[0].at, at(today, 420, tz)), 'The shopping list has items', L.slice(0, 3).map(x => x.text).join(', ') + (L.length > 3 ? ` and ${L.length - 3} more` : ''), 'house', 'shopping-cart');
    if (mine('cooking-pot') && (o.ideas.length || n)) add('ml' + today, at(today, 900, tz), planOf(o) ? `Tonight: ${planOf(o)}` : 'Dinner tonight', `${n} eating so far`, 'house', 'cooking-pot'); }
  { const last = addMonths(today.slice(0, 7) + '-01', -1).slice(0, 7), M = monthOf(S, id, last); if (M.food.n || M.bills.n || M.jobs || M.rent) add('sum' + last, at(today.slice(0, 7) + '-01', 600, tz), `Your ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][+last.slice(5) - 1]} summary`, 'Spending, jobs and fines for the month', 'money', 'money'); }
  for (const c of S.chances) { const t = S.tasks.find(x => x.id === c.taskId); if (!t) continue; const low = t.name.toLowerCase();
    if (c.st === 'open' && c.by !== id && !c.yes.includes(id) && !c.nos?.includes(id) && voters(S, c, now).includes(id)) add(c.id, c.at, `${name(c.by)} asks for another chance`, `For ${low}. ${yesNeed(S, c, now)} yeses are enough.`, 'today', t.icon);
    // Every yes is told to the person who asked and to everyone voting.
    if (!m.light || c.by === id) c.yes.forEach((y, i) => { const last = c.st === 'yes' && i === c.yes.length - 1; if (y !== id && c.when?.[y] && !(last && c.by === id)) add(c.id + 'v' + y, c.when[y], last ? `${name(c.by)} got another chance` : `${name(y)} said yes`, last ? `${name(y)} gave the last yes, for ${low}` : `Another chance for ${c.by === id ? 'you' : name(c.by)}: ${i + 1} of ${Math.max(i + 1, yesNeed(S, c, now))} yeses`, 'today', t.icon); });
    if (c.by === id && c.st === 'yes') add(c.id + 'y', c.end, 'You got another chance', `Do ${low} by tomorrow at 11:59 PM. No fine.`, 'today', t.icon); if (c.by === id && c.st === 'no') add(c.id + 'n', c.end, 'Another chance was declined', `For ${low}`, 'today', t.icon); }
  if (m.admin) { for (const t of S.tasks) if (t.dispute) add(t.id + 'j', t.dispute.at, `Was ${t.name.toLowerCase()} done?`, `${name(t.dispute.by)} reported ${name(t.who)}`, 'today', t.icon); for (const x of S.messes) if (x.st === 'open') add(x.id, x.at, 'Mess reported', `${name(x.by)} says ${name(x.who)}: ${x.note}`, 'house', 'spill'); for (const x of S.fund) if (x.wait) add(x.id, x.at, `${name(x.who)} added ${usd(x.cents)} to the fund`, 'Confirm when you get it', 'money', 'pay'); }
  for (const f of S.fines) if (f.forgiven && f.who === id && !person(S, id).admin) add(f.id + 'w', f.forgiven, 'Your fine was waived', `${usd(f.cents)} for ${f.name.toLowerCase()}`, 'money', f.icon);
  for (const f of S.fines) if (f.st === 'on') { if (f.who === id) add(f.id, f.at, `You were fined ${usd(f.cents)}`, f.rent ? 'Rent was not paid by the 10th' : f.cook ? `${name(f.cook)} cooked instead` : f.auto ? 'Dinner was not cooked' : f.name, 'money', f.icon); else if (f.rent && f.shares?.[id]) add(f.id, f.at, `Late rent: ${name(f.who)}`, `Fined ${usd(f.cents)}, owed to you`, 'money', 'rent'); }
  for (const e of S.exps) if (!e.del && e.by !== id && e.split[id] && e.paidBy !== id) add(e.id, e.made || e.at, `${name(e.paidBy)} added ${e.desc.toLowerCase()}`, `Your share is ${usd(e.split[id])}`, 'money', 'money');
  // Changes go only to the people in that expense, and a payment only ever concerns the two people in it.
  const verb = { edit: 'changed', del: 'deleted', back: 'restored' };
  for (const e of S.exps) (e.log || []).forEach((l, i) => { if (l.by !== id && l.who.includes(id)) add(e.id + 'l' + i, l.at, `${name(l.by)} ${verb[l.k]} ${(l.desc || e.desc).toLowerCase()}`, l.k === 'edit' ? (l.cents !== e.cents ? `${usd(l.cents)} is now ${usd(e.cents)}` : 'Your balance may have changed') : l.k === 'del' ? `${usd(e.cents)} no longer counts` : `${usd(e.cents)} counts again`, 'money', 'money'); });
  for (const p of S.pays) if (p.from === id || p.to === id) (p.log || []).forEach((l, i) => { if (l.by !== id) add(p.id + 'l' + i, l.at, `${name(l.by)} ${verb[l.k]} a payment`, l.k === 'edit' ? `${usd(l.cents)} is now ${usd(p.cents)}` : usd(p.cents), 'money', 'pay'); });
  for (const p of S.pays) if (!p.del && p.by !== id && p.from === id) add(p.id, p.at, `${name(p.to)} got your ${usd(p.cents)}`, 'Recorded in Money', 'money', 'pay');
  for (const p of S.pays) if (!p.del && p.by !== id && p.to === id) add(p.id, p.at, `${name(p.from)} paid you ${usd(p.cents)}`, 'Recorded in Money', 'money', 'pay');
  for (const x of S.rents) { if (x.who !== id) continue; const left = rentLeft(S, x), d = (n, min) => at(`${x.month}-${pad(n)}`, min, tz), fine = usd(S.settings.fine); if (!left || x.fined || x.made > `${x.month}-${RENT_LAST}`) continue;
    add(x.month + 'r1', d(1, 540), 'Rent is due today', `${usd(left)} for this month`, 'house', 'rent'); const w = m.admin ? 'Please pay it soon' : `Pay by the 10th or a ${fine} fine is added`;
    add(x.month + 'r2', d(2, 540), `Rent is late: ${usd(left)} left`, w, 'house', 'rent'); add(x.month + 'r3', d(8, 1080), `2 days left to pay ${usd(left)} rent`, w, 'house', 'rent'); add(x.month + 'r4', d(10, 540), 'Last day to pay rent', w, 'house', 'rent'); }
  for (const p of S.rentPays) if (p.who === id && p.by !== id) { const o = rentOf(S, id, now).owed; add(p.id, p.at, `${usd(p.cents)} rent received`, o ? `${usd(o)} still to pay` : 'You are all clear', 'house', 'rent'); }
  for (const o of S.outings) if (planOf(o) && !m.noOut && !isAway(m, dayOf(o)) && o.going[id] !== false && dayOf(o) <= today) add('o' + o.id, at(dayOf(o), 600, tz), `Hangout today: ${planOf(o)}`, `Around ${clock(at(dayOf(o), bestTime(S, dayOf(o)).h * 60, tz))}`, 'house', 'money');
  return out.sort((a, b) => b.at - a.at);
}
export { addMonths, billGroup, monthOf, mealOf, canSwap, canExtend, canMark, canCook, isCook, yesNeed, dayOf, newState, viewOf, inExp, inPay, canAsk, voters, nextRun, perDay, RULES, notices, rentLeft, MIN_DAYS, MAX_WEEK, daily, canDo, homeSpans, jobDay, toFree, ALLDAY, fundOf, bestTime, planOf, payOf, topIdea, isNight, loadOf, effort, rentOf, runsOn, fineShares, tick, act, balances, share, freeStretch, eligible, isAway, canFinish, canReport, dateOf, addDays, weekday, at, parts, mins, MIN, HOUR, DAY };
