/* Progrès sur un autre appareil, par un serveur (dépôt Piano, dossier « serveur »). Désactivé par défaut : rien ne part tant qu'on ne l'a pas autorisé dans les réglages, puis entré un code.
   Cette appli a son propre code et ses propres données : rien de commun avec les comptes de l'appli Piano ni avec les autres applis.
   Le serveur garde un carnet numéroté par élève, avec les scores et la progression. L'appli lit, réunit, puis n'écrit que si quelque chose a changé ;
   si un autre appareil est passé entre-temps, le serveur refuse et on recommence. Partie commune à CM2 et Brevet, jusqu'à la ligne « Propre à cette appli ». */
function relieur(o) { /* o : appli, cle, fusion(carnet ou null, qui) → texte, pose(carnet, qui), reponses(), occupe(), peint(nouveautés).
   qui : 'ici' si seul cet appareil a changé depuis la dernière fois, 'la' si c'est seulement le serveur, 'deux' si les deux ont changé. */
  const SRV = 'https://piano.all-intelligent.workers.dev';
  const json = s => { try { const x = JSON.parse(s); return x && typeof x === 'object' && !Array.isArray(x) ? x : null; } catch { return null; } }, entier = x => Number.isInteger(x) && x >= 0 ? x : 0;
  const lu = k => { try { return json(localStorage.getItem(k)); } catch { return null; } };
  const hache = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };
  /* F : {code, n : numéro du carnet, v : version connue ici, h : empreinte de ce qui est déjà envoyé, quand} */
  let F = lu(o.cle), encours = false, attente = null, timer = 0; if (F && !(typeof F.code === 'string' && F.code && entier(F.n))) F = null;
  /* Rien ne part et rien n'arrive tant que « Autoriser la synchronisation » n'est pas activé dans les réglages. Par défaut, c'est désactivé, même si l'appareil a déjà un code. */
  const CLEOK = o.cle + '-ok'; let permis = false; try { permis = localStorage.getItem(CLEOK) === '1'; } catch { /* stockage bloqué */ }
  const notePermis = x => { permis = x; try { if (x) localStorage.setItem(CLEOK, '1'); else localStorage.removeItem(CLEOK); } catch { /* stockage bloqué */ } };
  /* p : code propre à cette appli. Avant, c'était le code familial du piano : on l'oublie ici. */
  const ancien = F && !F.p;
  const E = { mot: '', choix: null, efface: false, voir: false, montre: false, parent: '' };
  const garde = () => { try { if (F) localStorage.setItem(o.cle, JSON.stringify(F)); else localStorage.removeItem(o.cle); } catch { /* stockage bloqué */ } };
  if (ancien) { F = null; garde(); E.mot = 'Cette appli a maintenant son propre code. Demande-le à un parent. Tes progrès sont toujours ici.'; }
  const MOTS = { autorisation: 'Ce n’est pas le bon code d’autorisation. Demandez-le au créateur de l’appli.', 'creation-fermee': 'Le créateur de l’appli n’a pas encore ouvert cette fonction.', plein: 'Il n’y a plus de place pour une nouvelle famille. Demandez au créateur de l’appli.', 'code-court': 'Ce code est trop court ou trop répétitif : 12 caractères ou plus.', 'code-simple': 'Choisis un autre code : celui-ci sert déjà ailleurs.', code: 'Ce code n’est pas le bon.', 'trop-essais': 'Trop d’essais. Réessaie dans une heure.', 'trop-gros': 'Il y a trop de progrès pour le serveur.', adresse: 'Le serveur n’est pas encore à jour. Réessaie plus tard.' };
  async function api(m, p, corps, code = F?.code) {
    if (!permis && m !== 'DELETE') throw { code: 'arret', mot: 'La synchronisation est désactivée.' }; /* effacer du serveur reste possible */
    let r; try { r = await fetch(SRV + '/carnets/' + o.appli + p, { method: m, body: corps, headers: { authorization: 'Bearer ' + encodeURIComponent(code || '') } }); } catch { throw { code: 'reseau', mot: navigator.onLine ? 'Le serveur ne répond pas.' : 'Pas d’Internet pour l’instant.' }; }
    const x = await r.json().catch(() => ({})); if (r.ok || r.status === 409) return x.erreur === 'conflit' ? { ...x, conflit: true } : x;
    throw { code: x.erreur, mot: MOTS[x.erreur] || 'Le serveur a un souci. Réessaie plus tard.' };
  }
  async function sync(dit) {
    if (!F || !permis || encours) return; encours = true; const moi = F; let vu = false; clearTimeout(timer); if (dit) { E.mot = 'Synchronisation…'; o.peint(); }
    try {
      for (let k = 0; ; k++) {
        if (k > 4) throw { mot: 'Un autre appareil écrit en même temps. Réessaie.' };
        const c = (await api('GET', '')).carnets.find(x => x.n === moi.n); if (F !== moi) return;
        if (!c && moi.v) { F = null; garde(); E.mot = 'Ces progrès ont été effacés du serveur. Ils restent sur cet appareil, qui est maintenant déconnecté.'; break; }
        if (c && c.v === moi.v && hache(o.fusion(null)) === moi.h) break;
        let d = null; if (c) { try { d = await api('GET', '/' + moi.n); } catch (e) { if (e.code === 'absent') continue; throw e; } if (F !== moi) return; }
        /* d'ici à l'envoi, aucune attente : rien de ce qui se joue ne peut se perdre */
        const D = d && json(d.doc) || null, neuf = !!d && d.v !== moi.v, qui = !neuf ? 'ici' : moi.h && hache(o.fusion(null)) === moi.h ? 'la' : 'deux', pris = neuf && o.occupe(), t = qui === 'la' ? d.doc : o.fusion(D, qui); if (neuf && !pris && D) { o.pose(D, qui); vu = true; } const h = hache(o.fusion(null));
        let v = d?.v; if (!d || t !== d.doc) { const x = await api('PUT', `/${moi.n}?base=${d ? d.v : 0}&r=${o.reponses()}`, t); if (F !== moi) return; if (x.conflit) continue; v = x.v; }
        /* pendant un exercice, on envoie sans toucher à l'écran : les nouveautés seront prises juste après */
        if (!pris) { moi.v = v; moi.h = h; } break;
      }
      if (F) { F.quand = Date.now(); garde(); E.mot = ''; }
    } catch (e) { if (!e.mot) console.warn('synchronisation', e); if (permis && F === moi && (dit || e.code === 'code')) E.mot = (e.mot || 'La synchronisation a échoué.') + (e.code === 'code' ? ' Déconnecte cet appareil, puis entre le nouveau code.' : ''); }
    finally { encours = false; o.peint(vu); }
  }
  /* Connexion : on vérifie le code, puis l'élève dit quels progrès sont les siens. Deux élèves ne sont jamais mélangés sans qu'on l'ait choisi. */
  async function entre(code) {
    if (!permis) return;
    code = String(code || '').trim(); if (!code) { E.mot = 'Écris d’abord le code.'; return o.peint(); } if (encours) return; encours = true; E.mot = 'Connexion…'; o.peint();
    try { const L = (await api('GET', '', undefined, code)).carnets; E.mot = ''; E.voir = false; if (L.length) E.choix = { code, L }; else { F = { code, n: 1, v: 0, h: '', p: 1 }; garde(); } } catch (e) { E.mot = e.mot || 'La connexion a échoué.'; }
    encours = false; o.peint(); if (F) return sync(true);
  }
  /* Un parent crée le code de sa famille avec le code d'autorisation donné par le créateur de l'appli, jamais gardé ici. */
  const NOMS = 'lune tigre velours marimba citron nuage plume cerise phare sable violon renard moulin galet orange bateau sapin menthe jardin cactus flocon tambour hibou cascade biscuit safran lagune papillon corail noisette pivoine cabane dauphin myrtille boussole girafe olive vanille castor tulipe rivage amande loutre harpe dune brioche koala valse satin colline panda mandarine crayon tortue ruche falaise cannelle lavande gazelle prune banjo lotus chalet'.split(' ');
  const propose = () => { const M = [], R = crypto.getRandomValues(new Uint32Array(40)); for (let i = 0; M.length < 4; i++) { const m = NOMS[R[i] % NOMS.length]; if (!M.includes(m)) M.push(m); } return M.join('-') + '-' + (10 + R[39] % 90); };
  async function cree(admin, code) {
    admin = String(admin || '').trim(); code = String(code || '').trim(); if (!admin || !code) { E.mot = 'Il faut le code d’autorisation et le nouveau code.'; return o.peint(); } if (encours) return; encours = true; E.mot = 'Enregistrement…'; o.peint(); let ok = false;
    try { await api('PUT', '/code', JSON.stringify({ code }), admin); ok = true; E.parent = ''; } catch (e) { E.mot = e.mot || 'L’enregistrement a échoué.'; }
    encours = false; if (ok) { await entre(code); if (F) E.montre = true; } o.peint();
  }
  const libre = () => [1, 2, 3, 4, 5, 6].find(n => !E.choix.L.some(c => c.n === n));
  function prend(n) { if (!E.choix) return; const k = n ? +n : libre(); if (!k) return; F = { code: E.choix.code, n: k, v: 0, h: '', p: 1 }; E.choix = null; garde(); return sync(true); }
  function sort(mot = 'Cet appareil est déconnecté. Tes progrès restent ici.') { if (F) notePermis(false); F = null; E.choix = null; E.efface = E.montre = false; E.parent = ''; E.mot = mot; garde(); o.peint(); }
  async function efface() { if (!F) return; if (!E.efface) { E.efface = true; return o.peint(); } E.efface = false; try { await api('DELETE', '/' + F.n); sort('Tes progrès sont effacés du serveur. Ils restent sur cet appareil.'); } catch (e) { E.mot = e.mot || 'L’effacement a échoué.'; o.peint(); } }
  function autorise(x) { notePermis(!!x); E.mot = ''; E.choix = null; E.efface = E.voir = E.montre = false; E.parent = ''; o.peint(); if (x && F) return sync(true); }
  const date = t => new Date(t).toLocaleString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  /* Envoi sans bouton : peu après une réponse, quand on quitte l'appli, quand on y revient. */
  const change = () => F && hache(o.fusion(null)) !== F.h;
  setInterval(() => { if (F && !document.hidden && navigator.onLine !== false && !encours && (change() || Date.now() - (F.quand || 0) > 6e5) && !(o.occupe() && !change())) sync(); }, 3e4);
  document.addEventListener('visibilitychange', () => { if (F && (document.hidden ? change() : Date.now() - (F.quand || 0) > 6e4)) sync(); });
  addEventListener('online', () => sync()); setTimeout(() => sync(), 1500);
  return { E, sync, entre, prend, sort, efface, date, libre, get F() { return F; }, cree, propose, autorise, get permis() { return permis; }, get actif() { return !!F && permis; } };
}
/* Réunit deux carnets clé par clé : mieux(a, b) dit si b doit remplacer a. Les clés sont triées, pour que deux appareils d'accord écrivent le même texte. */
const reunitCles = (a, b, mieux) => { const r = { ...a }; for (const [k, v] of Object.entries(b || {})) if (!Object.hasOwn(r, k) || mieux(r[k], v)) r[k] = v; return r; };
const texteStable = x => JSON.stringify(x, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map(c => [c, v[c]])) : v);

