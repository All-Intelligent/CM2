/* Matières, chapitres, contrôles, jeux et bilan « Je suis prêt(e) pour le collège ». */
const md = s => h(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
const CHS = Object.values(CH), vuCh = id => !S.non[id]?.v, chMat = m => CHS.filter(c => c.mat === m), actifs = m => CHS.filter(c => (!m || c.mat === m) && vuCh(c.id));
const cocheCh = (id, ok) => { S.non[id] = { v: ok ? 0 : 1, maj: Date.now() }; };
const maitrise = id => CH[id].qcm.reduce((s, _, i) => s + Math.min(2, S.prog['q:' + id + ':' + i]?.b || 0), 0) / (2 * CH[id].qcm.length);
const moy = L => L.length ? L.reduce((s, c) => s + maitrise(c.id), 0) / L.length : 0;
const jauge = x => `<span class="jauge"><i style="width:${Math.round(x * 100)}%"></i></span>`;
const barre = (c, t, v, x = '') => `<div class="barre ${c}"><button data-v="${v}" data-x="${x}" aria-label="Retour">←</button><h2>${h(t)}</h2></div>`;
const schDe = id => SCHEMAS.map((s, i) => ({ s, i })).filter(x => x.s.ch === id);
const rond = (x, y, n, on) => `<circle cx="${x}" cy="${y}" r="12" fill="${on ? '#FFE14D' : '#fff'}" stroke="#1A1D47" stroke-width="2.5"/><text class="n" x="${x}" y="${y + 4.5}" text-anchor="middle" fill="#1A1D47">${n}</text>`;
const dessinLegende = s => svg(s, s.p.map((p, i) => rond(p[0], p[1], i + 1, 1)).join('')) + `<ul class="leg">${s.p.map((p, i) => `<li><b class="n">${i + 1}</b><span><b>${p[2]}</b> : ${p[3]}</span></li>`).join('')}</ul>`;

/* ---------- Contrôles ---------- */
let cf = null;
const MATC = { ...MAT, en: 'Mots d’anglais', di: 'Dictée' };
const dateDe = k => { const [a, m, j] = k.split('-'); return new Date(+a, m - 1, +j); };
const ecart = k => Math.round((dateDe(k) - dateDe(jour())) / 864e5);
const dans = k => { const n = ecart(k); return n === 0 ? 'Auj.' : n === 1 ? 'Demain' : `${n} jours`; };
const ctrls = () => Object.entries(S.ctrl).filter(([, c]) => !c.del && c.d >= jour()).map(([id, c]) => ({ id, ...c })).sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0);
const sujetC = c => CH[c.ch]?.t || (c.ch && trouve(c.ch)?.t) || c.t || 'Toute la matière';
const ligneC = (c, gros) => `<div class="ctl ${c.m}"><span class="j">${dans(c.d)}</span><button class="g" style="border:0;background:none;text-align:left;padding:0;min-height:44px" data-a="revise" data-id="${c.id}"><b>${MATC[c.m]}</b><small>${h(sujetC(c))}${c.ch && c.t ? ', ' + h(c.t) : ''}, ${dateDe(c.d).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</small></button><button class="x" data-a="otec" data-id="${c.id}" aria-label="Retirer ce contrôle">×</button></div>`;

V.accueil = () => {
  const d = new Date(), lun = (d.getDay() + 6) % 7, C = ctrls(), p = C[0];
  const sem = ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((n, i) => { const k = plus(i - lun); return `<span><i class="${S.jours[k] ? 'fait' : ''} ${i === lun ? 'auj' : ''} ${C.some(c => c.d === k) ? 'ct' : ''}"></i>${n}</span>`; }).join('');
  const aFaire = k => enCours(k).flatMap(l => l.mots).filter(w => du(k, w)).length;
  const auj = S.jours[jour()] || 0, dern = Object.keys(S.college).sort().pop();
  return hero('', MOI.p ? `Bonjour, ${h(MOI.p)} !` : 'Objectif CM2', p && ecart(p.d) <= 3 ? `Contrôle ${ecart(p.d) ? (ecart(p.d) === 1 ? 'demain' : 'dans ' + ecart(p.d) + ' jours') : 'aujourd’hui'}. On révise ?` : auj ? `${auj} réponse${auj > 1 ? 's' : ''} aujourd’hui. Continue !` : 'On commence par quoi ?', 'assise') + `<main>${ligneTuto()}
    <section class="card"><h2>Ma semaine</h2><div class="sem">${sem}</div>${C.length ? `<h2>${C.length > 1 ? 'Prochains contrôles' : 'Prochain contrôle'}</h2>${C.slice(0, 4).map(c => ligneC(c)).join('')}` : '<p class="info">Aucun contrôle prévu. Ajoute le prochain pour réviser à temps.</p>'}<button class="btn gris" data-a="nouvc">Ajouter un contrôle</button></section>
    <h2>Je révise</h2>
    <button class="mat sc" data-v="cours"><span class="pic">${mesCours().length + listes().length}</span><span><b>Révision perso</b><small>Mes mots : ${aFaire('en')} en anglais, ${aFaire('di')} en dictée<br>${mesCours().length ? 'Mes leçons et devoirs : ' + [...new Set(mesCours().map(c => MAT[c.mat]))].join(', ') : 'Mes leçons et mes devoirs, en photo'}</small></span></button>
    <button class="mat ma" data-v="matieres"><span class="pic">${actifs().length}</span><span><b>Le programme</b><small>Fiches, schémas et quiz par matière</small></span></button>
    <button class="mat co" data-a="college"><span class="pic" style="background:#1A1D4722">6e</span><span><b>Je suis prêt(e) pour le collège</b><small>${dern ? 'Dernier bilan : ' + Math.round(scoreC(S.college[dern]) * 100) + ' % de bonnes réponses' : 'Le grand quiz de toutes les matières'}</small></span></button><button class="lien" data-v="moi">${MOI.p || MOI.c ? 'Changer les noms' : 'Mettre mon prénom'}</button>${liensAide()}</main>`;
};
V.controle = () => {
  const L = MAT[cf.m] ? [...mesCours(cf.m).map(c => [c.id, 'Perso : ' + c.t]), ...chMat(cf.m).map(c => [c.id, c.t])] : listes(cf.m).map(l => [l.id, l.t]);
  return barre('', 'Ajouter un contrôle', 'accueil') + `<main><section class="card"><label for="cd">Date</label><input type="date" id="cd" value="${cf.d}" min="${jour()}"><label for="cm">Matière</label><select id="cm">${Object.entries(MATC).map(([k, t]) => `<option value="${k}" ${k === cf.m ? 'selected' : ''}>${t}</option>`).join('')}</select>
    <label for="cc">${MAT[cf.m] ? 'Chapitre' : 'Liste de mots'}</label><select id="cc"><option value="">Toute la matière</option>${L.map(([k, t]) => `<option value="${h(k)}" ${k === cf.ch ? 'selected' : ''}>${h(t)}</option>`).join('')}</select>
    <label for="ct">Précision (facultatif)</label><input type="text" id="ct" maxlength="80" value="${h(cf.t)}" placeholder="leçon 4, poésie, tables de 7…"></section>${erreur ? `<p class="av" role="alert">${h(erreur)}</p>` : ''}<button class="btn" data-a="enregc">Enregistrer</button></main>`;
};

