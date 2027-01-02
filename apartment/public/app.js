// Icons: Lucide, ISC licence
const LIVE = true, ICONS = {"arrow-left-right":"<path d=\"M8 3 4 7l4 4\" /> <path d=\"M4 7h16\" /> <path d=\"m16 21 4-4-4-4\" /> <path d=\"M20 17H4\" />","banana":"<path d=\"M4 13c3.5-2 8-2 10 2a5.5 5.5 0 0 1 8 5\" /> <path d=\"M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8 0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11\" />","bell":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /> <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />","bowling":"<path d=\"M10 14h.01\" /> <path d=\"M11.09 6.07a8 8 0 1 0 .32 15.81\" /> <path d=\"M15 5c0 1.5 1 2 1 4s-2 4-2 7c0 3.057 1.11 4.945 1.633 5.666a.85.85 0 0 0 .696.334h3.257a.85.85 0 0 0 .68-.315C20.812 20.98 22 19.084 22 16c0-3-2-5-2-7s1-2.5 1-4a3 3 0 0 0-6 0\" /> <path d=\"M16 9h4\" /> <path d=\"M6 13h.01\" /> <path d=\"M9 10h.01\" />","brush":"<path d=\"m11 10 3 3\" /> <path d=\"M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z\" /> <path d=\"M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031\" />","bus":"<path d=\"M8 6v6\" /> <path d=\"M15 6v6\" /> <path d=\"M2 12h19.6\" /> <path d=\"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3\" /> <circle cx=\"7\" cy=\"18\" r=\"2\" /> <path d=\"M9 18h5\" /> <circle cx=\"16\" cy=\"18\" r=\"2\" />","calendar-check":"<path d=\"M8 2v3\" /> <path d=\"M16 2v3\" /> <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /> <path d=\"M3 9h18\" /> <path d=\"m9 15 2 2 4-4\" />","calendar-clock":"<path d=\"M16 2v3\" /> <path d=\"M17 15.5v1.7l1 .625\" /> <path d=\"M21 8.936V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935\" /> <path d=\"M3 9h9.873\" /> <path d=\"M8 2v3\" /> <circle cx=\"17\" cy=\"17\" r=\"5\" />","calendar-days":"<path d=\"M8 2v3\" /> <path d=\"M16 2v3\" /> <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /> <path d=\"M3 9h18\" /> <path d=\"M8 13h.01\" /> <path d=\"M12 13h.01\" /> <path d=\"M16 13h.01\" /> <path d=\"M8 17h.01\" /> <path d=\"M12 17h.01\" /> <path d=\"M16 17h.01\" />","camera":"<path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\" /> <circle cx=\"12\" cy=\"13\" r=\"3\" />","can":"<path d=\"M21 10.5a9 2.5 0 0 1-18 0v8a9 2.5 0 0 0 18 0z\" /> <path d=\"M21 10.5A9 2.5 25.32 0 0 4.59 3.47 9 2.5 25.32 0 0 21 10.5\" /> <path d=\"M3 10.5a9 2.5 0 0 1 6.527-2.405\" /> <path d=\"M9 16.858a31 31 0 0 0 6 0\" />","cap":"<path d=\"M11.04 4.017a12 12 0 0 0-2.631 11.101\" /> <path d=\"M5 16c3.298 0 6-3 10-3a8 8 0 0 1 6.81 3.799 1.33 1.33 0 0 1 .19.701.5.5 0 0 1-.5.5c-.732.001-2.04-1.004-3.5-1-3.005.008-5.197 2.982-8 3-2.761 0-5-1.79-5-4-1.5 0-2.543-.664-2.713-1.3A8.5 8.5 0 1 1 19 12.5a8.6 8.6 0 0 1-.131 1.496\" />","chart-column":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"M18 17V9\" /> <path d=\"M13 17V5\" /> <path d=\"M8 17v-3\" />","check":"<path d=\"M20 6 9 17l-5-5\" />","chevron-down":"<path d=\"m6 9 6 6 6-6\" />","chevron-left":"<path d=\"m15 18-6-6 6-6\" />","chevron-right":"<path d=\"m9 18 6-6-6-6\" />","coffee":"<path d=\"M10 2v2\" /> <path d=\"M14 2v2\" /> <path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\" /> <path d=\"M6 2v2\" />","cooking-pot":"<path d=\"M2 12h20\" /> <path d=\"M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8\" /> <path d=\"m4 8 16-4\" /> <path d=\"m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8\" />","crop":"<path d=\"M6 2v14a2 2 0 0 0 2 2h14\" /> <path d=\"M18 22V8a2 2 0 0 0-2-2H2\" />","download":"<path d=\"M12 15V3\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <path d=\"m7 10 5 5 5-5\" />","droplets":"<path d=\"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05\" /> <path d=\"M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97\" />","edit":"<path d=\"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7\" /> <path d=\"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z\" />","equal":"<line x1=\"5\" x2=\"19\" y1=\"9\" y2=\"9\" /> <line x1=\"5\" x2=\"19\" y1=\"15\" y2=\"15\" />","file":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" />","flag":"<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\" />","flame":"<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\" />","hand":"<path d=\"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2\" /> <path d=\"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2\" /> <path d=\"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8\" /> <path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\" />","house":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />","image":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" /> <circle cx=\"9\" cy=\"9\" r=\"2\" /> <path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" />","list":"<path d=\"M3 5h.01\" /> <path d=\"M3 12h.01\" /> <path d=\"M3 19h.01\" /> <path d=\"M8 5h13\" /> <path d=\"M8 12h13\" /> <path d=\"M8 19h13\" />","log-out":"<path d=\"m16 17 5-5-5-5\" /> <path d=\"M21 12H9\" /> <path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" />","microwave":"<rect width=\"20\" height=\"15\" x=\"2\" y=\"4\" rx=\"2\" /> <rect width=\"8\" height=\"7\" x=\"6\" y=\"8\" rx=\"1\" /> <path d=\"M18 8v7\" /> <path d=\"M6 19v2\" /> <path d=\"M18 19v2\" />","moon":"<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />","moon-star":"<path d=\"M18 5h4\" /> <path d=\"M20 3v4\" /> <path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />","mouse":"<rect x=\"5\" y=\"2\" width=\"14\" height=\"20\" rx=\"7\" /> <path d=\"M12 6v4\" />","move":"<path d=\"M12 2v20\" /> <path d=\"m15 19-3 3-3-3\" /> <path d=\"m19 9 3 3-3 3\" /> <path d=\"M2 12h20\" /> <path d=\"m5 9-3 3 3 3\" /> <path d=\"m9 5 3-3 3 3\" />","percent":"<line x1=\"19\" x2=\"5\" y1=\"5\" y2=\"19\" /> <circle cx=\"6.5\" cy=\"6.5\" r=\"2.5\" /> <circle cx=\"17.5\" cy=\"17.5\" r=\"2.5\" />","piggy-bank":"<path d=\"M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z\" /> <path d=\"M16 10h.01\" /> <path d=\"M2 8v1a2 2 0 0 0 2 2h1\" />","pizza":"<path d=\"m12 14-1 1\" /> <path d=\"m13.75 18.25-1.25 1.42\" /> <path d=\"M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12\" /> <path d=\"M18.8 9.3a1 1 0 0 0 2.1 7.7\" /> <path d=\"M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z\" />","plane":"<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2\" />","plus":"<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />","receipt-text":"<path d=\"M13 16H8\" /> <path d=\"M14 8H8\" /> <path d=\"M16 12H8\" /> <path d=\"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z\" />","refresh-cw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" /> <path d=\"M21 3v5h-5\" /> <path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" /> <path d=\"M8 16H3v5\" />","refrigerator":"<path d=\"M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z\" /> <path d=\"M5 10h14\" /> <path d=\"M15 7v6\" />","settings":"<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />","share":"<path d=\"M12 2v13\" /> <path d=\"m16 6-4-4-4 4\" /> <path d=\"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8\" />","shopping-cart":"<path d=\"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18\" /> <path d=\"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25\" /> <circle cx=\"18\" cy=\"20\" r=\"2\" /> <circle cx=\"8\" cy=\"20\" r=\"2\" />","shower-head":"<path d=\"m4 4 2.5 2.5\" /> <path d=\"M13.5 6.5a4.95 4.95 0 0 0-7 7\" /> <path d=\"M15 5 5 15\" /> <path d=\"M14 17v.01\" /> <path d=\"M10 16v.01\" /> <path d=\"M13 13v.01\" /> <path d=\"M16 10v.01\" /> <path d=\"M11 20v.01\" /> <path d=\"M17 14v.01\" /> <path d=\"M20 11v.01\" />","shuffle":"<path d=\"m18 14 4 4-4 4\" /> <path d=\"m18 2 4 4-4 4\" /> <path d=\"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22\" /> <path d=\"M2 6h1.972a4 4 0 0 1 3.6 2.2\" /> <path d=\"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45\" />","sofa":"<path d=\"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3\" /> <path d=\"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z\" /> <path d=\"M4 18v2\" /> <path d=\"M20 18v2\" /> <path d=\"M12 4v9\" />","sparkles":"<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /> <path d=\"M20 2v4\" /> <path d=\"M22 4h-4\" /> <circle cx=\"4\" cy=\"20\" r=\"2\" />","split":"<path d=\"M16 3h5v5\" /> <path d=\"M8 3H3v5\" /> <path d=\"M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3\" /> <path d=\"m15 9 6-6\" />","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 2v2\" /> <path d=\"M12 20v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"m17.66 17.66 1.41 1.41\" /> <path d=\"M2 12h2\" /> <path d=\"M20 12h2\" /> <path d=\"m6.34 17.66-1.41 1.41\" /> <path d=\"m19.07 4.93-1.41 1.41\" />","trash-2":"<path d=\"M10 11v6\" /> <path d=\"M14 11v6\" /> <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /> <path d=\"M3 6h18\" /> <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />","unlink":"<path d=\"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13\" /> <path d=\"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11\" /> <path d=\"M17 20v2\" /> <path d=\"M2 7h2\" /> <path d=\"M20 17h2\" /> <path d=\"M7 2v2\" />","user-plus":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" /> <line x1=\"19\" x2=\"19\" y1=\"8\" y2=\"14\" /> <line x1=\"22\" x2=\"16\" y1=\"11\" y2=\"11\" />","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" />","utensils":"<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" /> <path d=\"M7 2v20\" /> <path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7\" />","vote":"<path d=\"m9 12 2 2 4-4\" /> <path d=\"M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5z\" /> <path d=\"M22 19H2\" />","wallet":"<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\" /> <path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\" />","x":"<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />"};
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


