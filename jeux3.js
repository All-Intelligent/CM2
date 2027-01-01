/* Quatre jeux de plus : l'équerre, les fractions à la loupe, COD ou COI, et le réseau ferré. */
JEUX2.splice(1, 0, ['frac', 'Fractions à la loupe', 'Lire, mesurer, découper, comparer', 'hi'], ['equerre', 'L’équerre', 'Tracer perpendiculaires et parallèles', 'ma']);
JEUX2.push(['compl', 'COD ou COI\u00a0?', 'Reconnaître les compléments', 'fr'], ['rail', 'Le réseau ferré', 'Les villes et les trajets en train', 'ge']);
Object.assign(NIVJ, { frac: ['Lire', 'Mesurer', 'Découper', 'Comparer'], equerre: ['Glisser', 'Tourner', 'Parallèle'], compl: ['Trier', 'Trouver', 'Compléter'], rail: ['Les villes', 'Le trajet', 'Sans noms'] });
/* Une série de questions : J.Q, J.i, J.bon ; J.rep = 1 (juste) ou -1 (faux) tant que l'explication est affichée. */
const serieJ = Q => ({ Q, i: 0, bon: 0, rep: 0 }), teteJ = () => `<div class="tete9"><span>Question ${J.i + 1} sur ${J.Q.length}</span><span class="chro"><i style="width:${J.i / J.Q.length * 100}%"></i></span></div>`;
const noteJ = (ok, x) => { J.rep = ok ? 1 : -1; if (ok) J.bon++; else J.err++; J.expl = x; };
const suiteJ = () => `<section class="${J.rep > 0 ? 'ret' : 'av'}" role="status"><b>${J.rep > 0 ? 'Oui !' : 'Pas tout à fait.'}</b> <span>${J.expl}</span></section><button class="btn" data-a="suitj">${J.i + 1 < J.Q.length ? 'Suivant' : 'Voir mon score'}</button>`;
const bilanJ = () => finJeu(J.bon === J.Q.length ? 'Sans faute !' : 'Série finie', `${J.bon} bonne${J.bon > 1 ? 's' : ''} réponse${J.bon > 1 ? 's' : ''} sur ${J.Q.length}.`);
A2.suitj = () => { J.i++; J.rep = 0; J.b = null; J.sel = 0; if (J.i >= J.Q.length) gagne(); dessine(); scrollTo(0, 0); };

/* ---------- Fractions à la loupe ---------- */
const NOMB = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt'], DENO = { 2: 'demi', 3: 'tiers', 4: 'quart', 5: 'cinquième', 6: 'sixième', 8: 'huitième', 9: 'neuvième', 10: 'dixième', 12: 'douzième', 15: 'quinzième', 16: 'seizième' };
const motsF = (a, b) => `${NOMB[a]} ${DENO[b]}${a > 1 && b !== 3 ? 's' : ''}`, fr9 = (a, b) => `<span class="f9"><span>${a}</span><span>${b}</span></span>`;
const unites = (a, b, forme, C = '#2F6FE0') => `<div class="uni9">${Array.from({ length: Math.ceil(a / b) }, (_, n) => { const on = i => n * b + i < a;
  return `<svg viewBox="-2 -2 124 ${forme === 'barre' ? 64 : 124}" role="img" aria-label="Figure ${n + 1} : ${Math.min(b, a - n * b)} parts coloriées">${Array.from({ length: b }, (_, i) => forme === 'barre' ? `<rect x="${i * 120 / b}" y="0" width="${120 / b}" height="60" fill="${on(i) ? C : '#fff'}" stroke="#1A1D47" stroke-width="2.5"/>` : forme === 'tri' ? `<path d="${['M60 4L4 112L60 76z', 'M4 112L116 112L60 76z', 'M116 112L60 4L60 76z'][i]}" fill="${on(i) ? C : '#fff'}" stroke="#1A1D47" stroke-width="2.5" stroke-linejoin="round"/>` : `<path d="${partPizza(i, b)}" fill="${on(i) ? C : '#fff'}" stroke="#1A1D47" stroke-width="2.5" stroke-linejoin="round"/>`).join('')}</svg>`; }).join('')}</div>`;
