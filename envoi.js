/* Passage des cours, des listes et des contrôles entre l'appli du parent (dans Claude) et celle de l'enfant (sans compte ni IA).
   Tout tient dans le lien, après le # : rien n'est envoyé à un serveur. L'appli de l'enfant vérifie ce qu'elle reçoit et demande avant d'ajouter. */
const ENFANT = !!window.APPLI_ENFANT, LIEN = 'https://all-intelligent.github.io/CM2/';
const EN_LIGNE = true; /* passer à true quand l'appli de l'enfant répond à cette adresse */
let env = null, recu = null; /* env : {ids, lien, trop} ; recu : {listes, cours, ctrl} */
const b64 = u => { let s = ''; for (const x of u) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const deb64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const flux = async (u, f) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(f)).arrayBuffer());
const emballe = async o => { const u = new TextEncoder().encode(JSON.stringify(o)); return window.CompressionStream ? '1' + b64(await flux(u, new CompressionStream('deflate-raw'))) : '0' + b64(u); };
const deballe = async s => { const u = deb64(s.slice(1)); if (u.length > 3e5) throw Error('gros'); const v = s[0] === '1' ? await flux(u, new DecompressionStream('deflate-raw')) : u; if (v.length > 2e6) throw Error('gros'); return JSON.parse(new TextDecoder().decode(v)); };
/* Contrôle de tout ce qui arrive : types, longueurs, identifiants. */
const tx = (x, n = 300) => typeof x === 'string' ? net(x).slice(0, n) : '', lst = x => Array.isArray(x) ? x : [], idOk = x => typeof x === 'string' && /^[a-z0-9-]{4,24}$/.test(x) && !(x in {});
function controle(o) {
  const r = { listes: [], cours: [], ctrl: [] };
  for (const l of lst(o?.listes).slice(0, 30)) { const mots = lst(l?.mots).slice(0, 60).map(w => l.k === 'en' ? { m: tx(w?.m, 60), tr: tx(w?.tr, 100), df: tx(w?.df), de: tx(w?.de), ex: tx(w?.ex), bo: tx(w?.bo, 60), bt: tx(w?.bt, 100) } : { m: tx(w?.m, 60), ph: tx(w?.ph) }).filter(w => w.m && (l.k === 'di' || w.tr)); if (idOk(l?.id) && ['en', 'di'].includes(l.k) && mots.length) r.listes.push({ id: l.id, k: l.k, t: tx(l.t, 80) || 'Mes mots', cree: +l.cree || Date.now(), mots, ...(semOk(l.s) && { s: l.s }), ...(netNs(l.ns) && { ns: netNs(l.ns) }), ...(netTxt(l.txt) && { txt: netTxt(l.txt) }) }); }
  for (const c of lst(o?.cours).slice(0, 30)) { const qcm = lst(c?.qcm).slice(0, 20).map(q => ({ t: tx(q?.t), r: tx(q?.r, 150), f: lst(q?.f).slice(0, 2).map(x => tx(x, 150)), ex: tx(q?.ex) })).filter(q => q.t && q.r && q.f.length === 2 && q.f.every(Boolean)), e = lst(c?.e).slice(0, 20).map(x => tx(x, 600)).filter(Boolean);
    if (!idOk(c?.id) || Object.hasOwn(CH, c.id) && !CH[c.id].perso || !Object.hasOwn(MAT, c.mat) || !e.length) continue;
    const exos = lst(c.exos).slice(0, 20).map(x => ({ t: typeof x?.t === 'string' ? x.t.slice(0, 500) : '', r: tx(x?.r, 30), u: tx(x?.u, 20), ex: tx(x?.ex) })).filter(x => x.t && nombre(x.r)), cartes = lst(c.cartes).slice(0, 20).map(x => ({ q: tx(x?.q, 200), r: tx(x?.r, 200) })).filter(x => x.q && x.r); if (!qcm.length && !exos.length && !cartes.length) continue;
    const d = { id: c.id, t: tx(c.t, 80) || 'Mon cours', mat: c.mat, cree: +c.cree || Date.now(), e, p: tx(c.p, 600), qcm, exos, cartes, genre: c.genre === 'exos' ? 'exos' : 'lecon', theme: Object.hasOwn(THEMES, tx(c.theme, 20)) ? c.theme : '', voc: lst(c.voc).slice(0, 20).map(v => ({ m: tx(v?.m, 60), d: tx(v?.d) })).filter(v => v.m && v.d), dates: lst(c.dates).slice(0, 20).map(v => ({ a: tx(v?.a, 20), e: tx(v?.e, 160) })).filter(v => v.a && v.e) };
    if (/\[[^\[\]]+\]/.test(tx(c.trou, 800))) { d.trou = tx(c.trou, 800); d.intrus = lst(c.intrus).slice(0, 4).map(x => tx(x, 40)).filter(Boolean); } r.cours.push(d); }
  for (const c of lst(o?.ctrl).slice(0, 30)) if (idOk(c?.id) && /^\d{4}-\d\d-\d\d$/.test(c.d) && Object.hasOwn(MATC, c.m)) r.ctrl.push({ id: c.id, d: c.d, m: c.m, ch: tx(c.ch, 30), t: tx(c.t, 80), maj: +c.maj || Date.now() });
  return r;
}
const compte = r => [[r.cours.length, 'leçon ou devoir', 'leçons ou devoirs'], [r.listes.length, 'liste de mots', 'listes de mots'], [r.ctrl.length, 'contrôle', 'contrôles']].filter(x => x[0]).map(([n, a, b]) => `${n} ${n > 1 ? b : a}`).join(', ');