// Hand-drawn job pictures. Class names on the moving parts are animated in the stylesheet.
const NV = '#26315c', CO = '#f2674a', TE = '#2f8f83', WH = '#fffdf6', CR = '#ffe9b8', SK = '#9fd3ee', BR = '#8a4b24', YE = '#ffc93c';
const star = (x, y, r, c, d = 0) => `<path class="tw" style="animation-delay:${d}s" fill="${c}" d="M${x} ${y - r}q${r * .18} ${r * .82} ${r} ${r}q${-r * .82} ${r * .18} ${-r} ${r}q${-r * .18} ${-r * .82} ${-r} ${-r}q${r * .82} ${-r * .18} ${r} ${-r}z"/>`;
const bub = (x, y, r, d) => `<circle class="bub" style="animation-delay:${d}s" cx="${x}" cy="${y}" r="${r}" fill="${WH}" stroke="${SK}" stroke-width="1.2"/>`;
const ART = {
  brush: `<ellipse cx="32" cy="58" rx="24" ry="3" fill="#0002"/><g class="sweep"><path d="M41 3 34 33" stroke="${BR}" stroke-width="4" stroke-linecap="round"/><path d="M26 31h17l2 7H23z" fill="${CO}"/><path d="M23 38h22c1 7 4 12 7 17-11 4-25 4-36 0 4-5 6-10 7-17z" fill="${WH}"/><path d="M28 42c-1 5-2 9-4 13M34 42v15M40 42c1 5 3 9 5 13" stroke="#dba937" stroke-width="1.8" stroke-linecap="round" fill="none"/></g><g fill="${BR}"><circle class="dust" cx="12" cy="54" r="2"/><circle class="dust" style="animation-delay:.3s" cx="8" cy="50" r="1.5"/><circle class="dust" style="animation-delay:.6s" cx="14" cy="48" r="1.2"/></g>`,
  'trash-2': `<ellipse cx="32" cy="60" rx="20" ry="3" fill="#0002"/><g class="toss"><path d="M27 8l6-3 6 4-1 7-7 2-5-4z" fill="${WH}"/><path d="M30 9l4 3-2 3" stroke="${SK}" stroke-width="1.5" fill="none"/></g><path d="M15 24h34l-3 32a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4z" fill="${TE}"/><path d="M42 24h7l-3 32a4 4 0 0 1-4 4h-4z" fill="#23766c"/><path d="M25 31l1.5 22M32 31v22M39 31l-1.5 22" stroke="${WH}" stroke-width="2.2" stroke-linecap="round" opacity=".75"/><g class="lid"><rect x="12" y="18" width="40" height="7" rx="3.5" fill="${NV}"/><path d="M27 18v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" stroke="${NV}" stroke-width="2.5" fill="none"/></g>`,
  utensils: `<ellipse cx="32" cy="59" rx="22" ry="3" fill="#0002"/><circle cx="32" cy="34" r="23" fill="${WH}"/><circle cx="32" cy="34" r="15" fill="none" stroke="${SK}" stroke-width="2.5"/><g class="wipe"><rect x="24" y="26" width="20" height="13" rx="4" fill="${CO}"/><path d="M24 34h20v1a4 4 0 0 1-4 4H28a4 4 0 0 1-4-4z" fill="${TE}"/></g>${bub(14, 20, 4, 0)}${bub(50, 18, 3, .5)}${bub(44, 9, 2.2, 1)}${bub(21, 11, 2.5, 1.4)}`,
  'moon-star': `<ellipse cx="31" cy="60" rx="21" ry="2.5" fill="#0002"/><g class="nod"><circle cx="31" cy="38" r="21" fill="${WH}" stroke="#d5dff0" stroke-width="1.5"/><circle cx="31" cy="38" r="14.5" fill="#dbe8fa"/><path d="M21.5 37q3 3.2 6 0M34.5 37q3 3.2 6 0" stroke="${NV}" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M28 44q3 2.5 6 0" stroke="${NV}" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="21" cy="42.5" r="2.2" fill="#f9b3a4"/><circle cx="41" cy="42.5" r="2.2" fill="#f9b3a4"/><path d="M13 24Q20 3 44 9q8 2 9 10-6-4-10-2 5 4 5 9-17-9-35-2z" fill="#3d4f9e"/><path d="M12 25q19-9 37 2" stroke="${WH}" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="53.5" cy="20" r="3.8" fill="${YE}"/></g><g fill="none" stroke="${NV}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path class="zz" d="M53 33h5l-5 6h5"/><path class="zz" style="animation-delay:1.2s" d="M57 25h4l-4 5h4"/></g>`,
  sun: `<g class="spin2"><path d="${[0,1,2,3,4,5,6,7].map(k => { const a = k * Math.PI / 4, c = Math.cos(a), n = Math.sin(a), q = r => `${(32 + r * c).toFixed(1)} ${(26 + r * n).toFixed(1)}`; return `M${q(16.5)}L${q(22)}`; }).join('')}" stroke="#ff8f1c" stroke-width="4" stroke-linecap="round"/></g><circle cx="32" cy="26" r="12.5" fill="#ff9f1c"/><circle cx="28.5" cy="22.5" r="4" fill="#fff" opacity=".45"/><ellipse cx="32" cy="60" rx="26" ry="2.5" fill="#0002"/><path d="M12 44v15M52 44v15" stroke="${BR}" stroke-width="4" stroke-linecap="round"/><rect x="5" y="40" width="54" height="6" rx="3" fill="#b0683a"/><g class="hop"><rect x="11" y="35" width="17" height="5" rx="1.5" fill="${CO}"/><rect x="13" y="30.5" width="14" height="4.5" rx="1.5" fill="${TE}"/></g><g class="sway"><path d="M46 32q-8-2-8-10 8 1 8 10zM46 32q8-2 8-10-8 1-8 10z" fill="${TE}"/><path d="M46 33V21" stroke="#23766c" stroke-width="1.8"/></g><path d="M40 32h12l-1.5 8h-9z" fill="${WH}"/>`,
  droplets: `<ellipse class="pud" cx="31" cy="57" rx="24" ry="4.5" fill="${SK}"/><g class="sweep"><path d="M41 3 34 35" stroke="${BR}" stroke-width="4" stroke-linecap="round"/><rect x="24" y="32" width="19" height="6" rx="2.5" fill="${NV}"/><path d="M24 38c-2 8-5 13-8 17 3 4 7 1 9-1 2 4 6 4 8 0 2 4 6 4 8 0 2 3 6 4 9 0-4-4-6-9-7-16z" fill="${WH}"/><path d="M28 41l-3 12M34 41v13M39 41l2 12" stroke="${SK}" stroke-width="2" stroke-linecap="round"/></g>${star(54, 42, 4, WH, .4)}${star(10, 44, 3, WH, 1)}`,
  'shower-head': `<path d="M10 40V13a7 7 0 0 1 14 0v2" stroke="${NV}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M15 21a9 7.5 0 0 1 18 0z" fill="${NV}"/><g stroke="#58b2e0" stroke-width="2.2" stroke-linecap="round">${[17.5, 22, 26.5, 31].map((x, i) => `<path class="drop" style="animation-delay:${i * .22}s" d="M${x} 24v4"/>`).join('')}</g><g class="bobb"><path d="M38 40q0-7 8-7 7 0 9 7z" fill="${YE}" stroke="#e59a00" stroke-width="1.4"/><circle cx="43" cy="30" r="5.5" fill="${YE}" stroke="#e59a00" stroke-width="1.4"/><path d="M38 30l-4.5 1.5 4.5 2z" fill="${CO}"/><circle cx="41.5" cy="29" r="1.1" fill="${NV}"/></g><ellipse cx="32" cy="61" rx="22" ry="2" fill="#0002"/><path d="M5 39h54v5a13 13 0 0 1-13 13H18A13 13 0 0 1 5 44z" fill="${WH}" stroke="#d5dff0" stroke-width="1.5"/><path d="M5 39h54v3.5H5z" fill="${SK}"/><path d="M18 57l-2 3.5M46 57l2 3.5" stroke="${NV}" stroke-width="3" stroke-linecap="round"/><g class="scrub"><rect x="24" y="47" width="15" height="4" rx="1.5" fill="${SK}"/><rect x="23" y="42.5" width="17" height="5.5" rx="2.5" fill="${CO}"/></g>${bub(14, 38, 4, 0)}${bub(21, 37, 3, .7)}${bub(31, 38, 3.4, 1.3)}`,
  'cooking-pot': `<ellipse cx="32" cy="60" rx="22" ry="2.5" fill="#0002"/><g stroke="#fff" stroke-width="2.8" stroke-linecap="round" fill="none">${[23, 32, 41].map((x, i) => `<path class="steam" style="animation-delay:${i * .5}s" d="M${x} 20q-4-4 0-8t0-8"/>`).join('')}</g><path d="M12 32h40v18a9 9 0 0 1-9 9H21a9 9 0 0 1-9-9z" fill="${CO}"/><path d="M44 32h8v18a9 9 0 0 1-9 9h-5q6-4 6-12z" fill="#d94f34"/><path d="M12 38H6M52 38h6" stroke="${NV}" stroke-width="4" stroke-linecap="round"/><g class="lidj"><path d="M10 32a22 9 0 0 1 44 0z" fill="${NV}"/><circle cx="32" cy="21.5" r="3" fill="${CR}"/></g>`,
  flame: `<ellipse cx="32" cy="61.5" rx="25" ry="2" fill="#0002"/><rect x="9" y="17" width="46" height="43" rx="5" fill="${WH}" stroke="#d5dff0" stroke-width="1.5"/><path d="M14 17q0-4 5-4t5 4zM40 17q0-4 5-4t5 4z" fill="${NV}"/><rect x="9" y="17" width="46" height="4" fill="${NV}"/><g fill="${CO}"><circle cx="17" cy="26.5" r="2.3"/><circle cx="25" cy="26.5" r="2.3"/><circle cx="39" cy="26.5" r="2.3"/><circle cx="47" cy="26.5" r="2.3"/></g><path d="M16 34h32" stroke="${NV}" stroke-width="2.8" stroke-linecap="round"/><rect x="15" y="38" width="34" height="17" rx="3" fill="${NV}"/><rect class="glow" x="18" y="41" width="28" height="11" rx="1.5" fill="${YE}"/><g class="scrub2"><rect x="24" y="37" width="16" height="12" rx="3.5" fill="${CO}"/><path d="M24 45h16v.5a3.5 3.5 0 0 1-3.5 3.5h-9a3.5 3.5 0 0 1-3.5-3.5z" fill="${TE}"/><circle cx="29" cy="41" r="1" fill="#c94a30"/><circle cx="35" cy="42" r="1.2" fill="#c94a30"/></g>${star(58, 34, 4.5, '#58b2e0', .2)}${star(5, 45, 3.5, '#58b2e0', .9)}${bub(20, 11, 2.6, 0)}${bub(46, 10, 3, .8)}`,
  refrigerator: `<ellipse cx="32" cy="61.5" rx="22" ry="2" fill="#0002"/><rect x="12" y="3" width="40" height="57" rx="5" fill="#cfdaea"/><rect x="14" y="5" width="36" height="31" rx="3" fill="#fff3c4"/><path d="M14 15h36M14 25h36" stroke="#cfdaea" stroke-width="1.6"/><g><path d="M18 15V9l1.5-2.5h3L24 9v6z" fill="${WH}" stroke="${SK}"/><rect x="28" y="9" width="7" height="6" rx="1.5" fill="${CO}"/><circle cx="42" cy="11.5" r="3.5" fill="${TE}"/><circle cx="20.5" cy="21.5" r="3.2" fill="${CO}"/><circle cx="27" cy="21.5" r="3.2" fill="${YE}"/><path d="M34 25v-5h11v5z" fill="#7a9be0"/><path d="M19 36v-6h9v6zM33 36q0-7 6-7t6 7z" fill="${TE}"/></g><g class="dl"><path d="M12 8a5 5 0 0 1 5-5h15v33H12z" fill="${WH}" stroke="#cfdaea"/><path d="M28.5 14v13" stroke="#8c9bb5" stroke-width="2.4" stroke-linecap="round"/></g><g class="dr"><path d="M32 3h15a5 5 0 0 1 5 5v28H32z" fill="${WH}" stroke="#cfdaea"/><path d="M35.5 14v13" stroke="#8c9bb5" stroke-width="2.4" stroke-linecap="round"/></g><path d="M12 37.5h19.5V60H17a5 5 0 0 1-5-5zM32.5 37.5H52V55a5 5 0 0 1-5 5H32.5z" fill="${WH}" stroke="#cfdaea"/><path d="M28.5 41.5v8M35.5 41.5v8" stroke="#8c9bb5" stroke-width="2.4" stroke-linecap="round"/>${star(58, 14, 4, '#58b2e0', .4)}${star(6, 40, 3.5, '#58b2e0', 1.1)}`,
  'shopping-cart': `<ellipse cx="32" cy="61" rx="19" ry="2" fill="#0002"/><g class="fall"><path d="M20 36 14 12q0-5 4-5t5 5l4 24z" fill="#dba04e"/><path d="M17 14l5-2M18.5 20l6-2" stroke="${CR}" stroke-width="1.8"/></g><g class="fall" style="animation-delay:.35s"><path d="M27 36V17l3-5h6l3 5v19z" fill="${WH}" stroke="#d5dff0"/><path d="M27 21h12v6H27z" fill="#58b2e0"/></g><g class="fall" style="animation-delay:.7s"><path d="M42 36q-4-15 2-20 8 3 4 20z" fill="${CO}"/><path d="M44 16q-1-6-4-7M45 16q1-6 4-7M44.5 16V7" stroke="${TE}" stroke-width="2.2" stroke-linecap="round" fill="none"/></g><g class="gulp"><path d="M12 28h40l-2.5 32h-35z" fill="#c98a4b"/><path d="M43 28h9l-2.5 32H42z" fill="#ad7238"/><path d="M12 28h40l-.5 5h-39z" fill="#b57a3e"/><path d="M24 40a7 7 0 0 0 14 0" stroke="${CR}" stroke-width="3" stroke-linecap="round" fill="none"/></g>`,
  sparkles: `<ellipse cx="32" cy="60" rx="15" ry="2.5" fill="#0002"/><g class="plump"><path d="M22 30q0-5 5-7v-6h10v6q5 2 5 7v26a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4z" fill="${TE}"/><rect x="22" y="36" width="20" height="13" fill="${WH}"/><path d="M24 8h17v6l-4 3H27z" fill="${NV}"/><path d="M24 9h-7v4h7M28 17l-4 5" stroke="${CO}" stroke-width="3" fill="none"/></g>${star(9, 11, 4.5, WH)}${star(12, 24, 3, WH, .5)}${star(52, 24, 4, WH, 1)}`,
  rent: `<ellipse cx="32" cy="60" rx="24" ry="2.5" fill="#0002"/><path d="M12 30h40v29H12z" fill="${WH}"/><path d="M6 32 32 9l26 23z" fill="${CO}"/><path d="M27 59V44a5 5 0 0 1 10 0v15z" fill="${NV}"/><g class="hop"><circle cx="48" cy="47" r="10" fill="${YE}"/><path d="M48 41v12M51 44c-5-3-8 2-3 3s2 6-3 3" stroke="${BR}" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>`,
  pay: `<ellipse cx="32" cy="58" rx="24" ry="2.5" fill="#0002"/><rect x="5" y="20" width="46" height="28" rx="5" fill="#23766c"/><rect x="5" y="16" width="46" height="28" rx="5" fill="${TE}"/><rect x="9" y="20" width="38" height="20" rx="3" fill="none" stroke="#bfe6dc" stroke-width="1.6"/><circle cx="28" cy="30" r="6" fill="#bfe6dc"/><g class="hop"><circle cx="47" cy="44" r="12" fill="${YE}"/><circle cx="47" cy="44" r="8.5" fill="none" stroke="#e0a400" stroke-width="1.6"/><path d="M42.5 44.5l3 3 6-6.5" stroke="${BR}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  money: `<ellipse cx="32" cy="59" rx="20" ry="2.5" fill="#0002"/><path d="M14 8l4 4 4-4 5 4 5-4 5 4 5-4 4 4 4-4v48l-4-3-4 3-5-3-5 3-5-3-5 3-4-3-4 3z" fill="${WH}"/><path d="M21 22h22M21 30h22M21 38h13" stroke="${SK}" stroke-width="3" stroke-linecap="round"/><circle cx="43" cy="43" r="10" fill="${YE}"/><path d="M43 37v12M46 40c-5-3-8 2-3 3s2 6-3 3" stroke="${BR}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
  microwave: `<ellipse cx="32" cy="55" rx="26" ry="2.5" fill="#0002"/><rect x="4" y="14" width="56" height="38" rx="6" fill="${NV}"/><rect x="9" y="19" width="34" height="28" rx="4" fill="#ffe08a"/><ellipse cx="26" cy="41" rx="13" ry="3" fill="${WH}"/><g class="bobb"><path d="M18 32h15v4a6 6 0 0 1-6 6h-3a6 6 0 0 1-6-6z" fill="${CO}"/><path d="M33 33a3 3 0 0 1 0 6" stroke="${CO}" stroke-width="2" fill="none"/></g><g fill="${WH}"><rect x="47" y="20" width="9" height="5" rx="1.5" fill="#7fdcae"/><circle cx="51.5" cy="31" r="2.2"/><circle cx="51.5" cy="38" r="2.2"/><circle cx="51.5" cy="45" r="2.2"/></g>${star(11, 9, 4, SK, .3)}${star(56, 8, 3, SK, .9)}`,
  sofa: `<ellipse cx="32" cy="57" rx="28" ry="2.5" fill="#0002"/><path d="M11 24a7 7 0 0 1 7-7h28a7 7 0 0 1 7 7v18H11z" fill="${TE}"/><path d="M32 18v22" stroke="#23766c" stroke-width="2"/><path d="M4 34a5 5 0 0 1 10 0v8h36v-8a5 5 0 0 1 10 0v14a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#23766c"/><path d="M12 52v4M52 52v4" stroke="${BR}" stroke-width="3.5" stroke-linecap="round"/><rect class="plump" x="17" y="28" width="13" height="13" rx="3" fill="${YE}"/><g class="wipe"><rect x="34" y="29" width="13" height="8" rx="3" fill="${CO}"/></g>${star(9, 14, 4, YE)}${star(56, 16, 3, YE, .8)}`,
  spill: `<ellipse cx="33" cy="57" rx="28" ry="3.500" fill="#0002"/><path class="pud" d="M4 53c0-4 6-5 11-5 4-3 12-3 17 0 7-1 13 1 13 5 0 5-10 6-21 6S4 58 4 53z" fill="#ff9f2e"/><path d="M11 53q5-2.500 11-1.500" stroke="#ffd08a" stroke-width="2.400" stroke-linecap="round" fill="none"/><path class="pour" d="M25 41c-4 1-6 5-6.500 10h8c0-3 1-5 3-6z" fill="#ff9f2e"/><g class="cupw"><path d="M28 20 57 27v18l-29 5z" fill="${CO}"/><path d="M37 22.200 48 24.800v21.700L37 48.400z" fill="${WH}"/><ellipse cx="28" cy="35" rx="5" ry="15" fill="${WH}"/><ellipse cx="28" cy="35.500" rx="3.200" ry="11.500" fill="#ff9f2e"/><path d="M29 33 10 25l-3-7" stroke="${NV}" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g><g fill="${BR}"><circle cx="50" cy="55" r="1.800"/><circle cx="56" cy="52.500" r="1.300"/><circle cx="54" cy="57" r="1.100"/></g><g class="fly"><path d="M44 10c-1-4-5-6-7-4s1 5 7 4zM45 10c1-4 5-6 7-4s-1 5-7 4z" fill="#8fb9cc"/><ellipse cx="44.500" cy="11.500" rx="2.300" ry="3" fill="${NV}"/></g>`,
};
const art = (k, c = '') => `<svg class="art ${c}" viewBox="0 0 64 64" aria-hidden="true">${ART[k] || ART.sparkles}</svg>`;
// The mark: an arched doorway with the door open and the light on inside.
const LOGO = '<svg class="mark" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#26315c"/><path d="M8 19.100V16.500A8.500 8.500 0 0 1 16.500 8h2.600v11.100z" fill="#ffc93c"/><path d="M32 19.100V16.500A8.500 8.500 0 0 0 23.500 8h-2.600v11.100z" fill="#ffc93c"/><path d="M8 20.900v8.600A2.500 2.500 0 0 0 10.500 32h8.600V20.900z" fill="#f2674a"/><path d="M32 20.900v8.600a2.500 2.500 0 0 1-2.500 2.500h-8.600V20.900z" fill="#f2674a"/></svg>';
/* ---------- portraits ---------- */
// Sixteen made-up faces. Used until someone's own photo is there.
const FACES = (() => {
  const top = 'M20.500 27C19 15 25 11 32 11s13 4 11.500 16c-1-5-3-7-5-8-4 1.500-9 1.500-13 0-2 1-4 3-5 8z', K = '#1f1a1c', B = '#4a2c1c', G = '#6b6470';
  const hair = {
    crop: h => `<path d="${top}" fill="${h}"/>`,
    quiff: h => `<path d="M20.500 27c-1.500-9 1-13 5-14 2-5 13-6 17-1 2.500 3 2 9 1 15-1-4-2.500-6.500-4.500-8-5 1.500-10 .5-13-1-2.500 1.500-4.500 4-5.500 9z" fill="${h}"/>`,
    side: h => `<path d="M20.500 28c-2-11 2-17.500 11.500-17.500S45 16 43.500 28c-.5-4-1.500-6-3-7.500-6 0-11-2-14-5-1 4-4.500 6-6 12.500z" fill="${h}"/>`,
    curly: h => `<g fill="${h}"><circle cx="22.500" cy="20" r="5"/><circle cx="27" cy="14.500" r="5.500"/><circle cx="34" cy="13" r="6"/><circle cx="40" cy="16.500" r="5.200"/><circle cx="42" cy="22" r="4"/><path d="M22 17h20v5H22z"/></g>`,
    long: h => `<path d="${top}" fill="${h}"/><path d="M20.500 24c-3 8-2 14 0 19h4l-2.500-14zM43.500 24c3 8 2 14 0 19h-4l2.500-14z" fill="${h}"/>`,
    bun: h => `<circle cx="32" cy="9" r="5" fill="${h}"/><path d="${top}" fill="${h}"/>`,
    cap: (h, c) => `<path d="M20.500 26v-3h23v3z" fill="${h}"/><path d="M19.500 23C19 13 25 9.500 32 9.500S45 13 44.500 23z" fill="${c}"/><path d="M19 21.500h27c3.500 0 5.500 1.500 6 3.500H19z" fill="${c}"/><path d="M19 21.500h27c3.500 0 5.500 1.500 6 3.500H19z" fill="#0003"/>`,
    beanie: (h, c) => `<path d="M20 22C19 12 25 8 32 8s13 4 12 14z" fill="${c}"/><rect x="18.500" y="19" width="27" height="6" rx="3" fill="${c}"/><rect x="18.500" y="19" width="27" height="6" rx="3" fill="#fff4"/>`,
  };
  const beard = { none: () => '', full: h => `<path d="M20.800 29c.2 11 4.200 15.500 11.200 15.500S43 40 43.200 29c-1.500 4-3 5.500-5.200 5.500-2-1.500-10-1.500-12 0-2.200 0-3.700-1.500-5.200-5.500z" fill="${h}"/>`, short: h => `<path d="M20.800 30c.5 9.500 4.200 13.500 11.200 13.500S42.700 39.500 43.200 30c-1.500 4.500-3.500 6-5.700 6-2-1-9-1-11 0-2.200 0-4.200-1.500-5.700-6z" fill="${h}" opacity=".55"/>`, tache: h => `<path d="M26.500 35.500c1-2.500 4-2.500 5.500-1.300 1.500-1.200 4.500-1.200 5.500 1.300-2 .8-4 .5-5.500-.3-1.500.8-3.500 1.100-5.500.3z" fill="${h}"/>`, goatee: h => `<path d="M28 39.500h8c0 3.500-1.500 5.500-4 5.500s-4-2-4-5.500z" fill="${h}"/>` };
  const specs = `<g fill="#fff5" stroke="${K}" stroke-width="1.400"><rect x="22.800" y="25.500" width="7.600" height="6.400" rx="2.800"/><rect x="33.600" y="25.500" width="7.600" height="6.400" rx="2.800"/><path d="M30.400 28h3.200" fill="none"/></g>`;
  const face = ([bg, skin, shade, h, hd, bd, shirt, inner, extra]) => `<svg viewBox="0 0 64 64" class="fc0"><rect width="64" height="64" fill="${bg}"/>${hd === 'long' ? `<path d="M19 22h26v26H19z" fill="${h}"/>` : ''}<path d="M8 66c0-13 9-18 24-18s24 5 24 18z" fill="${shirt}"/><path d="M26.500 38h11v9.500c0 3-2 5.500-5.500 5.500s-5.500-2.500-5.500-5.500z" fill="${shade}"/><path d="M25 48.500 32 56l7-7.500 2.500 1L32 60l-9.500-10.500z" fill="${inner}"/><circle cx="20.500" cy="28.500" r="3" fill="${shade}"/><circle cx="43.500" cy="28.500" r="3" fill="${shade}"/><path d="M20.800 24c0-7 4-11 11.200-11s11.200 4 11.200 11v6c0 8-4.700 13.500-11.200 13.500S20.800 38 20.800 30z" fill="${skin}"/>${beard[bd](h)}<path d="M28 37.200q4 3.400 8 0" stroke="${bd === 'full' ? '#fff' : '#8c3b2e'}" stroke-width="1.700" stroke-linecap="round" fill="none"/><path d="M32 29.500v3.500h1.500" stroke="${shade}" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="26.800" cy="28.600" r="1.500" fill="${K}"/><circle cx="37.200" cy="28.600" r="1.500" fill="${K}"/><path d="M24.500 24.800q2.300-1.500 4.600-.3M34.900 24.500q2.300-1.200 4.600.3" stroke="${h}" stroke-width="1.600" stroke-linecap="round" fill="none"/>${hair[hd](h, inner)}${extra === 'specs' ? specs : ''}</svg>`;
  const s1 = ['#e8b48c', '#cf9468'], s2 = ['#d59c6f', '#b87d52'], s3 = ['#c08457', '#a06a42'], s4 = ['#8f5a3a', '#734529'], s5 = ['#f3c9a5', '#dba37c'];
  return [['#ffd873', ...s2, K, 'quiff', 'short', '#26315c', '#fffdf6'], ['#a8dcc6', ...s1, B, 'side', 'none', '#f2674a', '#ffe9b8'], ['#f7b9a8', ...s3, K, 'crop', 'full', '#2f8f83', '#ffc93c'], ['#bccdf7', ...s2, K, 'curly', 'tache', '#ffc93c', '#26315c'],
    ['#e3c3e8', ...s1, K, 'side', 'full', '#26315c', '#9fd3ee', 'specs'], ['#b7dff2', ...s3, K, 'crop', 'tache', '#8a4b24', '#ffe9b8'], ['#d6e6a0', ...s5, B, 'quiff', 'none', '#2f8f83', '#fffdf6', 'specs'], ['#94d4e2', ...s2, B, 'curly', 'goatee', '#f2674a', '#fffdf6'],
    ['#ffd873', ...s4, K, 'crop', 'goatee', '#f2674a', '#fffdf6'], ['#cfc6b4', ...s1, K, 'cap', 'short', '#26315c', '#f2674a'], ['#a8dcc6', ...s5, G, 'side', 'full', '#26315c', '#fffdf6'], ['#f7b9a8', ...s2, K, 'beanie', 'full', '#26315c', '#2f8f83'],
    ['#bccdf7', ...s4, K, 'curly', 'none', '#ffc93c', '#fffdf6', 'specs'], ['#e3c3e8', ...s5, B, 'long', 'none', '#2f8f83', '#ffe9b8'], ['#b7dff2', ...s2, K, 'bun', 'short', '#8a4b24', '#ffc93c'], ['#d6e6a0', ...s3, K, 'cap', 'none', '#f2674a', '#26315c']].map(face);
})();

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
let sec = 'food', tab = 'today', when = 'today', kind = 'all', fresh = true, hi = null;
const TABS = [['today', 'Today', 'calendar-check'], ['money', 'Money', 'wallet'], ['house', 'House', 'house']];
const asks = () => st().handoffs.filter(h => h.st === 'open' && ((h.to === Store.me && !h.accepted) || (me().admin && !h.approved)));
const disputes = () => me().admin ? st().tasks.filter(t => t.dispute) : [], messAsks = () => me().admin ? st().messes.filter(x => x.st === 'open') : [];
const compact = ms => clock(ms).replace(':00', '');
const dueTx = t => compact(t.due) + (t.date && dateOf(t.due, tzone()) !== t.date ? `, ${short(t.due)}` : '');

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
  <div id="main" class="${fresh ? 'enter' : ''}"><header><span class="logo">${LOGO}Dera</span>${tab === 'house' && me().admin ? `<button class="bell" style="margin-inline-start:auto" data-do="editPerson" aria-label="Add a roommate">${ico('user-plus')}</button>` : ''}<button class="bell" data-do="bell" aria-label="${unread()} new notifications" ${tab === 'house' && me().admin ? '' : 'style="margin-inline-start:auto"'}>${ico('bell')}${unread() ? `<em>${Math.min(9, unread())}</em>` : ''}</button><button data-do="person" data-id="${Store.me}" aria-label="Your profile" style="padding:4px">${av(me())}</button></header>${{ today: vToday, money: vMoney, house: vHouse }[tab]()}</div>${tab === 'money' && !(inBills() && !me().bills) ? `<div class="fabw"><button class="fab" data-do="addExp">${ico('plus')}${inBills() ? 'Bill' : 'Expense'}</button></div>` : ''}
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
  <div class="seg" role="group" aria-label="Day">${[['past', 'Past'], ['today', 'Today'], ['tomorrow', 'Tomorrow']].map(([k, n]) => `<button data-do="when" data-id="${k}" aria-pressed="${when === k}">${n}</button>`).join('')}</div>${me().admin && when !== 'past' ? `<button class="asg" data-do="assign" data-id="${when === 'today' ? T : addDays(T, 1)}">${ico('users')}Assign</button>` : ''}
  <div>${list.map(t => (when === 'past' && last !== t.date ? (last = t.date, `<h2>${day(t.date)}</h2>`) : '') + row(t)).join('') || '<p class="dim" style="padding:24px 0">No jobs here yet.</p>'}</div>`;
}
// Everything waiting for this person, as one line on Today. Tapping it opens the cards.
function needs() {
  const L = LIVE ? Store.guests.map(g => [`Let ${who(g.member).name} in?`, guestCards(g)]) : []; const r = rentWarn(), a = LIVE ? alertCard() : '';
  if (r) L.push([rentOf(st(), Store.me, now()).day === 1 ? 'Rent is due today' : 'Rent is late', r]);
  for (const w of st().swaps) if (w.st === 'open' && w.to === Store.me && task(w.mine) && task(w.theirs)) L.push([`${who(w.from).name} wants to swap jobs`, swapCard(w)]);
  for (const b of st().bills) if (b.wait && b.payer === Store.me) L.push([`Add the ${b.name.toLowerCase()} amount`, `<div class="ask"><b>${esc(b.name)} is due</b><p class="dim sm">Add the amount so it can be split.</p><div class="btns"><button class="btn" data-do="amount" data-id="${b.id}">Add amount</button></div></div>`]);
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
  <div class="bar"><i style="width:${pct}%"></i></div><p class="sm num">${fined ? `You were fined ${usd(st().settings.fine)}. If 3 roommates say yes, it goes away and you do the job by tomorrow.` : late ? `Was due ${dueTx(t)}. Finish it now.` : open ? `${t.chance ? 'Last chance, due' : 'Due'} ${dateOf(t.due, tzone()) === today() ? '' : 'tomorrow '}${dueTx(t)}${t.chance ? '' : `, ${left(t.due - n)} left`}` : `Opens ${compact(t.start)}, due ${dueTx(t)}`}</p>
  ${late ? '' : t.icon === 'shopping-cart' && t.date === today() ? `<button class="tl" data-do="shop">${ico('list')}<span class="cut">${shopLeft().length ? `${shopLeft().length} on the list: ${shopLeft().map(x => esc(x.text)).join(', ')}` : 'Shopping list is empty'}</span></button>` : t.icon === 'cooking-pot' && t.date === today() ? (() => { const o = mealOf(st(), n), c = Object.values(o.going).filter(Boolean).length; return `<button class="tl" data-do="meals">${ico('users')}<span class="cut">${planOf(o) ? esc(planOf(o)) + ', ' : ''}${c} eating so far</span></button>`; })() : ''}
  ${t.pay ? `<p class="sm">${esc(who(t.pay.from).name)} owes you ${usd(t.pay.cents)} when it is done</p>` : ''}
  ${mySwap(t) ? `<p class="sm" style="margin-top:8px">Asked ${esc(who(mySwap(t).to).name)} to swap for ${esc(task(mySwap(t).theirs)?.name.toLowerCase())}.</p>` : ''}${h ? `<p class="sm" style="margin-top:8px">Asked ${esc(who(h.to).name)}. ${!h.accepted ? 'Waiting for a yes.' : 'Waiting for admin approval.'}</p>` : ''}
  ${fined ? '' : `<div class="btns"><button class="btn" data-do="finish" data-id="${t.id}" ${open ? '' : 'disabled'}>${ico('camera')}Photo and finish</button>${late || t.pay ? '' : mySwap(t) ? `<button class="btn ghost fit" data-do="swapCancel" data-id="${mySwap(t).id}">Cancel ask</button>` : h ? `<button class="btn ghost fit" data-do="cancelHandoff" data-id="${h.id}">Cancel ask</button>` : `<button class="btn ghost fit" data-do="handoff" data-id="${t.id}">Pass on</button>`}</div>`}${late ? chanceBtn(t, fined ? 'wide' : 'mv') : ''}${t.monthly && !late && !t.chance ? `<button class="btn mv" data-do="move" data-id="${t.id}">${ico('calendar-clock')}Move to another day</button>` : ''}</section>`;
}
function ask(h) {
  const t = task(h.taskId), toMe = h.to === Store.me && !h.accepted;
  return `<div class="ask"><b>${toMe ? `${esc(who(h.from).name)} will pay you ${usd(h.cents)}` : 'Approve this handoff?'}</b><p class="dim sm">${toMe ? `Do ${esc(t.name.toLowerCase())} by ${dueTx(t)}` : `${esc(t.name)}: ${esc(who(h.from).name)} to ${esc(nm(h.to))} for ${usd(h.cents)}${h.accepted ? '' : ', not accepted yet'}`}</p>
  <div class="btns"><button class="btn" data-do="${toMe ? 'answer' : 'approve'}" data-id="${h.id}" data-yes="1">${toMe ? 'Accept' : 'Approve'}</button><button class="btn soft" data-do="${toMe ? 'answer' : 'approve'}" data-id="${h.id}">Decline</button></div></div>`;
}
const myChance = t => st().chances.find(c => c.taskId === t.id && c.by === Store.me);
const chanceBtn = (t, c = 'mv') => { const x = myChance(t), v = x?.st === 'open' && voters(st(), x, now()); return v ? `<p class="sm" style="margin-top:10px;font-weight:600">Another chance: ${x.yes.length} of ${yesNeed(st(), x, now())} yeses</p>` : x?.st === 'no' ? '<p class="sm" style="margin-top:10px">Your roommates said no to another chance.</p>' : t.st === 'missed' && canAsk(st(), t, Store.me, now()) ? `<button class="btn ${c}" data-do="askChance" data-id="${t.id}">Ask for another chance</button>` : ''; };
// Requests I still have to answer, and my own fined jobs that can still be saved.
const votesDue = () => st().chances.filter(c => c.st === 'open' && !c.yes.includes(Store.me) && !c.nos?.includes(Store.me) && voters(st(), c, now()).includes(Store.me));
function voteCard(c) { const t = task(c.taskId), v = yesNeed(st(), c, now()); return `<div class="ask"><b>Give ${esc(who(c.by).name)} another chance?</b><p class="dim sm">${esc(t.name)}, due ${short(t.due)}. New deadline: tomorrow, 11:59 PM.</p>${c.note ? `<p class="sm" style="margin-top:4px">“${esc(c.note)}”</p>` : ''}<p class="dim sm">${c.yes.length} of ${v} yeses so far</p><div class="btns"><button class="btn" data-do="voteChance" data-id="${c.id}" data-yes="1">Yes, one more</button><button class="btn soft" data-do="voteChance" data-id="${c.id}">No</button></div></div>`; }
const judgeCard = t => `<div class="ask"><b>Did ${esc(who(t.who).name)} do ${esc(t.name.toLowerCase())}?</b><p class="dim sm">${esc(nm(t.dispute.by))} says it is not done</p><div class="vs"><div><img src="${esc(Store.photo(t.photo))}" alt="Photo sent as done"><span class="dim">${esc(who(t.who).name)}, ${clock(t.doneAt)}</span></div><div>${t.dispute.photo ? `<img src="${esc(Store.photo(t.dispute.photo))}" alt="Photo sent as not done">` : `<div class="nop">No photo</div>`}<span class="dim">${esc(nm(t.dispute.by))}, ${clock(t.dispute.at)}</span></div></div>
  <div class="btns"><button class="btn" data-do="judge" data-id="${t.id}">It was done</button><button class="btn red" data-do="judge" data-id="${t.id}" data-yes="1">${now() > t.due ? 'Not done, ' + usd(st().settings.fine) : 'Not done'}</button></div></div>`;