const regle9 = (a, b) => { const n = Math.max(3, Math.ceil(a / b)) * b, X = i => 14 + i * 292 / n; return `<svg class="lig" viewBox="0 0 320 96"><path d="M${X(0)} 24H${X(a)}M${X(0)} 14V34M${X(a)} 14V34" stroke="#D23A1E" stroke-width="5" stroke-linecap="round"/><path d="M8 62H314" stroke="#1A1D47" stroke-width="3"/>${Array.from({ length: n + 1 }, (_, i) => `<path d="M${X(i)} ${i % b ? 54 : 48}V${i % b ? 70 : 76}" stroke="#1A1D47" stroke-width="${i % b ? 2 : 3}"/>${i % b ? '' : `<text x="${X(i)}" y="93" text-anchor="middle" font-size="15" font-weight="700" fill="#1A1D47">${i / b}</text>`}`).join('')}</svg>`; };
const nonMult = (b, lo, hi) => { let a; do a = al(lo, hi); while (a % b === 0); return a; };
JN.frac = n => {
  const Q = [], vus = new Set(); while (Q.length < 8) { let q; const k = Q.length;
    if (n === 1) { const forme = pris(['rond', 'barre', 'tri']), b = forme === 'tri' ? 3 : forme === 'rond' ? pris([3, 4, 5, 6, 8]) : pris([2, 3, 4, 5, 6]), a = k < 3 ? al(1, b - 1) : nonMult(b, b + 1, Math.min(20, b * 3 - 1)), u = Math.ceil(a / b); q = { a, b, forme, mots: k % 3 === 2 }; if (q.mots) { const x = [motsF(a, b)]; for (const [c, d] of mel([[a, DENO[b * u] && u > 1 ? b * u : b === 3 ? 4 : 3], [b, a], [a, b === 5 ? 6 : 5], [a + 1, b]])) if (NOMB[c] && DENO[d] && x.length < 3 && !x.includes(motsF(c, d))) x.push(motsF(c, d)); q.o = mel(x); } }
    else if (n === 2) { const b = pris([2, 3, 4, 5]); q = { a: k < 2 ? al(1, b - 1) : nonMult(b, b + 1, 3 * b - 1), b }; }
    else if (n === 3) { const b = pris([2, 3, 4, 5, 6, 8]); q = { a: nonMult(b, b + 1, Math.min(20, b * (k < 4 ? 3 : 5) - 1)), b }; }
    else { const T = ['un', 'den', 'num', 'un', 'den', 'num', 'egal', 'num'][k], b = pris([4, 5, 6, 8, 10]), a = al(1, b + 4), c = T === 'den' ? pris([1, 2, 3, 5, 7, 9].filter(x => x !== a)) : a; if (T === 'un') q = { a: pris([a, b]), b }; else if (T === 'den') q = { a, b, c, d: b }; else if (T === 'num') { const d = pris([3, 4, 5, 6, 8, 10, 12].filter(x => x !== b)); q = { a: al(1, 7), b, d }; q.c = q.a; } else { const s = al(2, 3), x = al(1, 3), y = pris([2, 4, 5].filter(v => v > x)) || 5; q = { a: x, b: y, c: x * s, d: y * s }; } q.T = T; q.v = Math.sign(T === 'un' ? q.a - q.b : q.a * q.d - q.c * q.b); }
    const c = JSON.stringify([q.a, q.b, q.c, q.d]); if (vus.has(c)) continue; vus.add(c); Q.push(q); } return { cl: 'hi', ...serieJ(Q), b: null, sel: 0 }; };
const caseF = (i, l) => `<button class="cz9 ${J.sel === i ? 'on' : ''}" data-a="fsel" data-i="${i}" aria-label="${l}" aria-pressed="${J.sel === i}">${J.b?.[i] || ''}</button>`;
JV2.frac = () => {
  if (J.fini) return nivJeu() + bilanJ(); const q = J.Q[J.i], n = J.n, { a, b } = q; let o = nivJeu() + teteJ();
  if (n === 1) o += `<p class="q long">${q.mots ? 'Comment se lit la partie coloriée ?' : 'Quelle fraction est coloriée ?'}</p>` + unites(a, b, q.forme);
  if (n === 2) o += '<p class="q long">Quelle est la longueur du trait rouge ?</p>' + regle9(a, b);
  if (n === 3) o += `<p class="q long">Combien d’unités entières dans ${fr9(a, b)} ?</p>` + (J.rep ? unites(a, b, 'rond') : '');
  if (n === 4) o += `<p class="q long">Quel signe convient ?</p><p class="cmp9">${fr9(a, b)}<b class="it">${J.rep ? '&lt;=&gt;'.match(/&\w+;|=/g)[q.v + 1] : '?'}</b>${q.T === 'un' ? '<b>1</b>' : fr9(q.c, q.d)}</p>${J.rep ? `<div class="duo9">${unites(a, b, 'barre')}${q.T === 'un' ? unites(1, 1, 'barre', '#E0A100') : unites(q.c, q.d, 'barre', '#E0A100')}</div>` : ''}`;
  if (J.rep) return o + suiteJ();
  if (n === 4) return o + `<div class="sg9">${[-1, 0, 1].map(v => `<button class="btn gris" data-a="fcmp" data-w="${v}" aria-label="${['plus petit que', 'égal à', 'plus grand que'][v + 1]}">${['&lt;', '=', '&gt;'][v + 1]}</button>`).join('')}</div>`;
  if (q.mots) return o + `<div class="opts">${q.o.map((x, i) => `<button class="opt" data-a="fmot" data-i="${i}">${x}</button>`).join('')}</div>`;
  return o + `<div class="rep9">${n === 3 ? `${fr9(a, b)}<b>=</b>${caseF(0, 'Unités entières')}<b>+</b><span class="f9">${caseF(1, 'Parts qui restent')}<span>${b}</span></span>` : `<span class="f9">${caseF(0, 'Numérateur')}${caseF(1, 'Dénominateur')}</span>`}</div>${clicN(0, 'fnum')}`;
};
const expF = (q, v) => { const { a, b } = q, u = Math.ceil(a / b), dit9 = `${fr9(a, b)} se lit « ${motsF(a, b)} »`;
  if (J.n === 3) return `${Array.from({ length: Math.floor(a / b) }, () => fr9(b, b)).join(' + ')} + ${fr9(a % b, b)} = ${Math.floor(a / b)} + ${fr9(a % b, b)}. Chaque ${fr9(b, b)} fait 1.`;
  if (v && v[1] === b * u && u > 1) return `${J.n === 1 ? 'L’unité, c’est une seule figure' : 'L’unité va de 0 à 1'}. Elle est coupée en ${b}, pas en ${b * u}. ${dit9}.`;
  return J.n === 2 ? `De 0 à 1, il y a ${b} petits pas. Le trait fait ${a} pas : ${fr9(a, b)}.` : `Une figure est coupée en ${b}. On a colorié ${a} part${a > 1 ? 's' : ''}. ${dit9}.`; };
