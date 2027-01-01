/* Where are you? Les prépositions de lieu : le chat et sa boîte. */
const LIEUX = { in: ['in the box', 'dans la boîte'], on: ['on the box', 'sur la boîte'], under: ['under the box', 'sous la boîte'], behind: ['behind the box', 'derrière la boîte'], front: ['in front of the box', 'devant la boîte'], next: ['next to the box', 'à côté de la boîte'], between: ['between the boxes', 'entre les boîtes'] };
/* Une boîte en carton : face avant (x, y, l, h), dessus et côté en perspective. */
const carton = (x, y, l, t, ouv) => { const k = l * .22, e = t * .2, T = 'stroke="#6E4A22" stroke-width="2.5" stroke-linejoin="round"'; return { fond: ouv ? `<path d="M${x} ${y}L${x + k} ${y - e}H${x + l + k}L${x + l} ${y}z" fill="#8A5E2E" ${T}/><path d="M${x + k} ${y - e}L${x + k - 10} ${y - e - 20}H${x + l + k - 4}L${x + l + k} ${y - e}z" fill="#E2B879" ${T}/>` : '', av: `<path d="M${x + l} ${y}L${x + l + k} ${y - e}V${y + t - e}L${x + l} ${y + t}z" fill="#B5823F" ${T}/>${ouv ? '' : `<path d="M${x} ${y}L${x + k} ${y - e}H${x + l + k}L${x + l} ${y}z" fill="#E8C48A" ${T}/><path d="M${x + l * .42} ${y}L${x + l * .42 + k} ${y - e}H${x + l * .58 + k}L${x + l * .58} ${y}V${y + t * .22}H${x + l * .42}z" fill="#F6E3BC" opacity=".85"/>`}<rect x="${x}" y="${y}" width="${l}" height="${t}" fill="#D3A05C" ${T}/>${ouv ? '' : `<path d="M${x + l * .42} ${y}H${x + l * .58}V${y + t * .22}H${x + l * .42}z" fill="#F6E3BC"/>`}${ouv ? `<path d="M${x} ${y}L${x - 16} ${y + 20}H${x + l - 14}L${x + l} ${y}z" fill="#E2B879" ${T}/>` : ''}` }; };
const chatL = (x, y, t) => `<image href="img/assise.webp" x="${x}" y="${y}" width="${(t * 323 / 460).toFixed(1)}" height="${t}"/>`, ombre9 = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="7" fill="#1A1D47" opacity=".14"/>`;
const sceneL = k => { const B = (...a) => { const c = carton(...a); return c.fond + c.av; }; let d = '';
  if (k === 'in') { const c = carton(88, 120, 124, 82, 1); d = ombre9(165, 204, 92) + c.fond + chatL(108, 18, 142) + c.av; }
  if (k === 'on') d = ombre9(165, 204, 88) + B(92, 128, 118, 76) + chatL(116, 6, 120);
  if (k === 'under') d = ombre9(160, 202, 74) + '<path d="M118 0L104 26M226 0L232 12M118 0L128 12" stroke="#7A5A34" stroke-width="3.5"/>' + B(92, 28, 118, 74) + '<path d="M92 66H210L236 50" fill="none" stroke="#7A5A34" stroke-width="3.5"/>' + '<image href="img/couchee.webp" x="96" y="122" width="126" height="84"/>';
  if (k === 'behind') d = ombre9(165, 204, 92) + chatL(112, 12, 150) + B(84, 116, 130, 88);
  if (k === 'front') d = ombre9(180, 158, 92) + B(96, 42, 138, 112) + ombre9(132, 213, 46) + chatL(84, 88, 128);
  if (k === 'next') d = ombre9(100, 204, 82) + B(28, 110, 118, 92) + ombre9(246, 205, 44) + chatL(200, 68, 138);
  if (k === 'between') d = ombre9(60, 204, 56) + B(10, 130, 78, 72) + ombre9(266, 204, 56) + B(216, 130, 78, 72) + ombre9(160, 206, 40) + chatL(114, 76, 130);
  return `<rect width="320" height="220" rx="12" fill="#EAF4FF"/><path d="M0 176Q160 164 320 176V208Q320 220 308 220H12Q0 220 0 208z" fill="#D5E7C8"/>${d}`; };
const figL = k => ({ t: 'Où est le chat ?', d: sceneL(k), g: 1, h: 220 });
Object.assign(IMQ, { 'a-lieu:0': { av: figL('under') }, 'a-lieu:1': { av: figL('behind') }, 'a-lieu:4': { av: figL('between') }, 'a-lieu:5': { av: figL('front') }, 'a-lieu:7': { av: figL('next') } });
const KL = Object.keys(LIEUX), PROCHE = { in: ['behind', 'on'], on: ['in', 'behind'], under: ['on', 'in'], behind: ['in', 'front'], front: ['behind', 'next'], next: ['between', 'front'], between: ['next', 'front'] };
LECONS['a-lieu'] = { deco: 'rien', on: ['Parcours', 'Écoute', 'La phrase'], fin: 'Construire des phrases', sous: 'Parcours, écoute, phrases',
  prep: n => n === 2 ? serieJ([...mel(KL), pris(KL)].map(k => ({ k, o: mel([k, ...PROCHE[k], pris(KL.filter(x => x !== k && !PROCHE[k].includes(x)))]) }))) : { ...serieJ(mel(KL).map(k => { const W = ('I am ' + LIEUX[k][0]).split(' '), x = pris(['on', 'under', 'behind', 'in', 'next'].filter(w => !W.includes(w))); return { k, W, B: mel([...W, x]) }; })), m: [] },
  vue() { if (J.fini) return bilanJ(); const q = J.Q[J.i], [en, fr] = LIEUX[q.k], o = teteJ();
    if (J.n === 2) return o + `<p class="q long">Écoute, puis touche la bonne image.</p><div class="ec9"><button class="son" data-a="ldire" aria-label="Écouter la phrase">${SON}</button>${J.txt || J.rep ? `<p class="phr9">I am ${en}.</p>` : '<button class="lien" data-a="ltxt">Lire la phrase</button>'}</div><p class="av" id="sansvoix" hidden>La voix ne marche pas ici. Touche « Lire la phrase ».</p><div class="img9">${q.o.map((k, i) => `<button data-a="lim" data-i="${i}" class="${J.rep ? (k === q.k ? 'ok' : J.sel9 === i ? 'ko' : '') : ''}" ${J.rep ? 'disabled' : ''} aria-label="Image ${i + 1}">${svg(figL(k))}</button>`).join('')}</div>` + (J.rep ? suiteJ() : '');
    const reste = q.B.map((w, i) => i).filter(i => !J.m.includes(i));
    return o + `<p class="q long"><small class="vf9">Le chat te répond.</small>Where are you?</p><figure class="imq">${svg(figL(q.k))}</figure><div class="lig9" aria-live="polite">${J.m.map((i, p) => `<button data-a="lote" data-i="${p}" ${J.rep ? 'disabled' : ''}>${q.B[i]}</button>`).join('') || '<span>Touche les mots dans l’ordre.</span>'}</div>` + (J.rep ? suiteJ() : `<div class="grp9">${reste.map(i => `<button data-a="lmet" data-i="${i}">${q.B[i]}</button>`).join('')}</div><button class="btn" data-a="lver" ${J.m.length ? '' : 'disabled'}>Vérifier</button><p class="info">Attention, il y a un mot en trop.</p>`); } };
const ditL = l => dire('I am ' + LIEUX[J.Q[J.i].k][0] + '.', 'en-GB', l), explL = k => `<b>I am ${LIEUX[k][0]}.</b> Je suis ${LIEUX[k][1]}.`;
Object.assign(A, {
  ldire() { J.lu = (J.lu || 0) + 1; ditL(J.lu > 1); }, ltxt() { J.txt = 1; dessine(); },
  lim(d) { if (J.rep) return; const q = J.Q[J.i]; J.sel9 = +d.i; noteJ(q.o[d.i] === q.k, explL(q.k)); dessine(); },
  lmet(d) { J.m.push(+d.i); dessine(); }, lote(d) { J.m.splice(+d.i, 1); dessine(); },
  lver() { const q = J.Q[J.i]; noteJ(J.m.map(i => q.B[i]).join(' ') === q.W.join(' '), explL(q.k)); dessine(); ditL(); }
});
/* Question suivante : on remet la leçon à zéro et on lit la nouvelle phrase. */
{ const s9 = A.suitj; A.suitj = () => { if (J.ch0 === 'a-lieu') { J.txt = J.lu = 0; J.m = []; J.sel9 = null; } s9(); if (J.ch0 === 'a-lieu' && J.n === 2 && !J.fini) ditL(); }; }