// Late is the same day, not done is after it.
const stWord = t => t.st === 'done' ? (t.late ? 'done late' : 'done') : t.st === 'off' ? 'waived' : t.st === 'away' ? 'away' : t.st === 'missed' && t.date === today() && !t.closed ? 'late' : 'not done';
function row(t) {
  const can = t.st === 'missed' && canReport(t, Store.me, now()), x = t.fineId && st().fines.find(x => x.id === t.fineId);
  const sub = !t.who ? 'Everyone is away' : `${esc(nm(t.who))}${t.dispute ? ', being checked' : t.st === 'done' ? `, ${t.late ? 'late' : 'done'} ${clock(t.doneAt)}` : t.st === 'missed' ? (x?.st === 'waived' ? ', fine waived' : x ? '' : ', ' + stWord(t)) : t.st === 'todo' ? `, by ${dueTx(t)}` : ', ' + stWord(t)}`;
  return `<div class="row"><button data-do="task" data-id="${t.id}" aria-label="${esc(t.name)}">${t.st === 'done' ? `<img class="th" style="width:52px;height:52px" loading="lazy" src="${esc(Store.photo(t.photo))}" alt="Photo of finished job">` : `<span class="ic big">${art(t.icon, 'still')}</span>`}</button><button class="g" data-do="task" data-id="${t.id}"><b class="cut">${esc(t.name)}</b><span class="dim sm cut">${sub}</span></button>${x?.st === 'on' ? `<b class="sm bad">${usd(x.cents)} fine</b>` : t.st === 'open' ? '<span class="sm dim">Not done</span>' : ''}${canCook(st(), t, Store.me, now()) ? `<button class="btn soft mini" data-do="cooked" data-id="${t.id}">I cooked</button>` : ''}${can ? `<button class="flag" data-do="report" data-id="${t.id}" aria-label="Report ${esc(t.name)} as not done">${ico('flag')}</button>` : ''}${t.who ? av(who(t.who)) : ''}</div>`;
}

