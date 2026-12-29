const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ico = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ICONS.sparkles}</svg>`;
const usd = c => (c < 0 ? '-' : '') + '$' + (Math.abs(c) / 100).toFixed(c % 100 ? 2 : 0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const cash = c => usd(c).replace('$', '<i class="cur">$</i>'); // large amounts get a smaller dollar sign
const cents = v => { const n = Math.round(parseFloat(String(v).replace(/[^\d.]/g, '')) * 100); return Number.isFinite(n) ? n : 0; };
const HUES = ['#ffe08a', '#b9e6d3', '#fbc8bb', '#c9d7fa', '#ebcdee', '#c9e6f5', '#e0ebb0', '#a9dbe8', '#d5cdbf'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const st = () => Store.S, tzone = () => st().settings.tz, now = () => Store.now(), today = () => dateOf(now(), tzone());
const who = id => st().members.find(m => m.id === id) || { name: 'Someone', color: 8 }, me = () => who(Store.me), nm = id => id === Store.me ? 'You' : who(id).name;
const here = () => st().members.filter(m => !m.gone), others = () => here().filter(m => m.id !== Store.me);
const face = m => FACES[(m.icon ?? m.color) % FACES.length];
const av = m => `<span class="av ${m.away || m.gone ? 'off' : ''}" style="background:${HUES[m.color % HUES.length]}" aria-hidden="true">${m.pic ? `<img src="${esc(Store.photo(m.pic))}" alt="">` : face(m)}</span>`;
const f = (ms, o) => new Intl.DateTimeFormat('en-US', { timeZone: tzone(), ...o }).format(ms);
const clock = ms => f(ms, { hour: 'numeric', minute: '2-digit' }), day = d => f(at(d, 720, tzone()), { weekday: 'long', month: 'short', day: 'numeric' }), short = ms => f(ms, { month: 'short', day: 'numeric' });
const hm = s => { const [h, m] = s.split(':').map(Number); return `${h % 12 || 12}${m ? ':' + pad(m) : ''} ${h < 12 ? 'AM' : 'PM'}`; };
const left = ms => { const m = Math.max(0, Math.round(ms / MIN)); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' hr' + (m % 60 ? ` ${m % 60} min` : ''); };
const repeats = j => j.maybe ? 'When there is room' : j.alt ? 'Every other day' : j.monthly ? (j.twice ? `${ord(j.monthly)} and ${ord(j.monthly + 14)}` : j.two != null ? 'Every 2 months' : `Every month on the ${ord(j.monthly)}`) : dayList(j.days), often = m => m < 60 ? m + ' min' : +(m / 60).toFixed(1) + ' hr';
const dayList = d => d.length === 7 ? 'Every day' : d.join() === '1,2,3,4,5' ? 'Weekdays' : d.map(x => DAYS[x]).join(', ');
const task = id => st().tasks.find(t => t.id === id);

/* ---------- item icons ---------- */
const FOOD = [['🚬', 'cigarette cigarettes cigs cig smokes sutta marlboro newport vape hookah tobacco'], ['📱', 'verizon tmobile t-mobile att mobile mint sim cricket phone'], ['🛡️', 'insurance geico progressive allstate'], ['🚇', 'metro subway mta omny train lirr'], ['🚌', 'bus'], ['✈️', 'flight ticket airline'], ['🎬', 'movie cinema amc'], ['🎳', 'bowling'], ['🎮', 'game playstation xbox ps5'], ['👕', 'clothes shirt pants jacket'], ['👟', 'shoes sneakers'], ['💈', 'haircut barber'], ['🧾', 'tax fee'], ['🔑', 'key lock deposit'], ['🔋', 'battery charger cable'], ['🔨', 'hammer hardware depot'], ['🧊', 'ice'], ['🥪', 'sandwich sub deli'], ['🍩', 'donut dunkin'], ['🥗', 'chipotle bowl'], ['🥛', 'milk doodh lassi'], ['🥚', 'egg anda'], ['🍞', 'bread toast bun'], ['🍗', 'chicken murgi wings'], ['🥩', 'beef meat gosht mutton steak lamb qeema'], ['🍚', 'rice chawal biryani pulao'], ['🌾', 'atta flour roti naan'], ['🫘', 'daal dal lentil beans chana'], ['🐟', 'fish salmon tuna'], ['🧀', 'cheese paneer'], ['🧈', 'butter ghee'], ['🥣', 'yogurt dahi cereal oats'], ['🍌', 'banana'], ['🍎', 'apple fruit'], ['🍊', 'orange'], ['🍋', 'lemon lime'], ['🥔', 'potato aloo'], ['🧅', 'onion pyaz'], ['🍅', 'tomato'], ['🧄', 'garlic'], ['🥦', 'vegetable veg sabzi salad'], ['🌶️', 'spice masala chili'], ['🫒', 'oil'], ['🍝', 'pasta noodle'], ['🍕', 'pizza'], ['🍔', 'burger fries mcdonald'], ['🌯', 'halal wrap burrito gyro shawarma'], ['🍪', 'cookie biscuit'], ['🍿', 'snack chips popcorn'], ['🍦', 'ice cream dessert'], ['☕', 'coffee'], ['🫖', 'tea chai'], ['🥤', 'soda coke pepsi juice drink'], ['💧', 'water'], ['🧂', 'salt'], ['🍬', 'sugar candy'], ['🧻', 'tissue paper toilet'], ['🧴', 'soap shampoo detergent lotion cleaner bleach'], ['🧽', 'sponge scrub'], ['🧹', 'broom mop'], ['🗑️', 'trash garbage'], ['💡', 'electric electricity power light bulb coned'], ['🔥', 'gas heat heating'], ['📶', 'internet wifi wi-fi optimum spectrum fios router'], ['🏠', 'rent'], ['📺', 'netflix tv subscription spotify'], ['🚕', 'uber lyft car taxi cab ride'], ['⛽', 'fuel petrol'], ['🅿️', 'parking'], ['🧺', 'laundry'], ['🛋️', 'furniture sofa table chair'], ['🔧', 'repair fix plumber tool'], ['💊', 'medicine pharmacy'], ['🎁', 'gift birthday'], ['🛒', 'grocery groceries walmart costco target aldi store'], ['🍽️', 'dinner lunch breakfast food restaurant']];
const itemIcon = d => { for (const w of String(d).toLowerCase().split(/[^a-z-]+/)) if (w.length > 1) for (const [e, k] of FOOD) if (k.split(' ').some(x => w === x || w === x + 's' || w === x + 'es')) return e; return d.startsWith('Covered ') ? '🤝' : '🧾'; };

/* ---------- screens ---------- */
let tab = 'today', when = 'today', kind = 'all', fresh = true, hi = null;
const TABS = [['today', 'Today', 'calendar-check'], ['money', 'Money', 'wallet'], ['house', 'House', 'house']];
const asks = () => st().handoffs.filter(h => h.st === 'open' && ((h.to === Store.me && !h.accepted) || (me().admin && !h.approved)));
const disputes = () => me().admin ? st().tasks.filter(t => t.dispute) : [], messAsks = () => me().admin ? st().messes.filter(x => x.st === 'open') : [];
const compact = ms => clock(ms).replace(':00', '');

const myNotices = () => notices(st(), Store.me, now()), unread = () => myNotices().filter(x => x.at > (me().seen || 0)).length;
let pinged = 0;
// Anything new goes to the bell: it rings once and the number goes up.
function ping() {
  const fresh = myNotices().some(x => x.at > pinged); pinged = now(); if (!fresh) return; if (!dlg.open) render(); const b = $('.bell[data-do=bell]'); if (b) { b.classList.remove('ring'); void b.offsetWidth; b.classList.add('ring'); }
}
const ago = ms => { const d = now() - ms; return d < MIN ? 'now' : d < HOUR ? Math.floor(d / MIN) + ' min' : d < DAY ? Math.floor(d / HOUR) + ' hr' : Math.floor(d / DAY) + (d < 2 * DAY ? ' day' : ' days'); };
function bellSheet() {
  const L = myNotices(), was = me().seen || 0;
  sheet('Notifications', (LIVE ? alertCard(true) : '') + (L.length ? L.map(x => `<button class="row" data-go="${x.go}"><span class="ic big">${art(x.icon, 'still')}</span><span class="g"><b class="cut">${esc(x.title)}</b><span class="dim sm cut">${esc(x.body)}</span></span><span class="sm ${x.at > was ? 'new' : 'dim'}">${ago(x.at)}</span></button>`).join('') : '<p class="dim">Nothing new. Reminders for your jobs and rent show up here.</p>'), r => $$('[data-go]', r).forEach(b => b.onclick = () => { fresh = tab !== b.dataset.go; tab = b.dataset.go; close(); }));
  Promise.resolve().then(() => Store.do('seen', {})).catch(() => {});
}
function render() {
  if (LIVE && gate()) return;
  if (!me().ready) return welcome();
  hi = null; const top = $('#main')?.scrollTop || 0, dot = { today: asks().length + disputes().length + votesDue().length, house: (LIVE ? Store.guests.length : 0) + messAsks().length + outsUp().filter(o => planOf(o) && o.going[Store.me] === undefined).length, money: me().admin && st().fund.some(x => x.wait) };
  $('#app').innerHTML = `${LIVE ? '' : `<button id="trial" data-do="trial"><span class="cut">Trial as <b>${esc(me().name)}</b>, ${clock(now())}</span><b>Change</b></button>`}
  <div id="main" class="${fresh ? 'enter' : ''}"><header><span class="logo">${LOGO}Dera</span>${tab === 'house' && me().admin ? `<button class="bell" style="margin-inline-start:auto" data-do="editPerson" aria-label="Add a roommate">${ico('user-plus')}</button>` : ''}<button class="bell" data-do="bell" aria-label="${unread()} new notifications" ${tab === 'house' && me().admin ? '' : 'style="margin-inline-start:auto"'}>${ico('bell')}${unread() ? `<em>${Math.min(9, unread())}</em>` : ''}</button><button data-do="person" data-id="${Store.me}" aria-label="Your profile" style="padding:4px">${av(me())}</button></header>${{ today: vToday, money: vMoney, house: vHouse }[tab]()}</div>${tab === 'money' ? `<div class="fabw"><button class="fab" data-do="addExp">${ico('plus')}Expense</button></div>` : ''}
  <nav style="grid-template-columns:repeat(3,1fr)">${TABS.map(([k, n, i]) => `<button data-do="tab" data-id="${k}" ${tab === k ? 'aria-current="page"' : ''}><span>${ico(i)}${dot[k] ? '<b></b>' : ''}</span>${n}</button>`).join('')}</nav>`;
  if (!fresh) $('#main').scrollTop = top; else countUp(); fresh = false;
}
function countUp() {
  const el = $('#net'); if (!el || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const v = +el.dataset.v, t0 = performance.now(), go = t => { const k = Math.min(1, (t - t0) / 700); el.innerHTML = cash(k < 1 ? Math.round(v * (1 - (1 - k) ** 3)) : v); if (k < 1 && el.isConnected) requestAnimationFrame(go); }; requestAnimationFrame(go);
}
function vToday() {
  const T = today(), saveable = t => t.fineId && now() < t.due + 2 * DAY && (canAsk(st(), t, Store.me, now()) || myChance(t)?.st === 'open'), mine = st().tasks.filter(t => t.who === Store.me && ((t.date === T && t.st === 'todo') || canFinish(t, Store.me, now()) || saveable(t))).sort((a, b) => a.due - b.due);
  const nextUp = st().tasks.filter(t => t.who === Store.me && t.date > T).sort((a, b) => a.due - b.due)[0], didToday = st().tasks.some(t => t.who === Store.me && t.date === T && t.st === 'done');
  const late = isNight(st(), now()), bed = 'Past bedtime. Your mess now is yours to clean.', nextTxt = nextUp ? `${nextUp.date === addDays(T, 1) ? 'Tomorrow' : short(nextUp.due)}: ${esc(nextUp.name)}, by ${compact(nextUp.due)}` : st().settings.start > addDays(T, 1) ? `Jobs start ${day(st().settings.start)}` : 'No work tomorrow';
  const free = `<section class="free hero ${late ? 'nite1' : ''}"><div class="g"><p>${me().away ? 'You are marked away' : didToday ? 'All done for today' : 'No work today'}</p><p class="dim">${nextTxt}</p>${late ? `<p class="bedl">${bed}</p>` : ''}</div>${art(late ? 'moon-star' : didToday ? 'sparkles' : 'sun')}</section>`;
  const list = when === 'past' ? st().tasks.filter(t => t.date < T).sort((a, b) => b.due - a.due).slice(0, 60) : st().tasks.filter(t => t.date === (when === 'today' ? T : addDays(T, 1))).sort((a, b) => a.due - b.due);
  let last = '';
  return `<div class="hd"><h1 class="cut">${day(T)}</h1><button class="rep" data-do="mess">${ico('camera')}Report</button></div>${mine.map((t, i) => turn(t, late && !i ? 'Past bedtime, your mess is yours' : '')).join('') || free}${needRow()}
  <div class="seg" role="group" aria-label="Day">${[['past', 'Past'], ['today', 'Today'], ['tomorrow', 'Tomorrow']].map(([k, n]) => `<button data-do="when" data-id="${k}" aria-pressed="${when === k}">${n}</button>`).join('')}</div>${me().admin && when !== 'past' && list.some(t => t.st === 'todo') ? `<button class="asg" data-do="assign" data-id="${when === 'today' ? T : addDays(T, 1)}">${ico('users')}Assign</button>` : ''}
  <div>${list.map(t => (when === 'past' && last !== t.date ? (last = t.date, `<h2>${day(t.date)}</h2>`) : '') + row(t)).join('') || '<p class="dim" style="padding:24px 0">No jobs here yet.</p>'}</div>`;
}
// Everything waiting for this person, as one line on Today. Tapping it opens the cards.
function needs() {
  const L = LIVE ? Store.guests.map(g => [`Let ${who(g.member).name} in?`, guestCards(g)]) : []; const r = rentWarn(), a = LIVE ? alertCard() : '';
  if (r) L.push([rentOf(st(), Store.me, now()).day === 1 ? 'Rent is due today' : 'Rent is late', r]);
  for (const c of votesDue()) L.push([`Give ${who(c.by).name} another chance?`, voteCard(c)]); for (const h of asks()) L.push([h.to === Store.me && !h.accepted ? `${who(h.from).name} asks you to take a job` : 'Approve a handoff', ask(h)]);
  for (const t of disputes()) L.push([`Did ${who(t.who).name} do ${t.name.toLowerCase()}?`, judgeCard(t)]); for (const o of outsUp()) if (dayOf(o) === today() && o.going[Store.me] === undefined) L.push([`Hangout today: ${planOf(o) || 'where to?'}`, outCard(o)]);
  if (a) L.push(['Turn on alerts', a]); return L;
}
const needRow = () => { const L = needs(); return L.length ? `<button class="need" data-do="needs"><em>${L.length}</em><span class="g"><b class="cut">${esc(L[0][0])}</b>${L.length > 1 ? `<span class="dim sm">and ${L.length - 1} more</span>` : ''}</span>${ico('chevron-right', 'dim')}</button>` : ''; };
const needSheet = () => sheet('Needs you', needs().map(x => x[1]).join('') || '<p class="dim">Nothing right now.</p>');
function turn(t, bed) {
  const fined = !!t.fineId, n = now(), open = n >= t.start, late = t.st === 'missed', h = st().handoffs.find(h => h.taskId === t.id && h.st === 'open');
  const pct = late ? 100 : open ? Math.min(100, (n - t.start) / (t.due - t.start) * 100) : 0;
  return `<section class="turn ${late ? 'late' : ''}">${bed ? `<p class="bedt">${ico('moon')}${bed}</p>` : ''}${art(t.icon)}<div class="txt"><p class="sm" style="font-weight:600">${late ? 'Deadline passed' : 'Your turn'}</p><h3>${esc(t.name)}</h3><p class="sm">${esc(t.detail)}</p></div>
  <div class="bar"><i style="width:${pct}%"></i></div><p class="sm num">${fined ? `You were fined ${usd(st().settings.fine)}. If 3 roommates say yes, it goes away and you do the job by tomorrow.` : late ? `Was due ${compact(t.due)}. Finish it now.` : open ? `${t.chance ? 'Last chance, due' : 'Due'} ${dateOf(t.due, tzone()) === today() ? '' : 'tomorrow '}${compact(t.due)}${t.chance ? '' : `, ${left(t.due - n)} left`}` : `Opens ${compact(t.start)}, due ${compact(t.due)}`}</p>
  ${t.pay ? `<p class="sm">${esc(who(t.pay.from).name)} owes you ${usd(t.pay.cents)} when it is done</p>` : ''}
  ${h ? `<p class="sm" style="margin-top:8px">Asked ${esc(who(h.to).name)}. ${!h.accepted ? 'Waiting for a yes.' : 'Waiting for admin approval.'}</p>` : ''}
  ${fined ? '' : `<div class="btns"><button class="btn" data-do="finish" data-id="${t.id}" ${open ? '' : 'disabled'}>${ico('camera')}Photo and finish</button>${late || t.pay ? '' : h ? `<button class="btn ghost fit" data-do="cancelHandoff" data-id="${h.id}">Cancel ask</button>` : `<button class="btn ghost fit" data-do="handoff" data-id="${t.id}">Hand off</button>`}</div>`}${late ? chanceBtn(t, fined ? 'wide' : 'mv') : ''}${t.monthly && !late && !t.chance ? `<button class="btn mv" data-do="move" data-id="${t.id}">${ico('calendar-clock')}Move to another day</button>` : ''}</section>`;
}
function ask(h) {
  const t = task(h.taskId), toMe = h.to === Store.me && !h.accepted;
  return `<div class="ask"><b>${toMe ? `${esc(who(h.from).name)} will pay you ${usd(h.cents)}` : 'Approve this handoff?'}</b><p class="dim sm">${toMe ? `Do ${esc(t.name.toLowerCase())} by ${compact(t.due)}` : `${esc(t.name)}: ${esc(who(h.from).name)} to ${esc(nm(h.to))} for ${usd(h.cents)}${h.accepted ? '' : ', not accepted yet'}`}</p>
  <div class="btns"><button class="btn" data-do="${toMe ? 'answer' : 'approve'}" data-id="${h.id}" data-yes="1">${toMe ? 'Accept' : 'Approve'}</button><button class="btn soft" data-do="${toMe ? 'answer' : 'approve'}" data-id="${h.id}">Decline</button></div></div>`;
}
const myChance = t => st().chances.find(c => c.taskId === t.id && c.by === Store.me);
const chanceBtn = (t, c = 'mv') => { const x = myChance(t), v = x?.st === 'open' && voters(st(), x, now()); return v ? `<p class="sm" style="margin-top:10px;font-weight:600">Another chance: ${x.yes.length} of ${yesNeed(st(), x, now())} yeses</p>` : x?.st === 'no' ? '<p class="sm" style="margin-top:10px">Your roommates said no to another chance.</p>' : t.st === 'missed' && canAsk(st(), t, Store.me, now()) ? `<button class="btn ${c}" data-do="askChance" data-id="${t.id}">Ask for another chance</button>` : ''; };
// Requests I still have to answer, and my own fined jobs that can still be saved.
const votesDue = () => st().chances.filter(c => c.st === 'open' && !c.yes.includes(Store.me) && !c.nos?.includes(Store.me) && voters(st(), c, now()).includes(Store.me));
function voteCard(c) { const t = task(c.taskId), v = yesNeed(st(), c, now()); return `<div class="ask"><b>Give ${esc(who(c.by).name)} another chance?</b><p class="dim sm">${esc(t.name)}, due ${short(t.due)}. New deadline: tomorrow, 11:59 PM.</p>${c.note ? `<p class="sm" style="margin-top:4px">“${esc(c.note)}”</p>` : ''}<p class="dim sm">${c.yes.length} of ${v} yeses so far</p><div class="btns"><button class="btn" data-do="voteChance" data-id="${c.id}" data-yes="1">Yes, one more</button><button class="btn soft" data-do="voteChance" data-id="${c.id}">No</button></div></div>`; }
const judgeCard = t => `<div class="ask"><b>Did ${esc(who(t.who).name)} do ${esc(t.name.toLowerCase())}?</b><p class="dim sm">${esc(nm(t.dispute.by))} says it is not done</p><div class="vs"><div><img src="${esc(Store.photo(t.photo))}" alt="Photo sent as done"><span class="dim">${esc(who(t.who).name)}, ${clock(t.doneAt)}</span></div><div><img src="${esc(Store.photo(t.dispute.photo))}" alt="Photo sent as not done"><span class="dim">${esc(nm(t.dispute.by))}, ${clock(t.dispute.at)}</span></div></div>
  <div class="btns"><button class="btn" data-do="judge" data-id="${t.id}">It was done</button><button class="btn red" data-do="judge" data-id="${t.id}" data-yes="1">${now() > t.due ? 'Not done, ' + usd(st().settings.fine) : 'Not done'}</button></div></div>`;
function row(t) {
  const can = canReport(t, Store.me, now()), x = t.fineId && st().fines.find(x => x.id === t.fineId);
  const sub = !t.who ? 'Everyone is away' : `${esc(nm(t.who))}${t.dispute ? ', being checked' : t.st === 'done' ? `, ${t.late ? 'late' : 'done'} ${clock(t.doneAt)}` : t.st === 'missed' ? (x?.st === 'waived' ? ', fine waived' : x ? '' : ', missed') : `, by ${compact(t.due)}`}`;
  return `<div class="row"><button data-do="task" data-id="${t.id}" aria-label="${esc(t.name)}">${t.st === 'done' ? `<img class="th" style="width:52px;height:52px" src="${esc(Store.photo(t.photo))}" alt="Photo of finished job">` : `<span class="ic big">${art(t.icon, 'still')}</span>`}</button><button class="g" data-do="task" data-id="${t.id}"><b class="cut">${esc(t.name)}</b><span class="dim sm cut">${sub}</span></button>${x?.st === 'on' ? `<b class="sm bad">${usd(x.cents)} fine</b>` : t.st === 'open' ? '<span class="sm dim">Not done</span>' : ''}${canCook(st(), t, Store.me, now()) ? `<button class="btn soft mini" data-do="cooked" data-id="${t.id}">I cooked</button>` : ''}${can ? `<button class="flag" data-do="report" data-id="${t.id}" aria-label="Report ${esc(t.name)} as not done">${ico('flag')}</button>` : ''}${t.who ? av(who(t.who)) : ''}</div>`;
}

// Admin: hand out one day's jobs by hand.
function assignSheet(d, open) {
  const L = st().tasks.filter(t => t.date === d && t.st === 'todo').sort((a, b) => a.due - b.due || (a.name < b.name ? -1 : 1)), P = here().filter(m => !isAway(m, d)), top = dlg.open ? dlg.scrollTop : 0;
  sheet(d === today() ? 'Assign today' : 'Assign tomorrow', `<p class="dim">Tap a job, then pick who does it.</p><div class="cbs" style="margin-top:12px">${L.map(t => `<div class="asj"><button class="cb" data-aj="${t.id}" aria-expanded="${open === t.id}">${art(t.icon, 'still')}<span class="g cut">${esc(t.name)}</span>${t.who ? `<span class="dim sm">${esc(nm(t.who))}</span>${av(who(t.who))}` : '<span class="bad sm">Nobody</span>'}</button>${open === t.id ? faces(P, id => id === t.who) : ''}</div>`).join('') || '<p style="padding:14px 0">Every job is done.</p>'}</div>${L.length ? '<div class="btns"><button class="btn soft" id="sp">Split evenly</button><button class="btn" data-do="close">Done</button></div>' : ''}`, r => {
    $$('[data-aj]', r).forEach(b => b.onclick = () => assignSheet(d, open === b.dataset.aj ? null : b.dataset.aj)); $$('[data-w]', r).forEach(b => b.onclick = () => step('assign', { id: open, to: b.dataset.w }, () => assignSheet(d)));
    if ($('#sp', r)) $('#sp', r).onclick = () => step('split', { date: d }, () => { assignSheet(d); toast('Split evenly'); });
  }); dlg.scrollTop = top;
}

/* ---------- money ---------- */
// One list of everything that moves money: expenses, handoffs, fines and payments.
function feed(withId) {
  const S = st(), M = Store.me, out = [];
  for (const e of S.exps) if (inExp(e, M) && !(e.sys && e.del)) out.push({ del: e.del, log: e.log, k: e.sys ? 'hand' : 'exp', id: e.id, at: e.at, name: e.desc, ic: e.sys ? art('pay', 'still') : itemIcon(e.desc), sub: `${esc(nm(e.paidBy))} ${e.sys ? 'did it' : 'paid ' + usd(e.cents)}`, net: e.paidBy === M ? e.cents - (e.split[M] || 0) : -(e.split[M] || 0), who: e.paidBy === M ? Object.keys(e.split) : [e.paidBy], pic: e.photo });
  for (const x of S.fines) if (!x.rent || x.who === M || me().admin) out.push({ k: 'fine', id: x.id, at: x.at, name: x.name, ic: art(x.icon, 'still'), sub: `${esc(nm(x.who))} fined ${usd(x.cents)}${x.st === 'waived' ? ', waived' : ''}`, net: x.st === 'waived' ? 0 : x.who === M ? -x.cents : x.shares?.[M] || 0, who: x.who === M ? Object.keys(x.shares || {}) : [x.who] });
  for (const p of S.pays) if (inPay(p, M)) out.push({ del: p.del, log: p.log, k: 'pay', id: p.id, at: p.at, name: `${nm(p.from)} paid ${p.to === M ? 'you' : who(p.to).name}`, ic: art('pay', 'still'), sub: p.to === M ? 'Paid to you' : 'You paid', cents: p.cents, who: [p.from, p.to] });
  return out.filter(x => !withId || x.who.includes(withId)).sort((a, b) => b.at - a.at);
}
const line = e => { const l = e.del && e.log?.findLast(x => x.k === 'del'), sub = e.del ? `Deleted${l ? ` by ${l.by === Store.me ? 'you' : esc(nm(l.by))}, ${short(l.at)}` : ''}` : `${e.sub}, ${short(e.at)}${e.log?.some(x => x.k === 'edit') ? ', edited' : ''}`;
  return `<button class="row ${e.del ? 'gone2' : ''}" data-do="${{ exp: 'exp', hand: 'exp', fine: 'fine', pay: 'pay' }[e.k]}" data-id="${e.id}"><span class="ic big ${e.del ? '' : e.k === 'pay' ? 'yel' : e.net > 0 ? 'grn' : e.net < 0 ? 'rd' : ''}">${e.ic}</span><span class="g"><b class="cut">${esc(e.name)}</b><span class="dim sm cut num">${sub}</span></span><span class="r">${e.k === 'pay' ? `<b class="num pd">${usd(e.cents)}</b>` : e.net ? `<b class="num ${e.net > 0 ? 'good' : 'bad'}">${e.net > 0 ? '+' : ''}${usd(e.net)}</b>` : '<span class="dim sm">Not you</span>'}</span></button>`; };
const byMonth = L => { let m0 = ''; return L.map(e => { const m = f(e.at, { month: 'long', year: 'numeric' }); return (m !== m0 && (m0 = m) ? `<p class="dim sm mon">${m}</p>` : '') + line(e); }).join(''); };
const changes = (x, first) => `<h2>Changes</h2><div class="log"><p>${first}</p>${(x.log || []).map(l => `<p>${l.by === Store.me ? 'You' : esc(nm(l.by))} ${{ edit: 'changed it', del: 'deleted it', back: 'restored it' }[l.k]}${l.k === 'edit' && l.cents ? ` (was ${usd(l.cents)})` : ''}<span class="dim">${short(l.at)}, ${clock(l.at)}</span></p>`).join('')}</div>`;
function vMoney() {
  const b = balances(st(), Store.me), ppl = [...new Set([...others().map(m => m.id), ...Object.keys(b)])].map(id => [id, b[id] || 0]).filter(([id, v]) => v || !who(id).gone).sort((x, y) => Math.abs(y[1]) - Math.abs(x[1])), up = ppl.reduce((s, [, v]) => s + Math.max(v, 0), 0), dn = ppl.reduce((s, [, v]) => s + Math.max(-v, 0), 0), net = up - dn, big = Math.max(...ppl.map(([, v]) => Math.abs(v)), 1);
  const mon = today().slice(0, 7), ex = st().exps.filter(e => !e.del && !e.sys && (e.split[Store.me] || e.paidBy === Store.me) && dateOf(e.at, tzone()).startsWith(mon)), all = feed(), F = all.filter(e => kind === 'all' || e.k === kind);
  const fines = st().fines.filter(x => x.st === 'on' && dateOf(x.at, tzone()).startsWith(mon)).reduce((s, x) => s + (x.who === Store.me ? -x.cents : x.shares?.[Store.me] || 0), 0);
  return `<section class="bal"><p>${net > 0 ? 'You are owed' : net < 0 ? 'You owe' : 'All settled up'}</p><p class="fig num" id="net" data-v="${Math.abs(net)}">${cash(Math.abs(net))}</p>${up || dn ? `<div class="two2">${up ? `<i style="flex:${up};background:#7fdcae"></i>` : ''}${dn ? `<i style="flex:${dn};background:#ff9279"></i>` : ''}</div><div class="ends num"><span>Coming in ${usd(up)}</span><span>Going out ${usd(dn)}</span></div>` : ''}</section>
  <div class="stats num"><div><b>${usd(ex.reduce((s, e) => s + e.cents, 0))}</b><span>Shared bills</span></div><div><b>${usd(ex.reduce((s, e) => s + (e.split[Store.me] || 0), 0))}</b><span>Your share</span></div><div><b>${fines > 0 ? '+' : ''}${usd(fines)}</b><span>From fines</span></div></div>
  <button class="row" style="background:var(--soft);border-radius:18px;padding:12px 14px;margin-top:10px;border:0" data-do="fund"><span class="ic" style="background:var(--sun);color:#1b1500">${ico('piggy-bank')}</span><span class="g"><b>Apartment fund</b><span class="dim sm">${me().admin && st().fund.some(x => x.wait) ? 'Money to confirm' : 'For hangouts'}</span></span><b class="num">${usd(fundOf(st()))}</b></button>
  ${ppl.length ? `<h2>People</h2><div>${ppl.map(([id, v]) => `<div class="row"><button data-do="ledger" data-id="${id}" aria-label="${esc(who(id).name)}">${av(who(id))}</button><button class="g" data-do="ledger" data-id="${id}"><span class="cut num"><b>${esc(who(id).name)}</b> <span class="${v > 0 ? 'good' : v < 0 ? 'bad' : 'dim'} sm">${v ? `${v > 0 ? 'owes you' : 'you owe'} ${usd(Math.abs(v))}` : 'settled up'}</span></span>${v ? `<span class="pb"><i class="${v < 0 ? 'neg' : ''}" style="width:${Math.max(4, Math.abs(v) / big * 100)}%"></i></span>` : ''}</button>${v ? `<button class="btn soft mini" data-do="settle" data-id="${id}">Settle</button>` : ico('chevron-right', 'dim')}</div>`).join('')}</div>` : ''}
  <h2>Activity</h2><div class="line" data-keep="kind">${[['all', 'All'], ['exp', 'Expenses'], ['fine', 'Fines'], ['hand', 'Handoffs'], ['pay', 'Payments']].map(([k, n]) => `<button class="tag" data-do="kind" data-id="${k}" aria-pressed="${kind === k}">${n}</button>`).join('')}</div>
  <div>${byMonth(F) || '<p class="dim" style="padding:24px 0">Nothing here yet.</p>'}</div>`;
}

/* ---------- outings and fund ---------- */
const outsUp = () => me().noOut || me().away ? [] : st().outings.filter(o => dayOf(o) >= today() || (me().admin && dayOf(o) >= addDays(today(), -3) && planOf(o) && payOf(o) === 'fund' && !o.cents)).sort((a, b) => dayOf(a) < dayOf(b) ? -1 : 1).slice(0, 1);
const votes = i => `${i.votes.length} vote${i.votes.length === 1 ? '' : 's'}`;
function outCard(o) {
  const D = dayOf(o), b = bestTime(st(), D), plan = planOf(o), H = here(), inn = H.filter(m => o.going[m.id]), mine = o.going[Store.me];
  const bill = plan && D <= today() && !o.cents && (payOf(o) !== 'fund' || me().admin);
  const w = D === today() ? 'Today' : f(at(D, 720, tzone()), { weekday: 'long' }), sub = o.cents ? usd(o.cents) + ' paid from the fund' : !plan ? 'No suggestions yet' : `${votes(topIdea(o))}, ${payOf(o) === 'fund' ? 'the fund pays' : 'we pay ourselves'}`;
  return `<section class="out"><button class="top" data-do="${plan ? 'votes' : 'plan'}" data-id="${o.id}"><span class="date"><small>${f(at(D, 720, tzone()), { month: 'short' })}</small><b>${+D.slice(8)}</b></span><span class="g"><b class="cut">${plan ? esc(plan) : 'Where to?'}</b><span class="dim sm cut">${w} at ${hm(pad(b.h) + ':00')}</span><span class="dim sm cut">${sub}</span></span>${ico('chevron-right', 'dim')}</button>${inn.length ? `<div class="faces">${inn.map(av).join('')}<span class="dim sm">${inn.length} going</span></div>` : ''}
  <div class="btns">${!plan ? '' : mine === undefined ? `<button class="btn" data-do="going" data-id="${o.id}" data-yes="1">I’m in</button><button class="btn soft" data-do="going" data-id="${o.id}">Can’t</button>` : `<button class="btn soft" data-do="going" data-id="${o.id}" ${mine ? '' : 'data-yes="1"'}>${mine ? 'You’re in' : 'Join after all'}</button>`}${bill ? `<button class="btn soft" data-do="bill" data-id="${o.id}">Add bill</button>` : o.cents ? '' : `<button class="btn ${plan ? 'soft' : ''}" data-do="${(o.ideas || []).length > 2 ? 'votes' : 'plan'}" data-id="${o.id}">${(o.ideas || []).length > 2 ? 'Vote' : plan ? 'Suggest' : 'Suggest a plan'}</button>`}</div></section>`;
}
function planSheet(id) {
  const o = st().outings.find(o => o.id === id), n = (o.ideas || []).length, T = today(); let pay = 'split', day = o.id < T ? T : o.id;
  sheet('Where to?', `<input class="in" id="oi" maxlength="40" placeholder="Bowling" aria-label="Where to?" style="margin:0"><p class="dim sm" style="margin:16px 0 4px">Which day?</p><div class="line" style="gap:8px">${Array.from({ length: 14 }, (_, i) => addDays(T, i)).map((d, i) => `<button class="tag" data-dy="${d}">${i ? `${DAYS[weekday(d)]} ${+d.slice(8)}` : 'Today'}</button>`).join('')}</div><div class="seg" style="margin:12px 0 0"><button data-pw="split">We pay ourselves</button><button data-pw="fund">Use the fund</button></div><div class="btns"><button class="btn" id="oa">Suggest plan</button></div>`, r => {
    const markD = () => $$('[data-dy]', r).forEach(b => b.setAttribute('aria-pressed', b.dataset.dy === day)); markD(); $$('[data-dy]', r).forEach(b => b.onclick = () => { day = b.dataset.dy; markD(); }); $('[data-dy][aria-pressed=true]', r)?.scrollIntoView({ inline: 'center', block: 'nearest' });
    const mark = () => $$('[data-pw]', r).forEach(b => b.setAttribute('aria-pressed', b.dataset.pw === pay)); mark(); $$('[data-pw]', r).forEach(b => b.onclick = () => { pay = b.dataset.pw; mark(); });
    $('#oa', r).onclick = () => step('suggest', { id, text: $('#oi', r).value, pay, day }, () => votesSheet(id));
  }, n ? `<button class="pill" data-do="votes" data-id="${id}" aria-label="See ${n} suggested plans">${ico('list')}${n}</button>` : '');
}
function votesSheet(id) {
  const o = st().outings.find(o => o.id === id), L = [...(o.ideas || [])].sort((a, b) => b.votes.length - a.votes.length);
  sheet('Plans', `<p class="dim">Tap one to vote. Most votes wins.</p>${L.map(i => `<button class="opt" data-v2="${i.id}" aria-pressed="${i.votes.includes(Store.me)}"><span class="g"><b class="cut">${esc(i.text)}</b><span class="dim sm cut">${f(at(i.day || o.id, 720, tzone()), { weekday: 'short', month: 'short', day: 'numeric' })}, ${votes(i)}, ${i.pay === 'fund' ? 'fund pays' : 'we pay'}</span></span><span class="fc">${i.votes.slice(0, 3).map(v => av(who(v))).join('')}</span><span class="ck">${ico('check')}</span></button>`).join('')}${L.some(i => i.by === Store.me) && !o.cents ? '<button class="btn mv2" id="um">Remove my suggestion</button>' : ''}`, r => { if ($('#um', r)) $('#um', r).onclick = () => step('unsuggest', { id, idea: L.find(i => i.by === Store.me).id }, () => votesSheet(id)); $$('[data-v2]', r).forEach(b => b.onclick = () => step('vote', { id, idea: b.dataset.v2 }, () => votesSheet(id))); },
    L.length < 3 ? `<button class="pill" data-do="plan" data-id="${id}">${ico('plus')}Suggest</button>` : '');
}
function billSheet(id) {
  const o = st().outings.find(o => o.id === id); if (payOf(o) !== 'fund') return expSheet(null, { desc: planOf(o), ids: here().filter(m => o.going[m.id]).map(m => m.id) });
  sheet('Pay from the fund', `<p class="dim num">${usd(fundOf(st()))} in the fund</p><input class="in money num" id="oc" inputmode="decimal" placeholder="$0.00" aria-label="Bill"><div class="btns"><button class="btn" id="of">Pay</button></div>`, r => $('#of', r).onclick = () => run('outBill', { id, cents: cents($('#oc', r).value) }, 'Paid from the fund'));
}
function fundSheet() {
  const S = st(), adm = me().admin;
  sheet('Apartment fund', `<p class="fig num">${cash(fundOf(S))}</p><p class="dim">For hangouts and shared treats</p><label class="f">Put money in<input class="in num" id="ga" inputmode="decimal" placeholder="$0.00"></label><div class="btns"><button class="btn" id="gb">Add to fund</button></div><p class="dim sm" style="margin-top:8px">Hand the cash or Zelle to the admin${adm ? '' : ', who then confirms it'}.</p>
  ${[...S.fund].sort((a, b) => b.at - a.at).map(x => `<div class="row">${av(who(x.who))}<span class="g"><b class="cut">${x.cents > 0 ? esc(nm(x.who)) : esc(x.label)}</b><span class="dim sm">${x.wait ? 'Waiting for admin' : short(x.at)}</span></span>${x.wait && adm ? `<button class="btn soft mini" data-do="chipOk" data-id="${x.id}" data-yes="1">Got ${usd(x.cents)}</button><button class="flag" data-do="chipOk" data-id="${x.id}" aria-label="Not received">${ico('x')}</button>` : `<b class="num ${x.cents > 0 ? 'good' : ''}">${x.cents > 0 ? '+' : ''}${usd(x.cents)}</b>`}</div>`).join('')}`, r => $('#gb', r).onclick = () => run('chip', { cents: cents($('#ga', r).value) }, adm ? 'Added' : 'Waiting for the admin'));
}

/* ---------- house ---------- */
const AREAS = [['Kitchen', ['utensils', 'moon-star', 'cooking-pot', 'flame', 'refrigerator', 'trash-2', 'microwave']], ['Living', ['sun', 'brush', 'droplets', 'sofa']], ['Bathroom', ['shower-head']]];
const openG = new Set();
const nowMin = () => { const p = parts(now(), tzone()); return p.hour * 60 + p.minute; }, minHm = n => hm(`${pad(Math.floor(n / 60) % 24)}:${pad(n % 60)}`);
const isHome = m => !m.away && homeSpans(m, today()).some(([a, b]) => a <= nowMin() && nowMin() < b);
function state(m) {
  if (m.away) return 'Away' + (m.away.until ? ` until ${short(at(m.away.until, 720, tzone()))}` : ''); const n = nowMin(), sp = homeSpans(m, today()), cur = sp.find(([a, b]) => a <= n && n < b), nx = sp.find(([a]) => a > n);
  return cur ? cur[1] >= 1440 ? 'Home' : `Home until ${minHm(cur[1])}` : nx ? `Home at ${minHm(nx[0])}` : 'Out today';
}
function freeText(m) { const d = m.free && Object.keys(m.free).map(Number); return !d ? 'Can do jobs any day' : `Can do jobs ${d.length === 7 ? 'every day' : dayList(d)}`; }
function vHouse() {
  const S = st(), H = here(), adm = me().admin, jobs = S.jobs.filter(j => !j.gone), T = today();
  const since = addDays(T, -14), score = H.map(m => [m, S.tasks.filter(t => t.who === m.id && t.st === 'done' && t.date > since).reduce((s, t) => s + effort(S, t), 0)]).sort((a, b) => b[1] - a[1]), top = Math.max(1, ...score.map(s => s[1]));
  const area = ([n, ic]) => { const L = S.tasks.filter(t => t.date === T && ic.includes(t.icon)), d = L.filter(t => t.st === 'done').length, miss = L.some(t => t.st === 'missed'); return `<div><b style="font-size:15px" class="cut">${n}</b><span class="cut" style="display:block;${miss ? 'color:var(--bad)' : d && d === L.length ? 'color:var(--good)' : ''}">${!L.length ? 'No jobs' : miss ? 'Missed' : d === L.length ? 'All done' : `${d} of ${L.length} done`}</span></div>`; };
  const people = (n, L) => L.length ? `<div class="io ${n === 'In' ? '' : 'gone'}"><b class="lab">${n}<span>${L.length}</span></b><div class="line">${L.map(m => `<button class="who" data-do="person" data-id="${m.id}">${av(m)}<b class="cut">${esc(m.name)}</b><small>Room ${esc(m.room)}</small></button>`).join('')}</div></div>` : '';
  const byRoom = L => [...L].sort((a, b) => a.room < b.room ? -1 : a.room > b.room ? 1 : 0);
  const jobRow = j => { const nx = S.tasks.filter(t => t.jobId === j.id && t.st === 'todo').sort((a, b) => a.due - b.due)[0]; return `<div class="row jr">${art(j.icon, j.on ? '' : 'still off')}<button class="g" data-do="${adm ? 'job' : 'none'}" data-id="${j.id}"><b class="cut">${esc(j.name)}</b><span class="dim sm cut">${!j.on ? 'Off' : nx?.who ? `${esc(nm(nx.who))}, ${nx.date === T ? 'today' : nx.date === addDays(T, 1) ? 'tomorrow' : short(nx.due)}` : j.monthly ? `Next on ${short(at(nextRun(j, addDays(T, 1)), 720, tzone()))}` : repeats(j)}</span></button>${adm ? `<button class="sw" role="switch" aria-checked="${j.on}" aria-label="${esc(j.name)}" data-do="jobOn" data-id="${j.id}"></button>` : ''}</div>`; };
  const groups = [['Every day', jobs.filter(j => !j.monthly && !j.alt && j.days.length === 7)], ['A few times a week', jobs.filter(j => j.alt || (!j.monthly && j.days.length < 7))], ['Twice a month', jobs.filter(j => j.monthly && j.twice)], ['Once a month', jobs.filter(j => j.monthly && !j.twice && j.two == null)], ['Every 2 months', jobs.filter(j => j.monthly && j.two != null)]];
  return `<h1 class="cut">${esc(S.settings.name)}</h1><p class="dim sm">Bedtime ${hm(S.settings.bedtime)}</p>
  <section class="ios">${people('In', byRoom(H.filter(isHome)))}${people('Out', byRoom(H.filter(m => !isHome(m))))}</section><div class="stats">${AREAS.map(area).join('')}</div>
  ${me().noOut || me().away ? '' : `<h2>Hangout</h2>${outsUp().map(outCard).join('') || '<p class="dim">The next one opens in a few days.</p>'}`}
  ${rentCard()}
  <h2>Reports</h2>${messAsks().map(x => `<div class="ask"><b>Fine ${esc(who(x.who).name)} ${usd(S.settings.fine)}?</b><p class="dim sm">${esc(who(x.by).name)}: ${esc(x.note)}${x.night ? ' (after bedtime)' : ''}</p><img class="photo" style="margin-top:10px;max-height:190px" src="${esc(Store.photo(x.photo))}" alt="The mess"><div class="btns"><button class="btn red" data-do="judgeMess" data-id="${x.id}" data-yes="1">Approve fine</button><button class="btn soft" data-do="judgeMess" data-id="${x.id}">Decline</button></div></div>`).join('')}
  <div class="line" style="gap:10px;margin-top:10px">${[...S.messes].filter(x => !(adm && x.st === 'open')).sort((a, b) => b.at - a.at).map(x => `<button class="mess" data-do="seeMess" data-id="${x.id}"><img src="${esc(Store.photo(x.photo))}" alt="Reported mess"><span><b class="cut">${esc(x.note)}</b><span class="dim sm cut">${esc(nm(x.who))}, ${short(x.at)}${x.night ? ', after bedtime' : ''}</span><span class="sm ${x.st === 'fined' ? 'bad' : 'dim'}">${{ open: 'Waiting for admin', fined: usd(S.settings.fine) + ' fine', no: 'Declined' }[x.st]}</span></span></button>`).join('') || (messAsks().length ? '' : '<p class="dim">No messes reported. Keep it up.</p>')}</div>
  <h2>Work done, last 2 weeks</h2><div>${score.map(([m, n]) => `<div class="score">${av(m)}<span><b class="cut" style="display:block">${esc(m.name)}</b>${m.light ? '<span class="dim" style="font-size:13px">Light load</span>' : ''}</span><span class="pb"><i style="width:${n / top * 100}%"></i></span><span class="num sm" style="text-align:end">${often(n)}</span></div>`).join('')}</div>
  <h2>Jobs${adm ? `<span class="hbt"><button data-do="shuffle" aria-label="Reshuffle tomorrow">${ico('shuffle')}</button><button data-do="job" aria-label="Add job">${ico('plus')}</button></span>` : ''}</h2>${adm ? `<p class="sm dim">One job a day and a day off every week. Fewer days means more jobs on those days, never more than 3.</p>` : ''}
  <div class="jgs">${groups.filter(g => g[1].length).map(([n, L]) => { const o = openG.has(n); return `<div class="jg"><button class="jh" data-do="openG" data-id="${n}" aria-expanded="${o}"><b class="g">${n}</b><span class="mini">${o ? '' : L.filter(j => j.on).map(j => art(j.icon)).join('')}</span>${ico('chevron-down')}</button>${o ? (n === 'Every day' ? [...L].sort((a, b) => a.to < b.to ? -1 : 1) : L).map(jobRow).join('') : ''}</div>`; }).join('')}</div>
  <h2>Apartment rules${adm ? `<span class="hbt"><button data-do="rules" aria-label="Edit rules">${ico('pencil')}</button></span>` : ''}</h2><div class="rules">${(S.settings.rules || RULES).map(x => `<p>${ico('check')}<span>${esc(x)}</span></p>`).join('')}</div><p class="dim sm" style="margin-top:10px">Break one and anyone can report it with a photo. The ${usd(S.settings.fine)} fine is split equally between everyone else.</p>`;
}
const ord = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
// Rent: your own card. The admin also gets everyone's list.
function rentWarn() {
  const r = rentOf(st(), Store.me, now()); if (!r.owed || me().admin) return ''; const fine = usd(st().settings.fine);
  return `<button class="ask warn" data-do="rent" data-id="${Store.me}">${art('rent')}<span class="g"><b>${r.fined ? `Late rent, ${fine} fine added` : r.day === 1 ? 'Rent is due today' : r.day <= 10 ? 'Rent is late' : 'Rent not paid'}</b><span class="sm">${usd(r.owed)} left${r.day <= 10 ? `. Pay by the 10th or get a ${fine} fine` : ''}</span></span></button>`;
}
function rentLine(r) { return r.state === 'none' ? 'No rent' : r.state === 'clear' ? 'All clear this month' : r.state === 'part' ? `Partly paid, ${usd(r.owed)} left` : `${usd(r.owed)} owed`; }
function rentTotal() {
  const R = here().map(m => rentOf(st(), m.id, now())), due = R.reduce((s, r) => s + r.cents, 0), paid = R.reduce((s, r) => s + r.paid, 0), all = here().reduce((s, m) => s + (m.rent || 0), 0);
  return `<div class="free" style="margin:0 0 6px;padding:16px 18px"><p class="num" style="font-size:20px">${due ? `${usd(paid)} of ${usd(due)}` : `${usd(all)} a month`}</p>${due ? `<span class="pb" style="display:block;height:10px;background:var(--line)"><i style="width:${paid / due * 100}%"></i></span><p class="dim sm" style="margin-top:8px">Collected for ${f(now(), { month: 'long' })}</p>` : ''}</div>`;
}
function rentCard() {
  const r = rentOf(st(), Store.me, now()), adm = me().admin, total = r.cents + r.late, paid = Math.max(0, total - r.owed), mon = f(now(), { month: 'long' });
  return `<h2>Your rent</h2><button class="free" style="display:block;width:100%;margin:0;padding:18px 20px" data-do="rent" data-id="${Store.me}"><span style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><b style="font-size:26px;letter-spacing:-.02em" class="num ${r.state === 'clear' ? 'good' : ''}">${r.state === 'none' ? (me().rent ? `${usd(me().rent)} a month` : 'No rent') : r.state === 'clear' ? 'Good for ' + mon : usd(r.owed) + ' left'}</b><span class="sm ${r.state === 'due' ? 'bad' : 'dim'}">${{ none: me().rent ? `Starts ${short(at(me().rentFrom + '-01', 720, tzone()))}` : '', clear: 'Paid', part: 'Partly paid', due: 'Not paid' }[r.state]}</span></span>${r.state === 'none' ? '' : `<span class="pb" style="display:block;height:10px;background:var(--line)"><i style="width:${total ? paid / total * 100 : 100}%"></i></span><span class="dim sm num" style="display:block;margin-top:8px">${usd(paid)} paid of ${usd(total)}${r.late ? `, includes ${usd(r.late)} from before` : ' for ' + mon}</span><span class="dim sm" style="display:block">Due on the 1st, last day is the 10th</span>`}</button>
  ${r.owed && !adm ? `<p class="sm bad" style="margin-top:8px;font-weight:500">${r.fined ? `A ${usd(st().settings.fine)} late fine was added.` : `Not paid by the 10th means a ${usd(st().settings.fine)} fine.`}</p>` : ''}<p class="dim sm" style="margin-top:8px">Only you${adm ? '' : ' and the admin'} can see this.</p>${adm ? `<h2>Everyone’s rent</h2>${rentTotal()}<div>${here().filter(m => m.id !== Store.me).map(m => { const x = rentOf(st(), m.id, now()); return `<div class="row">${av(m)}<button class="g" data-do="rent" data-id="${m.id}"><b class="cut">${esc(m.name)}</b><span class="sm cut num ${x.state === 'clear' ? 'good' : x.state === 'due' ? 'bad' : 'dim'}">${x.state === 'none' && m.rent ? `${usd(m.rent)}, starts ${short(at(m.rentFrom + '-01', 720, tzone()))}` : rentLine(x)}</span></button><button class="btn soft mini" data-do="rent" data-id="${m.id}">${x.state === 'none' ? (m.rent ? 'View' : 'Set rent') : x.owed ? 'Add payment' : 'View'}</button></div>`; }).join('')}</div>` : ''}`;
}

/* ---------- first login ---------- */
// First login. Pick who you are (once, for good), then your days.
function welcome() {
  hi ||= { step: 0, id: null };
  const L = here(), m = who(hi.id), pick = hi.step === 0;
  $('#app').innerHTML = `${LIVE ? '' : '<button id="trial" data-do="trial"><span class="cut">Trial: first login</span><b>Change</b></button>'}<div id="hi"><div class="dots">${[0, 1].map(i => `<i class="${i <= hi.step ? 'on' : ''}"></i>`).join('')}</div><div class="${hi.anim === hi.step ? '' : 'enter'}" style="padding-top:26px">${pick
    ? `<span class="logo" style="margin-bottom:22px">${LOGO}Dera</span><h1>Who are you?</h1><p class="dim" style="margin-bottom:18px">${LIVE && Store.email ? `Signed in as ${esc(Store.email)}` : 'Pick your name'}</p><div class="whos">${L.map(x => `<button data-me="${x.id}" ${x.ready ? 'disabled' : ''} aria-pressed="${hi.id === x.id}"><span class="tick">${av(x)}<em>${ico('check')}</em></span><b class="cut">${esc(x.name)}</b>${x.ready ? '<small>Taken</small>' : x.room ? `<small>Room ${esc(x.room)}</small>` : ''}</button>`).join('')}</div>${LIVE ? `${L.some(x => x.ready) ? '<p class="dim sm" style="margin-top:16px">Your name says Taken? Sign in with the same Google account you used before, or sign out on the other device first.</p>' : ''}<button class="btn mv2" id="so">Use another Google account</button>` : ''}`
    : `<h1>Hi ${esc(m.name)}</h1><p class="dim" style="margin-bottom:20px">Which days and times can you do jobs?</p><div id="wkx"></div>`}</div><div class="push"></div><div class="btns">${pick ? '' : '<button class="btn soft fit" id="hb">Back</button>'}<button class="btn" id="hx" ${pick && !hi.id ? 'disabled' : ''}>${!pick ? 'Open Dera' : hi.id ? `I am ${esc(m.name)}` : 'Pick yourself'}</button></div></div>`;
  hi.anim = hi.step; const R = $('#hi'); if (!pick) hi.get = weekUI($('#wkx', R), hi.free ?? m.free);
  $$('[data-me]', R).forEach(b => b.onclick = () => { hi.id = b.dataset.me; hi.free = undefined; const y = R.scrollTop; LIVE ? gate() : welcome(); $('#hi').scrollTop = y; });
  if ($('#hb')) $('#hb').onclick = () => { hi.free = hi.get(); hi.step = 0; LIVE ? gate() : welcome(); };
  $('#hx').onclick = async () => { if (pick) { hi.step = 1; return welcome(); } const asked = LIVE && canPush() && Notification.permission === 'default' ? Notification.requestPermission().catch(() => {}) : null; const old = Store.me; Store.me = hi.id; fresh = true; if (!await run('welcome', { free: hi.get() }, LIVE ? '' : 'Welcome to Dera')) { Store.me = old; return; } pinged = now(); if (LIVE && Store.st === 'in') { toast('Welcome to Dera'); await asked; await checkAlerts(); render(); } };
}

/* ---------- sheets ---------- */
const dlg = $('#sheet');
function sheet(title, body, wire, extra = '') {
  $('div', dlg).innerHTML = `<div class="sh"><span class="cut" style="flex:1">${title}</span>${extra}<button data-do="close" aria-label="Close">${ico('x')}</button></div>${body}`;
  dlg.classList.remove('tall'); dlg.onsubmit = null; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; wire?.($('div', dlg));
}
const close = () => dlg.open && dlg.close();
dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
dlg.addEventListener('close', render);
let toastT; function toast(m) { const t = $('#toast'); try { t.hidePopover(); } catch {} t.innerHTML = `<span>${esc(m)}</span>`; t.className = m.length > 22 ? 'long' : tab === 'house' && me().admin ? 'short in' : 'short'; try { t.showPopover(); } catch {} clearTimeout(toastT); toastT = setTimeout(() => { try { t.hidePopover(); } catch {} }, 2600); }
async function run(type, a, ok) {
  if (run.busy) return false; run.busy = true; const slow = setTimeout(() => toast('Saving…'), 900);
  try { await Store.do(type, a); } catch (e) { if (LIVE && e.status === 401) { Store.st = 'out'; close(); render(); } toast(e.message); return false; } finally { clearTimeout(slow); run.busy = false; }
  close(); render(); if (ok) toast(ok); return true;
}
const step = async (type, a, then) => { if (run.busy) return; run.busy = true; try { await Store.do(type, a); then(); } catch (e) { toast(e.message); } finally { run.busy = false; } };
const sure = (title, text, label, go) => sheet(title, `<p class="dim">${text}</p><div class="btns"><button class="btn soft" data-do="close">Cancel</button><button class="btn red" id="sure">${label}</button></div>`, r => $('#sure', r).onclick = go);

// Picks a photo and shrinks it. With cam it opens the phone's camera straight away.
function getPhoto(cam, use) {
  $('#camera')?.remove(); const i = Object.assign(document.createElement('input'), { type: 'file', accept: 'image/*', hidden: true, id: 'camera' }); if (cam) i.setAttribute('capture', 'environment'); document.body.append(i);
  i.onchange = async () => {
    const file = i.files[0]; i.remove(); if (!file) return;
    try {
      const url = URL.createObjectURL(file), img = new Image(); img.src = url; await img.decode();
      const k = Math.min(1, 1280 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas'); c.width = img.naturalWidth * k; c.height = img.naturalHeight * k; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      const up = setTimeout(() => toast('Sending photo…'), 500); let id; try { id = await Store.addPhoto(c.toDataURL('image/jpeg', .72)); } catch (e) { return toast(e.message); } finally { clearTimeout(up); } use(id);
    } catch (e) { console.warn(e); toast('That file is not a photo this phone can open'); }
  };
  i.click();
}
const two = (id = 'px') => `<div class="btns" style="margin-top:0"><button class="btn soft" id="${id}c">${ico('camera')}Camera</button><button class="btn soft" id="${id}g">${ico('image')}Gallery</button></div>`;
const wireTwo = (r, use, id = 'px') => { $('#' + id + 'c', r).onclick = () => getPhoto(true, use); $('#' + id + 'g', r).onclick = () => getPhoto(false, use); };
function yay(t) {
  const y = $('#yay'); y.innerHTML = Array.from({ length: 34 }, (_, i) => `<u style="left:${i * 3}%;--x:${(i * 37 % 120) - 60}px;background:${[CO, TE, WH, NV][i % 4]};animation-delay:${(i * 7 % 10) / 18}s"></u>`).join('') + `${art(t.icon)}<h1>${esc(t.name)}, done</h1>`;
  try { y.showPopover(); setTimeout(() => y.hidePopover(), 1900); y.onclick = () => y.hidePopover(); } catch {}
}
function report(t) {
  const done = t.st === 'done', fine = usd(st().settings.fine), direct = me().admin || !done; let pic = null;
  const draw = () => sheet(`Report ${esc(t.name.toLowerCase())}`, `<p class="dim" style="margin-bottom:14px">${done ? `${esc(who(t.who).name)} marked this done. Show that it is not.` : `${esc(who(t.who).name)} missed the deadline. Show that it is still not done.`}</p>${pic ? `<img class="photo" src="${esc(Store.photo(pic))}" alt="Your photo"><div style="height:10px"></div>` : `<div style="width:130px;margin:0 auto 14px">${art(t.icon)}</div>`}${two()}<div class="btns"><button class="btn red" id="go" ${pic ? '' : 'disabled'}>${!direct ? 'Send to admin' : now() > t.due ? `Report, ${fine} fine` : 'Send it back'}</button></div>${done && now() > t.due ? '<button class="btn mv2" id="nm">It’s a new mess someone made after</button>' : ''}`, r => { if ($('#nm', r)) $('#nm', r).onclick = () => messSheet(pic); wireTwo(r, p => { pic = p; draw(); }); $('#go', r).onclick = () => run('report', { id: t.id, photo: pic }, !direct ? 'Sent to the admin' : now() > t.due ? `${who(t.who).name} was fined ${fine}` : 'Job reopened'); });
  draw();
}
function messSheet(had) {
  let pic = had || null, w = null, note = ''; const fine = usd(st().settings.fine);
  const draw = () => { const sl = $('.line', dlg)?.scrollLeft || 0; sheet('Report a mess', `${pic ? `<img class="photo" src="${esc(Store.photo(pic))}" alt="The mess"><div style="height:10px"></div>` : `<div style="width:130px;margin:0 auto 14px">${art('spill')}</div>`}${two()}<label class="f">What is it<input class="in" id="mn" maxlength="60" placeholder="Pan left on the stove" value="${esc(note)}"></label><p class="dim sm" style="margin-top:14px">Who left it</p>${faces(others(), id => id === w)}<div class="btns"><button class="btn red" id="go">Report, ${fine} fine</button></div>`, r => {
    $('.line', r).scrollLeft = sl; $('#mn', r).oninput = e => note = e.target.value; wireTwo(r, p => { pic = p; draw(); }); $$('[data-w]', r).forEach(b => b.onclick = () => { w = b.dataset.w; $$('[data-w]', r).forEach(x => x.setAttribute('aria-pressed', x === b)); });
    $('#go', r).onclick = () => !pic ? toast('Add a photo first') : !note.trim() ? toast('Say what the mess is') : !w ? toast('Pick who left it') : run('mess', { who: w, note, photo: pic }, `${who(w).name} was fined ${fine}`); }); };
  draw();
}
// One scrolling line of faces, however many people there are.
const faces = (list, on, extra = '') => `<div class="line">${extra}${list.map(m => `<button class="pick" data-w="${m.id}" aria-pressed="${on(m.id)}"><span class="tick">${av(m)}<em>${ico('check')}</em></span><span class="cut">${esc(nm(m.id))}</span></button>`).join('')}</div>`;
function rentSheet(id) {
  if (id !== Store.me && !me().admin) return; // rent is private
  const m = who(id), r = rentOf(st(), id, now()), adm = me().admin, pays = st().rentPays.filter(p => p.who === id).sort((a, b) => b.at - a.at);
  sheet(id === Store.me ? 'Your rent' : `${esc(m.name)}’s rent`, `<p class="fig num ${r.state === 'clear' ? 'good' : ''}">${r.state === 'none' ? (m.rent ? cash(m.rent) : 'No rent') : r.state === 'clear' ? 'All clear' : cash(r.owed)}</p><p class="dim num">${r.state === 'none' ? (m.rent ? `${usd(m.rent)} a month from ${short(at(m.rentFrom + '-01', 720, tzone()))}` : adm ? 'Set the monthly amount below' : 'You pay no rent') : r.state === 'clear' ? `${usd(r.cents)} paid for ${f(now(), { month: 'long' })}` : `${r.state === 'part' ? 'Partly paid. ' : ''}Remaining of ${usd(r.cents + r.late)}${r.late ? `, with ${usd(r.late)} from before` : ''}`}</p>
  ${adm ? `${r.owed ? `<label class="f">Payment received<input class="in num" id="ra" inputmode="decimal" value="${(r.owed / 100).toFixed(2)}"></label><div class="btns"><button class="btn" id="rp">Add payment</button></div>` : ''}<label class="f">Monthly rent<input class="in num" id="rm" inputmode="decimal" placeholder="$0.00" value="${m.rent ? (m.rent / 100).toFixed(2) : ''}"></label><div class="btns"><button class="btn soft" id="rs">Save monthly rent</button></div>` : ''}
  ${pays.length ? `<h2>${id === Store.me ? 'Your payments' : 'Payments'}</h2>${pays.map(p => `<div class="row"><span class="ic good">${art('pay', 'still')}</span><span class="g"><b class="num">${usd(p.cents)}</b><span class="dim sm">${short(p.at)}</span></span>${adm ? `<button class="btn soft mini" data-x="${p.id}">Undo</button>` : ''}</div>`).join('')}` : ''}`, x => { if (!adm) return; if ($('#rp', x)) $('#rp', x).onclick = () => run('rentPay', { member: id, cents: cents($('#ra', x).value) }, 'Payment added'); $('#rs', x).onclick = () => run('rent', { member: id, cents: cents($('#rm', x).value || 0) }, 'Rent saved'); $$('[data-x]', x).forEach(b => b.onclick = () => run('delRentPay', { id: b.dataset.x }, 'Payment removed')); });
}
function ledger(id) {
  const H = feed(id);
  const v = balances(st(), Store.me)[id] || 0;
  sheet(esc(who(id).name), `<p class="fig num ${v > 0 ? 'good' : v < 0 ? 'bad' : ''}">${usd(Math.abs(v))}</p><p class="dim">${v > 0 ? 'owes you' : v < 0 ? 'you owe' : 'settled up'}</p>${v ? `<div class="btns"><button class="btn" data-do="settle" data-id="${id}">Settle up</button></div>` : ''}<h2>Full history<span class="dim sm" style="font-weight:400">${H.length} ${H.length === 1 ? 'entry' : 'entries'}</span></h2>${byMonth(H) || '<p class="dim">Nothing between you yet.</p>'}`); dlg.classList.add('tall');
}

function taskSheet(t) {
  const x = st().fines.find(x => x.id === t.fineId), n = now(), b = [], can = canReport(t, Store.me, n);
  if (canFinish(t, Store.me, n)) b.push(`<button class="btn" data-do="finish" data-id="${t.id}">${ico('camera')}Photo and finish</button>`);
  if (canCook(st(), t, Store.me, n)) b.push(`<button class="btn" data-do="cooked" data-id="${t.id}">${ico('camera')}I cooked, get ${usd(st().settings.fine)}</button>`);
  if (can) b.push(`<button class="btn red" data-do="report" data-id="${t.id}">${ico('flag')}Report not done</button>`);
  if (t.st === 'todo' && t.who === Store.me && !t.pay && !st().handoffs.some(h => h.taskId === t.id && h.st === 'open')) b.push(`<button class="btn soft" data-do="handoff" data-id="${t.id}">Hand off</button>`);
  if (t.st === 'todo' && t.who === Store.me && t.monthly) b.push(`<button class="btn soft" data-do="move" data-id="${t.id}">Move day</button>`);
  const pic = t.photo || x?.photo;
  sheet(esc(t.name), `${pic ? `<img class="photo" src="${esc(Store.photo(pic))}" alt="${t.photo ? 'Finished job' : 'Proof it was not done'}">` : `<div style="width:150px;margin:0 auto">${art(t.icon)}</div>`}<div class="row">${t.who ? av(who(t.who)) : ''}<span class="g"><b>${t.who ? esc(nm(t.who)) : 'Everyone is away'}</b><span class="dim sm">${t.st === 'done' ? `Done ${clock(t.doneAt)}, due ${compact(t.due)}` : x ? `${usd(x.cents)} fine${x.by ? `, reported by ${esc(nm(x.by))}` : ''}` : `${day(t.date)}, ${compact(t.start)} to ${compact(t.due)}`}</span></span></div><p class="dim" style="margin-top:6px">${esc(t.detail)}</p>${t.st === 'todo' && t.who && t.who !== Store.me ? `<p class="dim sm" style="margin-top:8px">You can report it after ${compact(t.due)}, or once it is marked done.</p>` : t.dispute ? '<p class="sm" style="margin-top:8px">Reported. Waiting for the admin.</p>' : ''}${b.length ? `<div class="btns">${b.join('')}</div>` : ''}`);
}
function moveSheet(t) {
  const last = addDays(t.orig || t.date, 7), days = []; for (let d = addDays(today(), 1); d <= last; d = addDays(d, 1)) if (d !== t.date) days.push(d);
  let to = null; if (!days.length) return toast('It cannot be moved any further');
  sheet('Move ' + esc(t.name.toLowerCase()), `<p class="dim">Any day up to ${short(at(last, 720, tzone()))}. After that it is overdue and can be reported.</p><div class="line" style="margin-top:14px;gap:8px">${days.map(d => `<button class="tag" data-dd="${d}" aria-pressed="false">${f(at(d, 720, tzone()), { weekday: 'short', day: 'numeric' })}</button>`).join('')}</div><div class="btns"><button class="btn" id="mv" disabled>Move it</button></div>`, r => { $$('[data-dd]', r).forEach(b => b.onclick = () => { to = b.dataset.dd; $$('[data-dd]', r).forEach(x => x.setAttribute('aria-pressed', x === b)); $('#mv', r).disabled = false; }); $('#mv', r).onclick = () => run('move', { id: t.id, date: to }, 'Moved'); });
}
function handSheet(t) {
  const ok = others().filter(m => !isAway(m, t.date) && canDo(m, st().jobs.find(j => j.id === t.jobId))); let to = null;
  sheet('Hand off ' + esc(t.name.toLowerCase()), `<p class="dim">They get ${usd(st().settings.fine)} from you once it is done. It stays your job until they accept${me().admin ? '' : ' and the admin approves'}.</p>${faces(ok, () => false)}<div class="btns"><button class="btn" id="send" disabled>Pick someone</button></div>`, r => {
    $$('[data-w]', r).forEach(b => b.onclick = () => { to = b.dataset.w; $$('[data-w]', r).forEach(x => x.setAttribute('aria-pressed', x === b)); $('#send', r).disabled = false; $('#send', r).textContent = `Ask ${who(to).name}`; });
    $('#send', r).onclick = () => run('handoff', { id: t.id, to }, 'Request sent');
  });
}
const dayPick = d => `<div class="chips days">${DAYS.map((n, i) => `<button type="button" data-d="${i}" aria-pressed="${d.includes(i)}" aria-label="${n}">${n[0]}</button>`).join('')}</div>`;
const wireDays = r => $$('[data-d]', r).forEach(b => b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')), getDays = r => $$('[data-d][aria-pressed=true]', r).map(b => +b.dataset.d);

// Which days a person can do jobs, and when they are home on those days.
// The middle of the slider is the time out (or, for night workers, the time home).
const OUT = ['17:00', '09:00'], hhmm = n => `${pad(Math.floor(n / 60) % 24)}:${pad(n % 60)}`, tick24 = n => n % 1440 === 0 ? 'midnight' : n === 720 ? 'noon' : hm(hhmm(n));
function weekUI(el, free) {
  const on = new Set(free ? Object.keys(free).map(Number) : DAYS.map((_, i) => i)), F = Object.values(free || {}), all = h => h[0] === h[1];
  // One row: lo and hi are the two ends in minutes, night means the middle is home instead of out.
  const read = h => { if (!h || all(h)) h = OUT; const a = mins(h[0]), b = mins(h[1]); return a > b ? { lo: b, hi: a, night: false } : { lo: a, hi: b || 1440, night: true }; };
  const save = x => x.night ? [hhmm(x.lo), hhmm(x.hi)] : [hhmm(x.hi), hhmm(x.lo)];
  const H = DAYS.map((_, i) => read(free?.[i])), S = read(F.find(h => !all(h)));
  let how = !F.length || F.every(all) ? 'all' : F.every(h => h.join() === F[0].join()) ? 'same' : 'each';
  // Always says it in work hours: the block is work, whatever is outside it is home. Night workers see it the other way round.
  const words = x => { const a = tick24(x.lo), b = tick24(x.hi); return x.night ? `Work <b>${b}</b> to <b>${a}</b>` : `Work <b>${a}</b> to <b>${b}</b>`; };
  const rest = x => { const a = tick24(x.lo), b = tick24(x.hi); return x.night ? `Home ${a} to ${b}` : x.lo === 0 ? `Home from ${b}` : x.hi === 1440 ? `Home until ${a}` : `Home before ${a} and after ${b}`; };
  const paint = (box, x) => { box.style.setProperty('--a', x.lo / 14.4 + '%'); box.style.setProperty('--b', x.hi / 14.4 + '%'); box.classList.toggle('nt', x.night); $('.sw1', box).innerHTML = words(x); if ($('.sw2', box)) $('.sw2', box).textContent = rest(x); const L = x.night ? ['Work', 'Home', 'Work'] : ['Home', 'Work', 'Home'], wide = [x.lo, x.hi - x.lo, 1440 - x.hi]; $$('.trk span', box).forEach((e, i) => e.textContent = wide[i] >= (i === 1 ? 300 : 240) ? L[i] : ''); $$('input', box).forEach((n, i) => { n.value = i ? x.hi : x.lo; n.setAttribute('aria-valuetext', tick24(i ? x.hi : x.lo)); }); };
  const slide = (k, x, name = '') => `<div class="sld" data-k2="${k}"><p>${name ? `<b class="dn">${name}</b>` : ''}<span class="sw1"></span></p>${name ? '' : '<p class="sw2"></p>'}<div class="trk"><span></span><span></span><span></span>${[['leave', x.lo], ['back', x.hi]].map(([n, v]) => `<input type="range" min="0" max="1440" step="30" value="${v}" aria-label="${name} ${n}">`).join('')}</div></div>`;
  const draw = () => {
    el.innerHTML = `<div class="week">${DAYS.map((n, i) => `<button type="button" data-day="${i}" aria-pressed="${on.has(i)}">${n}</button>`).join('')}</div>${on.size < MIN_DAYS ? `<p class="bad sm" style="margin:10px 0 0;font-weight:600">Pick at least ${MIN_DAYS} days</p>` : on.size < 6 ? `<p class="dim sm" style="margin:10px 0 0">With ${on.size} days, you can get up to ${Math.min(3, Math.ceil(6 / on.size))} jobs a day</p>` : ''}<p class="dim sm" style="margin:16px 0 0">On those days</p><div class="seg" style="margin:8px 0 0">${[['all', 'At home'], ['same', 'I work'], ['each', 'Varies']].map(([k, n]) => `<button type="button" data-h="${k}" aria-pressed="${how === k}">${n}</button>`).join('')}</div>${how === 'all' ? '' : `<p class="hint">Drag both ends to your work hours</p><div class="slds">${how === 'same' ? slide('s', S) : DAYS.map((n, i) => on.has(i) ? slide(i, H[i], n) : '').join('')}<div class="day0"><span>12 AM</span><span>6 AM</span><span>Noon</span><span>6 PM</span><span>12 AM</span></div></div><button type="button" class="nite" role="checkbox" aria-checked="${(how === 'same' ? S : H.find((_, i) => on.has(i)) || S).night}"><i>${ico('check')}</i>I work nights</button>`}`;
    $$('[data-day]', el).forEach(b => b.onclick = () => { const d = +b.dataset.day; on.has(d) ? on.delete(d) : on.add(d); draw(); }); $$('[data-h]', el).forEach(b => b.onclick = () => { if (b.dataset.h === 'each' && how === 'same') H.forEach(x => Object.assign(x, S)); how = b.dataset.h; draw(); });
    $$('.sld', el).forEach(box => { const x = box.dataset.k2 === 's' ? S : H[box.dataset.k2]; paint(box, x);
      $$('input', box).forEach((n, i) => n.oninput = () => { const v = +n.value; if (i) x.hi = Math.max(v, x.lo + 120); else x.lo = Math.min(v, x.hi - 120); if (!x.night && 1440 - (x.hi - x.lo) < 120) i ? x.hi = x.lo + 1320 : x.lo = x.hi - 1320; paint(box, x); }); });
    if ($('.nite', el)) $('.nite', el).onclick = e => { const v = e.currentTarget.getAttribute('aria-checked') !== 'true'; for (const x of how === 'same' ? [S] : H) if (x.night !== v) Object.assign(x, v ? { lo: 480, hi: 1260 } : { lo: 540, hi: 1020 }, { night: v }); draw(); };
  };
  draw(); return () => how === 'all' && on.size === 7 ? null : Object.fromEntries([...on].map(d => [d, how === 'all' ? [...ALLDAY] : save(how === 'same' ? S : H[d])]));
}

// The admin's view of a roommate: tick the jobs they can get. Each tick saves by itself.
function dutySheet(id) {
  const m = who(id), top = dlg.open ? dlg.scrollTop : 0, box = (k, n, on, i = '') => `<button class="cb" role="checkbox" data-k="${k}" aria-checked="${on}">${i}<span class="g">${n}</span><i>${ico('check')}</i></button>`;
  sheet(esc(m.name), `<div class="row" style="padding-top:0;border:0"><span style="display:block">${av(m).replace('class="av', 'class="av huge')}</span><span class="g"><b>Room ${esc(m.room)}</b><span class="dim sm">${esc(state(m))}</span></span></div><section class="card ${m.away ? 'on' : ''}"><div class="hd2"><span class="ic">${ico('plane')}</span><span class="g"><h3>Away, no jobs</h3><span class="dim sm">${m.away ? (m.away.until ? `Back ${day(m.away.until)}` : 'Until you switch this off') : 'No jobs, groceries, hangouts or fine shares'}</span></span><button class="sw" role="switch" id="aws" aria-checked="${!!m.away}" aria-label="Away, no jobs"></button></div>${m.away ? `<p class="sm" style="margin:16px 0 10px;font-weight:600">Back when? You can leave this open.</p><div class="chips aw">${[[14, '2 weeks'], [30, '1 month'], [0, 'Not sure']].map(([n, t]) => `<button data-bk="${n}" aria-pressed="${n ? m.away.until === addDays(today(), n) : !m.away.until}">${t}</button>`).join('')}<label class="dt">Pick a date<input type="date" id="awd" min="${addDays(today(), 1)}" aria-label="Back on"></label></div>` : ''}</section><div ${m.away ? 'hidden' : ''}><h2 style="margin:22px 0 8px">Jobs ${esc(m.name)} can get</h2><div class="cbs">${st().jobs.filter(j => j.on && !j.gone).map(j => box(j.id, esc(j.name), canDo(m, j), art(j.icon, canDo(m, j) ? 'still' : 'still off'))).join('')}</div>
  <h2 style="margin:22px 0 8px">Also</h2><div class="cbs">${box('noOut', 'Joins hangouts', !m.noOut)}${box('noBuy', 'Shares groceries', !m.noBuy)}${box('light', 'Lighter load, 2 jobs a week', !!m.light)}</div></div>
  <div class="btns" style="margin-top:18px"><button class="btn soft" data-do="editPerson" data-id="${id}">Name and room</button><button class="btn red" id="rm">Remove</button></div>${LIVE ? `<p class="dim sm" style="margin-top:16px;overflow-wrap:anywhere">${Store.accts[id] ? 'Signed in as ' + esc(Store.accts[id]) : 'Has not joined yet'}</p>${Store.accts[id] ? '<button class="btn mv2" id="ul">Wrong person? Reset their login</button>' : '<button class="btn soft" style="width:100%;margin-top:8px" data-do="share">Share the app link</button>'}` : ''}`, r => {
    if ($('#ul', r)) $('#ul', r).onclick = () => sure(`Reset ${esc(m.name)}’s login?`, 'They are signed out and have to ask to come in again. Jobs and money stay.', 'Reset', () => direct('unlink', { member: id }, 'Login reset'));
    $$('[data-k]', r).forEach(b => b.onclick = () => { const k = b.dataset.k, on = b.getAttribute('aria-checked') !== 'true';
      step(...(k === 'light' ? ['load', { member: id, light: on }] : k === 'noOut' || k === 'noBuy' ? ['load', { member: id, [k]: !on }] : ['can', { member: id, job: k, on }]), () => dutySheet(id)); });
    const awayTo = (on, until) => step('away', { member: id, on, until }, () => { dutySheet(id); if (!until) toast(on ? `${m.name} gets no jobs now` : `${m.name} is back`); });
    $('#aws', r).onclick = () => awayTo(!m.away); $$('[data-bk]', r).forEach(b => b.onclick = () => awayTo(true, +b.dataset.bk ? addDays(today(), +b.dataset.bk) : null)); if ($('#awd', r)) $('#awd', r).onchange = e => e.target.value && awayTo(true, e.target.value);
    $('#rm', r).onclick = () => sure(`Remove ${esc(m.name)}?`, 'Their jobs go to other people. Money they owe stays on record.', 'Remove', () => run('removeMember', { id }, m.name + ' removed'));
  }); dlg.scrollTop = top;
}
function pictureSheet() {
  sheet('Your picture', `${two()}<p class="dim sm" style="margin:18px 0 8px">Or pick a portrait</p><div class="pets">${FACES.map((p, i) => `<button data-i2="${i}" aria-pressed="${!me().pic && (me().icon ?? me().color) % FACES.length === i}" aria-label="Portrait ${i + 1}">${p}</button>`).join('')}</div>`, r => { wireTwo(r, p => run('pic', { photo: p }, 'Saved')); $$('[data-i2]', r).forEach(b => b.onclick = () => run('pic', { icon: +b.dataset.i2 }, 'Saved')); });
}
function personSheet(m) {
  if (me().admin && m.id !== Store.me) return dutySheet(m.id);
  const can = m.id === Store.me, done = st().tasks.filter(t => t.who === m.id && t.st === 'done').length, missed = st().tasks.filter(t => t.who === m.id && t.st === 'missed').length;
  if (!can) return sheet(esc(m.name), `<p>Room ${esc(m.room)}</p><p class="dim">${freeText(m)}</p><p class="dim">${done} done, ${missed} missed in the last 60 days</p>`);
  const back = [[3, '3 days'], [7, '1 week'], [14, '2 weeks']]; let pickAway = false;
  sheet('Your profile', `<div class="me"><button data-do="picture" aria-label="Change your photo"><span class="big">${av(m).replace('class="av', 'class="av huge')}</span><em>${ico('camera')}</em></button><span class="g"><b class="cut">${esc(m.name)}</b><span class="dim sm">Room ${esc(m.room)}, ${done} done, ${missed} missed</span></span></div>
  <section class="card"><h3>Days you can do jobs</h3><div id="wkx"></div><div class="btns"><button class="btn" id="saveh">Save days</button></div></section><section class="card" id="aw"></section>
  <div class="btns pf"><button class="btn soft" data-do="settings">${ico('settings')}Settings</button>${LIVE ? `<button class="btn soft" data-do="signOut">${ico('log-out')}Sign out</button>` : ''}</div>`, r => {
    const getFree = weekUI($('#wkx', r), m.free); $('#saveh', r).onclick = () => run('hours', { free: getFree() }, 'Days saved');
    const go = until => run('away', { on: true, until }, until ? `Away until ${short(at(until, 720, tzone()))}` : 'Marked away');
    const draw = () => { const on = !!m.away;
      $('#aw', r).classList.toggle('on', on); $('#aw', r).innerHTML = `<div class="hd2"><span class="ic">${ico('plane')}</span><span class="g"><h3>${on ? 'You are away' : 'Going away?'}</h3><span class="dim sm">${on ? m.away.until ? `Back ${day(m.away.until)}` : 'No jobs until you switch this off' : 'No jobs while you are gone'}</span></span><button class="sw" role="switch" id="as2" aria-checked="${on || pickAway}" aria-label="Away"></button></div>${pickAway && !on ? `<p class="sm" style="margin:16px 0 10px;font-weight:600">When are you back?</p><div class="chips aw">${back.map(([n, t]) => `<button data-n="${n}">${t}</button>`).join('')}<button data-n="0">Not sure</button><label class="dt">Pick a date<input type="date" id="until" min="${addDays(today(), 1)}" aria-label="Back on"></label></div>` : ''}`;
      $('#as2', r).onclick = () => { if (on) return run('away', { on: false }, 'Welcome back'); pickAway = !pickAway; draw(); };
      $$('[data-n]', r).forEach(b => b.onclick = () => go(+b.dataset.n ? addDays(today(), +b.dataset.n) : null)); if ($('#until', r)) $('#until', r).onchange = e => e.target.value && go(e.target.value); };
    draw();
  });
}
// Everything that is set once: your account, how the app looks, and for the admin the apartment itself.
const look = v => { const L = ['auto', 'light', 'dark']; try { if (v === undefined) return L.find(x => x === localStorage.getItem('dera-look')) || 'auto'; localStorage.setItem('dera-look', v); } catch { if (v === undefined) return 'auto'; } v === 'auto' ? delete document.documentElement.dataset.theme : document.documentElement.dataset.theme = v; };
function settingsSheet() {
  const s = st().settings, m = me(), adm = m.admin, line = (label, input) => `<label class="sl"><span>${label}</span>${input}</label>`, inp = (id, v, x = '') => `<input id="${id}" value="${esc(v)}" ${x}>`, fixed = v => `<b class="cut">${esc(v)}</b>`;
  sheet('Settings', `<h4>You</h4><div class="sls">${line('Name', adm ? inp('sn', m.name, 'maxlength="24"') : fixed(m.name))}${line('Room', adm ? inp('sr', m.room, 'maxlength="8"') : fixed(m.room))}${LIVE ? line('Google', `<b class="cut dim">${esc(Store.email)}</b>`) : ''}</div>${adm ? '' : '<p class="dim fn">Only the admin can change your name or room.</p>'}
  ${adm ? `<h4>Apartment</h4><div class="sls">${line('Name', inp('an', s.name, 'maxlength="30"'))}${line('Address', inp('aa', s.address, 'maxlength="100" placeholder="Optional"'))}${line('Fine', inp('af', '$' + s.fine / 100, 'inputmode="decimal"'))}${line('Bedtime', `<span class="tv"><b></b><input type="time" id="ab" value="${s.bedtime}" aria-label="Bedtime"></span>`)}<div class="sl col"><span>Hangout day</span><div id="od">${dayPick(s.outDays)}</div></div></div>` : ''}
  <h4>Look</h4><div class="seg" style="margin:0">${[['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']].map(([k, n]) => `<button data-lk="${k}" aria-pressed="${look() === k}">${n}</button>`).join('')}</div>
  ${adm ? '<div class="btns"><button class="btn" id="as">Save</button></div>' : ''}${LIVE && adm ? `<button class="btn mv2" data-do="share">${ico('share')}Share the app link</button>` : ''}`, r => {
    $$('[data-lk]', r).forEach(b => b.onclick = () => { look(b.dataset.lk); $$('[data-lk]', r).forEach(x => x.setAttribute('aria-pressed', x === b)); }); if (!adm) return;
    const bed = () => $('.tv b', r).textContent = $('#ab', r).value ? hm($('#ab', r).value) : 'Set'; bed(); $('#ab', r).oninput = bed; wireDays(r);
    $('#as', r).onclick = async () => { const name = $('#sn', r).value.trim(), room = $('#sr', r).value.trim(), rest = { outDays: getDays($('#od', r)), bedtime: $('#ab', r).value, name: $('#an', r).value, address: $('#aa', r).value, fine: cents($('#af', r).value) };
      if ((name !== m.name || room.toUpperCase() !== m.room) && !await new Promise(ok => step('member', { id: m.id, name, room }, () => ok(true)).then(() => ok(false)))) return; run('settings', rest, 'Saved'); };
  });
}
function editPerson(m) { sheet(m ? 'Edit roommate' : 'Add roommate', `<label class="f">Name<input class="in" id="pn" maxlength="24" value="${esc(m?.name)}"></label><label class="f">Room<input class="in" id="pr" maxlength="8" value="${esc(m?.room)}" placeholder="A"></label><div class="btns"><button class="btn" id="ps">Save</button></div>`, r => $('#ps', r).onclick = () => run('member', { id: m?.id, name: $('#pn', r).value, room: $('#pr', r).value }, 'Saved')); }
function jobSheet(j) {
  sheet(j ? 'Edit job' : 'Add job', `<label class="f" style="margin-top:0">Name<input class="in" id="jn" maxlength="30" value="${esc(j?.name)}"></label><label class="f">What counts as done<input class="in" id="jd" maxlength="90" value="${esc(j?.detail)}"></label><div class="seg" style="margin:16px 0 12px"><button data-rep="0" aria-pressed="${!j?.monthly && !j?.alt}">Weekly</button><button data-rep="2" aria-pressed="${!!j?.alt}">Alternate</button><button data-rep="1" aria-pressed="${!!j?.monthly}">Monthly</button></div><div id="wk" ${j?.monthly || j?.alt ? 'hidden' : ''}>${dayPick(j?.days?.length ? j.days : [0, 1, 2, 3, 4, 5, 6])}</div><div id="mo" ${j?.monthly ? '' : 'hidden'}><div class="seg" style="margin:0">${[['1', 'Once'], ['2', 'Twice'], ['0', 'Every 2 months']].map(([k, n]) => `<button data-mk="${k}" aria-pressed="${(j?.twice ? '2' : j?.two != null ? '0' : '1') === k}">${n}</button>`).join('')}</div><label class="f">Day of the month<input class="in" type="number" inputmode="numeric" id="jo" value="${j?.monthly || 1}"></label></div>
  <div class="two"><label class="f">Can start<input class="in" type="time" id="jf" value="${j?.from || '09:00'}"></label><label class="f">Deadline<input class="in" type="time" id="jt" value="${j?.to || '20:00'}"></label></div><label class="f">Minutes it takes<input class="in" type="number" inputmode="numeric" id="jm" value="${j?.mins || 30}"></label>
  <div class="btns">${j ? '<button class="btn red fit" id="jx">Delete</button>' : ''}<button class="btn" id="js">Save job</button></div><p class="dim sm" style="margin-top:12px">Changes start tomorrow.</p>`, r => {
    let rep = j?.alt ? '2' : j?.monthly ? '1' : '0'; $$('[data-rep]', r).forEach(b => b.onclick = () => { rep = b.dataset.rep; $$('[data-rep]', r).forEach(x => x.setAttribute('aria-pressed', x === b)); $('#wk', r).hidden = rep !== '0'; $('#mo', r).hidden = rep !== '1'; });
    let mk = j?.twice ? '2' : j?.two != null ? '0' : '1'; $$('[data-mk]', r).forEach(b => b.onclick = () => { mk = b.dataset.mk; $$('[data-mk]', r).forEach(x => x.setAttribute('aria-pressed', x === b)); });
    wireDays(r); $('#js', r).onclick = () => run('job', { id: j?.id, name: $('#jn', r).value, detail: $('#jd', r).value, days: getDays(r), twice: rep === '1' && mk === '2', two: rep === '1' && mk === '0' ? j?.two ?? +today().slice(5, 7) % 2 : null, alt: rep === '2' ? j?.alt || 1 : 0, monthly: rep === '1' ? Math.round(+$('#jo', r).value) || -1 : 0, from: $('#jf', r).value, to: $('#jt', r).value, mins: Math.round(+$('#jm', r).value) }, 'Job saved');
    if (j) $('#jx', r).onclick = () => sure(`Delete ${esc(j.name)}?`, 'Past records stay.', 'Delete', () => run('delJob', { id: j.id }, 'Job deleted'));
  });
}
function expSheet(e, pre) {
  const my = Store.me, ppl = [me(), ...others()];
  let ids = new Set(e ? Object.keys(e.split) : pre ? pre.ids : ppl.filter(m => m.id === my || (!m.noBuy && !m.away)).map(m => m.id));
  // payer: who paid. mode: how it is split. out: people in the expense who take no share. line: the "Paid by .. split .." row, always used in a group.
  let payer = e?.paidBy || my, mode = !e || ['quick', 'equal'].includes(e.mode) ? 'equal' : 'exact', out = new Set(), line = mode !== 'equal', open = null, vals = {}, photo = e?.photo || null, cam = false;
  if (e) for (const k in e.split) vals[k] = (e.split[k] / 100).toFixed(2);
  if (e && !e.split[e.paidBy]) { ids.add(e.paidBy); if (mode === 'equal') out.add(e.paidBy); }
  sheet(e ? 'Edit expense' : 'Add expense', `<div id="with"></div><div class="amt bar1"><span class="ic" id="eic">🧾</span><input class="in" id="ed" maxlength="60" placeholder="What was it?" aria-label="What was it?" value="${esc(e?.desc || pre?.desc)}"><button class="rcp" id="rb"></button></div><div id="rc"></div><div class="ad bar1"><input class="in money num" id="ea" inputmode="decimal" placeholder="$0.00" aria-label="Amount" value="${e ? (e.cents / 100).toFixed(2) : ''}"><label class="in dd">${ico('calendar-days')}<span></span><input type="date" id="ex" max="${today()}" value="${e ? dateOf(e.at, tzone()) : today()}" aria-label="Date"></label></div><div id="how" style="margin-top:26px"></div><div class="btns"><button class="btn" id="es">Save</button></div>`, r => {
    const total = () => cents($('#ea', r).value), sel = () => ppl.filter(m => ids.has(m.id)), rest = () => sel().filter(m => m.id !== my), ones = L => Object.fromEntries(L.map(m => [m.id, 1]));
    const group = () => line || rest().length > 1, inn = () => sel().filter(m => !out.has(m.id)), first = () => rest()[0] ? who(rest()[0].id).name : 'They';
    const fix = () => { if (payer !== my && !ids.has(payer)) payer = my; for (const k of [...out]) if (!ids.has(k)) out.delete(k); if (!group() && [...out].some(k => k !== payer)) out.clear(); };
    // Works out who owes what. msg says what is still missing, or that it adds up.
    const calc = (P = payer, O = out, M = mode) => { const c = total(), L = M === 'equal' ? sel().filter(m => !O.has(m.id)) : sel(); if (!L.length || !L.some(m => m.id !== P)) return { msg: 'Pick who shares it' }; if (M === 'equal') return { paid: P, split: share(c, ones(L)) };
      const n = Object.fromEntries(L.map(m => [m.id, parseFloat(vals[m.id]) || 0])), sum = Object.values(n).reduce((a, b) => a + b, 0), done = split => Object.entries(split).some(([k, v]) => v && k !== P) ? { paid: P, split } : { msg: 'Someone else needs a share' };
      if (M === 'exact') { const x = Object.fromEntries(L.map(m => [m.id, cents(vals[m.id] || 0)])), d = c - Object.values(x).reduce((a, b) => a + b, 0); return d ? { msg: d > 0 ? `${usd(d)} left to assign` : `${usd(-d)} too much` } : done(x); }
      if (M === 'percent') return Math.abs(sum - 100) > .001 ? { msg: sum > 100 ? `${+(sum - 100).toFixed(2)}% too much` : `${+(100 - sum).toFixed(2)}% left` } : done(share(c, n)); return sum > 0 ? done(share(c, n)) : { msg: 'Enter shares' }; };
    // One sentence from my side: what I get back or what I owe.
    const say = k => { if (!total()) return ['', '']; if (!k.split) return [k.msg, 'bad']; const mine = k.split[my] || 0, nm1 = who(k.paid).name; if (k.paid !== my) return mine ? [`You owe ${nm1} ${usd(mine)}`, 'bad'] : [`${nm1} gets ${usd(total() - (k.split[k.paid] || 0))} back`, '']; const o = Object.entries(k.split).filter(([x, v]) => x !== my && v), back = o.reduce((a, [, v]) => a + v, 0); return [o.length === 1 ? `${who(o[0][0]).name} owes you ${usd(back)}` : o.every(([, v]) => Math.abs(v - o[0][1]) < 2) ? `${o.length} people owe you ${usd(o[0][1])} each` : `You get ${usd(back)} back`, 'good']; };
    const WAYS = [['You paid, split equally', my, 0], ['You are owed the full amount', my, 1], ['paid, split equally', null, 0], ['is owed the full amount', null, 1]], way = i => { const p = WAYS[i][1] || rest()[0]?.id; return [p, WAYS[i][2] ? new Set([p]) : new Set()]; };
    const foot = () => { $('#eic', r).textContent = itemIcon($('#ed', r).value || ''); $$('[data-ow]', r).forEach(x => x.textContent = say(calc(...way(+x.dataset.ow), 'equal'))[0]); const m = $('#msg', r); if (m) { const [t, c] = say(calc()); m.textContent = t; m.className = 'num ' + c; } $$('[data-sh]', r).forEach(x => { const k = calc(); x.textContent = total() && k.split?.[x.dataset.sh] ? usd(k.split[x.dataset.sh]) : ''; }); };
    const drawWith = () => { const W = $('#with', r), sl = $('.line', W)?.scrollLeft || 0, all = ids.size === ppl.length;
      W.innerHTML = `<p class="dim sm" style="margin-bottom:6px">Split between ${all ? 'everyone' : ids.size === 1 ? '1 person' : ids.size + ' people'}</p>${faces(ppl, k => ids.has(k), `<button class="pick" id="all" aria-pressed="${all}"><span class="tick"><span class="av" style="background:var(--sun)">${ico('users')}</span><em>${ico('check')}</em></span><span>All</span></button>`)}`; $('.line', W).scrollLeft = sl;
      $('#all', W).onclick = () => { ids = new Set(all ? [my] : ppl.map(m => m.id)); fix(); drawWith(); drawHow(); };
      $$('[data-w]', W).forEach(b => b.onclick = () => { const k = b.dataset.w; ids.has(k) ? ids.delete(k) : ids.add(k); fix(); drawWith(); drawHow(); }); };
    const drawRc = () => { $('#rb', r).innerHTML = photo ? `<img src="${esc(Store.photo(photo))}" alt="Receipt">` : ico('camera'); $('#rb', r).setAttribute('aria-label', photo ? 'Change receipt' : 'Add receipt'); $('#rc', r).innerHTML = cam ? `<div style="height:10px"></div>${two('rc')}${photo ? '<button class="btn mv2" id="rx">Remove receipt</button>' : ''}` : '';
      $('#rb', r).onclick = () => { cam = !cam; drawRc(); }; if (cam) wireTwo(r, p => { photo = p; cam = false; drawRc(); }, 'rc'); if ($('#rx', r)) $('#rx', r).onclick = () => { photo = null; cam = false; drawRc(); }; };
    const drawHow = () => { const H = $('#how', r);
      if (!group()) { // two people: the four usual ways
        H.innerHTML = WAYS.map(([x, p, f], i) => `<button class="opt" data-q="${i}" aria-pressed="${payer === way(i)[0] && out.has(payer) === !!f}"><span class="g"><b class="cut">${esc(p ? x : `${first()} ${x}`)}</b><span class="sm num ${p ? 'good' : 'bad'}" data-ow="${i}"></span></span><span class="ck">${ico('check')}</span></button>`).join('') + '<button class="btn mv2" id="more">More options</button>';
        $$('[data-q]', H).forEach(b => b.onclick = () => { [payer, out] = way(+b.dataset.q); drawHow(); }); $('#more', H).onclick = () => { line = true; open = 'how'; drawHow(); }; return foot(); }
      const KINDS = [['equal', 'Equally', 'equally'], ['exact', 'Amounts', 'by amounts'], ['percent', 'Percent', 'by percent'], ['shares', 'Shares', 'by shares']], pay = [me(), ...rest()], x0 = $('#pw .line', H)?.scrollLeft || 0;
      H.innerHTML = `<div class="say"><span>Paid by</span><button data-op="pay" aria-expanded="${open === 'pay'}">${payer === my ? 'you' : esc(who(payer).name)}</button><span>split</span><button data-op="how" aria-expanded="${open === 'how'}">${KINDS.find(k => k[0] === mode)[2]}</button></div><p id="msg" class="num" role="status"></p>
      ${open === 'pay' ? `<div class="pan" id="pw">${faces(pay, k => k === payer)}</div>` : open === 'how' ? `<div class="pan"><div class="seg">${KINDS.map(([k, n]) => `<button data-m="${k}" aria-pressed="${mode === k}">${n}</button>`).join('')}</div>${sel().map(m => mode === 'equal' ? `<button class="cb" role="checkbox" data-in="${m.id}" aria-checked="${!out.has(m.id)}">${av(m)}<span class="g">${esc(nm(m.id))}</span><span class="dim sm num" data-sh="${m.id}"></span><i>${ico('check')}</i></button>` : `<div class="cb">${av(m)}<span class="g">${esc(nm(m.id))}</span>${mode === 'exact' ? '' : `<span class="dim sm num" data-sh="${m.id}"></span>`}<input class="in num" inputmode="decimal" data-v="${m.id}" aria-label="${esc(m.name)}" placeholder="${{ exact: '$0.00', percent: '0%', shares: '1' }[mode]}" value="${esc(vals[m.id])}"></div>`).join('')}</div>` : ''}${line && rest().length < 2 ? '<button class="btn mv2" id="less">Simple options</button>' : ''}`;
      if ($('#pw .line', H)) $('#pw .line', H).scrollLeft = x0;
      $$('[data-op]', H).forEach(b => b.onclick = () => { open = open === b.dataset.op ? null : b.dataset.op; drawHow(); }); $$('#pw [data-w]', H).forEach(b => b.onclick = () => { payer = b.dataset.w; drawHow(); });
      $$('[data-m]', H).forEach(b => b.onclick = () => { if (mode !== b.dataset.m) { const k = calc(); vals = b.dataset.m === 'shares' ? Object.fromEntries(sel().map(m => [m.id, out.has(m.id) ? '0' : '1'])) : b.dataset.m === 'exact' && total() && k.split ? Object.fromEntries(sel().map(m => [m.id, ((k.split[m.id] || 0) / 100).toFixed(2)])) : {}; } mode = b.dataset.m; drawHow(); });
      $$('[data-in]', H).forEach(b => b.onclick = () => { const k = b.dataset.in; out.has(k) ? out.delete(k) : out.add(k); drawHow(); }); $$('[data-v]', H).forEach(i => i.oninput = () => { vals[i.dataset.v] = i.value; foot(); });
      if ($('#less', H)) $('#less', H).onclick = () => { line = false; mode = 'equal'; open = null; fix(); drawHow(); }; foot(); };
    const drawDate = () => { const d = $('#ex', r).value; $('.dd span', r).textContent = !d || d === today() ? 'Today' : d === addDays(today(), -1) ? 'Yesterday' : short(at(d, 720, tzone())); };
    drawWith(); drawHow(); drawRc(); drawDate(); $('#ed', r).oninput = $('#ea', r).oninput = foot; $('#ex', r).onchange = drawDate; $('.dd', r).onclick = () => { try { $('#ex', r).showPicker(); } catch {} };
    $('#es', r).onclick = () => { if (!$('#ed', r).value.trim()) return toast('Say what it was'); if (!total()) return toast('Enter an amount'); const k = calc(); if (!k.split) return toast(k.msg); run('expense', { id: e?.id, desc: $('#ed', r).value, cents: total(), paidBy: k.paid, split: k.split, mode: group() ? mode : 'quick', photo, date: $('#ex', r).value || today() }, 'Saved'); };
  });
}
function showExp(e) {
  const own = !e.sys && inExp(e, Store.me);
  sheet(`${itemIcon(e.desc)} ${esc(e.desc)}`, `<p class="fig num ${e.del ? 'struck' : ''}">${cash(e.cents)}</p><p class="dim">${esc(nm(e.paidBy))} paid, ${short(e.at)}</p>${e.photo ? `<img class="photo" style="margin-top:14px" src="${esc(Store.photo(e.photo))}" alt="Receipt">` : ''}${Object.entries(e.split).map(([k, v]) => `<div class="row">${av(who(k))}<span class="g"><b>${esc(nm(k))}</b></span><span class="num">${usd(v)}</span></div>`).join('')}${!own ? '' : e.del ? '<div class="btns"><button class="btn" id="xb">Restore</button></div>' : '<div class="btns"><button class="btn red" id="xd">Delete</button><button class="btn" id="xe">Edit</button></div>'}${changes(e, `${e.by === Store.me ? 'You' : esc(nm(e.by))} added it<span class="dim">${short(e.made || e.at)}</span>`)}`, r => {
    if ($('#xe', r)) $('#xe', r).onclick = () => expSheet(e); if ($('#xb', r)) $('#xb', r).onclick = () => run('backExpense', { id: e.id }, 'Restored');
    if ($('#xd', r)) $('#xd', r).onclick = () => sure('Delete this expense?', 'It stops counting, but stays in the history. Everyone in it is told.', 'Delete', () => run('delExpense', { id: e.id }, 'Deleted')); });
}
function settleSheet(id) {
  const v = balances(st(), Store.me)[id] || 0, iPay = v < 0, o = who(id);
  sheet('Settle up', `<p>${iPay ? `You pay ${esc(o.name)}` : `${esc(o.name)} pays you`}</p><input class="in money num" id="sa" inputmode="decimal" aria-label="Amount" value="${(Math.abs(v) / 100).toFixed(2)}"><p class="dim sm" style="margin-top:10px">Pay by cash or Zelle first. This only records it.</p><div class="btns"><button class="btn" id="ss">Record payment</button></div>`, r => $('#ss', r).onclick = () => run('settle', { from: iPay ? Store.me : id, to: iPay ? id : Store.me, cents: cents($('#sa', r).value) }, 'Payment recorded'));
}
function trialSheet() {
  const jump = ms => { Store.skew += ms; Store.tick(); Store.save(); render(); trialSheet(); ping(); }, tz = tzone();
  sheet('Trial controls', `<p class="dim">Data and photos stay in this browser for now. With real logins, everyone uses their own phone and this bar goes away.</p><p style="margin:16px 0 8px;font-weight:600">Use the app as</p><div class="chips">${here().map(m => `<button data-p="${m.id}" aria-pressed="${m.id === Store.me}">${esc(m.name)}</button>`).join('')}</div><p style="margin:20px 0 0;font-weight:600">Clock: ${f(now(), { weekday: 'short', hour: 'numeric', minute: '2-digit' })}</p><div class="btns" style="margin-top:8px"><button class="btn soft" id="h1">+1 hour</button><button class="btn soft" id="h4">+4 hours</button><button class="btn soft" id="nx">Next morning</button></div><p style="margin:20px 0 0;font-weight:600">Data</p><div class="btns" style="margin-top:8px"><button class="btn soft" id="fl">Show first login</button></div><div class="btns" style="margin-top:8px"><button class="btn soft" id="sm">Reload sample</button><button class="btn red" id="fr">Start empty</button></div>`, r => {
    $$('[data-p]', r).forEach(b => b.onclick = () => { Store.me = b.dataset.p; pinged = now(); Store.save(); fresh = true; close(); }); $('#h1', r).onclick = () => jump(HOUR); $('#h4', r).onclick = () => jump(4 * HOUR); $('#nx', r).onclick = () => jump(at(addDays(today(), 1), 480, tz) - now());
    $('#fl', r).onclick = () => { me().ready = false; close(); };
    $('#sm', r).onclick = () => { Store.sample(); pinged = now(); fresh = true; close(); toast('Sample loaded'); }; $('#fr', r).onclick = () => sure('Start empty?', 'Clears the sample jobs, photos and expenses. Your roommates and job list stay, on the real clock.', 'Start empty', () => { Store.fresh(); pinged = now(); close(); });
  });
}

/* ---------- drag to scroll with a mouse, the way a thumb does on a phone ---------- */
{
  let d = null, moved = false, raf = 0;
  addEventListener('pointerdown', e => { moved = false; cancelAnimationFrame(raf); if (e.pointerType !== 'mouse' || e.button || e.target.closest('input,textarea,select')) return; d = { x: e.clientX, y: e.clientY, line: e.target.closest('.line'), box: e.target.closest('dialog') || e.target.closest('#main,#hi'), v: 0, t: e.timeStamp }; });
  addEventListener('pointermove', e => {
    if (!d) return; if (!e.buttons) { d = null; return; } const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.on) { if (Math.hypot(dx, dy) < 7) return; const side = d.line && Math.abs(dx) > Math.abs(dy); d.on = side ? d.line : d.box; d.k = side ? 'scrollLeft' : 'scrollTop'; if (!d.on) { d = null; return; } moved = true; if (side) d.on.style.scrollSnapType = 'none'; d.x = e.clientX; d.y = e.clientY; return; }
    const step = d.k === 'scrollLeft' ? dx : dy; d.on[d.k] -= step; d.v = .7 * step / Math.max(1, e.timeStamp - d.t) * 16 + .3 * d.v; d.t = e.timeStamp; d.x = e.clientX; d.y = e.clientY;
  });
  const end = e => { if (!d) return; const { on, k } = d; let v = e.timeStamp - d.t > 60 ? 0 : d.v; d = null; if (!on || matchMedia('(prefers-reduced-motion:reduce)').matches) return; const glide = () => { v *= .94; if (Math.abs(v) < .4) return; on[k] -= v; raf = requestAnimationFrame(glide); }; glide(); };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
  addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  addEventListener('dragstart', e => e.preventDefault());
}

/* ---------- taps ---------- */
const DO = {
  tab: id => { fresh = tab !== id; tab = id; render(); if (fresh) $('#main').scrollTop = 0; }, when: id => { when = id; render(); $('#main').lastElementChild.classList.add('enter'); }, kind: id => { kind = id; const x = $('[data-keep]').scrollLeft; render(); $('[data-keep]').scrollLeft = x; }, close, trial: trialSheet, none() {},
  task: id => taskSheet(task(id)), finish: id => { const t = task(id); getPhoto(true, async p => await run('finish', { id, photo: p }) && yay(t)); },
  needs: needSheet, assign: d => assignSheet(d), cooked: id => { const t = task(id); getPhoto(true, async p => await run('cooked', { id, photo: p }, `${usd(st().settings.fine)} from ${who(t.who).name}`)); }, report: id => report(task(id)), move: id => moveSheet(task(id)), handoff: id => handSheet(task(id)), cancelHandoff: id => run('cancelHandoff', { id }, 'Request cancelled'),
  answer: (id, b) => run('answer', { id, yes: !!b.dataset.yes }, b.dataset.yes ? 'Accepted' : 'Declined'), approve: (id, b) => run('approve', { id, yes: !!b.dataset.yes }, b.dataset.yes ? 'Approved' : 'Declined'),
  judge: (id, b) => run('judge', { id, fine: !!b.dataset.yes }, b.dataset.yes ? 'Sent back as not done' : 'Marked as done'), mess: () => messSheet(), judgeMess: (id, b) => run('judgeMess', { id, yes: !!b.dataset.yes }, b.dataset.yes ? 'Fine approved' : 'Declined'),
  seeMess: id => { const x = st().messes.find(x => x.id === id); sheet(esc(x.note), `<img class="photo" src="${esc(Store.photo(x.photo))}" alt="The mess"><div class="row">${av(who(x.who))}<span class="g"><b>${esc(nm(x.who))}</b><span class="dim sm">Reported by ${x.by === Store.me ? 'you' : esc(nm(x.by))}, ${short(x.at)} at ${clock(x.at)}</span></span></div><p>${{ open: 'Waiting for the admin', fined: usd(st().settings.fine) + ' fine', no: 'Declined by the admin' }[x.st]}</p>`); },
  openG: id => { openG.has(id) ? openG.delete(id) : openG.add(id); render(); }, picture: pictureSheet,
  askChance: id => { const t = task(id); sheet('Another chance', `<p>Ask to redo ${esc(t.name.toLowerCase())} by tomorrow at 11:59 PM instead of paying ${usd(st().settings.fine)}.</p><p class="dim" style="margin-top:6px">3 roommates have to say yes. You can ask once per job.</p><label class="f">What happened? (optional)<input class="in" id="cn" maxlength="80"></label><div class="btns"><button class="btn" id="cg">Send request</button></div>`, r => $('#cg', r).onclick = () => run('askChance', { id, note: $('#cn', r).value }, 'Sent to your roommates')); },
  voteChance: (id, b) => run('voteChance', { id, yes: !!b.dataset.yes }, b.dataset.yes ? 'You said yes' : 'You said no'),
  rent: rentSheet, ledger, bell: bellSheet, plan: planSheet, votes: votesSheet, bill: billSheet, fund: fundSheet, going: (id, b) => run('going', { id, yes: !!b.dataset.yes }, b.dataset.yes ? 'See you there' : 'Marked as can’t go'), chipOk: (id, b) => run('chipOk', { id, yes: !!b.dataset.yes }, b.dataset.yes ? 'Added to the fund' : 'Removed'),
  rules: () => sheet('Apartment rules', `<label class="f" style="margin-top:0">One rule on each line<textarea class="in" id="rl" rows="11" style="resize:vertical;line-height:1.5">${esc((st().settings.rules || RULES).join('\n'))}</textarea></label><div class="btns"><button class="btn" id="rv">Save rules</button></div>`, r => $('#rv', r).onclick = () => run('rules', { list: $('#rl', r).value.split('\n') }, 'Rules saved')),
  person: id => personSheet(who(id)), editPerson: id => editPerson(id && who(id)), job: id => jobSheet(id && st().jobs.find(j => j.id === id)), jobOn: id => run('jobOn', { id, on: !st().jobs.find(j => j.id === id).on }), shuffle: () => sure('Reshuffle tomorrow?', 'Tomorrow’s jobs are handed out again at random. Jobs you assigned yourself stay.', 'Reshuffle', () => run('shuffle', {}, 'Tomorrow’s jobs were redrawn')),
  settings: settingsSheet,
  addExp: () => expSheet(), exp: id => showExp(st().exps.find(e => e.id === id)), settle: settleSheet,
  pay: id => { const p = st().pays.find(p => p.id === id); sheet('Payment', `<div style="width:110px;margin:0 auto">${art('pay')}</div><p class="fig num ${p.del ? 'struck' : ''}">${cash(p.cents)}</p><p class="dim">${esc(nm(p.from))} paid ${esc(p.to === Store.me ? 'you' : who(p.to).name)}, ${short(p.at)}. Only you two can see this.</p>${p.del ? '<div class="btns"><button class="btn" id="pb">Restore</button></div>' : `<label class="f">Amount<input class="in num" id="pa2" inputmode="decimal" value="${(p.cents / 100).toFixed(2)}"></label><div class="btns"><button class="btn red" id="pd">Delete</button><button class="btn" id="pe">Save amount</button></div>`}${changes(p, `${p.by === Store.me ? 'You' : esc(nm(p.by))} recorded it<span class="dim">${short(p.at)}</span>`)}`, r => {
    if ($('#pb', r)) $('#pb', r).onclick = () => run('backPay', { id }, 'Restored'); if ($('#pe', r)) $('#pe', r).onclick = () => cents($('#pa2', r).value) === p.cents ? close() : run('editPay', { id, cents: cents($('#pa2', r).value) }, 'Payment changed'); if ($('#pd', r)) $('#pd', r).onclick = () => sure('Delete this payment?', 'It stops counting, but stays in the history.', 'Delete', () => run('delPay', { id }, 'Deleted')); }); },
  fine: id => { const x = st().fines.find(x => x.id === id), sh = Object.entries(x.shares || {}); sheet(`${usd(x.cents)} fine`, `${x.photo ? `<img class="photo" src="${esc(Store.photo(x.photo))}" alt="Proof photo">` : `<div style="width:130px;margin:0 auto">${art(x.icon)}</div>`}<p style="margin-top:14px">${esc(nm(x.who))}: ${esc(x.name.toLowerCase())}</p><p class="dim">${x.rent ? 'Rent was not paid by the 10th' : x.cook ? `${esc(nm(x.cook))} cooked instead, ${short(x.at)}` : x.auto ? 'Dinner was not cooked by the deadline' : `Reported by ${x.by === Store.me ? 'you' : esc(nm(x.by))}, ${short(x.at)} at ${clock(x.at)}`}</p>${x.st === 'waived' ? `<p>${x.chance ? 'Cancelled. Your roommates gave another chance.' : 'This fine was waived.'}</p>` : `<h2>Who gets it</h2>${sh.map(([k, v]) => `<div class="row" style="min-height:52px">${av(who(k))}<span class="g">${esc(nm(k))}</span><span class="num">${usd(v)}</span></div>`).join('')}${me().admin ? '<div class="btns"><button class="btn soft" id="wv">Waive this fine</button></div>' : ''}`}`, r => { if ($('#wv', r)) $('#wv', r).onclick = () => run('waive', { id }, 'Fine waived'); }); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (b && !b.disabled) DO[b.dataset.do](b.dataset.id, b); });
if (!LIVE) {
  setInterval(() => { if (dlg.open || document.hidden) return; Store.tick(); render(); ping(); }, 30000);
  Store.load().then(() => { pinged = now(); render(); });
}
look(look());