Object.assign(A2, {
  fsel(d) { J.sel = +d.i; dessine(); },
  fnum(d) { if (J.rep) return; const c = d.c, B = J.b ||= ['', '']; if (c === 'eff') B[J.sel] = B[J.sel].slice(0, -1); else if (c !== 'ok') { if (B[J.sel].length < 2) B[J.sel] += c; } else if (!J.sel && !B[1]) { if (B[0]) J.sel = 1; } else if (B[0] && B[1]) { const q = J.Q[J.i], v = B.map(Number), ok = J.n === 3 ? v[0] === Math.floor(q.a / q.b) && v[1] === q.a % q.b : v[0] === q.a && v[1] === q.b; noteJ(ok, expF(q, v)); } else J.sel = B[0] ? 1 : 0; dessine(); },
  fmot(d) { const q = J.Q[J.i], x = q.o[d.i], ok = x === motsF(q.a, q.b); noteJ(ok, expF(q, !ok && x.includes(DENO[q.b * Math.ceil(q.a / q.b)] || '#') ? [q.a, q.b * Math.ceil(q.a / q.b)] : null)); dessine(); },
  fcmp(d) { const q = J.Q[J.i], ok = +d.w === q.v; noteJ(ok, q.T === 'un' ? (q.v ? `Il faut ${q.b} parts pour faire 1. Ici, il y en a ${q.a}.` : `${q.b} parts sur ${q.b} : c’est exactement 1.`) : q.T === 'den' ? 'Les parts ont la même taille. Il suffit de compter : plus il y en a, plus la fraction est grande.' : q.T === 'num' ? 'Il y a autant de parts. Mais plus on coupe, plus les parts sont petites.' : `Les parts sont ${q.d / q.b} fois plus petites, mais il y en a ${q.d / q.b} fois plus : c’est égal.`); dessine(); }
});

/* ---------- L'équerre : la poser sur la droite, la faire glisser jusqu'au point, puis tracer. ---------- */
const DEG = Math.PI / 180, EQ1 = 150, EQ2 = 112, dirE = a => [Math.cos(a * DEG), Math.sin(a * DEG)], mod9 = (a, m) => ((a + m / 2) % m + m) % m - m / 2;
JN.equerre = n => { const th = pris([-28, -20, -12, 10, 18, 26]), u = dirE(th), v = dirE(th - 90), t = al(-45, 45), cote = pris([1, -1]), H = [160 + u[0] * t, 150 + u[1] * t], off = n === 3 ? 62 : pris([0, 55, 80]), A = [H[0] + v[0] * off * cote, H[1] + v[1] * off * cote];
  const e = n === 1 ? { a: cote > 0 ? th : th + 180, x: H[0] + u[0] * (t > 0 ? -95 : 95), y: H[1] + u[1] * (t > 0 ? -95 : 95) } : { a: pris([40, 75, 130, -50]) + th, x: pris([60, 130]), y: pris([90, 215]) };
  return { cl: 'ma', th, H, A, off, e, et: 1, L: [], essai: null }; };
