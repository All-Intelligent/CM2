/* Calcul éclair : réviser les tables (7 × 8, 7 × ?, 56 ÷ 7) et la suite des doubles (2, 4, 8, 16…). Sans chrono ou en une minute. */
JEUX2.unshift(['calcul', 'Calcul éclair', 'Les tables et les doubles', 'ma']);
/* S.tabx['7x8'] = 0 à 3 : ce que l'élève sait de chaque produit. S.recx : meilleurs scores. Tout reste sur l'appareil. */
const TABLES9 = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], cleT = (a, b) => Math.min(a, b) + 'x' + Math.max(a, b), suX = (a, b) => S.tabx?.[cleT(a, b)] || 0;
const suTable = t => [2, 3, 4, 5, 6, 7, 8, 9, 10].filter(b => suX(t, b) > 1).length;
const regl = () => { const r = S.calx ||= {}; r.m ||= 'tables'; r.t ||= [2, 3, 4, 5, 6, 7, 8, 9]; r.f ||= 'x'; r.c ||= 0; r.d ||= 2; return r; }, MAXD = 1e6;
const cleRec = r => r.m === 'x2' ? `x2:${r.d}:${r.c}` : `t:${r.f}:${[...r.t].sort((a, b) => a - b).join('-')}`;
JN.calcul = (n, p) => ({ cl: 'ma', etape: 0, ...(p?.fini ? partieC() : {}) });
function partieC() { const r = regl(); return { etape: 1, r: { ...r, t: [...r.t] }, v: '', msg: '', bon: 0, n: 0, faux: [], re: [], ess: 0, top: 0, horl: 0, aide: 0, rec: 0, av: 0, ch: r.m === 'x2' ? [r.d] : null, q: r.m === 'x2' ? null : tireT(r, null, [], 0), fin: r.c ? Date.now() + 60000 : 0 }; }
/* Les produits moins bien sus sortent plus souvent ; un calcul raté revient trois questions plus loin. */
function tireT(r, avant, re, n) {
  const i = re.findIndex(x => x.n <= n); if (i >= 0) { const [x] = re.splice(i, 1); return { ...x.q, bis: 1 }; }
  const L = []; for (const a of r.t) for (let b = 2; b <= 10; b++) if (!avant || cleT(a, b) !== cleT(avant.a, avant.b)) L.push([a, b, [6, 4, 2, 1][suX(a, b)]]);
  let k = Math.random() * L.reduce((s, x) => s + x[2], 0), q = L[0]; for (const x of L) { k -= x[2]; if (k <= 0) { q = x; break; } }
  const [a, b] = q, f = r.f === 'mix' ? pris(['x', 'trou', 'div']) : r.f; return { a, b, f, inv: f === 'x' && al(0, 1) };
}
const repT = q => q.f === 'x' ? q.a * q.b : q.b, egalT = q => `${q.inv ? q.b : q.a} × ${q.inv ? q.a : q.b} = ${q.a * q.b}`;
const txtT = q => q.f === 'x' ? `${q.inv ? q.b : q.a} × ${q.inv ? q.a : q.b}` : q.f === 'trou' ? `${q.a} × ? = ${q.a * q.b}` : `${q.a * q.b} ÷ ${q.a}`;
const attendu = () => J.ch ? J.ch.at(-1) * 2 : repT(J.q);
/* Une astuce pour doubler : on coupe le nombre en morceaux faciles. */
const astuce = n => { const s = String(n), P = [...s].map((c, i) => +c * 10 ** (s.length - 1 - i)).filter(Boolean); return P.length < 2 ? `Le double de ${nb(n)}, c’est ${nb(n)} + ${nb(n)}.` : `Coupe le nombre : ${P.map(nb).join(' + ')}. Double chaque morceau, puis ajoute.`; };
function finC() { const r = J.r, sc = J.ch ? J.ch.at(-1) : J.bon, k = cleRec(r); J.v = ''; if (J.ch ? J.bon : r.c) { const R = S.recx ||= {}; J.rec = sc > (R[k] || 0) ? (R[k] ? 2 : 1) : 0; J.av = R[k] || 0; if (J.rec) R[k] = sc; } J.msg = ''; gagne(); }
function valide(ok) { /* appelée quand la réponse est juste, ou à la touche OK */
  const r = J.r;
  if (J.ch) {
    if (ok) { J.bon += J.aide ? 0 : 1; J.ch.push(J.ch.at(-1) * 2); J.ess = 0; J.aide = 0; J.msg = ''; J.top = 1; if (J.ch.at(-1) >= MAXD) finC(); }
    else { J.err++; J.ess++; const n = J.ch.at(-1); if (J.ess > 2) { J.msg = `${nb(n)} × 2 = ${nb(n * 2)}. Écris-le pour continuer.`; J.aide = 1; } else J.msg = `Pas encore. ${astuce(n)}`; }
  } else {
    const q = J.q, k = cleT(q.a, q.b), T = S.tabx ||= {}; J.n++;
    if (ok) { J.bon++; T[k] = Math.min(3, (T[k] || 0) + 1); J.msg = ''; J.top = 1; } else { J.err++; T[k] = 0; J.msg = `${egalT(q)}. Je te le redemanderai.`; if (!J.faux.some(x => cleT(x.a, x.b) === k)) J.faux.push(q); J.re.push({ q: { a: q.a, b: q.b, f: q.f, inv: q.inv }, n: J.n + 3 }); }
    if (!r.c && J.n >= 20) finC(); else J.q = tireT(r, q, J.re, J.n);
  }
  J.v = '';
}
/* Le chrono ne redessine que la barre, pour ne pas gêner la saisie. */
let horl = 0; function chrono() { clearInterval(horl); const j = J; if (!j?.fin) return; horl = setInterval(() => { if (J !== j || j.fini) return clearInterval(horl); const s = Math.max(0, j.fin - Date.now()), b = $('#chro'); if (b) { b.firstChild.style.width = s / 600 + '%'; b.nextElementSibling.textContent = Math.ceil(s / 1000) + ' s'; } if (!s) { clearInterval(horl); finC(); dessine(); } }, 200); }
const segC = (a, L, v) => `<div class="seg" style="grid-template-columns:repeat(${L.length},1fr)">${L.map(([k, t]) => `<button data-a="${a}" data-k="${k}" ${String(v) === String(k) ? 'aria-current="true"' : ''}>${t}</button>`).join('')}</div>`;
JV2.calcul = () => {
  const r = J.r || regl();
  if (!J.etape) { const rec = S.recx?.[cleRec(r)], x2 = r.m === 'x2';
    return segC('cmode', [['tables', 'Les tables'], ['x2', 'Mode × 2']], r.m) + (x2 ? `<p class="q long">Double, double, et encore double !</p><p class="suited">${[1, 2, 4, 8].map(k => `<b>${nb(r.d * k)}</b>`).join('<i>→</i>')}<i>→</i><b class="it">?</b></p><section class="card"><h2>Je pars de</h2><div class="nums six9">${[2, 3, 5, 7, 15, 25].map(d => `<button data-a="cdep" data-n="${d}" aria-pressed="${r.d === d}">${d}</button>`).join('')}</div></section>`
      : `<section class="card"><h2>Mes tables</h2><div class="nums tab9">${TABLES9.map(t => `<button data-a="ctab" data-n="${t}" aria-pressed="${r.t.includes(t)}" aria-label="Table de ${t}, ${suTable(t)} sur 9 sus">${t}<small>${suTable(t)}/9</small></button>`).join('')}</div><button class="lien" data-a="ctous">${r.t.length === TABLES9.length ? 'Garder seulement 2 à 9' : 'Toutes les tables'}</button><p class="info">Le petit nombre dit combien de calculs tu sais bien dans chaque table.</p></section><section class="card"><h2>Les calculs</h2>${segC('cform', [['x', '7 × 8'], ['trou', '7 × ?'], ['div', '56 ÷ 7'], ['mix', 'Tout']], r.f)}</section>`) +
      `<section class="card"><h2>Le temps</h2>${segC('cchr', [[0, 'Sans chrono'], [1, '1 minute']], r.c)}<p class="info">${x2 ? (r.c ? 'Va le plus loin possible en une minute.' : 'Prends ton temps, et va jusqu’au million !') : r.c ? 'Le plus de bonnes réponses en une minute.' : '20 calculs, à ton rythme.'}${rec ? ` Ton record : <b>${nb(rec)}</b>.` : ''}</p></section><button class="btn" data-a="cgo">C’est parti !</button>`; }
  if (J.fini) { const z = J.ch ? J.ch.at(-1) : 0, t = J.ch ? (z >= MAXD ? 'Plus d’un million !' : `Ta suite va jusqu’à ${nb(z)}.`) : J.bon === J.n && J.n ? 'Sans faute !' : 'Partie finie';
    const rec = J.rec === 2 ? ` Nouveau record ! L’ancien était ${nb(J.av)}.` : J.rec === 1 ? ' C’est ton premier record.' : J.av ? ` Ton record : ${nb(J.av)}.` : '';
    return finJeu(t, (J.ch ? `${J.bon} double${J.bon > 1 ? 's' : ''} trouvé${J.bon > 1 ? 's' : ''}. ${erreurs(J.err)}` : `${J.bon} bonne${J.bon > 1 ? 's' : ''} réponse${J.bon > 1 ? 's' : ''} sur ${J.n}.`) + rec) + `<button class="btn gris" data-a="creg">Changer les réglages</button>` +
      (J.ch ? `<section class="card"><h2>Ta suite</h2><p class="suited">${J.ch.map(x => `<b>${nb(x)}</b>`).join('<i>→</i>')}</p></section>` : J.faux.length ? `<section class="card"><h2>À revoir</h2><div class="revx">${J.faux.map(q => `<b>${egalT(q)}</b>`).join('')}</div></section>` : ''); }
  if (J.fin && !J.horl) { J.horl = 1; chrono(); } const top = J.top; J.top = 0; const c = J.ch;
  return `<div class="tete9"><span>${c ? `${J.bon} double${J.bon > 1 ? 's' : ''}` : r.c ? `${J.bon} juste${J.bon > 1 ? 's' : ''}` : `Calcul ${J.n + 1} sur 20`}</span>${J.fin ? `<span class="chro" id="chro"><i style="width:${Math.max(0, J.fin - Date.now()) / 600}%"></i></span><span>${Math.ceil(Math.max(0, J.fin - Date.now()) / 1000)} s</span>` : ''}</div>
    ${c ? `<p class="suited jeu9 ${top ? 'top' : ''}" aria-live="polite">${c.length > 4 ? '<i>…</i>' : ''}${c.slice(-4).map(x => `<b>${nb(x)}</b>`).join('<i>→</i>')}<i>→</i><b class="it">?</b></p>` : `<p class="calc9 ${top ? 'top' : ''}" aria-live="polite">${txtT(J.q)}</p>`}
    <div class="mes9">${J.msg ? `<p class="av" role="status">${J.msg}</p>` : top && J.bon ? '<p class="bravo9" role="status">Oui !</p>' : ''}</div><div class="zone" aria-live="polite"><span id="val">${J.v ? nb(+J.v) : ''}</span></div>${clicN(0, 'cnum')}${c ? '<button class="lien" data-a="carr">Je m’arrête là</button>' : ''}`;
};
const change = f => { f(regl()); garde(); dessine(); };
Object.assign(A2, {
  cmode: d => change(r => { r.m = d.k; }), cform: d => change(r => { r.f = d.k; }), cchr: d => change(r => { r.c = +d.k; }), cdep: d => change(r => { r.d = +d.n; }),
  ctab: d => change(r => { const n = +d.n; r.t = r.t.includes(n) ? (r.t.length > 1 ? r.t.filter(x => x !== n) : r.t) : [...r.t, n]; }), ctous: () => change(r => { r.t = r.t.length === TABLES9.length ? [2, 3, 4, 5, 6, 7, 8, 9] : [...TABLES9]; }),
  cgo() { Object.assign(J, { err: 0, fini: 0 }, partieC()); dessine(); scrollTo(0, 0); }, creg() { J = { g: 'calcul', ret: J.ret, err: 0, n: 1, non: [], cl: 'ma', etape: 0 }; dessine(); scrollTo(0, 0); }, carr() { finC(); dessine(); },
  cnum(d) { if (J.fini || J.etape !== 1) return; const c = d.c; if (c === 'eff') J.v = J.v.slice(0, -1); else if (c === 'ok') { if (J.v) valide(+J.v === attendu()); } else if (J.v.length < 7) { J.v = (J.v === '0' ? '' : J.v) + c; if (+J.v === attendu()) valide(true); } dessine(); }
});
/* Clavier de l'ordinateur */
document.addEventListener('keydown', e => { if (J?.g !== 'calcul' || J.etape !== 1 || J.fini || e.ctrlKey || e.metaKey || e.altKey) return; const c = /^\d$/.test(e.key) ? e.key : e.key === 'Backspace' ? 'eff' : e.key === 'Enter' && J.v ? 'ok' : ''; if (c) { e.preventDefault(); A.cnum({ c }); } });