// Admin: hand out one day's jobs by hand.
function assignSheet(d, open) {
  const L = st().tasks.filter(t => t.date === d && t.st === 'todo').sort((a, b) => a.due - b.due || (a.name < b.name ? -1 : 1)), X = st().jobs.filter(j => !j.gone && !st().tasks.some(t => t.jobId === j.id && t.date === d)), P = here().filter(m => !isAway(m, d)), top = dlg.open ? dlg.scrollTop : 0;
  sheet(d === today() ? 'Assign today' : 'Assign tomorrow', `<p class="dim">Tap a job, then pick who does it.</p><div class="cbs" style="margin-top:12px">${L.map(t => `<div class="asj"><button class="cb" data-aj="${t.id}" aria-expanded="${open === t.id}">${art(t.icon, 'still')}<span class="g cut">${esc(t.name)}</span>${t.who ? `<span class="dim sm">${esc(nm(t.who))}</span>${av(who(t.who))}` : '<span class="bad sm">Nobody</span>'}</button>${open === t.id ? `${faces(P, id => id === t.who)}${t.pay || t.chance ? '' : `<button class="btn soft" style="width:100%;margin:10px 0 14px" data-off="${t.id}">Take it off ${d === today() ? 'today' : 'tomorrow'}</button>`}` : ''}</div>`).join('') || '<p style="padding:14px 0">Nothing left to do.</p>'}</div>${X.length ? `<h2>Add a job</h2><div class="cbs">${X.map(j => `<div class="asj"><button class="cb" data-aj="${j.id}" aria-expanded="${open === j.id}">${art(j.icon, 'still')}<span class="g cut">${esc(j.name)}</span>${ico('plus')}</button>${open === j.id ? faces(P, () => false) : ''}</div>`).join('')}</div>` : ''}${L.length ? '<div class="btns"><button class="btn soft" id="sp">Split evenly</button><button class="btn" data-do="close">Done</button></div>' : ''}`, r => {
    $$('[data-aj]', r).forEach(b => b.onclick = () => assignSheet(d, open === b.dataset.aj ? null : b.dataset.aj)); $$('[data-w]', r).forEach(b => b.onclick = () => X.some(j => j.id === open) ? step('addTask', { job: open, date: d, to: b.dataset.w }, () => assignSheet(d)) : step('assign', { id: open, to: b.dataset.w }, () => assignSheet(d))); $$('[data-off]', r).forEach(b => b.onclick = () => step('dropTask', { id: b.dataset.off }, () => assignSheet(d)));
    if ($('#sp', r)) $('#sp', r).onclick = () => step('split', { date: d }, () => { assignSheet(d); toast('Split evenly'); });
  }); dlg.scrollTop = top;
}

/* ---------- money ---------- */
// One list of everything that moves money: expenses, handoffs, fines and payments.
const inBills = () => sec === 'bills' && (me().bills || me().admin), seeBills = () => me().bills || me().admin, bal = () => balances(st(), Store.me, inBills()), billers = () => here().filter(m => m.bills);
function feed(withId) {
  const S = st(), M = Store.me, out = [], B = inBills();
  for (const e of S.exps) if (inExp(e, M) && !!e.bill === B && !(e.sys && e.del)) out.push({ del: e.del, log: e.log, k: e.sys ? 'hand' : 'exp', id: e.id, at: e.at, name: e.desc, ic: e.sys ? art('pay', 'still') : itemIcon(e.desc), sub: `${esc(nm(e.paidBy))} ${e.sys ? 'did it' : 'paid ' + usd(e.cents)}`, net: e.paidBy === M ? e.cents - (e.split[M] || 0) : -(e.split[M] || 0), who: e.paidBy === M ? Object.keys(e.split) : [e.paidBy], pic: e.photo });
  if (!B) for (const x of S.fines) if (!x.rent || x.who === M || me().admin) out.push({ k: 'fine', id: x.id, at: x.at, name: x.name, ic: art(x.icon, 'still'), sub: `${esc(nm(x.who))} fined ${usd(x.cents)}${x.st === 'waived' ? ', waived' : ''}`, net: x.st === 'waived' ? 0 : x.who === M ? -x.cents : x.shares?.[M] || 0, who: x.who === M ? Object.keys(x.shares || {}) : [x.who] });
  for (const p of S.pays) if (inPay(p, M) && !!p.bill === B) out.push({ del: p.del, log: p.log, k: 'pay', id: p.id, at: p.at, name: `${nm(p.from)} paid ${p.to === M ? 'you' : who(p.to).name}`, ic: art('pay', 'still'), sub: p.to === M ? 'Paid to you' : 'You paid', cents: p.cents, who: [p.from, p.to] });
  return out.filter(x => !withId || x.who.includes(withId)).sort((a, b) => b.at - a.at);
}
const line = e => { const l = e.del && e.log?.findLast(x => x.k === 'del'), sub = e.del ? `Deleted${l ? ` by ${l.by === Store.me ? 'you' : esc(nm(l.by))}, ${short(l.at)}` : ''}` : `${e.sub}, ${short(e.at)}${e.log?.some(x => x.k === 'edit') ? ', edited' : ''}`;
  return `<button class="row ${e.del ? 'gone2' : ''}" data-do="${{ exp: 'exp', hand: 'exp', fine: 'fine', pay: 'pay' }[e.k]}" data-id="${e.id}"><span class="ic big ${e.del ? '' : e.k === 'pay' ? 'yel' : e.net > 0 ? 'grn' : e.net < 0 ? 'rd' : ''}">${e.ic}</span><span class="g"><b class="cut">${esc(e.name)}</b><span class="dim sm cut num">${sub}</span></span><span class="r">${e.k === 'pay' ? `<b class="num pd">${usd(e.cents)}</b>` : e.net ? `<b class="num ${e.net > 0 ? 'good' : 'bad'}">${e.net > 0 ? '+' : ''}${usd(e.net)}</b>` : '<span class="dim sm">Not you</span>'}</span></button>`; };
const byMonth = L => { let m0 = ''; return L.map(e => { const m = f(e.at, { month: 'long', year: 'numeric' }); return (m !== m0 && (m0 = m) ? `<p class="dim sm mon">${m}</p>` : '') + line(e); }).join(''); };
const changes = (x, first) => `<h2>Changes</h2><div class="log"><p>${first}</p>${(x.log || []).map(l => `<p>${l.by === Store.me ? 'You' : esc(nm(l.by))} ${{ edit: 'changed it', del: 'deleted it', back: 'restored it' }[l.k]}${l.k === 'edit' && l.cents ? ` (was ${usd(l.cents)})` : ''}<span class="dim">${short(l.at)}, ${clock(l.at)}</span></p>`).join('')}</div>`;
// Bills: what repeats, and what is waiting for an amount.
const often2 = n => ({ 1: 'every month', 2: 'every 2 months', 3: 'every 3 months', 6: 'every 6 months', 12: 'every year' })[n];
function billRows() {
  const L = [...st().bills].sort((a, b) => (b.wait ? 1 : 0) - (a.wait ? 1 : 0) || (a.next < b.next ? -1 : 1)), d8 = d => short(at(d, 720, tzone()));
  return `<h2>Repeating<span class="hbt">${me().admin ? `<button data-do="billWho" aria-label="Who shares the bills">${ico('users')}</button>` : ''}<button data-do="rep" aria-label="Add a repeating bill">${ico('plus')}</button></span></h2><div>${L.map(b => `<div class="row"><button class="g rg" data-do="rep" data-id="${b.id}"><span class="ic big">${itemIcon(b.name)}</span><span class="g"><b class="cut">${esc(b.name)}</b><span class="dim sm cut">${b.wait ? `${esc(nm(b.payer))} paid, due ${d8(b.wait[0])}` : `${esc(nm(b.payer))} ${b.payer === Store.me ? 'pay' : 'pays'}, next ${d8(b.next)}`}</span></span></button>${b.wait ? `<button class="btn mini" data-do="amount" data-id="${b.id}">Add amount</button>` : `<b class="num">${b.cents ? usd(b.cents) : '<span class="dim sm">Varies</span>'}</b>`}</div>`).join('') || '<button class="free ad2" data-do="rep"><p>Add your first bill</p><p class="dim">Wi-Fi, electricity, gas, insurance. It splits itself every month.</p></button>'}</div>`;
}
function repSheet(b) {
  const G = billers(); let payer = b?.payer || Store.me, who2 = new Set(b?.who || G.map(m => m.id)), ev = b?.every || 1, same = b ? !!b.cents : true;
  const draw = r => { $$('#rp [data-w]', r).forEach(x => x.setAttribute('aria-pressed', x.dataset.w === payer)); $$('#rs [data-w]', r).forEach(x => x.setAttribute('aria-pressed', who2.has(x.dataset.w))); $$('[data-ev]', r).forEach(x => x.setAttribute('aria-pressed', +x.dataset.ev === ev)); $$('[data-sm]', r).forEach(x => x.setAttribute('aria-pressed', (x.dataset.sm === '1') === same)); $('#rav', r).hidden = !same; $('#ric', r).textContent = itemIcon($('#rn', r).value || ''); };
  sheet(b ? 'Edit bill' : 'Repeating bill', `<div class="amt bar1" style="margin:0"><span class="ic" id="ric">🧾</span><input class="in" id="rn" maxlength="40" placeholder="Wi-Fi" aria-label="Name of the bill" value="${esc(b?.name)}"></div>
  ${b ? '' : `<div class="line" style="gap:6px;margin-top:8px">${['Wi-Fi', 'Electricity', 'Gas', 'Insurance', 'Water', 'Netflix'].map(x => `<button class="tag" data-nm="${x}">${itemIcon(x)} ${x}</button>`).join('')}</div>`}
  <div class="seg" style="margin:14px 0 0"><button data-sm="1">Same every time</button><button data-sm="0">Amount changes</button></div><div id="rav"><input class="in money num" id="ra2" inputmode="decimal" placeholder="$0.00" aria-label="Amount" value="${b?.cents ? (b.cents / 100).toFixed(2) : ''}"></div>
  <div class="sls" style="margin-top:12px"><label class="sl"><span>Due on day</span><input id="rd" type="number" inputmode="numeric" min="1" max="28" value="${b?.day || Math.min(28, +today().slice(8))}"></label></div>
  <div class="line" style="gap:6px;margin-top:10px">${[[1, 'Monthly'], [2, '2 months'], [3, '3 months'], [6, '6 months'], [12, 'Yearly']].map(([n, t]) => `<button class="tag" data-ev="${n}">${t}</button>`).join('')}</div>
  <p class="dim sm" style="margin:14px 0 0">Who pays it</p><div id="rp">${faces(G, () => false)}</div><p class="dim sm" style="margin:10px 0 0">Split equally between</p><div id="rs">${faces(G, () => false)}</div>
  <div class="btns">${b ? '<button class="btn red fit" id="rx">Delete</button>' : ''}<button class="btn" id="rv">Save bill</button></div>`, r => {
    draw(r); $('#rn', r).oninput = () => draw(r); $$('[data-nm]', r).forEach(x => x.onclick = () => { $('#rn', r).value = x.dataset.nm; same = !['Electricity', 'Gas', 'Water'].includes(x.dataset.nm); draw(r); }); $$('[data-ev]', r).forEach(x => x.onclick = () => { ev = +x.dataset.ev; draw(r); }); $$('[data-sm]', r).forEach(x => x.onclick = () => { same = x.dataset.sm === '1'; draw(r); });
    $$('#rp [data-w]', r).forEach(x => x.onclick = () => { payer = x.dataset.w; draw(r); }); $$('#rs [data-w]', r).forEach(x => x.onclick = () => { const k = x.dataset.w; who2.has(k) ? who2.delete(k) : who2.add(k); draw(r); });
    $('#rv', r).onclick = () => { const c = same ? cents($('#ra2', r).value) : 0; if (same && !c) return toast('Enter an amount'); run('bill', { id: b?.id, name: $('#rn', r).value, cents: c, day: Math.round(+$('#rd', r).value), every: ev, payer, who: [...who2] }, 'Bill saved'); }; if (b) $('#rx', r).onclick = () => sure(`Delete ${esc(b.name)}?`, 'It stops repeating. Past entries stay.', 'Delete', () => run('delBill', { id: b.id }, 'Bill deleted'));
  });
}
const amountSheet = b => sheet(esc(b.name), `<p class="dim">Due ${short(at(b.wait[0], 720, tzone()))}, paid by ${b.payer === Store.me ? 'you' : esc(who(b.payer).name)}. Split between ${b.who.length}.</p><input class="in money num" id="bm" inputmode="decimal" placeholder="$0.00" aria-label="Amount"><div class="btns"><button class="btn" id="bs">Split it</button></div>`, r => { $('#bs', r).onclick = () => run('billAmount', { id: b.id, cents: cents($('#bm', r).value) }, 'Bill split'); });
function billWho() {
  const on = new Set(billers().map(m => m.id)); sheet('Who shares the bills', `<p class="dim">Only they see the Bills section.</p>${faces(here(), k => on.has(k))}<div class="btns"><button class="btn" id="bw">Save</button></div>`, r => { $$('[data-w]', r).forEach(b => b.onclick = () => { const k = b.dataset.w; on.has(k) ? on.delete(k) : on.add(k); b.setAttribute('aria-pressed', on.has(k)); }); $('#bw', r).onclick = () => run('billPeople', { list: [...on] }, 'Saved'); });
}
// The month on one page. Everyone only sees their own.
function monthSheet(mo = today().slice(0, 7)) {
  const M = monthOf(st(), Store.me, mo), line = (a, b, c = '') => `<div class="sl"><span>${a}</span><b class="num ${c}">${b}</b></div>`, cur = mo === today().slice(0, 7), grp = (t, x) => `<h4>${t}</h4><div class="sls">${line('Total spent', usd(x.total))}${line('You paid', usd(x.paid))}${line('Your share', usd(x.share))}</div>`;
  sheet('Your month', `<div class="mnav"><button data-mo="${addMonths(mo + '-01', -1).slice(0, 7)}" aria-label="Month before">${ico('chevron-left')}</button><b>${f(at(mo + '-15', 720, tzone()), { month: 'long', year: 'numeric' })}</b><button data-mo="${addMonths(mo + '-01', 1).slice(0, 7)}" aria-label="Month after" ${cur ? 'disabled' : ''}>${ico('chevron-right')}</button></div>
  ${grp('Groceries and shared', M.food)}${me().bills || M.bills.n ? grp('Bills', M.bills) : ''}<h4>Fines</h4><div class="sls">${line('You were fined', usd(M.fined), M.fined ? 'bad' : '')}${line('You got from fines', usd(M.got), M.got ? 'good' : '')}</div>
  ${me().rent || M.rent ? `<h4>Rent</h4><div class="sls">${line('Rent you paid', usd(M.rent))}</div>` : ''}<h4>Jobs</h4><div class="sls">${M.jobs ? line('Done', M.done) + line('Missed', M.missed, M.missed ? 'bad' : '') + line('Time spent', often(M.mins)) : line('No jobs on record', '')}</div><p class="dim fn">Only you can see this.</p>`, r => $$('[data-mo]', r).forEach(b => b.onclick = () => monthSheet(b.dataset.mo)));
}