/* ---------- Côté parent ---------- */
const aEnvoyer = () => [...mesCours().map(c => ['cours', c.id, c.t, MAT[c.mat]]), ...Object.values(S.listes).sort((a, b) => b.cree - a.cree).map(l => ['listes', l.id, l.t, NOM[l.k] + ', ' + semTxt(l).toLowerCase()]), ...ctrls().map(c => ['ctrl', c.id, MATC[c.m] + ' : ' + sujetC(c), 'Contrôle dans ' + dans(c.d).toLowerCase()])];
V.envoi = () => { const L = aEnvoyer(); return barre('pa', 'Envoyer à l’enfant', 'listes') + `<main>${env.lien ? `<section class="card"><h2>Le lien est prêt</h2><p>Envoyez-le sur l’appareil de l’enfant, par message. En l’ouvrant, l’appli propose d’ajouter : ${h(env.quoi)}.</p><textarea id="lienenvoi" readonly rows="4">${h(env.lien)}</textarea><button class="btn" data-a="copie">${env.ok ? 'Copié !' : 'Copier le lien'}</button>${env.ok === 0 ? '<p class="av" role="alert">La copie n’a pas marché. Sélectionnez le lien à la main.</p>' : ''}<p class="info">Si le message coupe le lien, copiez-le en entier, puis collez-le dans l’appli de l’enfant : « Réglages », « Recevoir ». Toute personne qui a ce lien peut lire ce qu’il contient.</p>${env.lien.length > 8000 ? '<p class="av">Ce lien est très long. S’il est coupé, envoyez moins de choses à la fois.</p>' : ''}</section><button class="btn gris" data-a="envoi">Choisir autre chose</button>`
  : `<section class="card"><h2>Que voulez-vous envoyer ?</h2>${L.length ? L.map(([, id, t, s]) => `<label class="chk" style="font-size:17px"><input type="checkbox" data-env="${h(id)}" ${env.ids.includes(id) ? 'checked' : ''}><span>${h(t)}<br><span class="info" style="font-weight:400">${h(s)}</span></span></label>`).join('') : '<p class="info">Ajoutez d’abord un cours, une liste ou un contrôle.</p>'}</section><button class="btn" data-a="lien" ${env.ids.length ? '' : 'disabled'}>Préparer le lien</button>`}</main>`; };
const carteEnvoi = () => !EN_LIGNE ? '' : `<section class="card"><h2>Appli de l’enfant</h2><p class="info">Elle s’ouvre sur son appareil, sans compte et sans IA.</p><button class="btn" data-a="envoi">Envoyer des cours et des mots</button><a href="${LIEN}" target="_blank" rel="noopener">Ouvrir l’appli de l’enfant</a></section>`;
Object.assign(A, {
  envoi(d) { env = { ids: d.id ? [d.id] : aEnvoyer().map(x => x[1]) }; va('envoi'); },
  async lien() { const p = { listes: [], cours: [], ctrl: [] }; for (const id of env.ids) { if (S.cours[id]) p.cours.push(S.cours[id]); else if (S.listes[id]) p.listes.push(S.listes[id]); else if (S.ctrl[id]) p.ctrl.push({ id, ...S.ctrl[id] }); } const r = controle(JSON.parse(JSON.stringify(p))); env.quoi = compte(r); env.lien = LIEN + '#recu=' + await emballe(r); dessine(); scrollTo(0, 0); },
  async copie() { try { await navigator.clipboard.writeText(env.lien); env.ok = 1; } catch { env.ok = 0; $('#lienenvoi')?.select(); } dessine(); }
});
document.addEventListener('change', e => { const id = e.target.dataset.env; if (!id || !env) return; env.ids = env.ids.filter(x => x !== id); if (e.target.checked) env.ids.push(id); dessine(); });