/* ---------- Matières et chapitres ---------- */
V.matieres = () => {
  const n = actifs().length;
  return hero('', 'Matières', `${n} chapitre${n > 1 ? 's' : ''} sur ${CHS.length} vu${n > 1 ? 's' : ''} en classe.`, 'ecrit') + `<main><div class="g2">${Object.entries(MAT).map(([m, t]) => { const a = actifs(m); return `<button class="tuile ${m}" data-v="matiere" data-x="${m}"><b>${t}</b><span style="width:100%">${jauge(moy(a))}<small>${a.length} sur ${chMat(m).length} vu${a.length > 1 ? 's' : ''}</small></span></button>`; }).join('')}<button class="tuile co" data-v="frise"><b>La frise</b><small>De 1789 à aujourd’hui</small></button><button class="tuile co" data-v="methodes"><b>Méthodes</b><small>${METH.length} fiches pas à pas</small></button><button class="tuile co" data-v="videos"><b>Vidéos</b><small>${nbV} liens gratuits</small></button></div>
    <p class="info">Au départ, tous les chapitres sont cochés. Ouvre une matière et décoche ceux que tu n’as pas encore vus : ils ne seront plus dans les quiz ni dans les jeux.</p>
    <p class="info">Chapitres tirés des programmes officiels de CM2 pour 2026-2027. Fiches rédigées par Claude, non validées par un enseignant.</p></main>`;
};
const THCH = { 'm-multiples': 'multiples', 'm-fractions': 'fractions', 'm-decimaux': 'decimaux', 'm-operations': 'mental', 'm-proportion': 'proportion', 'm-algebre': 'suites', 'm-mesures': 'mesures', 'm-durees': 'durees', 'm-angles': 'figures', 'm-figures': 'figures', 'f-present': 'conj', 'f-passe-simple': 'conj', 'f-accords': 'pluriel' };
const JEUXM = { ma: ['partage', 'posee', 'pizza', 'ligne', 'monnaie'], sc: ['ordre'] }, JEUXCH = { 'm-operations': ['partage', 'posee'], 'm-fractions': ['pizza', 'ligne'], 'm-decimaux': ['ligne', 'monnaie'], 's-cycle': ['ordre'], 's-objets': ['ordre'] };
const IMG = { ma: 'maths', fr: 'ecrit', hi: 'globe', ge: 'globe', sc: 'labo', em: 'emc', an: 'anglais' };
V.matiere = m => {
  const L = chMat(m), a = actifs(m);
  return hero(m, MAT[m], `${a.length} chapitre${a.length > 1 ? 's' : ''} vu${a.length > 1 ? 's' : ''} sur ${L.length}`, IMG[m]) + `<main class="${m}"><button class="mat" data-a="quizm" data-k="${m}" ${a.length ? '' : 'disabled'}><span><b>Quiz de la matière</b><small>10 questions sur les chapitres cochés</small></span></button>
    ${mesCours(m).length ? `<section class="card"><h2>Révision perso</h2>${mesCours(m).map(ligneCours).join('')}</section>` : ''}
    <section class="card"><h2>Chapitres vus en classe</h2><div>${L.map(c => `<div class="chap ${vuCh(c.id) ? '' : 'non'}"><input type="checkbox" id="v-${c.id}" data-c="${c.id}" ${vuCh(c.id) ? 'checked' : ''} aria-label="Vu en classe : ${h(c.t)}"><button data-v="chapitre" data-x="${c.id}">${h(c.t)}<small>${[schDe(c.id).length && 'schéma', 'quiz', 'texte à trous'].filter(Boolean).join(', ')}</small></button>${jauge(maitrise(c.id))}</div>`).join('')}</div><div class="row"><button class="lien" data-a="tous" data-k="${m}" data-o="1">Tout cocher</button><button class="lien" data-a="tous" data-k="${m}">Tout décocher</button></div></section>
    ${m === 'ma' ? `<section class="card"><h2>Entraînement au calcul</h2><div class="chips"><button class="chip" data-a="maths" data-k="mix"><b>Un peu de tout</b><small>10 questions</small></button>${Object.entries(THEMES).map(([k, t]) => `<button class="chip" data-a="maths" data-k="${k}"><b>${t}</b><small>Niveau ${nivDe(k)} sur 3</small></button>`).join('')}</div><p class="info">Deux bonnes réponses de suite font monter de niveau.</p></section>` : ''}${m === 'fr' ? `<section class="card"><h2>Entraînement sans fin</h2><div class="chips">${Object.entries(THEMES_FR).map(([k, t]) => `<button class="chip" data-a="maths" data-k="${k}"><b>${t}</b><small>Niveau ${nivDe(k)} sur 3</small></button>`).join('')}</div><p class="info">Deux bonnes réponses de suite font monter de niveau.</p></section>` : ''}${JEUXM[m] ? `<section class="card"><h2>Jeux illustrés</h2><div class="chips">${JEUX2.filter(x => JEUXM[m].includes(x[0])).map(x => `<button class="chip" data-a="jeu" data-g="${x[0]}"><b>${x[1]}</b><small>${x[2]}</small></button>`).join('')}</div></section>` : ''}${m === 'hi' ? '<button class="btn gris" data-v="frise">Voir la frise</button>' : ''}</main>`;
};
const friseHtml = (L, ici) => `<div class="fr0">${L.map(f => `<div class="ev ${f[2] === ici ? 'ici' : ''}"><b>${f[0]}</b><span>${h(f[1])}<small>${h(f[3])}</small></span></div>`).join('')}</div>`;
V.frise = () => barre('hi', 'La frise du CM2', 'matiere', 'hi') + `<main class="hi">${friseHtml(FRISE)}<button class="btn" data-a="jeu" data-g="frise">Jouer avec la frise</button></main>`;
V.chapitre = id => {
  const c = CH[id]; if (!c) return V.cours(); const m = c.mat, sc = schDe(id), fr = FRISE.filter(f => f[2] === id), pc = sc.filter(x => PIECES[x.s.t]);
  return barre(m, c.t, c.perso ? 'cours' : 'matiere', c.perso ? '' : m) + `<main class="${m}"><section class="card"><div class="row"><h2 class="g">${c.genre === 'exos' ? 'La méthode' : 'L’essentiel'}</h2>${m === 'an' ? '' : son(1, 'fiche')}</div><ul class="ess">${c.e.map(l => `<li>${md(l)}</li>`).join('')}</ul>${c.p ? `<p class="pg"><b>À retenir.</b> ${md(c.p)}</p>` : ''}${AV}</section>
    ${c.voc?.length ? `<section class="card"><h2>Les mots du cours</h2>${c.voc.map(v => `<p><b>${h(v.m)}</b> : ${h(v.d)}</p>`).join('')}</section>` : ''}${c.dates?.length ? `<section class="card"><h2>Les dates</h2><div class="fr0">${c.dates.map(d => `<div class="ev"><b>${h(d.a)}</b><span>${h(d.e)}</span></div>`).join('')}</div></section>` : ''}
    ${sc.map(({ s, i }) => `<section class="card"><h2>${s.t}</h2>${dessinLegende(s)}<button class="btn gris" data-a="jeu" data-g="legende" data-s="${i}" data-ch="${id}">Placer les légendes</button></section>`).join('')}${fr.length ? `<section class="card"><h2>Les dates</h2>${friseHtml(fr)}</section>` : ''}
    ${c.perso ? '' : aidesChap(id)}${c.exos?.length ? `<button class="btn" data-a="exosc" data-id="${id}">Exercices (${c.exos.length})</button>` : ''}${c.qcm.length ? `<button class="btn ${c.exos?.length ? 'gris' : ''}" data-a="quizc" data-id="${id}">${c.perso ? 'Quiz' : 'Quiz du chapitre'}</button>` : ''}<div class="chips">${c.cartes?.length ? `<button class="chip" data-a="cartesc" data-id="${id}"><b>Cartes</b><small>Question, puis réponse</small></button>` : ''}${Object.hasOwn(THEMES, c.theme || '') ? `<button class="chip" data-a="maths" data-k="${c.theme}"><b>Encore du calcul</b><small>${THEMES[c.theme]}, sans limite</small></button>` : ''}${c.trou ? `<button class="chip" data-a="jeu" data-g="trous" data-ch="${id}"><b>Texte à trous</b><small>Compléter la leçon</small></button>` : ''}${THCH[id] ? `<button class="chip" data-a="maths" data-k="${THCH[id]}"><b>Exercices sans fin</b><small>${THEMES[THCH[id]] || THEMES_FR[THCH[id]]}</small></button>` : ''}${JEUX2.filter(x => JEUXCH[id]?.includes(x[0])).map(x => `<button class="chip" data-a="jeu" data-g="${x[0]}"><b>${x[1]}</b><small>${x[2]}</small></button>`).join('')}${pc.length ? `<button class="chip" data-a="jeu" data-g="piece" data-s="${pc[0].i}" data-ch="${id}"><b>Pièce manquante</b><small>Compléter le schéma</small></button><button class="chip" data-a="jeu" data-g="puzzle" data-s="${pc[0].i}" data-ch="${id}"><b>Puzzle</b><small>Remettre en ordre</small></button>` : ''}</div>
    ${c.perso ? ENFANT ? '' : `${EN_LIGNE ? `<button class="btn gris" data-a="envoi" data-id="${id}">Envoyer à l’enfant</button>` : ''}<button class="lien" data-a="modcours" data-id="${id}">Modifier (parents)</button>` : `<label class="chk" style="font-size:17px"><input type="checkbox" id="v-${id}" data-c="${id}" ${vuCh(id) ? 'checked' : ''}> Vu en classe</label>`}</main>`;
};