const cibleE = () => J.et === 1 ? { th: J.th, H: J.H } : { th: J.th + 90, H: J.A };
const droiteE = (P, a, k, w = 3, dash = '') => { const d = dirE(a); return `<path d="M${(P[0] - d[0] * 420).toFixed(1)} ${(P[1] - d[1] * 420).toFixed(1)}L${(P[0] + d[0] * 420).toFixed(1)} ${(P[1] + d[1] * 420).toFixed(1)}" stroke="${k}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`; };
const nomE = (P, a, s, k, c = 1) => { const d = dirE(a); let q = 132; for (; q > 40; q -= 6) { const x = P[0] + d[0] * q * c, y = P[1] + d[1] * q * c; if (x > 24 && x < 296 && y > 24 && y < 282) break; } return `<text x="${(P[0] + d[0] * q * c - d[1] * 15).toFixed(1)}" y="${(P[1] + d[1] * q * c + d[0] * 15 + 5).toFixed(1)}" text-anchor="middle" font-size="17" font-weight="700" fill="${k}">${s}</text>`; };
const carre9 = (P, a) => { const u = dirE(a), v = dirE(a - 90), q = (i, j) => `${(P[0] + (u[0] * i + v[0] * j) * 13).toFixed(1)} ${(P[1] + (u[1] * i + v[1] * j) * 13).toFixed(1)}`; return `<path d="M${q(1, 0)}L${q(1, 1)}L${q(0, 1)}" fill="none" stroke="#D23A1E" stroke-width="2.5"/>`; };
JV2.equerre = () => { const n = J.n, [ax, ay] = J.A, F = J.fini, N = n === 3 ? '(f)' : '(e)';
  const cons = n < 3 ? `Trace la droite (e) <b>perpendiculaire</b> à (d) qui passe par A.` : J.et === 1 ? `Trace (f) <b>parallèle</b> à (d) qui passe par A. D’abord, une perpendiculaire à (d) qui passe par A.` : `Maintenant, une perpendiculaire au <b>trait bleu</b> qui passe par A : elle sera parallèle à (d).`;
  return nivJeu() + `<p class="q long">${cons}</p><svg class="eq9" viewBox="0 0 320 300" role="img" aria-label="Une droite d, un point A et une équerre à déplacer"><rect width="320" height="300" rx="16" fill="#fff"/>${droiteE(J.H, J.th, '#1A1D47')}${nomE(J.H, J.th, '(d)', '#1A1D47', J.H[0] > 160 ? -1 : 1)}${J.L.map(l => droiteE(l.P, l.a, l.c, l.w)).join('')}${J.essai ? droiteE(J.essai.P, J.essai.a, '#D23A1E', 2.5, '8 7') : ''}${F ? carre9(J.H, J.off && (mod9(Math.atan2(J.A[1] - J.H[1], J.A[0] - J.H[0]) / DEG - J.th, 360) > 0) ? J.th + 180 : J.th) + (n === 3 ? carre9(J.A, J.th) : '') + nomE(n === 3 ? J.A : J.H, n === 3 ? J.th : J.th + 90, N, '#0A7A4B', n === 3 ? (J.A[0] > 160 ? -1 : 1) : 1) : ''}<path d="M${ax - 7} ${ay - 7}L${ax + 7} ${ay + 7}M${ax - 7} ${ay + 7}L${ax + 7} ${ay - 7}" stroke="#D23A1E" stroke-width="3.5"/><text x="${ax + 14}" y="${ay - 10}" font-size="18" font-weight="700" fill="#D23A1E">A</text>
    ${F ? '' : `<g id="eqg" transform="translate(${J.e.x} ${J.e.y}) rotate(${J.e.a})"><path data-eq="g" d="M0 0H${EQ1}L0 ${-EQ2}zM24 -20V${-EQ2 + 50}L${EQ1 - 62} -20z" fill="#3A86E8" fill-opacity=".38" fill-rule="evenodd" stroke="#1F57A8" stroke-width="2.5" stroke-linejoin="round"/><path data-eq="g" d="M0 0H${EQ1}L0 ${-EQ2}z" fill="transparent"/><path d="M0 -13H13V0" fill="none" stroke="#1F57A8" stroke-width="2"/>${n > 1 ? `<g data-eq="r"><circle cx="104" cy="-17" r="26" fill="transparent"/><circle cx="104" cy="-17" r="13" fill="#FFE14D" stroke="#1A1D47" stroke-width="2"/><path d="M98 -17a6 6 0 1 1 2.5 5M98 -10v-4h4" fill="none" stroke="#1A1D47" stroke-width="2" stroke-linecap="round"/></g>` : ''}</g>`}</svg>${dit()}` +
    (F ? finJeu(n === 3 ? 'Parallèles !' : 'Perpendiculaires !', `${n === 3 ? 'Deux droites perpendiculaires à une même droite sont parallèles.' : 'Un côté de l’équerre sur (d), l’autre sur A : l’angle est droit.'} ${erreurs(J.err)}`) : `<p class="info">${n === 1 ? 'Fais glisser l’équerre avec le doigt.' : 'Déplace l’équerre avec le doigt. Tourne-la avec le rond jaune.'}</p>${n > 1 ? '<div class="sg9"><button class="btn gris" data-a="eqt" data-n="-5" aria-label="Tourner un peu à gauche">↺</button><button class="btn gris" data-a="eqt" data-n="90">Quart de tour</button><button class="btn gris" data-a="eqt" data-n="5" aria-label="Tourner un peu à droite">↻</button></div>' : ''}<button class="btn" data-a="eqv">Tracer la droite</button>`); };