/* ---------- Propre à cette appli ---------- */
/* Ce qui part : résultats par question et par mot, erreurs à revoir, évaluations, niveaux, jours travaillés, chapitres pas encore vus, bilans. Un mot est remplacé par une empreinte.
   Ce qui ne part jamais : prénom, listes de mots, cours et devoirs reçus, contrôles, réglages. */
if (ENFANT) {
  const empreinte = s => { let a = 7, b = 11; for (const c of s) { const x = c.codePointAt(0); a = Math.imul(a ^ x, 2654435761); a ^= a >>> 15; b = Math.imul(b ^ x, 1597334677); b ^= b >>> 13; } return '~' + (a >>> 0).toString(36) + (b >>> 0).toString(36); };
  const num = (v, a, b) => typeof v === 'number' && Number.isFinite(v) && v >= a && v <= b, obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, jourOk = k => /^\d{4}-\d\d-\d\d$/.test(k), suite = a => Array.isArray(a) && a.length <= 12 && a.every(x => x === 0 || x === 1), paire = v => Array.isArray(v) && v.length === 2 && num(v[0], 0, 1e5) && num(v[1], 0, 1e5);
  const tri = (o, ok, f) => Object.fromEntries(Object.entries(obj(o)).filter(([k, v]) => !(k in {}) && ok(k, v)).map(([k, v]) => [k, f(v)]));
  const chOk = id => /^[a-z0-9-]{1,40}$/.test(id), perso = id => !!CH[id]?.perso || !!S.cours[id];
  /* Ce qui arrive du serveur est relu champ par champ, comme un lien reçu. */
  const propre = D => ({
    prog: tri(D.prog, (k, v) => /^(en|di):~[a-z0-9]{2,16}$|^q:[a-z0-9-]{1,40}:[mx]?\d{1,3}$/.test(k) && num(v?.n, 1, 1e6) && num(v.b, 0, 5) && jourOk(v.d), v => ({ b: v.b, n: v.n, d: v.d })),
    niv: tri(D.niv, (k, v) => chOk(k) && [1, 2, 3].includes(v?.l), v => ({ l: v.l, n: num(v.n, 0, 1e6) ? v.n : 0, s: num(v.s, -2, 2) ? v.s : 0 })),
    jours: tri(D.jours, (k, v) => jourOk(k) && num(v, 1, 1e5), v => v),
    non: tri(D.non, (k, v) => chOk(k) && num(v?.maj, 1, 9e15), v => ({ v: v.v ? 1 : 0, maj: v.maj })),
    college: tri(D.college, jourOk, v => tri(v, (m, x) => Object.hasOwn(MAT, m) && paire(x), x => [...x])),
    rad: tri(D.rad, (k, v) => /^((t|p):)?[a-z0-9-]{1,40}$/.test(k) && num(v?.n, 0, 1e6) && suite(v.f) && v.f.length <= 5 && suite(v.l), v => ({ n: v.n, f: [...v.f], l: [...v.l] })),
    err: tri(D.err, (k, v) => /^[a-z0-9-]{1,40}:[mx]?\d{1,3}$/.test(k) && [0, 1, 2].includes(v?.k) && num(v.maj, 1, 9e15), v => ({ k: v.k, maj: v.maj })),
    diag: tri(D.diag, (m, v) => Object.hasOwn(MAT, m) && jourOk(v?.d) && num(v.maj, 1, 9e15) && num(v.ok, 0, 99) && num(v.n, 1, 99) && Array.isArray(v.f) && v.f.length < 99 && v.f.every(x => Object.hasOwn(CH, x) && !perso(x)), v => ({ d: v.d, maj: v.maj, ok: v.ok, n: v.n, f: [...v.f] })),
    rj: tri(D.rj, k => Object.hasOwn(MAT, k), v => tri(v, (k, x) => jourOk(k) && paire(x), x => [...x]))
  });
  const secret = k => { const i = k.indexOf(':'), t = k.slice(0, i); return t === 'en' || t === 'di' ? t + ':' + empreinte(k.slice(i + 1)) : k; };
  const ici = () => propre({ prog: Object.fromEntries(Object.entries(S.prog).filter(([k]) => !k.startsWith('q:') || !perso(k.split(':')[1])).map(([k, v]) => [secret(k), v])), niv: S.niv, jours: S.jours, non: Object.fromEntries(Object.entries(S.non).filter(([k]) => !perso(k))), college: S.college, rad: Object.fromEntries(Object.entries(S.rad || {}).filter(([k]) => !perso(k))), err: Object.fromEntries(Object.entries(S.err || {}).filter(([k]) => !perso(k.split(':')[0]))), diag: S.diag || {}, rj: S.rj || {} });
  const plusDe = (a, b) => b.n > a.n || b.n === a.n && texteStable(b) > texteStable(a);
  const dernier = (a, b) => b.maj > a.maj || b.maj === a.maj && texteStable(b) > texteStable(a);
  const reunitJours = (a, b) => reunitCles(a, b, (x, y) => y[1] > x[1] || y[1] === x[1] && y[0] > x[0]), derniers = o => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a < b ? 1 : -1).slice(0, 60));
  const ensemble = (a, b) => ({ prog: reunitCles(a.prog, b.prog, plusDe), niv: reunitCles(a.niv, b.niv, plusDe), jours: reunitCles(a.jours, b.jours, (x, y) => y > x), non: reunitCles(a.non, b.non, (x, y) => y.maj > x.maj), college: reunitCles(a.college, b.college, (x, y) => texteStable(y) > texteStable(x)), rad: reunitCles(a.rad, b.rad, plusDe), err: reunitCles(a.err, b.err, dernier), diag: reunitCles(a.diag, b.diag, dernier), rj: Object.fromEntries([...new Set([...Object.keys(a.rj), ...Object.keys(b.rj)])].map(m => [m, derniers(reunitJours(a.rj[m] || {}, b.rj[m]))])) });
  const SY = relieur({
    appli: 'cm2', cle: 'objectif-cm2-serveur',
    fusion: D => texteStable(D ? ensemble(propre(D), ici()) : ici()),
    pose(D) {
      const r = ensemble(ici(), propre(D)), mots = {}; for (const l of listes()) for (const w of l.mots) { const k = cle(l.k, w.m); mots[secret(k)] = k; } for (const k of Object.keys(S.prog)) mots[secret(k)] = k;
      for (const [k, v] of Object.entries(r.prog)) { const x = k.startsWith('q:') ? k : mots[k]; if (x) S.prog[x] = { ...v }; } /* un mot inconnu ici attend sur le serveur */
      for (const c of ['niv', 'non', 'rad', 'err', 'diag']) S[c] = { ...S[c], ...r[c] }; S.jours = r.jours; S.college = r.college; S.rj = r.rj; local();
    },
    reponses: () => Object.values(S.rad || {}).reduce((a, r) => a + (r.n || 0), 0),
    occupe: () => !!(ses || J || brouillon || recu) || !!document.activeElement?.matches('textarea,select,input'),
    peint(vu) { const c = $('#srv'); if (c) { redSrv(); return; } if (vu && !ses && !J && !brouillon && !recu && ['accueil', 'progres', 'matieres', 'matiere', 'cours'].includes(vue) && !document.activeElement?.matches('textarea,select,input')) dessine(); }
  });
  const nb = n => `${n} réponse${n > 1 ? 's' : ''}`;
  const redSrv = () => { const V9 = [...document.querySelectorAll('#srv input')].map(x => [x.id, x.value]); $('#srv').outerHTML = carteSrv(); for (const [i, v] of V9) { const x = document.getElementById(i); if (x && v) x.value = v; } };
  const carteOuverte = () => { const F = SY.F, E = SY.E, mot = E.mot ? `<p class="info" role="status">${h(E.mot)}</p>` : '<p role="status" hidden></p>'; return `<section class="card" id="srv"><h2>Mes progrès sur un autre appareil</h2>${F ? `<p>Élève ${F.n}. ${F.quand ? 'Dernière synchronisation : ' + h(SY.date(F.quand)) + '.' : ''}</p>${mot}<button class="btn gris" data-a="srvsync">Synchroniser</button><button class="lien" data-a="srvmontre">${E.montre ? 'Masquer le code' : 'Afficher le code'}</button>${E.montre ? `<p><b>${h(F.code)}</b></p>` : ''}<button class="lien" data-a="srvsort">Déconnecter cet appareil</button><button class="lien" data-a="srveff">${E.efface ? 'Confirmer : effacer mes progrès du serveur' : 'Effacer mes progrès du serveur'}</button>`
    : E.choix ? `<p>Quels progrès sont les tiens ?</p>${E.choix.L.map(c => `<button class="btn gris" data-a="srvprend" data-n="${+c.n}">Élève ${+c.n} : ${nb(+c.r || 0)}, ${h(new Date(c.t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }))}</button>`).join('')}${SY.libre() ? '<button class="btn gris" data-a="srvprend">Aucun, je commence les miens</button>' : ''}<p class="info">Les réponses données ici s’ajouteront à celles que tu choisis. On ne peut pas les séparer ensuite.</p><button class="lien" data-a="srvsort">Annuler</button>`
    : E.parent ? `<p>Parents : cette fonction est à demander au créateur de l’appli. S’il l’autorise, il vous donne un code d’autorisation.</p><label for="srvadm">Code d’autorisation</label><input type="password" id="srvadm" maxlength="100" autocomplete="off" autocapitalize="off" spellcheck="false"><label for="srvneuf">Votre nouveau code pour l’appli CM2</label><input type="text" id="srvneuf" maxlength="100" autocomplete="off" autocapitalize="off" spellcheck="false" value="${h(E.parent)}">${mot}<div class="pile"><button class="lien" data-a="srvautre">Autre proposition</button><button class="btn" data-a="srvcree">Enregistrer ce code</button><button class="lien" data-a="srvparent">Annuler</button></div><p class="info">Notez votre nouveau code : il sera demandé sur l’autre appareil. Il ouvre un espace réservé à votre famille, dans cette appli seulement. Le code d’autorisation n’est pas gardé ici.</p>`
    : `<p class="info">Avec le code de ta famille, tes scores te suivent sur un autre appareil. Ton prénom, tes mots et tes cours restent ici.</p><label for="srvcode">Code de ta famille pour l’appli CM2</label><input type="${E.voir ? 'text' : 'password'}" id="srvcode" maxlength="100" autocomplete="off" autocapitalize="off" spellcheck="false">${mot}<button class="lien" data-a="srvvoir" aria-pressed="${E.voir}">${E.voir ? 'Masquer le code' : 'Afficher le code'}</button><button class="btn" data-a="srventre">Se connecter</button><button class="lien" data-a="srvparent">Parents : créer notre code</button>`}</section>`; };
  /* La carte ne montre le code et la connexion qu'une fois la synchronisation autorisée. */
  const carteSrv = () => { const inter = `<label class="chk" style="font-size:17px"><input type="checkbox" id="srvok" ${SY.permis ? 'checked' : ''}> Autoriser la synchronisation</label>`; if (SY.permis) return carteOuverte().replace('</h2>', '</h2>' + inter); const E = SY.E;
    return `<section class="card" id="srv"><h2>Mes progrès sur un autre appareil</h2>${inter}<p class="info">${SY.F ? 'C’est désactivé : plus rien ne part. Tes progrès déjà envoyés sont encore sur le serveur.' : 'C’est désactivé : tes progrès restent seulement sur cet appareil. Cette fonction est à demander au créateur de l’appli, qui donne un code d’autorisation.'}</p><p class="info" role="status" ${E.mot ? '' : 'hidden'}>${h(E.mot)}</p>${SY.F ? `<button class="lien" data-a="srveff">${E.efface ? 'Confirmer : effacer mes progrès du serveur' : 'Effacer mes progrès du serveur'}</button>` : ''}</section>`; };
  document.addEventListener('change', e => { if (e.target.id === 'srvok') { SY.autorise(e.target.checked); $('#srvok')?.focus(); } });
  Object.assign(A, {
    srvsync() { return SY.sync(true); }, srventre() { return SY.entre($('#srvcode').value); }, srvparent() { SY.E.parent = SY.E.parent ? '' : SY.propose(); SY.E.mot = ''; redSrv(); }, srvautre() { $('#srvneuf').value = SY.propose(); }, srvcree() { return SY.cree($('#srvadm').value, $('#srvneuf').value); }, srvmontre() { SY.E.montre = !SY.E.montre; redSrv(); }, srvprend(d) { return SY.prend(d.n); }, srvsort() { SY.sort(SY.F ? undefined : ''); }, srveff() { return SY.efface(); },
    srvvoir() { const c = $('#srvcode'), v = c.value; SY.E.voir = !SY.E.voir; $('#srv').outerHTML = carteSrv(); $('#srvcode').value = v; $('#srvcode').focus(); }
  });
  const vl0 = V.listes; V.listes = (...a) => { const t = vl0(...a), i = t.lastIndexOf('<section class="card"><h2>Mes données</h2>'); if (i < 0) return t; return t.slice(0, i) + carteSrv() + (SY.actif ? t.slice(i).replace('Tes progrès restent sur cet appareil. Si tu effaces les données du navigateur, ils disparaissent.', 'Tes scores sont aussi sur le serveur du créateur de l’appli, dans un espace réservé à ta famille. Le reste est seulement sur cet appareil.') : t.slice(i)); };
}
