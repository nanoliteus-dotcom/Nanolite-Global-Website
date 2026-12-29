// node tools/build.mjs         the trial, one page (needs src/seed.private.js)
// node tools/build.mjs live    the live app, into public/ (no names or rents in it)
import fs from 'node:fs';
const live = process.argv[2] === 'live', u = f => new URL('../' + f, import.meta.url), r = f => fs.readFileSync(u(f), 'utf8');
const src = ['src/core.js', 'src/art.js', ...(live ? ['src/net.js'] : ['src/seed.private.js', 'src/store.js']), 'src/app.js', ...(live ? ['src/live.js'] : [])];
const code = src.map(r).join('\n').replace(/^export \{.*\};$/m, ''), used = [...new Set((code + r('src/live.js')).match(/'[a-z]+[a-z0-9-]*'/g).map(s => s.slice(1, -1)))].sort();
// Icons come from Lucide. The ones in use are saved in src/icons.json, so building needs nothing installed.
let icons = {}; try { icons = JSON.parse(r('src/icons.json')); } catch {}
if (fs.existsSync(u('node_modules/lucide-static'))) { icons = {}; for (const n of used) try { icons[n] = r(`node_modules/lucide-static/icons/${n}.svg`).replace(/<!--.*?-->/s, '').replace(/<svg[\s\S]*?>|<\/svg>/g, '').replace(/\s+/g, ' ').trim(); } catch {} fs.writeFileSync(u('src/icons.json'), JSON.stringify(icons, null, 1)); }
const js = `// Icons: Lucide, ISC licence\nconst LIVE = ${live}, ICONS = ${JSON.stringify(icons)};\n${code}`;
let head = r('src/head.html');
if (!live) { fs.mkdirSync(u('dist'), { recursive: true }); fs.writeFileSync(u('dist/index.html'), head + `<script type="module">\n${js}</script></body></html>\n`); }
else {
  head = head.replace(/<title>.*?<\/title>/, '<title>Dera</title>').replace(/<meta name="claude:[^>]*>\n?/g, '').replace('initial-scale=1"', 'initial-scale=1,viewport-fit=cover"')
    .replace('<link rel="stylesheet"', '<meta name="robots" content="noindex"><meta name="theme-color" content="#ffffff" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#121110" media="(prefers-color-scheme:dark)"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Dera"><link rel="manifest" href="/apartment11061/manifest.webmanifest"><link rel="apple-touch-icon" href="/apartment11061/apple-touch-icon.png"><link rel="icon" href="/apartment11061/icon-192.png">\n<link rel="stylesheet"');
  fs.mkdirSync(u('public'), { recursive: true }); fs.writeFileSync(u('public/index.html'), head + '<script type="module" src="/apartment11061/app.js"></script></body></html>\n'); fs.writeFileSync(u('public/app.js'), js); fs.copyFileSync(u('src/sw.js'), u('public/sw.js'));
  const icon = (s, p) => ({ src: `/apartment11061/icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png', purpose: p });
  fs.writeFileSync(u('public/manifest.webmanifest'), JSON.stringify({ id: '/apartment11061/', name: 'Dera', short_name: 'Dera', description: 'Jobs, bills and plans for the apartment', start_url: '/apartment11061/', scope: '/apartment11061/', display: 'standalone', background_color: '#26315c', theme_color: '#ffffff', icons: [icon(192, 'any'), icon(512, 'any'), icon(512, 'maskable')] }, null, 1));
}
console.log(live ? 'live' : 'trial', Object.keys(icons).length, 'icons');