/* Petit aimant : aide le doigt quand l'équerre est presque bien posée. */
function aimante() { const { th, H } = cibleE(), e = J.e, r = mod9(e.a - th, 90); if (Math.abs(r) < 5) e.a -= r; const u = dirE(th), w = [e.x - H[0], e.y - H[1]], t = w[0] * u[0] + w[1] * u[1], k = w[0] * -u[1] + w[1] * u[0]; if (Math.abs(k) < 9) { const s = Math.abs(t) < 8 ? 0 : t; e.x = H[0] + u[0] * s; e.y = H[1] + u[1] * s; } }
const poseE = () => $('#eqg')?.setAttribute('transform', `translate(${J.e.x.toFixed(1)} ${J.e.y.toFixed(1)}) rotate(${J.e.a.toFixed(1)})`);
Object.assign(A2, {
  eqt(d) { J.e.a += +d.n; if (+d.n === 90) aimante(); J.essai = null; J.msg = ''; dessine(); },
  eqv() { const { th, H } = cibleE(), e = J.e, u = dirE(th), w = [e.x - H[0], e.y - H[1]], t = w[0] * u[0] + w[1] * u[1], k = w[0] * -u[1] + w[1] * u[0], nom = J.et === 1 ? '(d)' : 'le trait bleu', r = Math.abs(mod9(e.a - th, 90)), deb = Math.abs(mod9(e.a - th, 180)) < 45, c2 = deb ? e.a - 90 : e.a; J.essai = null;
    /* l'autre côté doit aller vers A (sauf si A est sur la droite) */
    const V9 = [J.A[0] - H[0], J.A[1] - H[1]], dA = Math.hypot(...V9), d2 = dirE(c2), vers = dA < 2 || V9[0] * d2[0] + V9[1] * d2[1] > 0;
    if (r > 2.5 || Math.abs(k) > 5) { J.err++; J.msg = r > 2.5 ? `Pose d’abord un côté de l’angle droit bien le long de ${nom === '(d)' ? 'la droite (d)' : nom}.` : `Le coin de l’équerre doit toucher ${nom === '(d)' ? 'la droite (d)' : nom}.`; J.essai = { P: [e.x, e.y], a: c2 }; }
    else if (Math.abs(t) > 5) { J.err++; J.msg = `C’est bien un angle droit, mais le trait ne passe pas par A. Fais glisser l’équerre le long de ${nom === '(d)' ? '(d)' : nom}.`; J.essai = { P: [e.x, e.y], a: c2 }; }
    else if (!vers) { J.err++; J.msg = 'L’équerre est du mauvais côté de la droite. Fais un quart de tour.'; }
    else { J.msg = ''; if (J.n === 3 && J.et === 1) { J.L.push({ P: H, a: th + 90, c: '#3A86E8', w: 2.5 }); J.et = 2; J.e = { a: J.th + 35, x: pris([60, 130]), y: J.A[1] > 150 ? 100 : 215 }; } else { J.L.push({ P: H, a: th + 90, c: '#0A7A4B', w: 4 }); gagne(); } }
    dessine(); }
});
let eqd = null;
addEventListener('pointerdown', e => { const t = e.target.closest?.('[data-eq]'); if (!t || J?.g !== 'equerre' || J.fini) return; const s = t.closest('svg'), m = s.getScreenCTM().inverse(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); eqd = { m, r: t.dataset.eq === 'r', dx: J.e.x - p.x, dy: J.e.y - p.y, a0: Math.atan2(p.y - J.e.y, p.x - J.e.x) / DEG - J.e.a, id: e.pointerId }; e.preventDefault(); });
addEventListener('pointermove', e => { if (!eqd || e.pointerId !== eqd.id || J?.g !== 'equerre') return; const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(eqd.m); if (eqd.r) J.e.a = Math.atan2(p.y - J.e.y, p.x - J.e.x) / DEG - eqd.a0; else { let x = Math.min(308, Math.max(12, p.x + eqd.dx)), y = Math.min(288, Math.max(12, p.y + eqd.dy)); if (J.n === 1) { const u = dirE(J.th), t = (x - J.H[0]) * u[0] + (y - J.H[1]) * u[1]; x = J.H[0] + u[0] * t; y = J.H[1] + u[1] * t; } J.e.x = x; J.e.y = y; } poseE(); });
for (const k of ['pointerup', 'pointercancel']) addEventListener(k, () => { if (!eqd) return; eqd = null; if (J?.g !== 'equerre' || J.fini) return; aimante(); if (J.msg || J.essai) { J.msg = ''; J.essai = null; dessine(); } else poseE(); });