/* ---------- Côté enfant ---------- */
V.recu = () => hero('co', 'Tu as reçu', h(compte(recu)), 'assise') + `<main><section class="card">${[...recu.cours.map(c => [c.t, (c.genre === 'exos' ? 'Devoir, ' : 'Leçon, ') + MAT[c.mat]]), ...recu.listes.map(l => [l.t, NOM[l.k] + `, ${l.mots.length} mots. ${semTxt(l)}`]), ...recu.ctrl.map(c => [MATC[c.m], 'Contrôle le ' + dateDe(c.d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })])].map(([a, b]) => `<p><b>${h(a)}</b><br><span class="info">${h(b)}</span></p>`).join('')}</section><button class="btn" data-a="accepte">Ajouter</button><button class="btn gris" data-a="refuse">Ne pas ajouter</button></main>`;
async function lisRecu(s) {
  const m = String(s).replace(/\s+/g, '').match(/(?:#recu=)?([01][A-Za-z0-9_-]{20,})$/); if (!m) return false;
  try { const r = controle(await deballe(m[1])); if (!compte(r)) return false; recu = r; va('recu'); return true; } catch { return false; }
}
async function recoit() {
  if (!ENFANT || !location.hash.startsWith('#recu=')) return; const s = location.hash; try { history.replaceState(null, '', location.pathname); } catch {}
  if (!await lisRecu(s)) { va('listes'); erreur = 'Ce lien est abîmé ou incomplet. Demande qu’on te le renvoie, ou colle-le ici en entier.'; dessine(); }
}
Object.assign(A, {
  accepte() { const r = recu; for (const l of r.listes) S.listes[l.id] = l; for (const c of r.cours) S.cours[c.id] = c; for (const { id, ...c } of r.ctrl) S.ctrl[id] = c; range(); garde(); recu = null; if (r.cours.length === 1 && !r.listes.length) va('chapitre', r.cours[0].id); else va(r.cours.length ? 'cours' : r.listes.length ? (r.listes[0].k === 'en' ? 'anglais' : 'dictee') : 'accueil'); },
  refuse() { recu = null; va('accueil'); },
  async recevoir() { erreur = ''; if (!await lisRecu($('#collerecu').value)) { erreur = 'Je ne reconnais pas ce lien. Copie-le en entier, du début à la fin.'; dessine(); } },
  otecours(d) { if (env?.sur !== d.id) { env = { sur: d.id }; return dessine(); } env = null; delete S.cours[d.id]; range(); garde(); dessine(); }
});
if (ENFANT) {
  NV.listes = 'Réglages'; sansMicro = !Reco || !S.micro; try { navigator.storage?.persist?.().catch(() => {}); } catch {}
  V.cours = () => hero('sc', 'Révision perso', 'Mes mots, mes leçons, mes devoirs.', 'lunettes') + `<main class="sc">${motsPerso()}${carteParc()}${parMatiere() || videCours('Une leçon à apprendre, un devoir à préparer ? Montre-le à tes parents : ils le prennent en photo et t’envoient un quiz, des cartes ou des exercices.')}<button class="btn gris" data-v="listes">J’ai reçu un lien</button></main>`;
  V.listes = () => brouillon ? editeur() : hero('pa', 'Réglages', 'Recevoir des cours, et la voix.', 'meca') + `<main><section class="card"><h2>Recevoir</h2><p class="info">Ouvre le lien envoyé par tes parents, ou colle-le ici.</p><label for="collerecu">Lien reçu</label><textarea id="collerecu" rows="3"></textarea>${erreur ? `<p class="av" role="alert">${h(erreur)}</p>` : ''}<button class="btn" data-a="recevoir">Ajouter</button></section>
    <section class="card"><h2>Écrire mes mots</h2><div class="chips" role="radiogroup" aria-label="Matière">${['en', 'di'].map(k => `<label class="chip ${k}"><input type="radio" name="mat" value="${k}" ${matiere === k ? 'checked' : ''}> ${NOM[k]}</label>`).join('')}</div><label for="colle">Un mot par ligne</label><textarea id="colle" placeholder="${matiere === 'en' ? 'dog = un chien&#10;cat = un chat' : 'longtemps&#10;bibliothèque'}">${h(colle)}</textarea><button class="btn gris" data-a="colle">Préparer la liste</button></section>
    <section class="card"><h2>Mes listes et mes cours</h2>${listes().map(l => `<div class="row"><span class="g"><b>${h(l.t)}</b><br><span class="info">${NOM[l.k]}, ${l.mots.length} mots. ${h(semTxt(l))}</span></span><button class="lien" data-a="modif" data-id="${h(l.id)}">Modifier</button></div>`).join('')}${mesCours().map(c => `<div class="row"><span class="g"><b>${h(c.t)}</b><br><span class="info">Cours, ${MAT[c.mat]}</span></span><button class="lien" data-a="otecours" data-id="${h(c.id)}">${env?.sur === c.id ? 'Confirmer' : 'Retirer'}</button></div>`).join('')}</section>
    <section class="card"><h2>Voix</h2>${blocVoix()}<label class="chk" style="font-size:17px"><input type="checkbox" id="lent" ${S.lent ? 'checked' : ''}> Parler plus lentement</label><div class="row"><button class="btn gris" data-a="test" data-k="fr">Essayer en français</button><button class="btn gris" data-a="test" data-k="en">Essayer en anglais</button></div>${AV}</section>
    ${Reco ? `<section class="card"><h2>Micro</h2><label class="chk" style="font-size:17px"><input type="checkbox" id="micro" ${S.micro ? 'checked' : ''}> Répondre à la voix, et exercice « Prononcer »</label><p class="info">Demande d’abord à tes parents : le navigateur peut envoyer ta voix à son éditeur pour la comprendre. L’appli ne l’enregistre pas.</p></section>` : ''}
    <button class="btn gris" data-v="aide">Aide et visite guidée</button><section class="card"><h2>Mise à jour</h2><p class="info" id="maj" role="status">${window.APPLI_DATE ? 'Version du ' + window.APPLI_DATE + '.' : ''} L’appli se met aussi à jour toute seule.</p><button class="btn gris" data-a="maj">Mettre à jour l’appli</button></section><section class="card"><h2>Mes données</h2><p class="info">Tes progrès restent sur cet appareil. Si tu effaces les données du navigateur, ils disparaissent.</p></section></main>`;
  /* Cherche une nouvelle version. Quand elle est prête, demarre.js recharge la page ; on le fait ici aussi, au cas où. */
  A.maj = async () => {
    const dit = x => { const p = $('#maj'); if (p) p.textContent = x; }, b = $('[data-a=maj]'), fin = x => { dit(x); if (b) b.disabled = false; }; if (b?.disabled) return; if (b) b.disabled = true; dit('Je cherche une nouvelle version…');
    try {
      if (!navigator.onLine) return fin('Pas d’Internet. Connecte-toi, puis réessaie.');
      const r = await navigator.serviceWorker?.getRegistration(); if (!r) return location.reload();
      await r.update(); const w = r.installing || r.waiting; if (!w) return fin('C’est bon, tu as déjà la dernière version.');
      dit('Nouvelle version trouvée. Installation en cours…');
      const ok = await new Promise(f => { const t = setTimeout(() => f(0), 60000), e = () => { if (w.state === 'activated') { clearTimeout(t); f(1); } if (w.state === 'redundant') { clearTimeout(t); f(0); } }; w.addEventListener('statechange', e); e(); });
      if (ok) location.reload(); else fin('L’installation n’a pas marché. Réessaie dans quelques minutes.');
    } catch { fin('Je n’arrive pas à chercher la mise à jour. Vérifie Internet, puis réessaie.'); }
  };
  A.colle = () => { const t = $('#colle').value, M = simple(matiere, t); colle = t; erreur = ''; if (!M.length) return dessine(); brouillon = { k: matiere, s: semDefaut(), t: 'Liste du ' + new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }), note: '', mots: M }; colle = ''; dessine(); scrollTo(0, 0); };
  document.addEventListener('change', e => { if (e.target.id === 'micro') { S.micro = e.target.checked; sansMicro = !S.micro; local(); } });
  addEventListener('hashchange', recoit); speechSynthesis?.addEventListener?.('voiceschanged', () => { if (vue === 'listes' && !ses && !J && !brouillon && !document.activeElement?.matches('textarea,select')) dessine(); });
}