function vMoney() {
  const B = inBills(), b = bal(), ppl = [...new Set([...(B ? billers().filter(m => m.id !== Store.me) : others()).map(m => m.id), ...Object.keys(b)])].map(id => [id, b[id] || 0]).filter(([id, v]) => v || !who(id).gone).sort((x, y) => Math.abs(y[1]) - Math.abs(x[1])), up = ppl.reduce((s, [, v]) => s + Math.max(v, 0), 0), dn = ppl.reduce((s, [, v]) => s + Math.max(-v, 0), 0), net = up - dn, big = Math.max(...ppl.map(([, v]) => Math.abs(v)), 1);
  const mon = today().slice(0, 7), ex = st().exps.filter(e => !e.del && !e.sys && !!e.bill === B && (e.split[Store.me] || e.paidBy === Store.me) && dateOf(e.at, tzone()).startsWith(mon)), all = feed(), F = all.filter(e => B || kind === 'all' || e.k === kind);
  const fines = st().fines.filter(x => x.st === 'on' && dateOf(x.at, tzone()).startsWith(mon)).reduce((s, x) => s + (x.who === Store.me ? -x.cents : x.shares?.[Store.me] || 0), 0);
  const tabs = seeBills() ? `<div class="seg two3" role="group" aria-label="Section">${[['food', 'Groceries', 'shopping-cart'], ['bills', 'Bills', 'receipt-text']].map(([k, n, i]) => `<button data-do="sec" data-id="${k}" aria-pressed="${(k === 'bills') === B}">${ico(i)}${n}</button>`).join('')}</div>` : '';
  if (B && !me().bills) return `${tabs}<section class="free"><p>Pick who shares the bills</p><p class="dim">Only they see this section.</p><div class="btns"><button class="btn" data-do="billWho">Pick people</button></div></section>`;
  return `${tabs}<section class="bal"><p>${net > 0 ? 'You are owed' : net < 0 ? 'You owe' : 'All settled up'}</p><p class="fig num" id="net" data-v="${Math.abs(net)}">${cash(Math.abs(net))}</p>${up || dn ? `<div class="two2">${up ? `<i style="flex:${up};background:#7fdcae"></i>` : ''}${dn ? `<i style="flex:${dn};background:#ff9279"></i>` : ''}</div><div class="ends num"><span>Coming in ${usd(up)}</span><span>Going out ${usd(dn)}</span></div>` : ''}</section>
  ${B ? billRows() : `<button class="stats num" data-do="month"><div><b>${usd(ex.reduce((s, e) => s + e.cents, 0))}</b><span>Spent</span></div><div><b>${usd(ex.reduce((s, e) => s + (e.split[Store.me] || 0), 0))}</b><span>Your share</span></div><div><b>${fines > 0 ? '+' : ''}${usd(fines)}</b><span>From fines</span></div></button>
  <button class="row" style="background:var(--soft);border-radius:18px;padding:12px 14px;margin-top:10px;border:0" data-do="fund"><span class="ic" style="background:var(--sun);color:#1b1500">${ico('piggy-bank')}</span><span class="g"><b>Apartment fund</b><span class="dim sm">${me().admin && st().fund.some(x => x.wait) ? 'Money to confirm' : 'For hangouts'}</span></span><b class="num">${usd(fundOf(st()))}</b></button>`}
  ${ppl.length ? `<h2>People</h2><div>${ppl.map(([id, v]) => `<div class="row"><button data-do="ledger" data-id="${id}" aria-label="${esc(who(id).name)}">${av(who(id))}</button><button class="g" data-do="ledger" data-id="${id}"><span class="cut num"><b>${esc(who(id).name)}</b> <span class="${v > 0 ? 'good' : v < 0 ? 'bad' : 'dim'} sm">${v ? `${v > 0 ? 'owes you' : 'you owe'} ${usd(Math.abs(v))}` : 'settled up'}</span></span>${v ? `<span class="pb"><i class="${v < 0 ? 'neg' : ''}" style="width:${Math.max(4, Math.abs(v) / big * 100)}%"></i></span>` : ''}</button>${v ? `<button class="btn soft mini" data-do="settle" data-id="${id}">Settle</button>` : ico('chevron-right', 'dim')}</div>`).join('')}</div>` : ''}
  <h2>Activity<span class="hbt"><button data-do="month" aria-label="Monthly summary">${ico('chart-column')}</button></span></h2><div class="line" data-keep="kind" ${B ? 'hidden' : ''}>${[['all', 'All'], ['exp', 'Expenses'], ['fine', 'Fines'], ['hand', 'Handoffs'], ['pay', 'Payments']].map(([k, n]) => `<button class="tag" data-do="kind" data-id="${k}" aria-pressed="${kind === k}">${n}</button>`).join('')}</div>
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
// Dinner, shopping and hangout share one card: a line each, and a tap opens the rest.
const inBtn = (act, id, mine) => mine === undefined ? `<button class="pin" data-do="${act}" data-id="${id}" data-yes="1">I’m in</button>` : `<button class="pin ${mine ? 'yes' : 'no'}" data-do="${act}" data-id="${id}" ${mine ? '' : 'data-yes="1"'} aria-label="${mine ? 'You are in. Tap to opt out' : 'You are out. Tap to opt in'}">${ico(mine ? 'check' : 'x')}${mine ? 'In' : 'Out'}</button>`;
function plansCard() {
  const o = mealOf(st(), now()), eat = here().filter(m => o.going[m.id]).length, L = shopToday(), left = shopLeft(), h = outsUp()[0], rows = [];
  const line = (go, id, pic, small, big, dimBig, end, under = '') => `<div class="plb"><div class="pl"><button class="plm" data-do="${go}" data-id="${id}">${pic}<span class="g"><small class="cut">${small}</small><b class="cut ${dimBig ? 'dim' : ''}">${big}</b></span></button>${end}</div>${under}</div>`;
  // Shopping belongs to dinner, so it hangs under it.
  const shop = `<button class="plu" data-do="shop">${ico('shopping-cart')}<span class="cut">${L.length ? (left.length ? `${left.length} to buy: ${left.map(x => esc(x.text)).join(', ')}` : 'Everything is bought') : 'Shopping list is empty'}</span>${ico('chevron-right')}</button>`;
  rows.push(line('meals', '', `<span class="ic big">${art('cooking-pot', 'still')}</span>`, `Dinner tonight${eat ? `, ${eat} eating` : ''}`, planOf(o) ? esc(planOf(o)) : 'What should we eat?', !planOf(o), me().away ? '' : inBtn('mealIn', '', o.going[Store.me]), shop));
  if (h) { const D = dayOf(h), b = bestTime(st(), D), n = here().filter(m => h.going[m.id]).length; rows.push(line('hang', h.id, `<span class="date"><small>${f(at(D, 720, tzone()), { month: 'short' })}</small><b>${+D.slice(8)}</b></span>`, `Hangout, ${D === today() ? 'today' : DAYS[weekday(D)]} ${hm(pad(b.h) + ':00')}${n ? `, ${n} going` : ''}`, planOf(h) ? esc(planOf(h)) : 'Where to?', !planOf(h), inBtn('going', h.id, h.going[Store.me]))); }
  return `<section class="plans">${rows.join('')}</section>`;
}
// One shape for both: am I in, who else is, and the ideas to vote on.
const inSeg = (mine, yes, no) => `<div class="seg" style="margin:0"><button data-in2="1" aria-pressed="${mine === true}">${yes}</button><button data-in2="0" aria-pressed="${mine === false}">${no}</button></div>`;
const crowd = (o, word) => { const inn = here().filter(m => o.going[m.id]), no = here().filter(m => o.going[m.id] === false); return inn.length || no.length ? `<div class="crw">${inn.map(av).join('')}<span class="dim sm">${inn.length} ${word}${no.length ? `, ${no.length} not` : ''}</span></div>` : ''; };
const ideaRow = (i, sub) => `<button class="opt" data-v2="${i.id}" aria-pressed="${i.votes.includes(Store.me)}"><span class="g"><b class="cut">${esc(i.text)}</b><span class="dim sm cut">${sub}</span></span><span class="fc">${i.votes.slice(0, 3).map(v => av(who(v))).join('')}</span><span class="ck">${ico('check')}</span></button>`;
function mealSheet() {
  const o = mealOf(st(), now()), L = [...o.ideas].sort((a, b) => b.votes.length - a.votes.length), cook = st().tasks.find(t => t.date === today() && t.icon === 'cooking-pot')?.who;
  sheet('Dinner tonight', `${cook ? `<p class="dim" style="margin:-6px 0 12px">${cook === Store.me ? 'You cook' : esc(who(cook).name) + ' cooks'}</p>` : ''}${inSeg(o.going[Store.me], 'I’m eating', 'Not me')}${crowd(o, 'eating')}${L.length ? `<h4>Tap to vote</h4>${L.map(i => ideaRow(i, `${votes(i)}, from ${i.by === Store.me ? 'you' : esc(who(i.by).name)}`)).join('')}` : ''}${L.length < 3 ? `<form class="shf" style="margin-top:12px"><input class="in" id="mi" maxlength="40" placeholder="${L.length ? 'Something else?' : 'Suggest a dish'}" aria-label="Suggest a dish" enterkeyhint="done" autocomplete="off"><button class="btn" aria-label="Suggest">${ico('plus')}</button></form>` : ''}${L.some(i => i.by === Store.me) ? '<button class="btn mv2" id="um">Remove my idea</button>' : ''}`, r => {
    $$('[data-in2]', r).forEach(b => b.onclick = () => step('mealIn', { yes: b.dataset.in2 === '1' }, mealSheet)); $$('[data-v2]', r).forEach(b => b.onclick = () => step('mealVote', { idea: b.dataset.v2 }, mealSheet)); if ($('#um', r)) $('#um', r).onclick = () => step('mealDel', { idea: L.find(i => i.by === Store.me).id }, mealSheet);
    if ($('.shf', r)) $('.shf', r).onsubmit = e => { e.preventDefault(); if ($('#mi', r).value.trim()) step('mealAdd', { text: $('#mi', r).value }, mealSheet); }; });
}
function hangSheet(id) {
  const o = st().outings.find(o => o.id === id), L = [...(o.ideas || [])].sort((a, b) => b.votes.length - a.votes.length), D = dayOf(o), again = () => hangSheet(id), bill = L.length && D <= today() && !o.cents && (payOf(o) !== 'fund' || me().admin);
  sheet('Hangout', `<p class="dim" style="margin:-6px 0 12px">${D === today() ? 'Today' : f(at(D, 720, tzone()), { weekday: 'long', month: 'short', day: 'numeric' })}, around ${hm(pad(bestTime(st(), D).h) + ':00')}${o.cents ? `. ${usd(o.cents)} paid from the fund` : ''}</p>${inSeg(o.going[Store.me], 'I’m in', 'Can’t')}${crowd(o, 'going')}${L.length ? `<h4>Tap to vote</h4>${L.map(i => ideaRow(i, `${f(at(i.day || o.id, 720, tzone()), { weekday: 'short', month: 'short', day: 'numeric' })}, ${votes(i)}, ${i.pay === 'fund' ? 'fund pays' : 'we pay'}`)).join('')}` : ''}
  ${bill ? `<div class="btns"><button class="btn" data-do="bill" data-id="${id}">Add bill</button></div>` : ''}${L.length < 3 && !o.cents ? `<form class="shf" style="margin-top:12px"><input class="in" id="oi" maxlength="40" placeholder="${L.length ? 'Somewhere else?' : 'Suggest a place'}" aria-label="Suggest a place" enterkeyhint="done" autocomplete="off"><button class="btn" aria-label="Suggest">${ico('plus')}</button></form><div id="om" hidden><p class="dim sm" style="margin:14px 0 4px">Which day?</p><div class="line" style="gap:8px">${Array.from({ length: 14 }, (_, i) => addDays(today(), i)).map((d, i) => `<button class="tag" data-dy="${d}">${i ? `${DAYS[weekday(d)]} ${+d.slice(8)}` : 'Today'}</button>`).join('')}</div><div class="seg" style="margin:12px 0 0"><button data-pw="split">We pay ourselves</button><button data-pw="fund">Use the fund</button></div></div>` : ''}${L.some(i => i.by === Store.me) && !o.cents ? '<button class="btn mv2" id="um">Remove my suggestion</button>' : ''}`, r => {
    let day = o.id < today() ? today() : o.id, pay = 'split'; const mark = () => { $$('[data-dy]', r).forEach(b => b.setAttribute('aria-pressed', b.dataset.dy === day)); $$('[data-pw]', r).forEach(b => b.setAttribute('aria-pressed', b.dataset.pw === pay)); }; mark();
    $$('[data-dy]', r).forEach(b => b.onclick = () => { day = b.dataset.dy; mark(); }); $$('[data-pw]', r).forEach(b => b.onclick = () => { pay = b.dataset.pw; mark(); });
    if ($('#oi', r)) { $('#oi', r).oninput = e => { const was = $('#om', r).hidden; $('#om', r).hidden = !e.target.value.trim(); if (was && !$('#om', r).hidden) $('[data-dy][aria-pressed=true]', r)?.scrollIntoView({ inline: 'center', block: 'nearest' }); }; $('.shf', r).onsubmit = e => { e.preventDefault(); if ($('#oi', r).value.trim()) step('suggest', { id, text: $('#oi', r).value, pay, day }, again); }; }
    $$('[data-in2]', r).forEach(b => b.onclick = () => step('going', { id, yes: b.dataset.in2 === '1' }, again)); $$('[data-v2]', r).forEach(b => b.onclick = () => step('vote', { id, idea: b.dataset.v2 }, again)); if ($('#um', r)) $('#um', r).onclick = () => step('unsuggest', { id, idea: L.find(i => i.by === Store.me).id }, again); });
}
// Shopping list: starts empty every day.
const shopToday = () => st().shop.filter(x => x.date === today()), shopLeft = () => shopToday().filter(x => !x.done);
function shopSheet() {
  const L = [...shopToday()].sort((a, b) => (a.done ? 1 : 0) - (b.done ? 1 : 0) || a.at - b.at), old = st().shop.filter(x => x.date < today() && !x.done && !L.some(y => y.text.toLowerCase() === x.text.toLowerCase())), keep2 = dlg.open ? dlg.scrollTop : 0;
  sheet('Shopping list', `<form class="shf"><input class="in" id="si" maxlength="40" placeholder="Add milk, eggs, soap" aria-label="Add an item" enterkeyhint="done" autocomplete="off"><button class="btn" aria-label="Add">${ico('plus')}</button></form>${L.length ? `<div class="cbs" style="margin-top:12px">${L.map(x => `<div class="shr"><button class="cb" role="checkbox" data-sd="${x.id}" aria-checked="${!!x.done}"><span class="em">${itemIcon(x.text)}</span><span class="g"><span class="cut">${esc(x.text)}</span><small class="dim">${x.done ? `${esc(nm(x.done.by))} got it` : esc(nm(x.by))}</small></span><i>${ico('check')}</i></button>${x.by === Store.me || me().admin ? `<button class="dx" data-sx="${x.id}" aria-label="Remove ${esc(x.text)}">${ico('x')}</button>` : ''}</div>`).join('')}</div>` : '<p class="dim" style="margin-top:16px">Nothing on it yet. Anyone can add things.</p>'}${old.length ? `<button class="btn soft" style="width:100%;margin-top:12px" id="so2">Bring back ${old.length} missed yesterday</button>` : ''}<p class="dim fn">A fresh list starts every day.</p>`, r => {
    $('.shf', r).onsubmit = e => { e.preventDefault(); const v = $('#si', r).value; if (!v.trim()) return; step('shopAdd', { text: v }, () => { shopSheet(); $('#si').focus(); }); }; $$('[data-sd]', r).forEach(b => b.onclick = () => step('shopDone', { id: b.dataset.sd }, shopSheet)); $$('[data-sx]', r).forEach(b => b.onclick = () => step('shopDel', { id: b.dataset.sx }, shopSheet)); if ($('#so2', r)) $('#so2', r).onclick = () => step('shopAgain', {}, shopSheet); }); dlg.scrollTop = keep2;
}
const planSheet = id => hangSheet(id);
const votesSheet = hangSheet;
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
  const S = st(), H = here(), adm = me().admin, T = today();
  const since = addDays(T, -14), score = H.map(m => [m, S.tasks.filter(t => t.who === m.id && t.st === 'done' && t.date > since).reduce((s, t) => s + effort(S, t), 0)]).sort((a, b) => b[1] - a[1]), top = Math.max(1, ...score.map(s => s[1]));
  const area = ([n, ic]) => { const L = S.tasks.filter(t => t.date === T && ic.includes(t.icon)), d = L.filter(t => t.st === 'done').length, miss = L.some(t => t.st === 'missed'); return `<div><b style="font-size:15px" class="cut">${n}</b><span class="cut" style="display:block;${miss ? 'color:var(--bad)' : d && d === L.length ? 'color:var(--good)' : ''}">${!L.length ? 'No jobs' : miss ? 'Not done' : d === L.length ? 'All done' : `${d} of ${L.length} done`}</span></div>`; };
  const people = (n, L) => L.length ? `<div class="io ${n === 'In' ? '' : 'gone'}"><b class="lab">${n}<span>${L.length}</span></b><div class="line">${L.map(m => `<button class="who" data-do="person" data-id="${m.id}">${av(m)}<b class="cut">${esc(m.name)}</b><small>Room ${esc(m.room)}</small></button>`).join('')}</div></div>` : '';
  const byRoom = L => [...L].sort((a, b) => a.room < b.room ? -1 : a.room > b.room ? 1 : 0);
  return `<h1 class="cut">${esc(S.settings.name)}</h1><p class="dim sm">Bedtime ${hm(S.settings.bedtime)}</p>
  <section class="ios">${people('In', byRoom(H.filter(isHome)))}${people('Out', byRoom(H.filter(m => !isHome(m))))}</section><div class="stats">${AREAS.map(area).join('')}</div>
  ${plansCard()}
  ${rentCard()}
  <h2>Reports</h2>${messAsks().map(x => `<div class="ask"><b>Fine ${esc(who(x.who).name)} ${usd(S.settings.fine)}?</b><p class="dim sm">${esc(who(x.by).name)}: ${esc(x.note)}${x.night ? ' (after bedtime)' : ''}</p><img class="photo" style="margin-top:10px;max-height:190px" src="${esc(Store.photo(x.photo))}" alt="The mess"><div class="btns"><button class="btn red" data-do="judgeMess" data-id="${x.id}" data-yes="1">Approve fine</button><button class="btn soft" data-do="judgeMess" data-id="${x.id}">Decline</button></div></div>`).join('')}
  <div class="line" style="gap:10px;margin-top:10px">${[...S.messes].filter(x => !(adm && x.st === 'open')).sort((a, b) => b.at - a.at).map(x => `<button class="mess" data-do="seeMess" data-id="${x.id}"><img src="${esc(Store.photo(x.photo))}" alt="Reported mess"><span><b class="cut">${esc(x.note)}</b><span class="dim sm cut">${esc(nm(x.who))}, ${short(x.at)}${x.night ? ', after bedtime' : ''}</span><span class="sm ${x.st === 'fined' ? 'bad' : 'dim'}">${{ open: 'Waiting for admin', fined: usd(S.settings.fine) + ' fine', no: 'Declined' }[x.st]}</span></span></button>`).join('') || (messAsks().length ? '' : '<p class="dim">No messes reported. Keep it up.</p>')}</div>
  <h2>Work done, last 2 weeks</h2><div>${score.map(([m, n]) => `<div class="score">${av(m)}<span><b class="cut" style="display:block">${esc(m.name)}</b>${m.light ? '<span class="dim" style="font-size:13px">Light load</span>' : ''}</span><span class="pb"><i style="width:${n / top * 100}%"></i></span><span class="num sm" style="text-align:end">${often(n)}</span></div>`).join('')}</div>
<button class="need" style="margin-top:22px" data-do="hist" data-id="new">${ico('calendar-days')}<span class="g"><b>History</b><span class="dim sm">Who did what, with photos</span></span>${ico('chevron-right')}</button>`;
}
function jobsSheet() { // in Settings: every job and who has it next
  const S = st(), adm = me().admin, jobs = S.jobs.filter(j => !j.gone), T = today(), top = dlg.open ? dlg.scrollTop : 0;
  const jobRow = j => { const nx = S.tasks.filter(t => t.jobId === j.id && t.st === 'todo').sort((a, b) => a.due - b.due)[0]; return `<div class="row jr">${art(j.icon, j.on ? '' : 'still off')}<button class="g" data-do="${adm ? 'job' : 'none'}" data-id="${j.id}"><b class="cut">${esc(j.name)}</b><span class="dim sm cut">${!j.on ? 'Off' : nx?.who ? `${esc(nm(nx.who))}, ${nx.date === T ? 'today' : nx.date === addDays(T, 1) ? 'tomorrow' : short(nx.due)}` : j.monthly ? `Next on ${short(at(nextRun(j, addDays(T, 1)), 720, tzone()))}` : repeats(j)}</span></button>${adm ? `<button class="sw" role="switch" aria-checked="${j.on}" aria-label="${esc(j.name)}" data-do="jobOn" data-id="${j.id}"></button>` : ''}</div>`; };
  const groups = [['Every day', jobs.filter(j => !j.monthly && !j.alt && j.days.length === 7)], ['A few times a week', jobs.filter(j => j.alt || (!j.monthly && j.days.length < 7))], ['Twice a month', jobs.filter(j => j.monthly && j.twice)], ['Once a month', jobs.filter(j => j.monthly && !j.twice && j.two == null)], ['Every 2 months', jobs.filter(j => j.monthly && j.two != null)]];
  sheet('Jobs', `${adm ? `<span class="hbt" style="justify-content:flex-end"><button data-do="shuffle" aria-label="Reshuffle tomorrow">${ico('shuffle')}</button><button data-do="job" aria-label="Add job">${ico('plus')}</button></span>` : ''}${adm ? `<p class="sm dim">One job a day and a day off every week. Fewer days means more jobs on those days, never more than 3.</p>` : ''}
  <div class="jgs">${groups.filter(g => g[1].length).map(([n, L]) => { const o = openG.has(n); return `<div class="jg"><button class="jh" data-do="openG" data-id="${n}" aria-expanded="${o}"><b class="g">${n}</b><span class="mini">${o ? '' : L.filter(j => j.on).map(j => art(j.icon)).join('')}</span>${ico('chevron-down')}</button>${o ? (n === 'Every day' ? [...L].sort((a, b) => a.to < b.to ? -1 : 1) : L).map(jobRow).join('') : ''}</div>`; }).join('')}</div>`); dlg.scrollTop = top;
}
function rulesSheet() {
  const S = st(), adm = me().admin;
  sheet('Apartment rules', `<div class="rules">${(S.settings.rules || RULES).map(x => `<p>${ico('check')}<span>${esc(x)}</span></p>`).join('')}</div><p class="dim sm" style="margin-top:10px">Break one and anyone can report it with a photo. The ${usd(S.settings.fine)} fine is split equally between everyone else.</p>${adm ? '<div class="btns"><button class="btn soft" data-do="rules">Edit rules</button></div>' : ''}`);
}
// The whole log: every job and every reported mess, from the first day on.
let H1 = { who: null, st: 'all', n: 14, log: null, top: 0 };
async function histSheet(id) {
  if (id === 'new') { H1 = { who: null, st: 'all', n: 14, log: H1.log, top: 0 }; if (!H1.log) { H1.log = []; Store.log().then(L => { H1.log = L; if (dlg.open && $('#hl')) histSheet(); }).catch(() => { H1.log = null; }); } }
  const S = st(), T = today(), fineOf = t => 'fine' in t ? t.fine : (S.fines.find(f => f.id === t.fineId && f.st === 'on')?.cents || 0);
  const all = [...S.tasks.filter(t => t.date <= T && t.who && t.st !== 'todo'), ...(H1.log || [])].map(t => ({ ...t, at: t.doneAt || t.due })).concat(S.messes.filter(x => x.st !== 'no').map(x => ({ id: x.id, mess: true, date: dateOf(x.at, tzone()), at: x.at, name: x.note, who: x.who, photo: x.photo, fine: x.st === 'fined' ? (S.fines.find(f => f.id === x.fineId && f.st === 'on')?.cents || 0) : 0 })));
  const L = all.filter(t => (!H1.who || t.who === H1.who) && (H1.st === 'all' || (H1.st === 'done' ? t.st === 'done' : t.mess || t.st === 'missed'))).sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : b.at - a.at);
  const days = [...new Set(L.map(t => t.date))], show = days.slice(0, H1.n), item = t => { const f = fineOf(t); return `<button class="row hr" data-h="${t.id}">${t.photo ? `<img class="th" loading="lazy" src="${esc(Store.photo(t.photo))}" alt="">` : `<span class="ic big">${art(t.mess ? 'spill' : t.icon, 'still')}</span>`}<span class="g"><b class="cut">${esc(t.name)}</b><span class="dim sm cut">${esc(nm(t.who))}, ${t.mess ? 'left a mess' : stWord(t) + (t.st === 'done' && t.doneAt ? ` ${clock(t.doneAt)}` : '')}</span></span>${f ? `<b class="sm bad">${usd(f)} fine</b>` : ''}${av(who(t.who))}</button>`; };
  const sl = $('#hl .line', dlg)?.scrollLeft || 0;
  sheet('History', `<div id="hl"><div class="seg" style="margin:0 0 14px">${[['all', 'All'], ['done', 'Done'], ['no', 'Not done']].map(([k, n]) => `<button data-hs="${k}" aria-pressed="${H1.st === k}">${n}</button>`).join('')}</div>${faces(here(), id => id === H1.who)}${show.map(d => `<h2>${d === T ? 'Today' : d === addDays(T, -1) ? 'Yesterday' : day(d) + (d.slice(0, 4) !== T.slice(0, 4) ? ', ' + d.slice(0, 4) : '')}</h2>${L.filter(t => t.date === d).map(item).join('')}`).join('') || '<p class="dim" style="padding:24px 0">Nothing here yet.</p>'}${days.length > H1.n ? '<div class="btns"><button class="btn soft" id="hm">Show older days</button></div>' : ''}</div>`, r => {
    $('.line', r).scrollLeft = sl; const go = x => { Object.assign(H1, x); histSheet(); };
    $$('[data-hs]', r).forEach(b => b.onclick = () => go({ st: b.dataset.hs, n: 14, top: 0 })); $$('[data-w]', r).forEach(b => b.onclick = () => go({ who: H1.who === b.dataset.w ? null : b.dataset.w, n: 14, top: 0 })); if ($('#hm', r)) $('#hm', r).onclick = () => go({ n: H1.n + 14, top: dlg.scrollTop });
    $$('[data-h]', r).forEach(b => b.onclick = () => { H1.top = dlg.scrollTop; const t = task(b.dataset.h), x = all.find(x => x.id === b.dataset.h); if (t) return taskSheet(t, true);
      sheet(esc(x.name), `${x.photo ? `<img class="photo" src="${esc(Store.photo(x.photo))}" alt="">` : `<div style="width:150px;margin:0 auto">${art(x.mess ? 'spill' : x.icon)}</div>`}<div class="row">${av(who(x.who))}<span class="g"><b>${esc(nm(x.who))}</b><span class="dim sm">${x.mess ? 'Left a mess' : stWord(x)[0].toUpperCase() + stWord(x).slice(1)}, ${short(x.at)} at ${clock(x.at)}</span></span></div><button class="btn mv2" data-do="hist">Back to history</button>`); });
  }); dlg.classList.add('tall'); dlg.scrollTop = H1.top;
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
  dlg.classList.remove('tall'); dlg.onsubmit = null; if (!dlg.open) { dlg.showModal(); document.activeElement?.blur(); } dlg.scrollTop = 0; wire?.($('div', dlg));
}
const close = () => dlg.open && dlg.close();
dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
dlg.addEventListener('close', render);
let toastT; function toast(m) { const t = $('#toast'); try { t.hidePopover(); } catch {} t.innerHTML = `<span>${esc(m)}</span>`; t.className = m.length > 17 ? 'long' : tab === 'house' && me().admin ? 'short hs' : 'short'; try { t.showPopover(); } catch {} clearTimeout(toastT); toastT = setTimeout(() => { try { t.hidePopover(); } catch {} }, 2600); }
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
function report(t) { // no photo needed
  const done = t.st === 'done', fine = usd(st().settings.fine), n = esc(who(t.who).name), fined = now() > t.due, direct = me().admin || !done;
  sheet(`Report ${esc(t.name.toLowerCase())}?`, `<p class="dim">${!direct ? `${n} marked this done. The admin will check it.` : fined ? `${n} gets a ${fine} fine, split between everyone else.` : `It goes back to ${n} to finish.`}</p><div class="btns"><button class="btn soft" data-do="close">Cancel</button><button class="btn red" id="go">${!direct ? 'Send to admin' : fined ? 'Report not done' : 'Send it back'}</button></div>${done && fined ? '<button class="btn mv2" id="nm">It’s a new mess someone made after</button>' : ''}`, r => { if ($('#nm', r)) $('#nm', r).onclick = () => messSheet(); $('#go', r).onclick = () => run('report', { id: t.id }, !direct ? 'Sent to the admin' : fined ? `${who(t.who).name} was fined ${fine}` : 'Sent back'); });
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
  const v = bal()[id] || 0;
  sheet(esc(who(id).name), `<p class="fig num ${v > 0 ? 'good' : v < 0 ? 'bad' : ''}">${usd(Math.abs(v))}</p><p class="dim">${v > 0 ? 'owes you' : v < 0 ? 'you owe' : 'settled up'}</p>${v ? `<div class="btns"><button class="btn" data-do="settle" data-id="${id}">Settle up</button></div>` : ''}<h2>Full history<span class="dim sm" style="font-weight:400">${H.length} ${H.length === 1 ? 'entry' : 'entries'}</span></h2>${byMonth(H) || '<p class="dim">Nothing between you yet.</p>'}`); dlg.classList.add('tall');
}

function taskSheet(t, back) {
  const x = st().fines.find(x => x.id === t.fineId), n = now(), b = [], m = [], can = canReport(t, Store.me, n);
  if (canFinish(t, Store.me, n)) b.push(`<button class="btn" data-do="finish" data-id="${t.id}">${ico('camera')}Photo and finish</button>`);
  if (canCook(st(), t, Store.me, n)) b.push(`<button class="btn" data-do="cooked" data-id="${t.id}">${ico('camera')}I cooked, get ${usd(st().settings.fine)}</button>`);
  if (can) b.push(`<button class="btn red" data-do="report" data-id="${t.id}">${ico('flag')}Report</button>`);
  if (t.st === 'todo' && t.who === Store.me && !t.pay && !st().handoffs.some(h => h.taskId === t.id && h.st === 'open')) b.push(`<button class="btn soft" data-do="handoff" data-id="${t.id}">Pass on</button>`);
  if (t.st === 'todo' && t.who === Store.me && t.monthly) b.push(`<button class="btn soft" data-do="move" data-id="${t.id}">Move day</button>`);
  if (me().admin && t.st === 'todo' && n < t.due && [today(), addDays(today(), 1)].includes(t.date)) m.push(`<button data-do="reassign" data-id="${t.id}">Change who does it</button>`);
  if (me().admin && canExtend(t, n)) m.push(`<button data-do="extend" data-id="${t.id}">${t.st === 'done' ? 'Count as on time' : 'Give more time'}</button>`);
  if (me().admin && canMark(t, n)) m.push(`<button data-do="mark" data-id="${t.id}" data-as="off">Waive job</button>`);
  if (me().admin && ((t.st === 'missed' && !t.closed && !x) || (t.st === 'done' && !t.dispute))) m.push(`<button data-do="mark" data-id="${t.id}" data-as="no">Mark not done</button>`);
  if (me().admin && canMark(t, n) && t.st === 'missed') m.push(`<button data-do="mark" data-id="${t.id}" data-as="away">Was away</button>`);
  if (me().admin && ['off', 'away'].includes(t.st)) m.push(`<button data-do="mark" data-id="${t.id}" data-as="back">Undo</button>`);
  if (x?.st === 'on' && me().admin) m.push(`<button data-do="forgive" data-id="${x.id}">Waive the ${usd(x.cents)} fine</button>`);
  const pic = t.photo || x?.photo, soft = h => h.replace('<button ', '<button class="btn soft" ');
  if (!b.length && m.length) b.push(soft(m.shift())); if (m.length === 1) b.push(soft(m.pop())); if (m.length) b.push('<button class="btn soft" id="mo" aria-expanded="false">More</button>');
  const line = t.st === 'done' ? `Done ${clock(t.doneAt)}, due ${dueTx(t)}` : x ? x.st === 'waived' ? 'Fine waived' : `${usd(x.cents)} fine${x.by ? `, reported by ${esc(nm(x.by))}` : ''}` : t.st === 'todo' ? `${t.date === today() ? 'Today' : day(t.date)}, by ${dueTx(t)}` : `${stWord(t)[0].toUpperCase() + stWord(t).slice(1)}, was due ${t.date === today() ? '' : short(t.due) + ', '}${compact(t.due)}`;
  sheet(esc(t.name), `${pic ? `<img class="photo" src="${esc(Store.photo(pic))}" alt="${t.photo ? 'Finished job' : 'Proof it was not done'}">` : ''}<div class="row tk">${pic ? '' : `<span class="ic big">${art(t.icon, 'still')}</span>`}<span class="g"><b>${t.who ? esc(nm(t.who)) : 'Everyone is away'}</b><span class="dim sm">${line}</span></span>${t.who ? av(who(t.who)) : ''}</div>${t.st === 'todo' ? `<p class="dim sm">${esc(t.detail)}</p>` : t.dispute ? '<p class="sm">Reported. Waiting for the admin.</p>' : ''}${b.length ? `<div class="btns">${b.join('')}</div>` : ''}<div class="ml" hidden>${m.join('')}</div>${back ? '<button class="btn mv2" data-do="hist">Back to history</button>' : ''}`, r => { const o = $('#mo', r); if (o) o.onclick = () => { const l = $('.ml', r); l.hidden = !l.hidden; o.setAttribute('aria-expanded', !l.hidden); }; });
}
function extendSheet(t) { // admin only: a new deadline
  if (t.st === 'done') return run('extend', { id: t.id }, 'Counted as on time');
  const n = now(), T = today(), z = tzone(), H = 3600000, q = h => Math.ceil((Math.max(n, t.due) + h * H) / 900000) * 900000, last = at(addDays(T, 1), 1439, z), x = st().fines.find(x => x.id === t.fineId && x.st === 'on');
  const say = d => `${dateOf(d, z) === T ? 'Today' : 'Tomorrow'}, ${clock(d)}`, L = [['1 more hour', q(1)], ['3 more hours', q(3)], ['Until tonight', at(T, 1439, z)], ['Until tomorrow noon', at(addDays(T, 1), 720, z)], ['Until tomorrow night', last]].filter(([, d], i, A) => d > n + 600000 && d > t.due && d <= last && A.findIndex(y => y[1] === d) === i);
  sheet('Give more time', `<p class="dim">${esc(nm(t.who))}, ${esc(t.name.toLowerCase())}. It was due ${dueTx(t)}.${x ? ` The ${usd(x.cents)} fine is waived too.` : ''}</p>${L.length ? `<div class="cbs" style="margin-top:14px">${L.map(([k, d]) => `<button class="cb" data-due="${d}"><span class="g"><b>${k}</b></span><span class="dim sm">${say(d)}</span></button>`).join('')}</div>` : '<p style="margin-top:14px">It already has until tomorrow night.</p>'}`, r => $$('[data-due]', r).forEach(b => b.onclick = () => run('extend', { id: t.id, due: +b.dataset.due }, 'More time given')));
}
function moveSheet(t) {
  const last = addDays(t.orig || t.date, 7), days = []; for (let d = addDays(today(), 1); d <= last; d = addDays(d, 1)) if (d !== t.date) days.push(d);
  let to = null; if (!days.length) return toast('It cannot be moved any further');
  sheet('Move ' + esc(t.name.toLowerCase()), `<p class="dim">Any day up to ${short(at(last, 720, tzone()))}. After that it is overdue and can be reported.</p><div class="line" style="margin-top:14px;gap:8px">${days.map(d => `<button class="tag" data-dd="${d}" aria-pressed="false">${f(at(d, 720, tzone()), { weekday: 'short', day: 'numeric' })}</button>`).join('')}</div><div class="btns"><button class="btn" id="mv" disabled>Move it</button></div>`, r => { $$('[data-dd]', r).forEach(b => b.onclick = () => { to = b.dataset.dd; $$('[data-dd]', r).forEach(x => x.setAttribute('aria-pressed', x === b)); $('#mv', r).disabled = false; }); $('#mv', r).onclick = () => run('move', { id: t.id, date: to }, 'Moved'); });
}
// Pass a job on: trade it for free, or pay someone.
const mySwap = t => st().swaps.find(w => w.st === 'open' && w.mine === t.id);
function handSheet(t, way = 'swap') {
  if (way === 'pay') return paySheet(t); const L = st().tasks.filter(x => canSwap(st(), t, x, Store.me, now())).sort((a, b) => a.due - b.due); let pick = null;
  sheet('Pass on ' + esc(t.name.toLowerCase()), `${passSeg('swap')}<p class="dim">Trade it for one of these. It is free, they just have to say yes.</p><div class="cbs" style="margin-top:12px">${L.map(x => `<button class="cb" role="radio" data-sw="${x.id}" aria-checked="false">${art(x.icon, 'still')}<span class="g"><span class="cut">${esc(x.name)}</span><small class="dim">${esc(who(x.who).name)}, ${x.date === today() ? 'today' : x.date === addDays(today(), 1) ? 'tomorrow' : short(x.due)}</small></span><i>${ico('check')}</i></button>`).join('') || '<p style="padding:14px 0">No job you can trade for right now.</p>'}</div>${L.length ? '<div class="btns"><button class="btn" id="sg" disabled>Pick a job</button></div>' : ''}`, r => {
    wirePass(r, t); $$('[data-sw]', r).forEach(b => b.onclick = () => { pick = L.find(x => x.id === b.dataset.sw); $$('[data-sw]', r).forEach(x => x.setAttribute('aria-checked', x === b)); $('#sg', r).disabled = false; $('#sg', r).textContent = `Ask ${who(pick.who).name} to swap`; }); if ($('#sg', r)) $('#sg', r).onclick = () => run('swap', { mine: t.id, theirs: pick.id }, `Asked ${who(pick.who).name}`); });
}
const passSeg = w => `<div class="seg" style="margin:0 0 14px"><button data-pass="swap" aria-pressed="${w === 'swap'}">Swap, free</button><button data-pass="pay" aria-pressed="${w === 'pay'}">Pay ${usd(st().settings.fine)}</button></div>`, wirePass = (r, t) => $$('[data-pass]', r).forEach(b => b.onclick = () => handSheet(t, b.dataset.pass));
const swapCard = w => { const x = task(w.mine), y = task(w.theirs); return `<div class="ask"><b>${esc(who(w.from).name)} wants to swap jobs</b><p class="dim sm">You do ${esc(x.name.toLowerCase())}, they do ${esc(y.name.toLowerCase())}. No money.</p><div class="trd">${art(y.icon)}${ico('arrow-left-right')}${art(x.icon)}</div><div class="btns"><button class="btn" data-do="swapAnswer" data-id="${w.id}" data-yes="1">Swap</button><button class="btn soft" data-do="swapAnswer" data-id="${w.id}">No</button></div></div>`; };
function paySheet(t) {
  const ok = others().filter(m => !isAway(m, t.date) && canDo(m, st().jobs.find(j => j.id === t.jobId))); let to = null;
  sheet('Pass on ' + esc(t.name.toLowerCase()), `${passSeg('pay')}<p class="dim">They get ${usd(st().settings.fine)} from you once it is done. It stays your job until they accept${me().admin ? '' : ' and the admin approves'}.</p>${faces(ok, () => false)}<div class="btns"><button class="btn" id="send" disabled>Pick someone</button></div>`, r => { wirePass(r, t);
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
  if (!can) return sheet(esc(m.name), `<p>Room ${esc(m.room)}</p><p class="dim">${freeText(m)}</p><p class="dim">${done} done, ${missed} not done in the last 60 days</p>`);
  const back = [[3, '3 days'], [7, '1 week'], [14, '2 weeks']]; let pickAway = false;
  sheet('Your profile', `<div class="me"><button data-do="picture" aria-label="Change your photo"><span class="big">${av(m).replace('class="av', 'class="av huge')}</span><em>${ico('camera')}</em></button><span class="g"><b class="cut">${esc(m.name)}</b><span class="dim sm">Room ${esc(m.room)}, ${done} done, ${missed} not done</span></span></div>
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
  <h4>House</h4>${[['jobs', 'list', 'Jobs', adm ? 'Turn on, edit, add or reshuffle' : 'Every job and who is next'], ['ruleList', 'check', 'Apartment rules', adm ? 'Read or edit them' : 'What everyone agreed to']].map(([k, i, t, d], n) => `<button class="need" style="margin:${n ? 8 : 0}px 0 0" data-do="${k}">${ico(i)}<span class="g"><b>${t}</b><span class="dim sm">${d}</span></span>${ico('chevron-right')}</button>`).join('')}
  <h4>Look</h4><div class="seg" style="margin:0">${[['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']].map(([k, n]) => `<button data-lk="${k}" aria-pressed="${look() === k}">${n}</button>`).join('')}</div>
  ${LIVE && adm ? `<h4>Alerts</h4><button class="need" style="margin:0" data-do="phones">${ico('bell')}<span class="g"><b>Who gets alerts</b><span class="dim sm">See whose phone is on, or send a test</span></span></button>` : ''}
  <h4>Records</h4><button class="need" style="margin:0" data-do="backup">${ico('download')}<span class="g"><b>Download a backup</b><span class="dim sm">${adm ? 'Your money, everyone’s rent, fines and jobs' : 'Your money, rent, fines and jobs'}</span></span></button>
  ${adm ? '<div class="btns"><button class="btn" id="as">Save</button></div>' : ''}${LIVE && adm ? `<button class="btn mv2" data-do="share">${ico('share')}Share the app link</button>` : ''}`, r => {
    $$('[data-lk]', r).forEach(b => b.onclick = () => { look(b.dataset.lk); $$('[data-lk]', r).forEach(x => x.setAttribute('aria-pressed', x === b)); }); if (!adm) return;
    const bed = () => $('.tv b', r).textContent = $('#ab', r).value ? hm($('#ab', r).value) : 'Set'; bed(); $('#ab', r).oninput = bed; wireDays(r);
    $('#as', r).onclick = async () => { const name = $('#sn', r).value.trim(), room = $('#sr', r).value.trim(), rest = { outDays: getDays($('#od', r)), bedtime: $('#ab', r).value, name: $('#an', r).value, address: $('#aa', r).value, fine: cents($('#af', r).value) };
      if ((name !== m.name || room.toUpperCase() !== m.room) && !await new Promise(ok => step('member', { id: m.id, name, room }, () => ok(true)).then(() => ok(false)))) return; run('settings', rest, 'Saved'); };
  });
}
// A spreadsheet file of everything this person is allowed to see. Other people's private payments are never in it.
async function backup() {
  const S = st(), M = Store.me, name = id => who(id).name, d = ms => { const p = parts(ms, tzone()); return `${p.year}-${pad(p.month)}-${pad(p.day)}`; }, $c = c => (c / 100).toFixed(2), R = [['Date', 'Type', 'What', 'Who', 'Details', 'Amount', 'Your share', 'Status']];
  for (const e of S.exps) if (!e.sys || !e.del) R.push([d(e.at), e.bill ? 'Bill' : e.sys ? 'Handoff' : 'Expense', e.desc, name(e.paidBy) + ' paid', Object.entries(e.split).map(([k, v]) => `${name(k)} ${$c(v)}`).join('; '), $c(e.cents), $c(e.split[M] || 0), e.del ? 'Deleted' : '']);
  for (const p of S.pays) R.push([d(p.at), p.bill ? 'Bill payment' : 'Payment', '', `${name(p.from)} to ${name(p.to)}`, '', $c(p.cents), '', p.del ? 'Deleted' : '']); for (const x of S.fines) R.push([d(x.at), 'Fine', x.name, name(x.who), Object.entries(x.shares || {}).map(([k, v]) => `${name(k)} ${$c(v)}`).join('; '), $c(x.cents), $c(x.shares?.[M] || 0), x.st === 'waived' ? 'Cancelled' : '']);
  for (const p of S.rentPays) R.push([d(p.at), 'Rent paid', '', name(p.who), '', $c(p.cents), '', '']); for (const x of S.rents) R.push([x.month + '-01', 'Rent due', x.month, name(x.who), '', $c(x.cents), '', '']); for (const x of S.fund) R.push([d(x.at), 'Apartment fund', x.label, name(x.who), '', $c(x.cents), '', x.wait ? 'Not confirmed' : '']); for (const t of S.tasks) if (t.who && t.st !== 'todo') R.push([t.date, 'Job', t.name, name(t.who), `${t.mins} min`, '', '', ({ done: 'Done', off: 'Waived', away: 'Away' })[t.st] || 'Not done']);
  const cell = v => { v = String(v ?? ''); if (/^[=+\-@\t\r]/.test(v) && !/^-?\d+(\.\d+)?$/.test(v)) v = "'" + v; return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }, body = '\ufeff' + [R[0], ...R.slice(1).sort((a, b) => a[0] < b[0] ? 1 : -1)].map(r => r.map(cell).join(',')).join('\r\n'), file = new File([body], `Dera backup ${today()}.csv`, { type: 'text/csv' });
  try { if (navigator.canShare?.({ files: [file] }) && matchMedia('(pointer:coarse)').matches) return await navigator.share({ files: [file] }); } catch (e) { if (e.name === 'AbortError') return; }
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(file), download: file.name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); toast('Backup saved');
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
  const my = Store.me, B = e ? !!e.bill : !pre && inBills(), ppl = B ? [me(), ...billers().filter(m => m.id !== my)] : [me(), ...others()];
  let ids = new Set(e ? Object.keys(e.split) : pre ? pre.ids : ppl.filter(m => m.id === my || B || (!m.noBuy && !m.away)).map(m => m.id));
  // payer: who paid. mode: how it is split. out: people in the expense who take no share. line: the "Paid by .. split .." row, always used in a group.
  let payer = e?.paidBy || my, mode = !e || ['quick', 'equal'].includes(e.mode) ? 'equal' : 'exact', out = new Set(), line = mode !== 'equal', open = null, vals = {}, photo = e?.photo || null, cam = false;
  if (e) for (const k in e.split) vals[k] = (e.split[k] / 100).toFixed(2);
  if (e && !e.split[e.paidBy]) { ids.add(e.paidBy); if (mode === 'equal') out.add(e.paidBy); }
  sheet(e ? 'Edit expense' : B ? 'Add a bill' : 'Add expense', `<div id="with"></div><div class="amt bar1"><span class="ic" id="eic">🧾</span><input class="in" id="ed" maxlength="60" placeholder="What was it?" aria-label="What was it?" value="${esc(e?.desc || pre?.desc)}"><button class="rcp" id="rb"></button></div><div id="rc"></div><div class="ad bar1"><input class="in money num" id="ea" inputmode="decimal" placeholder="$0.00" aria-label="Amount" value="${e ? (e.cents / 100).toFixed(2) : ''}"><label class="in dd">${ico('calendar-days')}<span></span><input type="date" id="ex" max="${today()}" value="${e ? dateOf(e.at, tzone()) : today()}" aria-label="Date"></label></div><div id="how" style="margin-top:26px"></div><div class="btns"><button class="btn" id="es">Save</button></div>`, r => {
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
    $('#es', r).onclick = () => { if (!$('#ed', r).value.trim()) return toast('Say what it was'); if (!total()) return toast('Enter an amount'); const k = calc(); if (!k.split) return toast(k.msg); run('expense', { id: e?.id, desc: $('#ed', r).value, cents: total(), paidBy: k.paid, split: k.split, mode: group() ? mode : 'quick', photo, bill: B, date: $('#ex', r).value || today() }, 'Saved'); };
  });
}
function showExp(e) {
  const own = !e.sys && inExp(e, Store.me);
  sheet(`${itemIcon(e.desc)} ${esc(e.desc)}`, `<p class="fig num ${e.del ? 'struck' : ''}">${cash(e.cents)}</p><p class="dim">${esc(nm(e.paidBy))} paid, ${short(e.at)}</p>${e.photo ? `<img class="photo" style="margin-top:14px" src="${esc(Store.photo(e.photo))}" alt="Receipt">` : ''}${Object.entries(e.split).map(([k, v]) => `<div class="row">${av(who(k))}<span class="g"><b>${esc(nm(k))}</b></span><span class="num">${usd(v)}</span></div>`).join('')}${!own ? '' : e.del ? '<div class="btns"><button class="btn" id="xb">Restore</button></div>' : '<div class="btns"><button class="btn red" id="xd">Delete</button><button class="btn" id="xe">Edit</button></div>'}${changes(e, `${e.by === Store.me ? 'You' : esc(nm(e.by))} added it<span class="dim">${short(e.made || e.at)}</span>`)}`, r => {
    if ($('#xe', r)) $('#xe', r).onclick = () => expSheet(e); if ($('#xb', r)) $('#xb', r).onclick = () => run('backExpense', { id: e.id }, 'Restored');
    if ($('#xd', r)) $('#xd', r).onclick = () => sure('Delete this expense?', 'It stops counting, but stays in the history. Everyone in it is told.', 'Delete', () => run('delExpense', { id: e.id }, 'Deleted')); });
}
function settleSheet(id) {
  const v = bal()[id] || 0, B = inBills(), iPay = v < 0, o = who(id);
  sheet('Settle up', `<p>${iPay ? `You pay ${esc(o.name)}` : `${esc(o.name)} pays you`}</p><input class="in money num" id="sa" inputmode="decimal" aria-label="Amount" value="${(Math.abs(v) / 100).toFixed(2)}"><p class="dim sm" style="margin-top:10px">Pay by cash or Zelle first. This only records it.</p><div class="btns"><button class="btn" id="ss">Record payment</button></div>`, r => $('#ss', r).onclick = () => run('settle', { from: iPay ? Store.me : id, to: iPay ? id : Store.me, cents: cents($('#sa', r).value), bill: B }, 'Payment recorded'));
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

/* ---------- pull down from the top to refresh ---------- */
{
  let y0 = null, x0 = 0, pull = 0, busy = false; const p = document.createElement('div'); p.id = 'ptr'; p.innerHTML = ico('refresh-cw'); document.body.append(p);
  const set = (v, ease) => { const m = $('#main'); p.classList.toggle('ease', !!ease); m?.classList.toggle('ease', !!ease); p.style.setProperty('--p', v); if (m) m.style.transform = v ? `translateY(${v}px)` : ''; };
  addEventListener('touchstart', e => { const m = e.target.closest?.('#main'); y0 = !busy && m && m.scrollTop <= 0 && e.touches.length === 1 && !dlg.open ? e.touches[0].clientY : null; x0 = e.touches[0].clientX; pull = 0; }, { passive: true });
  addEventListener('touchmove', e => { if (y0 === null) return; const dy = e.touches[0].clientY - y0; if (!pull && (dy < 6 || Math.abs(e.touches[0].clientX - x0) > dy)) { if (dy < -4 || Math.abs(e.touches[0].clientX - x0) > 10) y0 = null; return; } if (e.cancelable) e.preventDefault(); pull = Math.max(0, Math.min(84, (dy - 6) * .5)); set(pull); p.classList.toggle('go', pull > 54); }, { passive: false });
  const end = async () => { if (y0 === null) return; y0 = null; if (pull <= 54) { pull = 0; return set(0, true); } pull = 0; busy = true; p.classList.add('spin'); set(50, true); const t = Date.now();
    try { if (LIVE) { await Store.refresh(); if (await newVersion()) return location.reload(); } else Store.tick(); render(); set(50); } catch (e) { toast(e.message); } await new Promise(r => setTimeout(r, Math.max(0, 500 - (Date.now() - t)))); p.classList.remove('spin', 'go'); set(0, true); busy = false; };
  addEventListener('touchend', end); addEventListener('touchcancel', end);
}

/* ---------- taps ---------- */
const DO = {
  tab: id => { fresh = tab !== id; tab = id; render(); if (fresh) $('#main').scrollTop = 0; }, when: id => { when = id; render(); $('#main').lastElementChild.classList.add('enter'); }, kind: id => { kind = id; const x = $('[data-keep]').scrollLeft; render(); $('[data-keep]').scrollLeft = x; }, close, trial: trialSheet, none() {},
  task: id => taskSheet(task(id)), finish: id => { const t = task(id); getPhoto(true, async p => await run('finish', { id, photo: p }) && yay(t)); },
  needs: needSheet, sec: id => { sec = id; fresh = true; render(); $('#main').scrollTop = 0; }, month: () => monthSheet(), rep: id => repSheet(id && st().bills.find(b => b.id === id)), amount: id => amountSheet(st().bills.find(b => b.id === id)), billWho, backup, shop: shopSheet, meals: () => mealSheet(), hang: hangSheet,
  mealIn: (_, b) => run('mealIn', { yes: !!b.dataset.yes }, b.dataset.yes ? 'You’re eating' : 'Not eating'), swapAnswer: (id, b) => run('swapAnswer', { id, yes: !!b.dataset.yes }, b.dataset.yes ? 'Swapped' : 'Declined'), swapCancel: id => run('swapCancel', { id }, 'Cancelled'), assign: d => assignSheet(d), extend: id => extendSheet(task(id)), reassign: id => assignSheet(task(id).date, id), cooked: id => { const t = task(id); getPhoto(true, async p => await run('cooked', { id, photo: p }, `${usd(st().settings.fine)} from ${who(t.who).name}`)); }, report: id => report(task(id)), move: id => moveSheet(task(id)), handoff: id => handSheet(task(id)), cancelHandoff: id => run('cancelHandoff', { id }, 'Request cancelled'),
  answer: (id, b) => run('answer', { id, yes: !!b.dataset.yes }, b.dataset.yes ? 'Accepted' : 'Declined'), approve: (id, b) => run('approve', { id, yes: !!b.dataset.yes }, b.dataset.yes ? 'Approved' : 'Declined'),
  judge: (id, b) => run('judge', { id, fine: !!b.dataset.yes }, b.dataset.yes ? 'Sent back as not done' : 'Marked as done'), mess: () => messSheet(), judgeMess: (id, b) => run('judgeMess', { id, yes: !!b.dataset.yes }, b.dataset.yes ? 'Fine approved' : 'Declined'),
  seeMess: id => { const x = st().messes.find(x => x.id === id); sheet(esc(x.note), `<img class="photo" src="${esc(Store.photo(x.photo))}" alt="The mess"><div class="row">${av(who(x.who))}<span class="g"><b>${esc(nm(x.who))}</b><span class="dim sm">Reported by ${x.by === Store.me ? 'you' : esc(nm(x.by))}, ${short(x.at)} at ${clock(x.at)}</span></span></div><p>${{ open: 'Waiting for the admin', fined: usd(st().settings.fine) + ' fine', no: 'Declined by the admin' }[x.st]}</p>`); },
  openG: id => { openG.has(id) ? openG.delete(id) : openG.add(id); jobsSheet(); }, jobs: jobsSheet, ruleList: rulesSheet, hist: histSheet, mark: (id, b) => run('mark', { id, as: b.dataset.as }, { off: 'Job waived', away: 'Marked as away', no: 'Marked not done', back: 'Undone' }[b.dataset.as]), picture: pictureSheet,
  askChance: id => { const t = task(id); sheet('Another chance', `<p>Ask to redo ${esc(t.name.toLowerCase())} by tomorrow at 11:59 PM instead of paying ${usd(st().settings.fine)}.</p><p class="dim" style="margin-top:6px">3 roommates have to say yes. You can ask once per job.</p><label class="f">What happened? (optional)<input class="in" id="cn" maxlength="80"></label><div class="btns"><button class="btn" id="cg">Send request</button></div>`, r => $('#cg', r).onclick = () => run('askChance', { id, note: $('#cn', r).value }, 'Sent to your roommates')); },
  voteChance: (id, b) => run('voteChance', { id, yes: !!b.dataset.yes }, b.dataset.yes ? 'You said yes' : 'You said no'),
  rent: rentSheet, ledger, bell: bellSheet, plan: planSheet, votes: votesSheet, bill: billSheet, fund: fundSheet, going: (id, b) => run('going', { id, yes: !!b.dataset.yes }, b.dataset.yes ? 'See you there' : 'Marked as can’t go'), chipOk: (id, b) => run('chipOk', { id, yes: !!b.dataset.yes }, b.dataset.yes ? 'Added to the fund' : 'Removed'),
  rules: () => sheet('Apartment rules', `<label class="f" style="margin-top:0">One rule on each line<textarea class="in" id="rl" rows="11" style="resize:vertical;line-height:1.5">${esc((st().settings.rules || RULES).join('\n'))}</textarea></label><div class="btns"><button class="btn" id="rv">Save rules</button></div>`, r => $('#rv', r).onclick = () => run('rules', { list: $('#rl', r).value.split('\n') }, 'Rules saved')),
  person: id => personSheet(who(id)), editPerson: id => editPerson(id && who(id)), job: id => jobSheet(id && st().jobs.find(j => j.id === id)), jobOn: id => step('jobOn', { id, on: !st().jobs.find(j => j.id === id).on }, () => { render(); jobsSheet(); }), shuffle: () => sure('Reshuffle tomorrow?', 'Tomorrow’s jobs are handed out again at random. Jobs you assigned yourself stay.', 'Reshuffle', () => run('shuffle', {}, 'Tomorrow’s jobs were redrawn')),
  settings: settingsSheet,
  addExp: () => expSheet(), exp: id => showExp(st().exps.find(e => e.id === id)), settle: settleSheet,
  pay: id => { const p = st().pays.find(p => p.id === id); sheet('Payment', `<div style="width:110px;margin:0 auto">${art('pay')}</div><p class="fig num ${p.del ? 'struck' : ''}">${cash(p.cents)}</p><p class="dim">${esc(nm(p.from))} paid ${esc(p.to === Store.me ? 'you' : who(p.to).name)}, ${short(p.at)}. Only you two can see this.</p>${p.del ? '<div class="btns"><button class="btn" id="pb">Restore</button></div>' : `<label class="f">Amount<input class="in num" id="pa2" inputmode="decimal" value="${(p.cents / 100).toFixed(2)}"></label><div class="btns"><button class="btn red" id="pd">Delete</button><button class="btn" id="pe">Save amount</button></div>`}${changes(p, `${p.by === Store.me ? 'You' : esc(nm(p.by))} recorded it<span class="dim">${short(p.at)}</span>`)}`, r => {
    if ($('#pb', r)) $('#pb', r).onclick = () => run('backPay', { id }, 'Restored'); if ($('#pe', r)) $('#pe', r).onclick = () => cents($('#pa2', r).value) === p.cents ? close() : run('editPay', { id, cents: cents($('#pa2', r).value) }, 'Payment changed'); if ($('#pd', r)) $('#pd', r).onclick = () => sure('Delete this payment?', 'It stops counting, but stays in the history.', 'Delete', () => run('delPay', { id }, 'Deleted')); }); },
  fine: id => { const x = st().fines.find(x => x.id === id), sh = Object.entries(x.shares || {}); sheet(`${usd(x.cents)} fine`, `${x.photo ? `<img class="photo" src="${esc(Store.photo(x.photo))}" alt="Proof photo">` : `<div style="width:130px;margin:0 auto">${art(x.icon)}</div>`}<p style="margin-top:14px">${esc(nm(x.who))}: ${esc(x.name.toLowerCase())}</p><p class="dim">${x.rent ? 'Rent was not paid by the 10th' : x.cook ? `${esc(nm(x.cook))} cooked instead, ${short(x.at)}` : x.auto ? 'Dinner was not cooked by the deadline' : `Reported by ${x.by === Store.me ? 'you' : esc(nm(x.by))}, ${short(x.at)} at ${clock(x.at)}`}</p>${x.st === 'waived' ? `<p>${x.chance ? 'Cancelled. Your roommates gave another chance.' : 'This fine was waived.'}</p>` : `<h2>Who gets it</h2>${sh.map(([k, v]) => `<div class="row" style="min-height:52px">${av(who(k))}<span class="g">${esc(nm(k))}</span><span class="num">${usd(v)}</span></div>`).join('')}${me().admin ? '<div class="btns"><button class="btn soft" data-do="forgive" data-id="${id}">Waive this fine</button></div>' : ''}`}`); }, forgive: id => { const x = st().fines.find(x => x.id === id); sure('Waive this fine?', `${esc(nm(x.who))} will not owe the ${usd(x.cents)} any more.`, 'Waive', () => run('waive', { id }, 'Fine waived')); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (b && !b.disabled) DO[b.dataset.do](b.dataset.id, b); });
if (!LIVE) {
  setInterval(() => { if (dlg.open || document.hidden) return; Store.tick(); render(); ping(); }, 30000);
  Store.load().then(() => { pinged = now(); render(); });
}
look(look());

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
  sheet('Who gets alerts', `<div class="cbs">${L.map(p => `<div class="row">${av(who(p.id))}<span class="g"><b class="cut">${esc(who(p.id).name)}</b><span class="dim sm">${say(p)}</span></span><span class="sm ${p.n && p.bad <= p.ok ? '' : 'bad'}">${p.n ? 'On' : 'Off'}</span></div>`).join('')}</div><p class="dim sm" style="margin:12px 0">To turn alerts on, open Dera from the home screen icon, tap the bell, then Turn on.</p><div class="btns"><button class="btn" id="pt">Send everyone a test</button></div>`, r => $('#pt', r).onclick = async e => { e.target.disabled = true; await phonesSheet(true); toast('Test sent'); });
}
Object.assign(DO, { phones: () => phonesSheet(), alerts: turnOn, later: () => { keep('later', Date.now() + 2 * DAY); render(); }, signOut: () => sure('Sign out?', 'Your name becomes free to pick again. Your jobs and money stay.', 'Sign out', signOut), share: shareLink, install: async () => { installEvent?.prompt(); installEvent = null; close(); }, guest: (id, b) => direct('guest', { id, member: b.dataset.m, yes: !!b.dataset.yes }, b.dataset.yes ? 'They are in' : 'Declined') });
render(); boot();