/* ---------- COD ou COI ? « verbe|groupe|suite|type|question » ---------- */
const TRI9 = `Léo ouvre|la fenêtre|.|COD|Léo ouvre quoi ?
Nina téléphone|à sa grand-mère|.|COI|Nina téléphone à qui ?
Le chien poursuit|le facteur|.|COD|Le chien poursuit qui ?
Nous rêvons|de la mer|.|COI|Nous rêvons de quoi ?
Tu ranges|tes crayons| dans la trousse.|COD|Tu ranges quoi ?
Le ballon appartient|à Hugo|.|COI|Le ballon appartient à qui ?
Les élèves écoutent|la maîtresse|.|COD|Les élèves écoutent qui ?
Mamie s’occupe|de son jardin|.|COI|Mamie s’occupe de quoi ?
Vous attendez|le bus|.|COD|Vous attendez quoi ?
Ce gâteau plaît|aux enfants|.|COI|Ce gâteau plaît à qui ? Aux = à + les.
Zoé mange|des cerises|.|COD|Zoé mange quoi ? « Des » est ici un déterminant.
Il joue|aux échecs|.|COI|Il joue à quoi ? Aux = à + les.
Papa prépare|la soupe|.|COD|Papa prépare quoi ?
Elle se souvient|de son premier vélo|.|COI|Elle se souvient de quoi ?
Je|les| connais bien.|COD|Je connais qui ? « Les » remplace des personnes connues.
Tom|lui| parle doucement.|COI|Tom parle à qui ? « Lui » veut dire : à lui, à elle.
Nous|la| visitons demain.|COD|Nous visitons quoi ? « La » remplace par exemple la tour.
Le maître|leur| répond.|COI|Le maître répond à qui ? « Leur » veut dire : à eux, à elles.`.split('\n').map(l => l.split('|'));
/* Trouver : groupes séparés par « / », le bon est entre crochets. */
const TRO9 = `COD|Chaque matin, / Sami / boit / [un chocolat chaud] / avec sa sœur.|Sami boit quoi ? Un chocolat chaud.
COI|Mila / offre / un livre / [à son frère] / ce soir.|Mila offre un livre à qui ? À son frère.
COD|Mila / offre / [un livre] / à son frère / ce soir.|Mila offre quoi ? Un livre.
COI|Hier, / les joueurs / ont parlé / [de la finale] / pendant une heure.|Ils ont parlé de quoi ? De la finale.
COD|Dans la cour, / le directeur / accueille / [les nouveaux élèves].|Le directeur accueille qui ? Les nouveaux élèves.
COI|Ma tante / ressemble / beaucoup / [à une actrice].|Ma tante ressemble à qui ? À une actrice.
COD|Le soir, / Inès / arrose / [les tomates] / du potager.|Inès arrose quoi ? Les tomates.
COI|Après l’école, / Adam / participe / [à un atelier de théâtre].|Adam participe à quoi ? À un atelier de théâtre.
COD|La factrice / dépose / [une lettre] / chez nous / tous les lundis.|La factrice dépose quoi ? Une lettre.
COI|Pendant le voyage, / nous / pensions / [à nos amis].|Nous pensions à qui ? À nos amis.`.split('\n').map(l => l.split('|'));
/* Compléter : début, type voulu, bonne réponse, deux autres, explication. */
const CPL9 = `Tu penses…|COI|à tes vacances|tes vacances|demain matin|Penser à quelque chose : il faut la préposition « à ».
Ils regardent…|COD|un film drôle|à un film drôle|très souvent|On regarde quelque chose, sans préposition.
Je me sers…|COI|de ma règle|ma règle|tout de suite|Se servir de : il faut la préposition « de ».
Elle cherche…|COD|ses lunettes|à ses lunettes|dans la nuit|On cherche quelque chose, sans préposition.
Nous obéissons…|COI|à nos parents|nos parents|sans attendre|Obéir à quelqu’un : préposition « à ».
Vous lisez…|COD|une bande dessinée|à une bande dessinée|chaque dimanche|On lit quelque chose, sans préposition.
Le chat s’approche…|COI|de la souris|la souris|lentement|S’approcher de : préposition « de ».
Lucas aide…|COD|son voisin|à son voisin|le mercredi|On aide quelqu’un, sans préposition.
Ils discutent…|COI|de leur projet|leur projet|à midi|Discuter de : préposition « de ».
Tu as perdu…|COD|ta clé|à ta clé|hier soir|On perd quelque chose, sans préposition.`.split('\n').map(l => l.split('|'));
JN.compl = n => ({ cl: 'fr', ...serieJ(n === 1 ? (() => { const D = mel(TRI9.filter(x => x[3] === 'COD')), I = mel(TRI9.filter(x => x[3] === 'COI')); return mel([...D.slice(0, 5), ...I.slice(0, 5)]); })() : n === 2 ? mel(TRO9).slice(0, 8) : mel(CPL9).slice(0, 8).map(q => ({ q, o: mel(q.slice(2, 5)) }))) });
JV2.compl = () => { if (J.fini) return nivJeu() + bilanJ(); const q = J.Q[J.i]; let o = nivJeu() + teteJ();
  if (J.n === 1) return o + `<p class="phr9">${h(q[0])} <b>${h(q[1])}</b>${h(q[2])}</p><p class="q long">Les mots soulignés sont…</p>` + (J.rep ? suiteJ() : '<div class="sg9 deux"><button class="btn gris" data-a="ctri" data-o="COD">COD</button><button class="btn gris" data-a="ctri" data-o="COI">COI</button></div><p class="info">Pose la question après le verbe. « Quoi ? » ou « qui ? » : COD. « À qui ? », « de quoi ? » : COI.</p>');
  if (J.n === 2) return o + `<p class="q long">Touche le <b>${q[0]}</b>.</p><div class="grp9">${q[1].split(' / ').map((g, i) => { const bon = g.includes('['), t = h(g.replace(/[[\]]/g, '')); return `<button data-a="ctro" data-i="${i}" class="${J.rep ? (bon ? 'ok' : J.sel9 === i ? 'ko' : '') : ''}" ${J.rep ? 'disabled' : ''}>${t}</button>`; }).join('')}</div>` + (J.rep ? suiteJ() : '');
  return o + `<p class="phr9">${h(q.q[0])}</p><p class="q long">Complète avec un <b>${q.q[1]}</b>.</p>` + (J.rep ? suiteJ() : `<div class="opts">${q.o.map((x, i) => `<button class="opt" data-a="ccpl" data-i="${i}">${h(x)}</button>`).join('')}</div>`); };
Object.assign(A2, {
  ctri(d) { const q = J.Q[J.i]; noteJ(d.o === q[3], `${h(q[4])} C’est un ${q[3]}.`); dessine(); },
  ctro(d) { if (J.rep) return; const q = J.Q[J.i]; J.sel9 = +d.i; noteJ(q[1].split(' / ')[d.i].includes('['), h(q[2])); dessine(); },
  ccpl(d) { const { q, o } = J.Q[J.i]; noteJ(o[d.i] === q[2], `${h(q[0].replace('…', ''))} <b>${h(q[2])}</b>. ${h(q[5])}`); dessine(); }
});

