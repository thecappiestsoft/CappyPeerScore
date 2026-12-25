/* CappyPeerScore – współczynnik wkładu, ocena indywidualna, sygnały ostrzegawcze, import grup. Bez ekranu, działa też w Node. */
(function (g) {
  'use strict';
  const P = g.PS = {}, sr = a => a.reduce((x, y) => x + y, 0) / a.length;
  P.PROG = { self: 1.5, low: .6, spread: .4 };
  P.suma = (p, m) => m.reduce((a, i) => a + (+(p || {})[i] || 0), 0);
  /* m – członkowie grupy, oceny – [{rater, points}], ws – waga samooceny (0–1).
     Oceny od innych: część punktów, jaką ktoś dostał wśród wszystkich poza oceniającym, więc zawyżona samoocena nikomu nie zabiera.
     W parze każdy ocenia tylko jedną osobę, dlatego tam liczy się udział w całej puli. */
  P.wklad = (m, oceny, ws) => { const n = m.length, dobre = oceny.filter(o => m.includes(o.rater) && P.suma(o.points, m) > 0); return Object.fromEntries(m.map(i => { const od = [], ud = []; let sam = null; dobre.forEach(o => { const s = P.suma(o.points, m), p = +o.points[i] || 0; if (o.rater === i) { sam = p / s * n; return; } ud.push(p / s * n); if (n === 2) od.push(p / s * 2); else { const r = s - (+o.points[o.rater] || 0); if (r > 0) od.push(p / r * (n - 1)); } }); const w = od.length ? (od.reduce((a, b) => a + b, 0) + (sam == null ? 0 : ws * sam)) / (od.length + (sam == null ? 0 : ws)) : null; return [i, { k: n < 2 ? 1 : w, sam, ud, od }]; })); };
  P.przytnij = (k, [a, b]) => k == null ? 1 : Math.min(b, Math.max(a, k));
  /* skala: {min, max, krok} */
  P.ocena = (gr, k, s) => { if (gr == null || !Number.isFinite(gr)) return null; const x = Math.round(gr * k / s.krok + 1e-9) * s.krok; return Math.round(Math.min(s.max, Math.max(s.min, x)) * 100) / 100; };
  P.sygnaly = (m, oceny, ws) => { const w = P.wklad(m, oceny, ws), o = {}, kto = new Set(oceny.map(x => x.rater)), dobre = oceny.filter(x => m.includes(x.rater) && P.suma(x.points, m) > 0); m.forEach(i => { const x = w[i], l = []; if (!kto.has(i)) l.push('brak'); if (x.sam != null && x.ud.length) { const s = sr(x.ud); if (x.sam > P.PROG.self * s + 1e-9) l.push('self'); else if (s > 0 && x.sam < P.PROG.low * s - 1e-9) l.push('low'); } if (x.od.length > 1) { const s = sr(x.od), sd = Math.sqrt(sr(x.od.map(y => (y - s) ** 2))); if (sd > P.PROG.spread) l.push('spread'); } o[i] = l; }); const rowno = m.length > 1 && dobre.length === m.length && dobre.every(x => { const v = m.map(i => +x.points[i] || 0), s = P.suma(x.points, m); return (Math.max(...v) - Math.min(...v)) / s <= .021; }); return { o, rowno }; };
  const norm = s => String(s || '').toLowerCase().replace(/[.,]/g, ' ').replace(/\s+/g, ' ').trim();
  /* wiersze CSV → {idUcznia: nazwa grupy}; dla pliku historii z CappyGroupMaker liczy się najnowsza data */
  P.zCsv = (w, ucz) => { if (!w.length) return { gr: {}, obce: [] }; const n = w[0].map(norm), kol = r => n.findIndex(x => r.test(x)); let kg = kol(/^(grupa|group|zesp[oó][lł]|team)/), ko = kol(/^(osoba|person|ucze[nń]|imi[eę]|name|student|pupil)/), kn = kol(/^(nazwisko|surname|last)/), kd = kol(/^(data|date)/); if (kg >= 0 && ko >= 0) w = w.slice(1); else { ko = 0; kg = w[0].length > 1 ? w[0].length - 1 : -1; kn = w[0].length > 2 ? 1 : -1; kd = -1; } if (kg < 0) return { gr: {}, obce: [] }; if (kd >= 0) { const d = w.map(r => r[kd] || '').sort().pop(); w = w.filter(r => r[kd] === d); }
    const mapa = {}, dod = (k, i) => { k = norm(k); if (k) mapa[k] = mapa[k] && mapa[k] !== i ? '?' : i; }; ucz.forEach(u => { dod(u.first + ' ' + u.last, u.id); dod(u.last + ' ' + u.first, u.id); dod(u.first, u.id); if (u.last) dod(u.first + ' ' + u.last[0], u.id); }); const gr = {}, obce = []; w.forEach(r => { const o = (r[ko] || '') + (kn >= 0 ? ' ' + (r[kn] || '') : ''), i = mapa[norm(o)], q = (r[kg] || '').trim(); if (!q || !norm(o)) return; if (i && i !== '?') gr[i] = q.slice(0, 30); else obce.push(o.trim()); }); return { gr, obce }; };
  /* kody ankiet: cztery cyfry, bez zera na początku, każdy inny */
  P.kody = (ids, byle = {}, los = Math.random) => { const o = {}, z = new Set(); ids.forEach(i => { if (/^[1-9]\d{3}$/.test(byle[i]) && !z.has(byle[i])) z.add(o[i] = byle[i]); }); ids.forEach(i => { if (o[i]) return; let k; do k = String(1000 + Math.floor(los() * 9000)); while (z.has(k)); z.add(o[i] = k); }); return o; };
  if (typeof module !== 'undefined' && module.exports) module.exports = P;
})(typeof window !== 'undefined' ? window : globalThis);