/* ---------- Quiz de cours ---------- */
const qDe = (id, i) => { const q = CH[id].qcm[i]; return { ty: 'cours', ch: id, cle: id + ':' + i, t: q.t, r: q.r, opts: mel([q.r, ...q.f]), ex: q.ex }; };
const choisis = (L, n) => mel(L.flatMap(c => c.qcm.map((_, i) => [c.id, i]))).sort((a, b) => { const g = x => { const p = S.prog['q:' + x[0] + ':' + x[1]]; return p ? p.b * 10 + p.n : 0; }; return g(a) - g(b); }).slice(0, n);
function lanceCours(L, n, cl, ret, refaire) { if (!L.length) return; J = null; ses = { k: 'co', cl, ret, q: mel(choisis(L, n)).map(x => qDe(...x)), i: 0, res: [], val: '', re: refaire }; montre(); scrollTo(0, 0); }
const scoreC = r => { const v = Object.values(r), n = v.reduce((s, x) => s + x[1], 0); return n ? v.reduce((s, x) => s + x[0], 0) / n : 0; };
function lanceCollege() {
  const q = Object.keys(MAT).map(m => choisis(actifs(m), 3).map(x => qDe(...x))), L = [0, 1, 2].flatMap(i => mel(q.map(x => x[i]).filter(Boolean)));
  if (!L.length) { va('matieres'); return; } silence(); J = null; ses = { k: 'co', cl: 'co', college: 1, ret: ['accueil'], q: L, i: 0, res: [], val: '' }; montre(); scrollTo(0, 0);
}
function finCollege() { const r = {}; for (const q of ses.q) { const m = CH[q.ch].mat; (r[m] ||= [0, 0])[1]++; if (q.ok) r[m][0]++; } ses.bilan = r; S.college[jour()] = r; garde(); }
function bilanCollege(r) {
  const s = scoreC(r), E = Object.entries(r).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]), non = CHS.length - actifs().length, rate = ses.q.filter(q => !q.ok);
  return hero('co', s >= .8 ? `${MOI.p ? h(MOI.p) + ', p' : 'P'}rêt(e) pour le collège !` : s >= .6 ? 'Presque prêt(e) !' : 'On continue à réviser', `${ses.res.filter(Boolean).length} bonnes réponses sur ${ses.res.length}`, s >= .6 ? 'bravo' : 'ecrit') + `<main><section class="card"><h2>Par matière</h2>${Object.keys(MAT).filter(m => r[m]).map(m => `<div class="bar ${m}"><span>${MAT[m]}</span>${jauge(r[m][0] / r[m][1])}<b>${r[m][0]}/${r[m][1]}</b></div>`).join('')}<p class="info">C’est un repère de l’appli, pas une évaluation officielle.${non ? ` ${non} chapitre${non > 1 ? 's' : ''} décoché${non > 1 ? 's ne sont pas comptés' : ' n’est pas compté'}.` : ''}</p></section>
    ${rate.length ? `<section class="card"><h2>À revoir</h2>${[...new Set(rate.map(q => q.ch))].map(id => `<button class="chip ${CH[id].mat}" data-v="chapitre" data-x="${id}"><b>${h(CH[id].t)}</b><small>${MAT[CH[id].mat]}</small></button>`).join('')}</section>` : ''}<button class="btn" data-a="college">Refaire avec d’autres questions</button><button class="btn gris" data-a="stop">Terminer</button></main>`;
}