/* ---------- Le réseau ferré. Contour : Natural Earth (domaine public). Carte simplifiée. ---------- */
const FRANCE = 'M268 115L263 120L260 120L259 118L255 119L254 121L256 123L249 132L245 134L244 140L239 144L237 149L237 154L235 156L236 158L240 157L241 155L240 153L244 150L251 150L251 157L256 165L252 168L252 170L259 180L257 185L253 188L249 188L248 190L250 194L256 197L256 200L253 206L254 211L262 217L269 216L269 219L266 225L266 228L259 231L250 240L247 245L238 249L232 248L229 246L223 244L222 241L217 240L216 238L209 240L199 237L196 233L193 234L180 245L176 253L176 263L179 268L172 267L168 269L167 270L158 268L155 270L148 266L148 263L144 261L143 263L141 260L129 256L127 256L126 260L118 259L113 260L107 256L102 257L98 253L90 250L87 248L85 250L84 249L85 244L78 241L77 239L80 238L83 234L88 205L92 201L90 199L88 202L92 176L97 181L100 189L102 192L101 189L98 178L89 171L89 169L93 170L90 153L85 152L77 147L72 138L71 135L73 132L69 128L72 125L78 126L73 124L66 125L63 124L62 122L64 119L62 117L57 118L58 115L57 114L51 115L49 112L44 112L34 108L26 109L24 104L19 102L26 98L21 95L27 94L24 93L18 93L17 90L18 87L22 85L31 82L38 82L43 79L48 79L53 80L59 87L64 84L71 84L73 86L75 83L77 85L86 84L82 80L81 68L77 59L76 54L88 54L89 59L90 62L110 65L122 61L116 59L117 53L126 48L139 44L146 37L146 23L148 18L152 15L165 12L166 19L170 22L171 23L177 21L180 29L187 30L188 35L194 34L198 37L198 45L206 45L211 40L212 40L211 46L212 51L221 54L225 59L231 58L236 61L240 59L246 62L250 69L254 68L256 69L256 71L265 69L268 72L279 75L279 77L273 85L268 99L266 113L268 115zM306 257L308 276L305 283L304 290L300 298L292 292L294 289L291 287L291 283L289 282L290 278L288 276L288 274L290 272L288 270L293 262L297 261L299 259L303 259L304 250L306 251L306 257z';
const GARES = { Lille: [176, 26], Paris: [161, 78], 'Le Havre': [116, 59], Brest: [22, 92], Rennes: [79, 100], 'Le Mans': [118, 103], Nantes: [82, 126], Tours: [128, 121], Bordeaux: [102, 197], Toulouse: [143, 233], Montpellier: [192, 233], Marseille: [223, 242], Nice: [261, 230], Lyon: [212, 169], 'Clermont-Ferrand': [176, 169], Dijon: [216, 123], Mulhouse: [263, 111], Strasbourg: [271, 86] };
/* 1 : ligne à grande vitesse ; 0 : autre ligne */
const RAILS = [['Paris', 'Lille', 1], ['Paris', 'Le Mans', 1], ['Le Mans', 'Rennes', 1], ['Paris', 'Tours', 1], ['Tours', 'Bordeaux', 1], ['Paris', 'Strasbourg', 1], ['Paris', 'Lyon', 1], ['Lyon', 'Marseille', 1], ['Lyon', 'Montpellier', 1], ['Dijon', 'Mulhouse', 1], ['Paris', 'Dijon', 0], ['Le Mans', 'Nantes', 0], ['Rennes', 'Brest', 0], ['Bordeaux', 'Toulouse', 0], ['Toulouse', 'Montpellier', 0], ['Montpellier', 'Marseille', 0], ['Marseille', 'Nice', 0], ['Lyon', 'Dijon', 0], ['Mulhouse', 'Strasbourg', 0], ['Paris', 'Le Havre', 0], ['Paris', 'Clermont-Ferrand', 0], ['Clermont-Ferrand', 'Lyon', 0], ['Le Mans', 'Tours', 0]];
const voisins = v => RAILS.flatMap(([a, b]) => a === v ? [b] : b === v ? [a] : []);
function chemin(a, b) { const P = { [a]: null }, F = [a]; while (F.length) { const x = F.shift(); if (x === b) { const L = []; for (let y = b; y; y = P[y]) L.unshift(y); return L; } for (const y of voisins(x)) if (!(y in P)) { P[y] = x; F.push(y); } } return []; }
const railsSvg = (T = []) => RAILS.map(([a, b, v]) => { const fait = T?.some((x, i) => i && ((T[i - 1] === a && x === b) || (T[i - 1] === b && x === a))), [x, y] = GARES[a], [z, w] = GARES[b]; return `<path d="M${x} ${y}L${z} ${w}" stroke="${fait ? '#D23A1E' : v ? '#2F50F0' : '#7C83A8'}" stroke-width="${fait ? 6 : v ? 3.5 : 2}" ${v || fait ? '' : 'stroke-dasharray="5 4"'} stroke-linecap="round"/>`; }).join('');
const ECART = { Lille: [9, 2, 'start'], Paris: [-9, -4, 'end'], 'Le Havre': [-4, -9, 'middle'], Brest: [-2, 18, 'start'], Rennes: [-2, -9, 'middle'], 'Le Mans': [4, -8, 'start'], Nantes: [-8, 12, 'end'], Tours: [8, 12, 'start'], Bordeaux: [-9, 4, 'end'], Toulouse: [0, 20, 'middle'], Montpellier: [-4, -9, 'middle'], Marseille: [-2, 19, 'middle'], Nice: [4, -10, 'middle'], Lyon: [10, 2, 'start'], 'Clermont-Ferrand': [-9, 4, 'end'], Dijon: [-8, 13, 'end'], Mulhouse: [6, 16, 'middle'], Strasbourg: [0, -10, 'middle'] };
const nomG = v => { const [x, y] = GARES[v], [a, b, k] = ECART[v]; return `<text x="${x + a}" y="${y + b}" text-anchor="${k}" font-size="12.5" font-weight="700" fill="#1A1D47" stroke="#fff" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round">${v === 'Clermont-Ferrand' ? 'Clermont-Fd' : v}</text>`; };
const carteF = (noms, T, act) => `<svg class="rail9" viewBox="-6 2 322 304" role="group" aria-label="Carte simplifiée du réseau ferré"><path d="${FRANCE}" fill="#E4F3DF" stroke="#6B9A78" stroke-width="1.5" stroke-linejoin="round"/>${railsSvg(T)}${Object.entries(GARES).map(([v, [x, y]]) => `<circle cx="${x}" cy="${y}" r="${T?.at(-1) === v ? 7.5 : 5.5}" fill="${T?.includes(v) ? '#D23A1E' : J?.ok9?.includes(v) ? '#0A7A4B' : '#fff'}" stroke="#1A1D47" stroke-width="2"/>`).join('')}${Object.keys(GARES).filter(noms).map(nomG).join('')}${act ? Object.entries(GARES).map(([v, [x, y]], i) => `<circle cx="${x}" cy="${y}" r="${['Le Mans', 'Tours', 'Nantes', 'Rennes', 'Mulhouse', 'Strasbourg'].includes(v) ? 12.5 : 16}" fill="transparent" data-a="gare" data-w="${v}" role="button" tabindex="0" aria-label="${noms(v) ? v : 'Gare ' + (i + 1)}"/>`).join('') : ''}</svg>`;
JN.rail = (n, p) => { if (n === 1) return { cl: 'ge', L: mel(Object.keys(GARES)).slice(0, 8), i: 0, ok9: [], f: 0 }; let a, b, c; do { a = pris(Object.keys(GARES)); b = pris(Object.keys(GARES)); c = chemin(a, b); } while (c.length < 3 || c.length > 5 || (p?.but === b)); return { cl: 'ge', dep: a, but: b, T: [a], min: c.length - 1 }; };
const legR = '<p class="leg9"><span class="r1">Grande vitesse</span><span class="r2">Autre ligne</span></p>';
JV2.rail = () => { const n = J.n, F = J.fini;
  if (n === 1) return nivJeu() + (F ? '' : `<p class="q long">Où est <b>${J.L[J.i]}</b> ?</p>`) + carteF(v => F || J.ok9.includes(v), null, !F) + dit() + (F ? finJeu('Carte complète !', erreurs(J.err)) : `<p class="info">Ville ${J.i + 1} sur ${J.L.length}. Carte simplifiée.</p>`);
  const k = J.T.length - 1; return nivJeu() + (F ? '' : `<p class="q long">Départ : <b>${J.dep}</b>.<br>Arrivée : <b>${J.but}</b>.</p>`) + carteF(v => F || n === 2 || J.T.includes(v) || v === J.dep, J.T, !F) + legR + dit() + (F ? finJeu('Bien arrivé !', `${J.T.join(' → ')}. ${k > J.min ? `On peut faire plus court : ${chemin(J.dep, J.but).join(' → ')}.` : 'C’est le trajet avec le moins d’étapes.'}`) : `<p class="info">${k ? J.T.join(' → ') : 'Touche la gare suivante sur la ligne.'}</p>${k ? '<button class="btn gris" data-a="rarr">Revenir d’une gare</button>' : ''}`); };
