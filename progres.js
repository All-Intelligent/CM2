/* Mes progrès : radar par matière et vue d'ensemble, comme dans l'appli du brevet. Et le balayage entre les onglets. */
/* Axes : clé → [nom court, sources]. Une source est un chapitre, un thème de calcul (t:…) ou les mots (en, di). */
const AXES = {
  ma: { nb: ['Nombres', ['m-entiers', 'm-multiples', 'm-algebre', 't:multiples', 't:suites']], fd: ['Fractions, décimaux', ['m-fractions', 'm-decimaux', 't:fractions', 't:decimaux']], ca: ['Calcul', ['m-operations', 't:tables', 't:mental']], pb: ['Problèmes', ['m-proportion', 't:problemes', 't:proportion']], gr: ['Mesures', ['m-mesures', 'm-durees', 't:mesures', 't:durees']], ge: ['Géométrie', ['m-angles', 'm-figures', 'm-symetrie', 'm-solides', 't:figures']], dn: ['Données', ['m-donnees', 'm-probas']] },
  fr: { cj: ['Conjugaison', ['f-present', 'f-passe-simple', 'f-composes', 't:conj']], mo: ['Les mots', ['f-classes', 'f-gn', 'f-vocab']], ac: ['Les accords', ['f-accords', 'f-participe', 't:pluriel']], ho: ['Homophones', ['f-homophones']], di: ['Dictée', ['di']], ph: ['La phrase', ['f-phrase', 'f-fonctions', 'f-complements']] },
  hi: { so: ['Roi-Soleil', ['h-soleil']], re: ['République', ['h-republique', 'h-regimes', 'h-3rep']], ec: ['École', ['h-ecole']], de: ['Démocratie', ['h-democratie']], id: ['Industrie', ['h-industriel']], gu: ['Les deux guerres', ['h-guerre1', 'h-guerre2']], eu: ['Europe', ['h-europe']] },
  ge: { dp: ['Se déplacer', ['g-deplacer']], vi: ['Les villes', ['g-villes']], ra: ['Réseau ferré', ['g-rail']], du: ['Écologie', ['g-durable']], it: ['Internet', ['g-internet']], ha: ['Habiter', ['g-habiter']] },
  sc: { ma: ['La matière', ['s-matiere', 's-melanges']], en: ['Énergie, signaux', ['s-mouvement', 's-energie', 's-lumiere', 's-electricite', 's-signal']], vi: ['Le vivant', ['s-classer', 's-cycle', 's-ecosysteme']], co: ['Corps, aliments', ['s-digestion', 's-aliments']], ob: ['Objets, robots', ['s-objets', 's-robots']], te: ['Terre, espace', ['s-espace', 's-meteo', 's-volcans']], ev: ['Écologie', ['s-environnement']] },
  em: { ci: ['Citoyens', ['e-citoyen']], li: ['Libertés', ['e-libertes']], re: ['Respect', ['e-respect']], la: ['Laïcité', ['e-laicite']] },
  an: { mo: ['Mes mots', ['en']], so: ['Parler de soi', ['a-moi']], qu: ['Questions', ['a-questions']], li: ['Se repérer', ['a-lieu']], tp: ['Dates, météo', ['a-temps']], cu: ['Culture', ['a-culture']] }
};
const matSrc = s => s === 'en' ? 'an' : s === 'di' ? 'fr' : s.startsWith('t:') ? (Object.hasOwn(THEMES_FR, s.slice(2)) ? 'fr' : 'ma') : s.startsWith('p:') ? s.slice(2) : CH[s]?.mat;
/* Réponses d'avant cette version : on part de l'état connu de chaque question ou mot. */
const ancien = src => { const pre = src === 'en' || src === 'di' ? src + ':' : CH[src] ? 'q:' + src + ':' : null; return pre ? Object.entries(S.prog).filter(([k, v]) => k.startsWith(pre) && v.n).map(([, v]) => +(v.b > 0)).slice(0, 12) : []; };
/* S.rad[source] = {n total, f 5 premières réponses, l 12 dernières} ; S.rj[matière][jour] = [justes, total]. À appeler avant de changer S.prog. */
function trace9(src, ok) {
  if (CH[src]?.perso) src = 'p:' + CH[src].mat; const m = matSrc(src); if (!m || !AXES[m]) return; let r = (S.rad ||= {})[src]; if (!r) { const a = ancien(src); r = S.rad[src] = { n: a.length, f: a.slice(0, 5), l: a }; }
  r.n++; if (r.f.length < 5) r.f.push(+!!ok); r.l = [...r.l, +!!ok].slice(-12);
  const J9 = (S.rj ||= {})[m] ||= {}, t = J9[jour()] ||= [0, 0]; t[0] += +!!ok; t[1]++; const K = Object.keys(J9).sort(); while (K.length > 60) delete J9[K.shift()];
}
const moy9 = a => a.reduce((x, y) => x + y, 0) / a.length;
function bilan9(srcs) { /* {n, now, dep} ; il faut trois réponses pour placer un axe */
  const l = [], f = []; let n = 0; for (const s of srcs) { if (CH[s] && !vuCh(s)) continue; const r = S.rad?.[s]; if (r) { l.push(...r.l); f.push(...r.f); n += r.n; } else { const a = ancien(s); l.push(...a); n += a.length; } }
  return { n, now: l.length >= 3 ? moy9(l) : null, dep: f.length >= 3 && n > f.length ? moy9(f) : null };
}
const srcDe = m => [...Object.values(AXES[m]).flatMap(a => a[1]), 'p:' + m];
const axesDe = m => m === 'tout' ? Object.fromEntries(Object.entries(MAT).map(([k, t]) => [k, [t, srcDe(k)]])) : AXES[m];
function radar(m) {
  const A9 = axesDe(m), ks = Object.keys(A9), n = ks.length, R = 92, cx = 170, cy = 130, D = ks.map(k => bilan9(A9[k][1])), pt = (i, r) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }, r9 = v => R * (.06 + .94 * v);
  const poly = (f, c) => { const p = ks.map((_, i) => f(i) == null ? null : pt(i, f(i)).map(v => v.toFixed(1)).join(' ')).filter(Boolean); return p.length > 1 ? `<path class="${c}" d="M${p.join('L')}z"/>` : ''; };
  const lab = ks.map((k, i) => { const [x, y] = pt(i, R + 16), a = Math.abs(x - cx) < 8 ? 'middle' : x > cx ? 'start' : 'end', t = A9[k][0], c = t.match(/^(.*?,?) (\S+)$/); return `<text x="${x.toFixed(1)}" y="${(y + (y < cy - 80 ? -2 : y > cy + 80 ? 10 : 4)).toFixed(1)}" text-anchor="${a}">${a !== 'middle' && t.length > 9 && c ? `${h(c[1])}<tspan x="${x.toFixed(1)}" dy="17">${h(c[2])}</tspan>` : h(t)}</text>`; }).join('');
  return `<svg class="radar" viewBox="-22 0 384 262" role="img" aria-label="Radar. ${ks.map((k, i) => A9[k][0] + ' : ' + (D[i].now == null ? 'pas assez de réponses' : Math.round(D[i].now * 100) + ' %')).join(' ; ')}">${[1 / 3, 2 / 3, 1].map(f => poly(() => r9(f), 'gr')).join('')}${ks.map((_, i) => { const [x, y] = pt(i, R); return `<path class="gr" d="M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}"/>`; }).join('')}${poly(i => D[i].dep == null ? null : r9(D[i].dep), 'dep')}${poly(i => D[i].now == null ? null : r9(D[i].now), 'now')}${ks.map((_, i) => { if (D[i].now == null) return ''; const [x, y] = pt(i, r9(D[i].now)); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5"/>`; }).join('')}${lab}</svg>`;
}
/* Réussite jour après jour : moyenne sur les dernières réponses, pour éviter les à-coups. */
function jours9(m) { const T9 = {}; for (const k of m === 'tout' ? Object.keys(MAT) : [m]) for (const [d, [a, b]] of Object.entries(S.rj?.[k] || {})) { const t = T9[d] ||= [0, 0]; t[0] += a; t[1] += b; } let a = 0, b = 0; return Object.keys(T9).sort().map(d => { const [x, y] = T9[d]; if (b > 20) { a *= 20 / b; b = 20; } a += x; b += y; return { d, v: a / b * 100, n: y }; }).slice(-20); }
function courbe9(P9) {
  const W = 340, H = 170, g = 34, X = i => g + (P9.length > 1 ? i / (P9.length - 1) : 0) * (W - g - 46), Y = v => 14 + (1 - v / 100) * (H - 42), D9 = d => dateDe(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }), z = P9.at(-1);
  return `<svg class="courbe" viewBox="0 0 ${W} ${H}" role="img" aria-label="Réussite : ${Math.round(P9[0].v)} % le ${D9(P9[0].d)}, ${Math.round(z.v)} % le ${D9(z.d)}">${[0, 50, 100].map(v => `<path class="gr" d="M${g} ${Y(v)}H${W - 44}"/><text x="${g - 6}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join('')}<path class="but" d="M${g} ${Y(80)}H${W - 44}"/><path class="li" d="M${P9.map((p, i) => X(i).toFixed(1) + ' ' + Y(p.v).toFixed(1)).join('L')}"/><circle cx="${X(P9.length - 1)}" cy="${Y(z.v)}" r="5"/><text class="val" x="${X(P9.length - 1) + 9}" y="${Y(z.v) + 5}">${Math.round(z.v)} %</text><text x="${g}" y="${H - 6}">${D9(P9[0].d)}</text><text x="${W - 44}" y="${H - 6}" text-anchor="end">${D9(z.d)}</text></svg>`;
}
const palier9 = v => v == null ? 'À découvrir' : v >= .8 ? 'Solide' : v >= .5 ? 'En progrès' : 'À renforcer';
V.progres = (m = '') => {
  if (!AXES[m]) m = 'tout'; const A9 = axesDe(m), ks = Object.keys(A9), D = ks.map(k => ({ k, t: A9[k][0], ...bilan9(A9[k][1]) })), ok = D.filter(d => d.now != null).sort((a, b) => b.now - a.now), n = D.reduce((s, d) => s + d.n, 0), fort = ok[0], faible = ok.length > 1 && ok.at(-1).now < ok[0].now ? ok.at(-1) : null, pr = ok.filter(d => d.dep != null && d.now - d.dep >= .1).sort((a, b) => (b.now - b.dep) - (a.now - a.dep))[0], P9 = jours9(m), c = m === 'tout' ? 'co' : m;
  return hero(c, 'Mes progrès', n ? `${n} réponse${n > 1 ? 's' : ''}${m === 'tout' ? '' : ' en ' + (m === 'em' ? 'EMC' : MAT[m].toLowerCase())}` : 'Le radar se remplit avec tes réponses.', 'diplome') + `<main class="${c}"><div class="onglets">${[['tout', 'Tout'], ...Object.entries(MAT)].map(([k, t]) => `<button class="${k === 'tout' ? 'co' : k}" data-v="progres" data-x="${k}" ${k === m ? 'aria-current="true"' : ''}>${t}</button>`).join('')}</div>
    <section class="card rad ${c}">${radar(m)}<p class="leg9"><span class="l1">Aujourd’hui</span><span class="l2">Au départ</span></p>${ok.length < ks.length ? '<p class="info">Un point apparaît à partir de 3 réponses. Les jeux ne comptent pas.</p>' : ''}</section>
    ${ok.length ? `<div class="g2">${`<section class="card"><p class="info">Ta force</p><b>${fort.t}</b><p>${Math.round(fort.now * 100)} %</p></section>`}${faible ? `<section class="card"><p class="info">À renforcer</p><b>${faible.t}</b><p>${Math.round(faible.now * 100)} %</p></section>` : ''}</div>${pr ? `<section class="ret"><b class="v">Ton plus beau progrès</b><span>${pr.t} : de ${Math.round(pr.dep * 100)} % à ${Math.round(pr.now * 100)} %.</span></section>` : ''}` : `<section class="card"><p>Fais un premier quiz, et ton radar commencera à se dessiner.</p><button class="btn" data-v="${m === 'tout' ? 'matieres' : 'matiere'}" data-x="${m === 'tout' ? '' : m}">${m === 'tout' ? 'Choisir une matière' : 'Ouvrir ' + (m === 'em' ? 'EMC' : MAT[m])}</button></section>`}
    ${P9.length > 1 ? `<section class="card"><h2>Jour après jour</h2><p class="info">Ma réussite sur mes dernières réponses. Le trait en pointillés est le but : 80 %.</p>${courbe9(P9)}</section>` : ''}
    <section class="card"><h2>${m === 'tout' ? 'Matière par matière' : 'Point par point'}</h2>${D.map(d => `<button class="lax ${m === 'tout' ? d.k : ''}" ${m === 'tout' ? `data-v="progres" data-x="${d.k}"` : `data-a="axe" data-m="${m}" data-k="${d.k}"`}><span><b>${d.t}</b><small>${palier9(d.now)}${d.now == null ? '' : ', ' + Math.round(d.now * 100) + ' %'}</small></span>${jauge(d.now || 0)}<i>${m === 'tout' ? 'Voir' : 'Réviser'}</i></button>`).join('')}</section>${ENFANT ? '' : '<p class="info">Ce radar montre les réponses données dans cette appli. Celles de l’élève restent sur son appareil.</p>'}</main>`;
};
/* La matière choisie reste visible dans la barre des matières. */
const centre9 = () => { const b = $('.onglets [aria-current]'), o = b?.parentElement; if (o) o.scrollLeft = b.offsetLeft - o.offsetLeft - (o.clientWidth - b.offsetWidth) / 2; };
/* Réviser un axe : ses chapitres vus en classe, ou l'entraînement qui lui correspond. */
function reviseAxe(m, k) {
  const s = AXES[m][k][1], L = s.filter(x => CH[x] && vuCh(x)).map(x => CH[x]); if (s[0] === 'di') return va('dictee'); if (s[0] === 'en') return va('anglais');
  if (L.length) return lanceCours(L, 10, m, ['progres', m], ['r', m, k]); const t = s.find(x => x.startsWith('t:')); if (t) { lanceMaths(t.slice(2)); ses.ret = ['progres', m]; } else va('matiere', m);
}
Object.assign(A, { axe: d => reviseAxe(d.m, d.k) });

/* ---------- Balayer : vers la gauche, onglet suivant ; vers la droite, onglet précédent. Jamais pendant un exercice, un quiz ou un jeu (la barre du bas est alors cachée). ---------- */
const defile = e => { for (; e && e !== document.body; e = e.parentElement) if (e.scrollWidth > e.clientWidth + 2 && /auto|scroll/.test(getComputedStyle(e).overflowX)) return true; return false; };
let bal = null;
document.addEventListener('touchstart', e => {
  const t = e.touches[0], c = e.target; bal = null;
  if (e.touches.length > 1 || t.clientX < 28 || t.clientX > innerWidth - 28 || (window.visualViewport?.scale || 1) > 1.05 || $('#nav').hidden || vue === 'methode' || ses || J || brouillon || !c.closest?.('#app') || c.closest('input,textarea,select,canvas,.gri') || document.activeElement?.matches('input,textarea') || defile(c)) return;
  bal = { x: t.clientX, y: t.clientY, t: Date.now() };
}, { passive: true });
document.addEventListener('touchmove', e => { if (bal && (e.touches.length > 1 || Math.abs(e.touches[0].clientY - bal.y) > 45)) bal = null; }, { passive: true });
document.addEventListener('touchcancel', () => { bal = null; });
document.addEventListener('touchend', e => {
  const b = bal, t = e.changedTouches[0]; bal = null; if (!b || Date.now() - b.t > 700 || String(getSelection?.() || '')) return;
  const dx = t.clientX - b.x, dy = t.clientY - b.y; if (Math.abs(dx) < 70 || Math.abs(dx) < 2 * Math.abs(dy)) return;
  const K = Object.keys(NV), i = K.indexOf($('#nav [aria-current]')?.dataset.v), n = K[i + (dx < 0 ? 1 : -1)]; if (i < 0 || !n) return;
  va(n); app.classList.add(dx < 0 ? 'gli-g' : 'gli-d'); setTimeout(() => app.classList.remove('gli-g', 'gli-d'), 260);
}, { passive: true });

/* ---------- Démarrage : toujours à la fin du dernier fichier ---------- */
if (V.controle && vue === 'controle' && !cf) vue = 'accueil';
hot?.snapshot?.(etat); hot?.ready ? hot.ready(debut) : debut(hot?.data);
relie();
recoit();