/* ---------- Jeux ---------- */
const JEUX = [['trous', 'Textes à trous', 'Compléter la leçon', 'fr'], ['piece', 'Pièce manquante', 'Sciences, géo, histoire', 'sc'], ['puzzle', 'Puzzle', 'Recomposer un schéma', 'ma'], ['frise', 'La frise', 'Ranger les dates', 'hi'], ['legende', 'Légendes', 'Nommer chaque partie', 'ge'], ['dessin', 'Dessine le mot', 'Faire deviner un mot anglais', 'an'], ['symetrie', 'Symétrie', 'Compléter la figure', 'em']];
JEUX.push(...JEUX2); Object.assign(A, A2);
V.jeux = () => hero('', 'Jeux', 'Réviser sans s’en rendre compte.', 'artiste') + `<main><h2>Jeux illustrés</h2><div class="g2">${[...JEUX2, ...JEUX.filter(x => !JEUX2.includes(x))].map(([g, t, s, c], i) => `${i === JEUX2.length ? '</div><h2>Toutes les matières</h2><div class="g2">' : ''}` + `<button class="tuile ${c}" data-a="jeu" data-g="${g}"><b>${t}</b><small>${s}</small></button>`).join('')}<button class="tuile co" data-a="college"><b>Je suis prêt(e) pour le collège</b><small>Le grand quiz</small></button></div><p class="info">Les jeux utilisent les chapitres cochés dans « Matières ».</p></main>`;
const avecSch = f => SCHEMAS.map((s, i) => i).filter(i => vuCh(SCHEMAS[i].ch) && (!f || f(SCHEMAS[i])));
function lanceJeu(g, o = {}) {
  silence(); const ret = o.ret || (J ? J.ret : vue === 'jeux' ? ['jeux'] : [vue, arg]), prec = J?.g === g ? J.cle : null, tire = L => { const M = L.filter(x => x !== prec); return pris(M.length ? M : L); };
  let j = { g, ret, err: 0, ch0: o.ch };
  if (JN[g]) { const n = o.n || (J?.g === g && J.n) || 1; j = { ...j, n, non: [], ...JN[g](n, J?.g === g ? J : null) }; }
  if (g === 'trous') { const L = actifs().map(c => c.id); const id = o.ch || (L.length && tire(L)); if (id) { const c = CH[id], n2 = c.trou2 && (J?.g === g && J.cle === id ? !J.n2 : al(0, 1)) ? 1 : 0, tx = n2 ? c.trou2.t : c.trou, w = [...tx.matchAll(/\[(.+?)\]/g)].map(x => x[1]); j = { ...j, cle: id, n2, tx, cl: c.mat, w, mis: w.map(() => null), banque: mel([...w, ...(n2 ? c.trou2.x : c.intrus)]) }; } else j.vide = 1; }
  if (['legende', 'puzzle', 'piece'].includes(g)) {
    const L = avecSch(g === 'legende' ? null : s => PIECES[s.t]), i = o.s != null ? +o.s : L.length ? tire(L) : null;
    if (i == null) j.vide = 1; else { const s = SCHEMAS[i]; j = { ...j, cle: i, s: i, cl: CH[s.ch].mat };
      if (g === 'legende') j = { ...j, i: 0, ok: [], opts: mel([...s.p.map(p => p[2]), ...s.x]), non: [] };
      if (g === 'puzzle') { let o9; do o9 = mel([0, 1, 2, 3, 4, 5, 6, 7, 8]); while (o9.filter((x, k) => x === k).length > 2); j = { ...j, o: o9, sel: null, coups: 0 }; }
      if (g === 'piece') { const P = PIECES[s.t], k = pris(P.map((x, n) => x ? n : -1).filter(n => n >= 0)), A = mel(SCHEMAS.flatMap((z, n) => n !== i && PIECES[z.t] && CH[z.ch].mat === CH[s.ch].mat ? PIECES[z.t].map((x, q) => x && [n, q]).filter(Boolean) : [])), B = mel(SCHEMAS.flatMap((z, n) => n !== i && PIECES[z.t] ? PIECES[z.t].map((x, q) => x && [n, q]).filter(Boolean) : []));
        j = { ...j, k, pcs: mel([[i, k], ...[...A, ...B].slice(0, 3)]), non: [], noms: mel([s.p[k][2], ...mel([...s.p.filter((_, n) => n !== k).map(p => p[2]), ...s.x]).slice(0, 2)]) }; } } }
  if (g === 'frise') { const L = FRISE.filter(f => vuCh(f[2])); if (L.length < 3) j.vide = 1; else j = { ...j, cl: 'hi', l: mel(mel(L).filter((f, i, a) => a.findIndex(x => x[0] === f[0]) === i).slice(0, 5)), ok: [], non: null }; }
  if (g === 'symetrie') { const n = o.n || J?.n || 1, N = 8, a = new Set(); let x = al(1, 3), y = al(2, 5); const dep = n === 3 ? ([x, y] = [1, 4], (a, b) => b > a) : n === 2 ? ([x, y] = [al(2, 5), al(1, 3)], (a, b) => b < 4) : (a, b) => a < 4; while (a.size < 5 + n) { a.add(x + ',' + y); const [dx, dy] = pris([[1, 0], [-1, 0], [0, 1], [0, -1]]); if (x + dx >= 0 && y + dy >= 0 && x + dx < N && y + dy < N && dep(x + dx, y + dy)) { x += dx; y += dy; } } j = { ...j, cl: 'ma', n, m: [...a], r: [] }; }
  if (g === 'dessin') { const L = listes('en').flatMap(l => l.mots.map(w => [w.m, w.tr])); const w = L.length && (L.filter(x => x[0] !== prec).length ? pris(L.filter(x => x[0] !== prec)) : L[0]); j = { ...j, cl: 'an', cle: w[0], w, tr: [], coul: '#1A1D47', ep: 5, etape: w ? 0 : 9 }; if (!w) j.vide = 1; }
  ses = null; J = j; dessine(); scrollTo(0, 0);
}
const finJeu = (t, s) => `<section class="ret" role="status"><b class="v">${t}</b><span>${s}</span></section><button class="btn" data-a="encorej">Encore</button><button class="btn gris" data-a="stop">Terminer</button>`;
const erreurs = n => n ? `${n} erreur${n > 1 ? 's' : ''} en route.` : 'Sans aucune erreur.';
const coupe = (i, k) => { const c = PIECES[SCHEMAS[i].t][k], x = Math.min(244, Math.max(0, c[0] - 38)), y = Math.min((SCHEMAS[i].h || 220) - 62, Math.max(0, c[1] - 31)); return [x, y, 76, 62]; };
const sym = (c, n) => { const [x, y] = c.split(',').map(Number); return n === 1 ? (7 - x) + ',' + y : n === 2 ? x + ',' + (7 - y) : y + ',' + x; };
const JV = {
  trous() { const c = CH[J.cle]; let n = -1; const txt = h(J.tx).replace(/\[(.+?)\]/g, () => { n++; const m = J.mis[n]; return `<button data-a="trou" data-i="${n}" class="${J.fini ? (J.banque[m] === J.w[n] ? 'ok' : 'ko') : n === J.mis.indexOf(null) ? 'ic' : ''}" ${J.fini ? 'disabled' : ''}>${m == null ? '…' : h(J.banque[m])}</button>`; });
    const ok = J.fini && J.w.filter((w, i) => J.banque[J.mis[i]] === w).length;
    return `<p class="info">${MAT[c.mat]}, ${h(c.t)}</p><section class="card"><p class="trou">${txt}</p></section>` + (J.fini ? (ok < J.w.length ? `<section class="card"><p>${h(J.tx).replace(/\[(.+?)\]/g, '<b>$1</b>')}</p></section>` : '') + finJeu(ok === J.w.length ? 'Texte complet !' : 'Presque.', `${ok} mot${ok > 1 ? 's' : ''} bien placé${ok > 1 ? 's' : ''} sur ${J.w.length}.`) : `<div class="mots">${J.banque.map((w, i) => `<button data-a="mot" data-i="${i}" ${J.mis.includes(i) ? 'disabled' : ''}>${h(w)}</button>`).join('')}</div><button class="btn" data-a="verif" ${J.mis.includes(null) ? 'disabled' : ''}>Vérifier</button>`); },
  legende() { const s = SCHEMAS[J.s], fini = J.i >= s.p.length, p = s.p[J.i], av = s.p[J.i - 1];
    return `<h2>${s.t}</h2>${svg(s, s.p.map((q, i) => i < J.i ? rond(q[0], q[1], '✓', 0) : i === J.i ? rond(q[0], q[1], '?', 1) : '').join(''))}${av ? `<section class="ret" role="status"><b class="v">${av[2]}</b><span>${av[3]}</span></section>` : ''}` + (fini ? finJeu('Schéma complet !', erreurs(J.err)) : `<p class="q long">Que montre le point « ? »</p><div class="opts">${J.opts.filter(o => !J.ok.includes(o)).map(o => `<button class="opt ${J.non.includes(o) ? 'ko' : ''}" data-a="leg" data-o="${h(o)}" ${J.non.includes(o) ? 'disabled' : ''}>${o}</button>`).join('')}</div>`); },
  puzzle() { const s = SCHEMAS[J.s];
    return `<h2>${J.fini ? s.t : 'Remets le schéma en ordre'}</h2><div class="puz ${J.fini ? 'fini' : ''}">${J.o.map((t, i) => `<button data-a="tuile" data-i="${i}" class="${J.sel === i ? 'sel' : ''}" aria-label="Pièce ${i + 1}" ${J.fini ? 'disabled' : ''}>${svg(s, `<rect x="5" y="5" width="310" height="${(s.h || 220) - 10}" rx="4" fill="none" stroke="#FFB52E" stroke-width="10"/>`, `${(t % 3) * 320 / 3} ${Math.floor(t / 3) * (s.h || 220) / 3} ${320 / 3} ${(s.h || 220) / 3}`)}</button>`).join('')}</div>` + (J.fini ? `<section class="card">${dessinLegende(s)}</section>` + finJeu('Puzzle terminé !', `En ${J.coups} échange${J.coups > 1 ? 's' : ''}.`) : '<p class="info">Touche deux pièces pour les échanger.</p>'); },
  piece() { const s = SCHEMAS[J.s], [x, y, w, l] = coupe(J.s, J.k), p = s.p[J.k];
    const trou = J.etape ? `<rect x="${x}" y="${y}" width="${w}" height="${l}" rx="6" fill="none" stroke="#FFE14D" stroke-width="4"/>` : `<rect x="${x}" y="${y}" width="${w}" height="${l}" rx="6" fill="#fff" stroke="#1A1D47" stroke-width="3" stroke-dasharray="7 6"/><text x="${x + w / 2}" y="${y + l / 2 + 12}" text-anchor="middle" font-size="36" font-weight="700" fill="#1A1D47">?</text>`;
    return `<h2>${s.t}</h2>${svg(s, trou)}` + (!J.etape ? `<p class="q long">Quelle pièce manque ?</p><div class="pcs">${J.pcs.map((q, i) => `<button data-a="pc" data-i="${i}" class="${J.non.includes(i) ? 'ko' : ''}" aria-label="Pièce ${i + 1}" ${J.non.includes(i) ? 'disabled' : ''}>${svg({ ...SCHEMAS[q[0]], t: 'Pièce' }, '', coupe(...q).join(' '))}</button>`).join('')}</div>` : J.etape === 1 ? `<p class="q long">Bien vu ! Comment s’appelle cette partie ?</p><div class="opts">${J.noms.map(o => `<button class="opt ${J.non.includes(o) ? 'ko' : ''}" data-a="nom" data-o="${h(o)}" ${J.non.includes(o) ? 'disabled' : ''}>${o}</button>`).join('')}</div>` : finJeu(p[2], `${p[3]} ${erreurs(J.err)}`)); },
  frise() { const T = J.l.filter(f => !J.ok.includes(f[0])), O = J.l.filter(f => J.ok.includes(f[0])).sort((a, b) => a[0] - b[0]);
    return `${O.length ? friseHtml(O) : ''}` + (T.length ? `<p class="q long">${O.length ? 'Et ensuite ?' : 'Quel événement est le plus ancien ?'}</p><div class="opts">${T.map(f => `<button class="opt ${J.non === f[0] ? 'ko' : ''}" data-a="ev" data-i="${f[0]}">${h(f[1])}</button>`).join('')}</div>${J.non ? '<p class="av" role="status">Un autre événement a eu lieu avant celui-ci.</p>' : ''}` : finJeu('La frise est en ordre !', erreurs(J.err))); },
  symetrie() { const n = J.n, M = new Set(J.m), R = new Set(J.r), B = new Set(J.m.map(c => sym(c, n)).filter(c => !M.has(c))), dep = (x, y) => n === 1 ? x < 4 : n === 2 ? y < 4 : y >= x; let g = '';
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const c = x + ',' + y, d = dep(x, y), f = M.has(c) ? '#2F50F0' : d ? '#EEF1FB' : J.fini ? (B.has(c) ? (R.has(c) ? '#0A7A4B' : '#FFE14D') : R.has(c) ? '#E98A6A' : '#fff') : R.has(c) ? '#FF8A3D' : '#fff'; g += `<rect x="${x * 40 + 1}" y="${y * 40 + 1}" width="38" height="38" rx="5" fill="${f}" stroke="#C5CDEB" ${d || J.fini ? '' : `data-a="cell" data-c="${c}" role="button" tabindex="0" aria-label="Case ${x + 1}, ${y + 1}"`}/>`; }
    const ax = n === 1 ? 'M160 -6V326' : n === 2 ? 'M-6 160H326' : 'M-4 -4L324 324', ok = J.fini && B.size === R.size && [...B].every(c => R.has(c));
    return `<div class="seg" style="grid-template-columns:repeat(3,1fr)">${['Facile', 'Moyen', 'Diagonale'].map((t, i) => `<button data-a="nivs" data-n="${i + 1}" ${n === i + 1 ? 'aria-current="true"' : ''}>${t}</button>`).join('')}</div><p class="info">Colorie les cases symétriques de la figure bleue par rapport à la ligne rouge.</p><svg class="gri" viewBox="-6 -6 332 332">${g}<path d="${ax}" stroke="#D23A1E" stroke-width="6" stroke-dasharray="14 9" stroke-linecap="round" pointer-events="none"/></svg>` + (J.fini ? finJeu(ok ? 'Parfait, c’est symétrique !' : 'Pas tout à fait.', ok ? 'Chaque case est à la même distance de l’axe.' : 'En jaune : les cases oubliées. En rouge clair : les cases en trop.') : `<button class="btn" data-a="versym" ${J.r.length ? '' : 'disabled'}>Vérifier</button><button class="lien" data-a="effsym">Effacer mes cases</button>`); },
  dessin() { const E = J.etape;
    if (E === 0) return `<section class="card fiche"><p class="info">Ton mot à dessiner. Ne le montre à personne !</p><p class="mot">${h(J.w[0])}</p>${son()}<p>${h(J.w[1])}</p></section><button class="btn" data-a="dessine">Je dessine</button><button class="lien" data-a="encorej">Un autre mot</button>`;
    const C = ['#1A1D47', '#D23A1E', '#FF8A3D', '#FFD21F', '#0A7A4B', '#2F6FE0', '#6A3BD1', '#8B5A2B', '#FFFFFF'], N = ['Noir', 'Rouge', 'Orange', 'Jaune', 'Vert', 'Bleu', 'Violet', 'Marron', 'Gomme'];
    return `<canvas class="toile" id="toile" aria-label="Feuille à dessin"></canvas>` + (E === 1 ? `<div class="pal">${C.map((c, i) => `<button data-a="coul" data-c="${c}" style="background:${c}" aria-label="${N[i]}" aria-pressed="${J.coul === c}">${i === 8 ? 'G' : ''}</button>`).join('')}</div><div class="pal">${[[3, 'Fin'], [7, 'Moyen'], [16, 'Gros']].map(([n, t]) => `<button class="tx" data-a="ep" data-n="${n}" aria-pressed="${J.ep === n}">${t}</button>`).join('')}<button class="tx" data-a="defaire">Annuler</button><button class="tx" data-a="vider">Tout effacer</button></div>
      <p class="info">Fais deviner ton dessin à quelqu’un, en anglais. Pas de lettres sur la feuille !</p>${J.msg ? `<p class="av" role="status">${h(J.msg)}</p>` : ''}<button class="btn" data-a="trouve">Quelqu’un a trouvé !</button>${ia && S.devine ? `<button class="btn gris" data-a="devine" ${J.att ? 'disabled' : ''}>${J.att ? 'Claude regarde…' : 'Claude devine'}</button>` : ''}<button class="lien" data-a="trouve" data-n="1">Montrer le mot</button>` : finJeu(h(J.w[0]), `${h(J.w[1])}. ${J.msg ? h(J.msg) : ''}`)); }
};
Object.assign(JV, JV2);
const jeuVue = () => { const t = JEUX.find(x => x[0] === J.g)[1]; return `<div class="barre ${J.cl || ''}"><button data-a="stop" aria-label="Arrêter">✕</button><h2>${t}</h2></div><main class="${J.cl || ''}">${J.vide ? `<p class="av">Il manque des chapitres cochés pour ce jeu.</p><button class="btn" data-v="matieres">Choisir mes chapitres</button>` : JV[J.g]()}${J.g === 'dessin' ? AV : ''}</main>`; };
const gagne = () => { J.fini = 1; compteJour(); garde(); };
/* Dessin : les traits sont gardés en coordonnées 0 à 400 × 0 à 300 */
let ia = null; window.claude?.use?.('sample').then(async s => { if (s && (await s.limits()).images) { ia = s; if (J?.g === 'dessin' && J.etape === 1) dessine(); } }).catch(() => {});
function trace(c) { const g = c.getContext('2d'), k = c.width / 400; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.lineCap = g.lineJoin = 'round'; for (const t of J.tr) { g.strokeStyle = t.c; g.lineWidth = t.w * k; g.beginPath(); t.p.forEach(([x, y], i) => i ? g.lineTo(x * k, y * k) : g.moveTo(x * k, y * k)); if (t.p.length === 1) g.lineTo(t.p[0][0] * k + .1, t.p[0][1] * k); g.stroke(); } }
function apresDessin() {
  const c = $('#toile'); if (!c) return; c.width = 800; c.height = 600; trace(c); if (J.etape !== 1) return; let t = null;
  const pt = e => { const r = c.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * 4000) / 10, Math.round((e.clientY - r.top) / r.height * 3000) / 10]; };
  c.onpointerdown = e => { e.preventDefault(); try { c.setPointerCapture(e.pointerId); } catch {} t = { c: J.coul, w: J.coul === '#FFFFFF' ? J.ep * 3 : J.ep, p: [pt(e)] }; J.tr.push(t); trace(c); };
  c.onpointermove = e => { if (t) { t.p.push(pt(e)); trace(c); } }; c.onpointerup = c.onpointercancel = () => { t = null; };
}
async function devine() {
  if (!ia || !S.devine) return; if (!J.tr.length) { J.msg = 'Dessine d’abord quelque chose.'; return dessine(); }
  const j = J, b = await enJpeg($('#toile')); j.att = 1; j.msg = ''; dessine(); let m;
  try { const r = await ia.json('Un enfant de 10 ans joue à faire deviner un mot anglais de niveau débutant par un dessin. Regarde l’image et propose les trois mots ou verbes anglais les plus probables, du plus au moins probable. Réponds seulement avec ce JSON : {"mots":["...","...","..."]}', { images: [b] }); const L = (Array.isArray(r?.mots) ? r.mots : []).map(x => String(x).slice(0, 30)).slice(0, 3);
    if (L.some(x => netEn(x) === netEn(j.w[0]))) { j.etape = 2; m = 'Claude a deviné !'; j.att = 0; j.msg = m; if (J === j) { gagne(); dessine(); } return; } m = L.length ? `Claude pense à : ${L.join(', ')}. Ajoute un détail !` : 'Claude ne voit pas encore.'; } catch { m = 'Claude n’a pas pu regarder le dessin. Essaie avec quelqu’un près de toi.'; }
  j.att = 0; j.msg = m; if (J === j) dessine();
}
Object.assign(A, {
  nouvc() { cf = { d: plus(1), m: 'ma', ch: '', t: '' }; va('controle'); }, otec(d) { S.ctrl[d.id] = { ...S.ctrl[d.id], del: 1, maj: Date.now() }; garde(); dessine(); },
  enregc() { erreur = !/^\d{4}-\d\d-\d\d$/.test(cf.d) ? 'Choisis une date.' : cf.d < jour() ? 'Cette date est déjà passée.' : ''; if (erreur) return dessine(); S.ctrl['c' + Date.now().toString(36)] = { d: cf.d, m: cf.m, ch: cf.ch, t: net(cf.t), maj: Date.now() }; cf = null; garde(); va('accueil'); },
  revise(d) { const c = S.ctrl[d.id]; if (CH[c.ch]) va('chapitre', c.ch); else if (MAT[c.m]) va('matiere', c.m); else va(c.m === 'en' ? 'anglais' : 'dictee'); },
  tous(d) { chMat(d.k).forEach(c => cocheCh(c.id, !!d.o)); garde(); dessine(); }, quizm: d => lanceCours(actifs(d.k), 10, d.k, ['matiere', d.k], ['m', d.k]), quizc: d => lanceCours([CH[d.id]], 10, CH[d.id].mat, ['chapitre', d.id], ['c', d.id]),
  college: lanceCollege, jeu: d => lanceJeu(d.g, { ch: d.ch, s: d.s }), encorej() { lanceJeu(J.g, { ret: J.ret }); },
  fiche() { const c = CH[arg]; dire((c.t + '. ' + c.e.join(' ') + ' ' + (c.p || '')).replace(/\*/g, '').replace(/×/g, 'fois').replace(/÷/g, 'divisé par').replace(/ − /g, ' moins ').slice(0, 1900), 'fr'); },
  mot(d) { const i = J.mis.indexOf(null); if (i >= 0) { J.mis[i] = +d.i; dessine(); } }, trou(d) { J.mis[d.i] = null; dessine(); }, verif() { gagne(); dessine(); },
  leg(d) { const s = SCHEMAS[J.s]; if (d.o === s.p[J.i][2]) { J.ok.push(d.o); J.i++; J.non = []; if (J.i >= s.p.length) gagne(); } else { J.non.push(d.o); J.err++; } dessine(); },
  tuile(d) { const i = +d.i; if (J.sel == null) J.sel = i; else { if (J.sel !== i) { [J.o[i], J.o[J.sel]] = [J.o[J.sel], J.o[i]]; J.coups++; } J.sel = null; if (J.o.every((x, k) => x === k)) gagne(); } dessine(); },
  pc(d) { const q = J.pcs[d.i]; if (q[0] === J.s && q[1] === J.k) { J.etape = 1; J.non = []; } else { J.non.push(+d.i); J.err++; } dessine(); }, nom(d) { if (d.o === SCHEMAS[J.s].p[J.k][2]) { J.etape = 2; gagne(); } else { J.non.push(d.o); J.err++; } dessine(); },
  ev(d) { const a = +d.i, min = Math.min(...J.l.filter(f => !J.ok.includes(f[0])).map(f => f[0])); if (a === min) { J.ok.push(a); J.non = null; if (J.ok.length === J.l.length) gagne(); } else { J.non = a; J.err++; } dessine(); },
  cell(d) { const i = J.r.indexOf(d.c); i < 0 ? J.r.push(d.c) : J.r.splice(i, 1); dessine(); }, nivs: d => lanceJeu('symetrie', { ret: J.ret, n: +d.n }), versym() { gagne(); dessine(); }, effsym() { J.r = []; dessine(); },
  dessine() { J.etape = 1; dessine(); }, coul(d) { J.coul = d.c; dessine(); }, ep(d) { J.ep = +d.n; dessine(); }, defaire() { J.tr.pop(); dessine(); }, vider() { J.tr = []; dessine(); }, devine, trouve(d) { J.etape = 2; J.msg = d.n ? '' : 'Bien dessiné !'; gagne(); dessine(); }
});
/* Mascotte : quatre petits films de 3 secondes, tirés des GIF de la famille. Elle cligne, se laisse caresser, s'endort au repos et s'étire au réveil. */
const calme = () => matchMedia('(prefers-reduced-motion:reduce)').matches, films = {};
const film = n => films[n] ||= fetch(`img/f-${n}.webp`).then(r => { if (!r.ok) throw 0; return r.blob(); }).catch(() => { delete films[n]; return null; });
let actif = Date.now(), dort = false;
async function filme(n) {
  const b = $('.masc'); if (!b || calme()) return; const f = await film(n); if (!f || !b.isConnected) return;
  const u = URL.createObjectURL(f), im = new Image(); b.querySelector('.film')?.remove(); im.className = 'film f-' + n; im.alt = ''; im.onload = () => { b.classList.add('joue'); setTimeout(() => { URL.revokeObjectURL(u); if (n !== 'endort' && im.isConnected) { im.remove(); b.classList.remove('joue'); } }, 3000); }; im.onerror = () => im.remove(); im.src = u; b.append(im);
}
A.caresse = () => { if (!$('.masc.joue')) filme('calin'); };
const bouge = () => { actif = Date.now(); if (dort) { dort = false; if ($('.masc .f-endort')) filme('reveil'); } };
for (const e of ['pointerdown', 'keydown', 'scroll']) addEventListener(e, bouge, { passive: true, capture: true });
setInterval(() => { const b = $('.masc'); if (!b || document.hidden || dort) return; const t = Date.now() - actif; if (t > 40000) { dort = true; filme('endort'); } else if (b.dataset.m === 'assise' && !b.classList.contains('joue') && Math.random() < .4) filme('clin'); }, 6000);
const apresAvant = apresDessin; apresDessin = () => { apresAvant(); voitTrou(); barreVoix(); centre9(); dort = false; const b = $('.masc[data-m=bravo]'); if (b && ses) setTimeout(() => b.isConnected && filme('calin'), 500); };
const lireAvant = A.lire; A.lire = () => J?.g === 'dessin' ? dire(J.w[0], 'en') : lireAvant();
A.encore = (av => () => { const s = ses; if (s.k !== 'co') return av(); ({ m: () => A.quizm({ k: s.re[1] }), c: () => A.quizc({ id: s.re[1] }), x: () => A.exosc({ id: s.re[1] }), f: () => A.cartesc({ id: s.re[1] }) })[s.re[0]](); })(A.encore);
document.addEventListener('change', e => { const t = e.target, c = t.dataset.c; if (c && t.type === 'checkbox') { cocheCh(c, t.checked); garde(); dessine(); $('#' + CSS.escape('v-' + c))?.focus(); } if (cf && t.id === 'cd') cf.d = t.value; if (cf && t.id === 'cm') { cf.m = t.value; cf.ch = ''; dessine(); $('#cm').focus(); } if (cf && t.id === 'cc') cf.ch = t.value; });
document.addEventListener('input', e => { if (cf && e.target.id === 'ct') cf.t = e.target.value; });
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && ['cell', 'part'].includes(e.target.dataset?.a)) { e.preventDefault(); A[e.target.dataset.a](e.target.dataset); } });
if (V.controle && vue === 'controle' && !cf) vue = 'accueil';
hot?.snapshot?.(etat); hot?.ready ? hot.ready(debut) : debut(hot?.data);
relie();
recoit();