Object.assign(A2, {
  gare(d) { const v = d.w; if (J.fini) return; if (J.n === 1) { const but = J.L[J.i]; if (J.ok9.includes(v)) return; if (v === but) { J.ok9.push(v); J.i++; J.f = 0; J.msg = ''; if (J.i >= J.L.length) gagne(); } else { J.err++; J.f++; const [x, y] = GARES[but], [a, b] = GARES[v], di = Math.abs(y - b) > Math.abs(x - a) ? (y < b ? 'plus au nord' : 'plus au sud') : x < a ? 'plus à l’ouest' : 'plus à l’est'; J.msg = `Ici, c’est ${v}. ${but} est ${di}.`; } return dessine(); }
    const ici = J.T.at(-1); if (v === ici) return; if (!voisins(ici).includes(v)) { J.err++; J.msg = J.n === 2 ? `Pas de ligne directe entre ${ici} et ${v} sur cette carte.` : `Pas de ligne directe entre ${ici} et cette gare sur la carte.`; } else { J.T.push(v); J.msg = ''; if (v === J.but) gagne(); else if (J.T.length > 12) J.msg = 'Long voyage ! Reviens en arrière et cherche plus court.'; } dessine(); },
  rarr() { if (J.T.length > 1) J.T.pop(); J.msg = ''; dessine(); }
});
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset?.a === 'gare') { e.preventDefault(); A.gare(e.target.dataset); } });
/* Le même réseau, en schéma pour la fiche et le jeu « Légendes ». */
SCHEMAS.push({ ch: 'g-rail', t: 'Les grandes lignes du TGV', h: 306, d: `<rect width="320" height="306" rx="3" fill="#EAF4FF"/><path d="${FRANCE}" fill="#fff" stroke="#6B9A78" stroke-width="1.5"/>${RAILS.filter(r => r[2]).map(([a, b]) => `<path d="M${GARES[a].join(' ')}L${GARES[b].join(' ')}" stroke="#2F50F0" stroke-width="4" stroke-linecap="round"/>`).join('')}`, p: [[...GARES.Paris, 'Paris', 'Presque toutes les lignes rapides partent de la capitale.'], [...GARES.Lyon, 'Lyon', 'Première ville reliée à Paris par le TGV, en 1981.'], [...GARES.Marseille, 'Marseille', 'La ligne rapide y arrive depuis 2001.'], [...GARES.Bordeaux, 'Bordeaux', 'À environ 2 heures de Paris depuis 2017.'], [...GARES.Rennes, 'Rennes', 'La ligne rapide y arrive depuis 2017.'], [...GARES.Lille, 'Lille', 'Un carrefour vers Londres et Bruxelles.'], [...GARES.Strasbourg, 'Strasbourg', 'Près de l’Allemagne, au bout de la ligne Est.']], x: ['Nice', 'Brest'] });
