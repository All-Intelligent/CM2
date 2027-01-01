/* Répondre à la voix : dire une réponse, un nombre, ou épeler un mot lettre par lettre. Ce qui est compris est montré, et l'élève valide : une erreur du micro ne compte jamais comme une faute. */
const SANSA = s => String(s).normalize('NFD').replace(/\p{M}/gu, '').replace(/œ/g, 'oe').replace(/[’ʼ`]/g, "'").toLowerCase();
const NB9 = { zero: 0, un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, vingt: 20, vingts: 20, trente: 30, quarante: 40, cinquante: 50, soixante: 60, cent: 100, cents: 100, mille: 1000, million: 1e6, millions: 1e6 };
const DEN9 = { demi: 2, demie: 2, demis: 2, tiers: 3, quart: 4, quarts: 4, cinquieme: 5, sixieme: 6, septieme: 7, huitieme: 8, neuvieme: 9, dixieme: 10, centieme: 100, millieme: 1000 };
/* « quatre-vingt-dix-sept » → 97, « trois quarts » → 3/4, « quatre virgule cinq » → 4,5 */
function chiffres(txt) {
  const T = SANSA(txt).replace(/(\d)[\s\u202f\u00a0.](?=\d{3}(?!\d))/g, '$1').replace(/(\d)\s*-\s*(?=\d)/g, '$1 ').replace(/([a-z])-(?=[a-z])/g, '$1 ').split(/\s+/).filter(Boolean), O = []; let c = null, t = 0, av = '';
  const vide = () => { if (c != null || t) O.push(String(t + (c || 0))); c = null; t = 0; av = ''; };
  T.forEach((w, i) => {
    if (Object.hasOwn(NB9, w)) { const v = NB9[w];
      if (v === 100) c = (c || 1) * 100; else if (v === 1000) { t += (c || 1) * 1000; c = 0; } else if (v === 1e6) { t += (c || 1) * 1e6; c = 0; }
      else if (v === 20 && av === 'quatre') c += 76; else { if (c != null && av && av !== 'et' && v < 100 && !((c % 100 >= 20 && v < 20) || c % 100 === 0 || (c % 100 === 10 && v > 6 && v < 10))) vide(); c = (c || 0) + v; }
      av = w; return; }
    if (w === 'et' && c != null && ['un', 'une', 'onze'].includes(T[i + 1])) { av = 'et'; return; }
    vide(); const d = w.replace(/iemes$/, 'ieme'); if (Object.hasOwn(DEN9, d) && /^\d+$/.test(O.at(-1) || '')) O.push('/', String(DEN9[d])); else O.push(w === 'virgule' ? ',' : w); });
  vide(); return O.join(' ').replace(/(\d)\s*,\s*(?=\d)/g, '$1,').replace(/(\d)\s*(?:sur|\/)\s*(?=\d)/g, '$1/').replace(/(\d)\s+plus\s+(?=\d)/g, '$1 + ');
}
const UNI9 = [[/centimetres? carres?|cm²/g, 'cm2'], [/decimetres? carres?|dm²/g, 'dm2'], [/metres? carres?|m²/g, 'm2'], [/kilometres?[ -]*(?:\/|par )?[ -]*heures?|km\/h/g, 'kmh'], [/kilometres?/g, 'km'], [/centimetres?/g, 'cm'], [/millimetres?/g, 'mm'], [/\bmetres?/g, 'm'], [/kilogrammes?|kilos?/g, 'kg'], [/\bgrammes?/g, 'g'], [/centilitres?/g, 'cl'], [/\blitres?/g, 'l'], [/euros?/g, '€'], [/degres?( celsius)?|° ?c\b/g, '°'], [/pour ?cents?/g, '%'], [/\bheures?/g, 'h'], [/\bminutes?/g, 'min'], [/\bsecondes?/g, 's']];
const canon = s => { let x = chiffres(SANSA(s).replace(/pour ?cents?/g, '%')); for (const [r, v] of UNI9) x = x.replace(r, v); return x.replace(/[^\p{L}\d,/+%€°]/gu, '').replace(/,(?!\d)/g, '').replace(/^(?:c'?est|cest)(?=.{2})/, ''); };
/* Clé sonore grossière : « poussent », « pousse » et « pousses » se ressemblent à l'oral. */
const sonore = s => SANSA(s).split(/[^a-z\d,/]+/).filter(Boolean).map(w => /\d/.test(w) ? w : w.replace(/ph/g, 'f').replace(/h/g, '').replace(/(?:ais|ait|aient|ez|er|ees?|es?t?)$/, x => x.length > 1 && /^(ai|er|ez)/.test(x) ? '1' : '').replace(/ent$/, '').replace(/[stdxpzc]+$/, '').replace(/(.)\1/g, '$1').replace(/eau|au/g, 'o').replace(/ou$/, 'ou')).join('');
const dist = (a, b) => { const p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { let d = p[0]; p[0] = i; for (let j = 1; j <= b.length; j++) { const t = p[j]; p[j] = Math.min(p[j] + 1, p[j - 1] + 1, d + (a[i - 1] === b[j - 1] ? 0 : 1)); d = t; } } return p[b.length]; };
const RANG = [/^(?:la |le |reponse |numero |c'est |choix )*(?:premiere?|1re|1er|1ere|reponse (?:1|un|a)|number one|the first)\b/, /^(?:la |le |reponse |numero |c'est |choix )*(?:deuxieme|seconde?|2e|2eme|reponse (?:2|deux|b)|number two|the second)\b/, /^(?:la |le |reponse |numero |c'est |choix )*(?:troisieme|3e|3eme|reponse (?:3|trois|c)|number three|the third)\b/, /^(?:la |le |reponse |numero |c'est |choix )*(?:quatrieme|4e|4eme|derniere?|reponse (?:4|quatre|d)|number four|the last)\b/];
/* Rend {i} (réponse reconnue), {flou:1} (réponses pareilles à l'oral) ou null. */
function choisit(alts, opts) {
  for (const a of alts) { const s = SANSA(a).trim(); for (let i = 0; i < 4; i++) if (RANG[i].test(s) && !opts.some(o => canon(o) === canon(a))) { const n = i === 3 && /derniere?|last/.test(s) ? opts.length - 1 : i; if (n < opts.length) return { i: n }; } }
  const C = opts.map(canon), S9 = opts.map(sonore), num = opts.every(o => /^[\d\s\u202f.,/+]+/.test(o)); let best = null;
  for (const a of alts) { const x = canon(a); if (!x) continue;
    const pts = C.map(c => x === c ? 1 : num ? 0 : Math.max(x.length > 3 && c.length > 3 && (x.includes(c) || (c.includes(x) && x.length >= c.length * .6)) ? .88 : 0, 1 - dist(x, c) / Math.max(x.length, c.length)));
    const o = pts.map((p, i) => [p, i]).sort((p, q) => q[0] - p[0]); if (o[0][0] >= .66 && (!best || o[0][0] > best.p)) best = { p: o[0][0], i: o[0][1], ec: o[0][0] - (o[1]?.[0] ?? 0) }; }
  if (!best) return null; if (S9.some((k, j) => j !== best.i && k && k === S9[best.i]) || C.some((k, j) => j !== best.i && k === C[best.i])) return { flou: 1 };
  return best.ec < .1 ? { flou: 1 } : { i: best.i };
}
/* Nombre ou fraction à écrire au clavier */
function nombreDit(alts, frac) { for (const a of alts) { const x = chiffres(a).replace(/^(?:(?:c'est|ca fait|egale?|la reponse est|je dis)\s+)+/, ''), m = x.match(frac ? /^(\d+(?:,\d+)?(?:\/\d+)?)(?![\d,/])/ : /^(\d+(?:,\d+)?)(?![\d,/])/); if (m && !/\d/.test(x.slice(m[0].length))) return m[1]; } return null; }

/* ---------- Épeler ---------- */
const LET9 = { a: 'a ah as', b: 'b be baie bee', c: "c ce ces ses c'est cet see", d: 'd de des', e: 'e euh eux heu oeufs', f: 'f effe ef', g: "g ge j'ai geai", h: 'h hache ache ash', i: 'i hi', j: "j ji j'y gi", k: 'k ka cas', l: 'l elle el aile ailes elles', m: 'm aime em emme', n: 'n haine aine enne en', o: 'o oh au eau haut', p: 'p pe paix pet', q: 'q ku cul cu', r: 'r air ere erre aire', s: "s esse es est-ce", t: "t te the tes t'es", u: 'u hue eu', v: 'v ve', w: 'w', x: 'x ixe', y: 'y', z: 'z zede zed' };
const DIT9 = {}; for (const [l, m] of Object.entries(LET9)) for (const x of m.split(' ')) DIT9[x] = l;
const ACC9 = { aigu: '\u0301', grave: '\u0300', circonflexe: '\u0302', trema: '\u0308', cedille: '\u0327' };
function epelle(txt) { /* rend une suite de touches, ou null si ce n'est pas épelé */
  let s = net(txt); if (/^\p{Lu}{2,}$/u.test(s)) return [...s.toLowerCase()]; /* le micro a collé des lettres épelées */
  s = s.toLowerCase().replace(/trait d'union|tiret/g, '-tir-').replace(/apostrophe/g, '-apo-').replace(/\bespace\b/g, '-esp-').replace(/double v[ée]?\b/g, 'w').replace(/i grec/g, 'y').replace(/e dans l'?[oa]\b|o e dans l'?o|o e li[ée]s?/g, 'œ');
  const T = s.replace(/-(tir|apo|esp)-/g, ' #$1 ').split(/[\s,.;]+|(?<=\p{L})-(?=\p{L}(?:\b|$))/u).filter(Boolean), O = []; let dbl = 0;
  for (let i = 0; i < T.length; i++) { const w = T[i], p = SANSA(w);
    if (w === '#tir') { O.push('-'); continue; } if (w === '#apo') { O.push("'"); continue; } if (w === '#esp') { O.push(' '); continue; }
    if (/^effacer?$/.test(p)) { O.push('eff'); continue; } if (p === 'accent' || p === 'majuscule' || p === 'minuscule') continue;
    if (Object.hasOwn(ACC9, p)) { const l = O.pop(); if (!l || l.length > 2) return null; O.push((l + ACC9[p]).normalize('NFC')); continue; }
    if ((p === 'deux' || p === '2' || p === 'double') && i + 1 < T.length) { dbl = 1; continue; }
    let l = /^[éèêëàâîïôûùçœ]$/.test(w) ? w : ['et', 'hé', 'eh', 'est', 'ai'].includes(w) ? 'é' : ['bé', 'cé', 'dé', 'gé', 'pé', 'té', 'vé', 'thé'].includes(w) ? (w === 'thé' ? 't' : w[0]) : DIT9[w] || DIT9[p];
    if (!l) return null;
    O.push(l); if (dbl) O.push(l); dbl = 0; }
  return O.length ? O : null;
}

/* ---------- Micro dans les séries ---------- */
const CHOIX9 = ['cours', 'sens', 'defi'], EPEL9 = ['ecrit', 'ecoute', 'photo', 'lettres', 'texte'];
const modeVoix = q => !q || q.fini || sansMicro ? '' : q.opts ? (CHOIX9.includes(q.ty) || q.ty === 'maths' ? 'choix' : '') : ['maths', 'exo'].includes(q.ty) ? 'nombre' : EPEL9.includes(q.ty) && (q.ty !== 'photo' || q.cache) ? 'epele' : '';
const langueVoix = q => q.ty === 'defi' ? 'en-GB' : q.ty === 'cours' && CH[q.ch].mat === 'an' && !q.opts.some(o => /[àâéèêëîïôûùçœ]|\b(le|la|les|un|une|de|du|je|il|elle|j|à|ton|ma|mon|aux?|en|mai|mars|jeudi|mardi|samedi|mercredi|vendredi|lundi|habiter|aimer|partir)\b/i.test(o)) ? 'en-GB' : 'fr-FR';
const MIC9 = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
function barreVoix() {
  const q = ses && Q(), m = modeVoix(q), avant = m && ($('main .opts') || $('main .clav')); if (!avant) return; const z = document.createElement('div'); z.className = 'vx';
  z.innerHTML = `<button class="btn gris" data-a="parle">${MIC9}${q.ecoute ? 'Je t’écoute…' : m === 'epele' ? 'Épeler à la voix' : 'Répondre à la voix'}</button>${q.entendu ? `<p class="av" role="status">${h(q.entendu)}</p>` : ''}${q.dit != null ? `<div class="ret" role="status"><span>Tu as dit : <b>${h(q.opts[q.dit])}</b></span><div class="row"><button class="btn" data-a="ditok">Valider</button><button class="btn gris" data-a="ditnon">Non</button></div></div>` : ''}`;
  avant.before(z);
}
function comprend(q, alts) { /* applique ce qui a été entendu */
  const m = modeVoix(q), dit = `J’ai entendu « ${alts[0]} ». `; q.entendu = ''; q.dit = null;
  if (m === 'choix') { const r = choisit(alts, q.opts); if (!r) q.entendu = dit + 'Je ne trouve pas cette réponse. Redis-la, ou dis « la première », « la deuxième »…'; else if (r.flou) q.entendu = 'Ces réponses se ressemblent à l’oral. Dis « la première », « la deuxième »…'; else q.dit = r.i; }
  if (m === 'nombre') { const r = nombreDit(alts, q.fr); if (r == null) q.entendu = dit + 'Dis seulement le nombre.'; else { ses.val = r; q.entendu = 'J’ai compris ' + r + '. Si c’est bon, touche « Valider ».'; } }
  if (m === 'epele') { const r = alts.map(epelle).find(Boolean); if (!r) q.entendu = 'Épelle lettre par lettre, par exemple « L, O, N ». Quelques lettres à la fois, c’est plus facile.'; else { for (const c of r) touche(c); q.entendu = 'Lettres ajoutées : ' + r.filter(c => c !== 'eff').map(c => c === ' ' ? 'espace' : c).join(' ') + '. Vérifie, puis touche « Valider ».'; } }
}
Object.assign(A, {
  ditok() { const q = Q(); if (q.dit != null) repond(q.opts[q.dit]); }, ditnon() { Q().dit = null; montre(); },
  parle() {
    const q = Q(); if (!q || q.ecoute || q.fini) return; silence(); const r = new Reco(); r.lang = modeVoix(q) === 'epele' ? 'fr-FR' : langueVoix(q); r.maxAlternatives = 5; r.interimResults = false; q.ecoute = 1; q.entendu = ''; q.dit = null; montre();
    r.onresult = e => { const a = [...e.results[0]].map(x => x.transcript.trim()).filter(Boolean); q.ecoute = 0; if (ses && Q() === q && !q.fini && a.length) { comprend(q, a); montre(); $('.vx')?.scrollIntoView({ block: 'nearest' }); } };
    r.onerror = e => { if (['not-allowed', 'service-not-allowed', 'audio-capture'].includes(e.error)) { sansMicro = true; if (ses && Q() === q) $('main')?.insertAdjacentHTML('beforeend', '<p class="av" role="status">Le micro n’est pas disponible ici. Réponds avec le clavier. Pour parler, ouvre l’appli dans Chrome.</p>'); } else q.entendu = e.error === 'network' ? 'La voix a besoin d’Internet.' : 'Je n’ai rien entendu. Réessaie.'; };
    r.onend = () => { const x = q.ecoute; q.ecoute = 0; if (x && ses && Q() === q && !q.fini && !sansMicro) montre(); else if (sansMicro) $('.vx')?.remove(); }; try { r.start(); } catch { q.ecoute = 0; montre(); }
  }
});

/* ---------- Choix de la voix de l'appareil (Google sur Android, Apple sur iPhone et Mac, Microsoft sur Windows) : sans compte ---------- */
const DROLES = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i;
const noteVoix = (v, l) => (/premium|enhanced|natural|neural|améliorée|amélioré|siri/i.test(v.name) ? 6 : 0) + (v.localService ? 3 : 0) + (v.lang.replace('_', '-') === LANG[l][0] ? 4 : 0) + (/google/i.test(v.name) ? 1 : 0) + (v.default ? 1 : 0) - (DROLES.test(v.name) ? 20 : 0);
const voixPour = l => voix.filter(v => v.lang.toLowerCase().startsWith(l)).sort((a, b) => noteVoix(b, l) - noteVoix(a, l));
const nomVoix = (v, i) => { const p = { FR: 'France', CA: 'Canada', BE: 'Belgique', CH: 'Suisse', GB: 'Royaume-Uni', US: 'États-Unis', AU: 'Australie', IE: 'Irlande', IN: 'Inde', ZA: 'Afrique du Sud' }[v.lang.replace('_', '-').split('-')[1]?.toUpperCase()] || ''; const n = v.name.replace(/^(microsoft|google)\s+/i, m => m).replace(/\s*[-–(].*$/, '').trim(); const brut = /^[a-z]{2}-[a-z]{2}-x-|^(français|anglais|french|english)\b/i.test(v.name); return (brut || !n ? 'Voix ' + (i + 1) : n) + (p ? ', ' + p : '') + (v.localService ? '' : ' (en ligne)'); };
const blocVoix = () => { const X = [['fr', 'Voix française'], ['en', 'Voix anglaise']].map(([l, t]) => { const L = voixPour(l); return L.length ? `<label for="vx${l}">${t}</label><select id="vx${l}" data-vx="${l}">${L.map((v, i) => `<option value="${h(v.voiceURI)}" ${v === voixDe(l) ? 'selected' : ''}>${h(nomVoix(v, i))}</option>`).join('')}</select>` : `<p class="av">${t} : aucune sur cet appareil. Ajoutez-la dans ses réglages, à « Synthèse vocale » ou « Contenu énoncé ».</p>`; }).join('');
  return X + `<p class="info">Ces voix viennent de l’appareil : Google sur Android, Apple sur iPhone et iPad. Elles ne demandent pas de compte.${voix.some(v => !v.localService) ? ' Une voix « en ligne » a besoin d’Internet et envoie le texte lu à son éditeur.' : ''}</p>`; };
document.addEventListener('change', e => { const l = e.target.dataset?.vx; if (!l) return; S.vx = { ...S.vx, [l]: e.target.value }; local(); silence(); appareil(l === 'fr' ? 'Bonjour ! Voici ma voix.' : 'Hello! This is my voice.', l, .9).catch(() => {}); });
