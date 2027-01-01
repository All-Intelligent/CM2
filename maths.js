/* Questions de maths fabriquées au hasard. gen(theme, niveau 1-3) -> {t énoncé, r réponse, opts?, u unité?, ex explication} */
const al = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pris = a => a[al(0, a.length - 1)];
const mel = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = al(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nb = x => { const [e, d] = String(Math.round(x * 1000) / 1000).split('.'); return e.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (d ? ',' + d : ''); };
const pgcd = (a, b) => b ? pgcd(b, a % b) : a;
const THEMES = {
  tables: 'Tables', mental: 'Calcul mental', decimaux: 'Nombres décimaux', fractions: 'Fractions', mesures: 'Mesures', problemes: 'Problèmes', durees: 'Durées', proportion: 'Proportionnalité', multiples: 'Multiples et diviseurs', figures: 'Angles et figures', suites: 'Suites et nombres cachés' };
const THEMES_FR = { conj: 'Conjugaison', pluriel: 'Pluriels' };
const G = {
  tables(n) {
    const a = al(n === 1 ? 2 : 3, n === 1 ? 6 : 9), b = al(n === 1 ? 2 : 4, 9), p = a * b;
    if (n === 1) return { t: `${a} × ${b}`, r: p, ex: `${a} × ${b} = ${p}` };
    if (n === 2) return pris([{ t: `${a} × ${b}`, r: p, ex: `${a} × ${b} = ${p}` }, { t: `${p} ÷ ${a}`, r: b, ex: `${a} × ${b} = ${p}, donc ${p} ÷ ${a} = ${b}` }]);
    const r = al(1, a - 1);
    return pris([{ t: `${a} × ? = ${p}`, r: b, ex: `${a} × ${b} = ${p}` },
      { t: `Dans la division de ${p + r} par ${a}, quel est le reste ?`, r, ex: `${a} × ${b} = ${p}, et ${p + r} − ${p} = ${r}` }]);
  },
  mental(n) {
    if (n === 1) { const a = al(23, 79), b = pris([9, 11, 19, 21]), d = Math.round(b / 10) * 10, s = b > d ? '+' : '−';
      return { t: `${a} + ${b}`, r: a + b, ex: `${a} + ${d} = ${a + d}, puis ${s} 1 : ${a + b}` }; }
    if (n === 2) { if (al(0, 1)) { const a = al(12, 48) * 2; return { t: `La moitié de ${a}`, r: a / 2, ex: `${a / 2} + ${a / 2} = ${a}` }; }
      const a = al(12, 99), d = pris([10, 100, 1000]); return { t: `${a} × ${nb(d)}`, r: a * d, ex: `Chaque chiffre prend une valeur ${nb(d)} fois plus grande : ${nb(a * d)}` }; }
    const k = al(3, 12) * 4, a = al(12, 35), f = pris([11, 12]);
    return pris([{ t: `${k} × 25`, r: k * 25, ex: `25 = 100 ÷ 4. ${k} × 100 = ${nb(k * 100)}, puis ÷ 4 = ${nb(k * 25)}` },
      { t: `${a} × ${f}`, r: a * f, ex: `${a} × 10 = ${a * 10}, et ${a} × ${f - 10} = ${a * (f - 10)}. Total : ${a * f}` }]);
  },
  decimaux(n) {
    if (n === 1) { const e = al(1, 19), d = al(2, 8), c = al(0, 1) ? al(11, d * 10 - 1) : al(d * 10 + 1, 99), x = e + d / 10, y = e + (c % 10 ? c : c + 1) / 100;
      return { t: 'Quel est le plus grand nombre ?', r: nb(Math.max(x, y)), opts: mel([nb(x), nb(y)]), ex: `${nb(x)} = ${nb(x)}0. On compare les centièmes : ${d * 10} et ${Math.round((y - e) * 100)}.` }; }
    if (n === 2) { let a = al(12, 89), b = al(12, 89); if (a % 10 === 0) a++; if (b % 10 === 0) b++; if (al(0, 1)) return { t: `${nb(a / 10)} + ${nb(b / 10)}`, r: (a + b) / 10, ex: `On aligne les virgules : ${nb((a + b) / 10)}` };
      const [x, y] = a > b ? [a, b] : [b + 1, a]; return { t: `${nb(x / 10)} − ${nb(y / 10)}`, r: (x - y) / 10, ex: `On aligne les virgules : ${nb((x - y) / 10)}` }; }
    const a = al(101, 989), d = pris([10, 100]), m = al(2, 9), q = al(12, 49);
    return pris([{ t: `${nb(a / 100)} × ${d}`, r: a * d / 100, ex: `Chaque chiffre prend une valeur ${d} fois plus grande : ${nb(a * d / 100)}` },
      { t: `${nb(q / 10)} × ${m}`, r: q * m / 10, ex: `${q} dixièmes × ${m} = ${q * m} dixièmes, soit ${nb(q * m / 10)}` },
      { t: `${a} ÷ ${d}`, r: a / d, ex: `Chaque chiffre prend une valeur ${d} fois plus petite : ${nb(a / d)}` }]);
  },
  fractions(n) {
    if (n === 1) { const [f, v] = pris([['1/2', .5], ['1/4', .25], ['3/4', .75], ['1/10', .1], ['3/10', .3], ['7/10', .7], ['1/100', .01], ['27/100', .27]]);
      const autres = mel([.5, .25, .75, .1, .3, .7, .01, .27, 1.2, 1.4, 3.4].filter(x => x !== v)).slice(0, 3);
      return { t: `Quel nombre est égal à ${f} ?`, r: nb(v), opts: mel([v, ...autres]).map(nb), ex: `${f} = ${nb(v)}` }; }
    if (n === 2) { const d = pris([2, 3, 4, 5, 10]), k = al(3, 9), q = d * k, c = d > 2 && al(0, 1) ? al(2, d - 1) : 1;
      return { t: `${c}/${d} de ${q}`, r: c * k, ex: `${q} ÷ ${d} = ${k}` + (c > 1 ? `, puis ${k} × ${c} = ${c * k}` : '') }; }
    if (al(0, 1)) { const d = al(5, 9), a = al(1, d - 2), b = al(1, d - 1 - a), s = a + b;
      return { t: `${a}/${d} + ${b}/${d}`, r: `${s}/${d}`, opts: mel([`${s}/${d}`, `${s}/${2 * d}`, `${s + 1}/${d}`]), ex: `Le dénominateur ne change pas : ${a} + ${b} = ${s}, donc ${s}/${d}` }; }
    const d = al(3, 8), e = al(1, 4), r = al(1, d - 1), N = e * d + r;
    return { t: `${N}/${d} = ${e} + ?`, r: `${r}/${d}`, opts: mel([...new Set([`${r}/${d}`, `${r + 1}/${d}`, `${N - e}/${d}`, `${r}/${d + 1}`])]), ex: `${e} = ${e * d}/${d}, et il reste ${N} − ${e * d} = ${r}, donc ${r}/${d}` };
  },
  mesures(n) {
    const C = n === 1 ? [['m', 'cm', 100], ['km', 'm', 1000], ['kg', 'g', 1000], ['h', 'min', 60]] : [['m', 'cm', 100], ['km', 'm', 1000], ['L', 'cL', 100], ['kg', 'g', 1000]];
    const [A, B, f] = pris(C);
    if (n === 1) { const a = al(2, 9); return { t: `${a} ${A} = ? ${B}`, r: a * f, u: B, ex: `1 ${A} = ${nb(f)} ${B}, donc ${a} × ${nb(f)} = ${nb(a * f)} ${B}` }; }
    if (n === 2) { let a = al(11, 99); if (a % 10 === 0) a++; return { t: `${nb(a / 10)} ${A} = ? ${B}`, r: a * f / 10, u: B, ex: `1 ${A} = ${nb(f)} ${B}, donc ${nb(a / 10)} × ${nb(f)} = ${nb(a * f / 10)} ${B}` }; }
    const L = al(5, 15), l = al(2, L - 1), h = al(8, 16), m = pris([10, 15, 20, 40, 50]), du = pris([25, 35, 45, 55]), tot = h * 60 + m + du;
    return pris([{ t: `Un rectangle mesure ${L} cm sur ${l} cm. Quel est son périmètre ?`, r: 2 * (L + l), u: 'cm', ex: `(${L} + ${l}) × 2 = ${2 * (L + l)} cm` },
      { t: `Un rectangle mesure ${L} cm sur ${l} cm. Quelle est son aire ?`, r: L * l, u: 'cm²', ex: `${L} × ${l} = ${L * l} cm²` },
      { t: `Un film commence à ${h} h ${m} et finit à ${Math.floor(tot / 60)} h ${String(tot % 60).padStart(2, '0')}. Combien de minutes dure-t-il ?`, r: du, u: 'min', ex: `De ${h} h ${m} à ${Math.floor(tot / 60)} h ${String(tot % 60).padStart(2, '0')}, il y a ${du} minutes.` }]);
  },
  problemes(n) {
    const a = al(3, 9), b = al(4, 9), c = al(12, 48);
    if (n === 1) return pris([
      { t: `Il y a ${a} boîtes de ${b} crayons. Combien de crayons en tout ?`, r: a * b, ex: `${a} × ${b} = ${a * b}` },
      { t: `On partage ${a * b} billes entre ${a} enfants, à parts égales. Combien chacun en reçoit-il ?`, r: b, ex: `${a * b} ÷ ${a} = ${b}` },
      { t: `Lina a ${c} images. Elle en a ${a} de plus que Tom. Combien Tom en a-t-il ?`, r: c - a, ex: `Tom en a moins que Lina : ${c} − ${a} = ${c - a}` }]);
    if (n === 2) { const p = al(2, 5), B = pris([50, 100]), r = al(1, 5), g = al(6, 9), N = g * al(4, 8) + r; return pris([
      { t: `Un cahier coûte ${p} €. Tu en achètes ${a} et tu paies avec ${B} €. Combien te rend-on ?`, r: B - a * p, u: '€', ex: `${a} × ${p} = ${a * p} €, puis ${B} − ${a * p} = ${B - a * p} €` },
      { t: `${N} élèves partent en voiture. Il y a ${g} places par voiture pour les élèves. Combien de voitures faut-il au minimum ?`, r: Math.ceil(N / g), ex: `${g} × ${Math.floor(N / g)} = ${N - r}. Il reste ${r} élève${r > 1 ? 's' : ''}, donc il faut une voiture de plus : ${Math.ceil(N / g)}` },
      { t: `Un livre a ${c * 3} pages. Zoé en a lu un tiers. Combien de pages lui reste-t-il ?`, r: c * 2, ex: `${c * 3} ÷ 3 = ${c} pages lues, puis ${c * 3} − ${c} = ${c * 2}` }]); }
    const q = pris([2, 4, 5]), pu = al(3, 9) * 5, q2 = al(6, 9), x = al(2, 4), y = al(11, 29);
    return pris([{ t: `${q} gommes coûtent ${nb(q * pu / 10)} €. Combien coûtent ${q2} gommes ?`, r: q2 * pu / 10, u: '€', ex: `Une gomme : ${nb(q * pu / 10)} ÷ ${q} = ${nb(pu / 10)} €. Puis ${q2} × ${nb(pu / 10)} = ${nb(q2 * pu / 10)} €` },
      { t: `Une place enfant coûte ${b} €, une place adulte ${b + 4} €. Combien paient ${x} adultes et ${a} enfants ?`, r: x * (b + 4) + a * b, u: '€', ex: `${x} × ${b + 4} = ${x * (b + 4)}, ${a} × ${b} = ${a * b}. Total : ${x * (b + 4) + a * b} €` },
      { t: `Sam a ${x} fois plus de cartes que Léo. Ensemble, ils en ont ${(x + 1) * y}. Combien Léo en a-t-il ?`, r: y, ex: `Ensemble, cela fait ${x + 1} parts égales : ${(x + 1) * y} ÷ ${x + 1} = ${y}` }]);
  }
};
Object.assign(G, {
  durees(n) {
    const H = (h, m) => `${h} h${m ? ' ' + String(m).padStart(2, '0') : ''}`, a = al(2, 9), m = pris([10, 15, 20, 25, 35, 40, 50]);
    if (n === 1) return pris([{ t: `${a} min = ? s`, r: a * 60, u: 's', ex: `1 min = 60 s, donc ${a} × 60 = ${a * 60} s` }, { t: `1 h ${m} = ? min`, r: 60 + m, u: 'min', ex: `60 + ${m} = ${60 + m} min` }, { t: `${al(2, 4)} jours = ? h`, k2: 1 }].filter(x => !x.k2));
    const h = al(7, 17), d = al(1, 2) * 60 + m, x = pris([10, 20, 30, 40, 45]), f = h * 60 + x + d;
    if (n === 2) return pris([{ t: `${60 * a + m} min, c’est…`, r: `${a} h ${m}`, opts: mel([`${a} h ${m}`, `${a + 1} h ${m}`, `${a} h ${m === 50 ? 5 : m + 5}`]), ex: `${a} × 60 = ${a * 60}, et il reste ${m} min.` }, { t: `De ${H(h, x)} à ${H(Math.floor(f / 60), f % 60)}, combien de minutes ?`, r: d, u: 'min', ex: `${Math.floor(d / 60)} h ${d % 60} min, soit ${d} min.` }]);
    const r = H(Math.floor(f / 60), f % 60), o = [f + 10, f - 10, f + 60, f - 60].map(v => H(Math.floor(v / 60), v % 60));
    return { t: `Un trajet commence à ${H(h, x)} et dure ${Math.floor(d / 60)} h ${d % 60}. Il finit à…`, r, opts: mel([r, ...mel(o).slice(0, 2)]), ex: `${H(h, x)} + ${Math.floor(d / 60)} h = ${H(h + Math.floor(d / 60), x)}, puis + ${d % 60} min : ${r}` };
  },
  proportion(n) {
    const a = al(2, 5), p = al(2, 9), b = al(6, 12), v = pris([60, 80, 90, 110, 120]), h = al(2, 5);
    if (n === 1) return { t: `${a} cahiers coûtent ${a * p} €. Combien coûtent ${a * 2} cahiers ?`, r: a * p * 2, u: '€', ex: `Deux fois plus de cahiers : ${a * p} × 2 = ${a * p * 2} €` };
    if (n === 2) return pris([{ t: `${a} kg de cerises coûtent ${a * p} €. Combien coûtent ${b} kg ?`, r: b * p, u: '€', ex: `1 kg coûte ${p} €, donc ${b} × ${p} = ${b * p} €` }, { t: `Un train roule à ${v} km/h. Quelle distance fait-il en ${h} h ?`, r: v * h, u: 'km', ex: `${v} × ${h} = ${v * h} km` }]);
    const [q, d] = pris([[50, 2], [25, 4], [10, 10], [20, 5]]), N = d * al(4, 30), e = pris([5, 10, 20, 50]), c = al(3, 12);
    return pris([{ t: `${q} % de ${N} = ?`, r: N / d, ex: `${q} %, c’est diviser par ${d} : ${N} ÷ ${d} = ${N / d}` }, { t: `Sur une carte, 1 cm représente ${e} km. Combien de km pour ${c} cm ?`, r: e * c, u: 'km', ex: `${c} × ${e} = ${e * c} km` }]);
  },
  multiples(n) {
    const d = n === 1 ? pris([2, 5, 10]) : al(3, 9), k = al(n === 3 ? 12 : 4, n === 3 ? 25 : 12), M = d * k, f = new Set(); while (f.size < 2) { const x = d * al(k > 6 ? k - 4 : 2, k + 4) + al(1, d - 1); if (x % d) f.add(x); }
    if (n < 3 || al(0, 1)) return { t: `Lequel est un multiple de ${d} ?`, r: nb(M), opts: mel([M, ...f]).map(nb), ex: `${d} × ${k} = ${M}` };
    const N = d * al(5, 12) + al(1, d - 1); return { t: `Quel est le plus grand multiple de ${d} plus petit que ${N} ?`, r: N - N % d, ex: `${d} × ${Math.floor(N / d)} = ${N - N % d}, et ${N - N % d + d} dépasse ${N}.` };
  },
  figures(n) {
    const c = al(3, 15), D = al(3, 20), k = al(25, 70);
    if (n === 1) return pris([{ t: `Un cercle a un rayon de ${D} cm. Quel est son diamètre ?`, r: 2 * D, u: 'cm', ex: `2 × ${D} = ${2 * D} cm` }, { t: `Un carré a des côtés de ${c} cm. Quel est son périmètre ?`, r: 4 * c, u: 'cm', ex: `4 × ${c} = ${4 * c} cm` }]);
    if (n === 2) { const a = pris([al(10, 80), 90, al(100, 170)]), r = a < 90 ? 'aigu' : a > 90 ? 'obtus' : 'droit'; return pris([{ t: `Un angle de ${a}° est…`, r, opts: mel(['aigu', 'droit', 'obtus']), ex: 'Moins de 90° : aigu. 90° : droit. Plus de 90° : obtus.' }, { t: `Deux angles forment un angle droit. L’un mesure ${k}°. L’autre mesure…`, r: 90 - k, u: '°', ex: `90 − ${k} = ${90 - k}°` }]); }
    const L = al(5, 14), l = al(2, L - 1); return pris([{ t: `Un rectangle a une aire de ${L * l} cm² et une longueur de ${L} cm. Quelle est sa largeur ?`, r: l, u: 'cm', ex: `${L * l} ÷ ${L} = ${l} cm` }, { t: `Un carré a un périmètre de ${4 * c} cm. Combien mesure un côté ?`, r: c, u: 'cm', ex: `${4 * c} ÷ 4 = ${c} cm` }, { t: `Un triangle équilatéral a un périmètre de ${3 * c} cm. Combien mesure un côté ?`, r: c, u: 'cm', ex: `3 côtés égaux : ${3 * c} ÷ 3 = ${c} cm` }]);
  },
  suites(n) {
    const a = al(2, 20), p = al(3, 12), m = pris([2, 3]), x = al(4, 30), y = al(5, 30);
    if (n === 1) return pris([{ t: `${a}, ${a + p}, ${a + 2 * p}, ${a + 3 * p}, ?`, r: a + 4 * p, ex: `On ajoute ${p} à chaque fois.` }, { t: `? + ${y} = ${x + y}`, r: x, ex: `${x + y} − ${y} = ${x}` }]);
    if (n === 2) { const s = a + 5 * p; return pris([{ t: `${s}, ${s - p}, ${s - 2 * p}, ${s - 3 * p}, ?`, r: s - 4 * p, ex: `On enlève ${p} à chaque fois.` }, { t: `? × ${p} = ${p * x}`, r: x, ex: `${p * x} ÷ ${p} = ${x}` }, { t: `? − ${y} = ${x}`, r: x + y, ex: `${x} + ${y} = ${x + y}` }]); }
    const d = al(2, 5); return pris([{ t: `${d}, ${d * m}, ${d * m * m}, ${d * m ** 3}, ?`, r: d * m ** 4, ex: `On multiplie par ${m} à chaque fois.` }, { t: `Je pense à un nombre. Je le multiplie par ${p}, puis j’ajoute ${y}. Je trouve ${x * p + y}. Quel est ce nombre ?`, r: x, ex: `${x * p + y} − ${y} = ${x * p}, puis ${x * p} ÷ ${p} = ${x}` }]);
  },
  conj(n) {
    const PR = ['je', 'tu', 'il', 'nous', 'vous', 'ils'], i = al(0, 5), er = pris(['chanter', 'parler', 'donner', 'sauter', 'marcher', 'porter', 'tomber', 'regarder', 'dessiner', 'trouver']), b = er.slice(0, -2);
    const T = { 'présent': ['e', 'es', 'e', 'ons', 'ez', 'ent'], 'imparfait': ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'], 'futur': ['erai', 'eras', 'era', 'erons', 'erez', 'eront'], 'passé simple': ['ai', 'as', 'a', 'âmes', 'âtes', 'èrent'] };
    const I = { 'être': { 'présent': 'suis es est sommes êtes sont', 'imparfait': 'étais étais était étions étiez étaient', 'futur': 'serai seras sera serons serez seront', 'passé simple': 'fus fus fut fûmes fûtes furent' }, avoir: { 'présent': 'ai as a avons avez ont', 'imparfait': 'avais avais avait avions aviez avaient', 'futur': 'aurai auras aura aurons aurez auront', 'passé simple': 'eus eus eut eûmes eûtes eurent' }, aller: { 'présent': 'vais vas va allons allez vont', 'imparfait': 'allais allais allait allions alliez allaient', 'futur': 'irai iras ira irons irez iront', 'passé simple': 'allai allas alla allâmes allâtes allèrent' }, faire: { 'présent': 'fais fais fait faisons faites font', 'imparfait': 'faisais faisais faisait faisions faisiez faisaient', 'futur': 'ferai feras fera ferons ferez feront', 'passé simple': 'fis fis fit fîmes fîtes firent' }, dire: { 'présent': 'dis dis dit disons dites disent', 'imparfait': 'disais disais disait disions disiez disaient', 'futur': 'dirai diras dira dirons direz diront' }, venir: { 'présent': 'viens viens vient venons venez viennent', 'imparfait': 'venais venais venait venions veniez venaient', 'futur': 'viendrai viendras viendra viendrons viendrez viendront', 'passé simple': 'vins vins vint vînmes vîntes vinrent' }, pouvoir: { 'présent': 'peux peux peut pouvons pouvez peuvent', 'imparfait': 'pouvais pouvais pouvait pouvions pouviez pouvaient', 'futur': 'pourrai pourras pourra pourrons pourrez pourront' }, prendre: { 'présent': 'prends prends prend prenons prenez prennent', 'imparfait': 'prenais prenais prenait prenions preniez prenaient', 'futur': 'prendrai prendras prendra prendrons prendrez prendront', 'passé simple': 'pris pris prit prîmes prîtes prirent' }, finir: { 'présent': 'finis finis finit finissons finissez finissent', 'imparfait': 'finissais finissais finissait finissions finissiez finissaient', 'futur': 'finirai finiras finira finirons finirez finiront', 'passé simple': 'finis finis finit finîmes finîtes finirent' }, voir: { 'présent': 'vois vois voit voyons voyez voient', 'imparfait': 'voyais voyais voyait voyions voyiez voyaient', 'futur': 'verrai verras verra verrons verrez verront', 'passé simple': 'vis vis vit vîmes vîtes virent' } };
    const v = n === 1 ? er : pris(Object.keys(I)), F = t => n === 1 ? T[t].map(x => b + x) : I[v][t]?.split(' '), L = (n === 3 ? ['imparfait', 'futur', 'passé simple'] : ['présent', 'imparfait', 'futur']).filter(F), te = pris(L), k = te === 'passé simple' ? pris([2, 5]) : i, r = F(te)[k];
    const memes = F(te).filter(x => x !== r), autres = ['présent', 'imparfait', 'futur', 'passé simple'].filter(t => t !== te && F(t)).map(t => F(t)[k]).filter(x => x !== r), o = [...new Set([...mel(memes).slice(0, 2), ...mel(autres)])].filter(x => x !== r);
    const proche = o.sort((x, y) => Math.abs(x.length - r.length) - Math.abs(y.length - r.length)).slice(0, 2), su = k === 0 && /^[aeiouéêèh]/.test(r) ? 'j’' : PR[k] + ' ';
    return { t: `${v[0].toUpperCase() + v.slice(1)}, ${te} : « ${k === 0 ? 'je (j’)' : PR[k]} … »`, r, opts: mel([r, ...proche]), ex: `${v}, ${te} : ${su}${r}.` };
  },
  pluriel(n) {
    const L = n === 1 ? [['une table', 'des tables', 'des table', 'des tablent'], ['un gâteau', 'des gâteaux', 'des gâteaus', 'des gâteau'], ['un jeu', 'des jeux', 'des jeus', 'des jeu'], ['un nez', 'des nez', 'des nezs', 'des nezes'], ['une souris', 'des souris', 'des souriss', 'des sourises'], ['un bateau', 'des bateaux', 'des bateaus', 'des bateau']] : n === 2 ? [['un cheval', 'des chevaux', 'des chevals', 'des chevaus'], ['un journal', 'des journaux', 'des journals', 'des journeaux'], ['un caillou', 'des cailloux', 'des caillous', 'des caillou'], ['un trou', 'des trous', 'des troux', 'des trou'], ['un genou', 'des genoux', 'des genous', 'des genou'], ['un animal', 'des animaux', 'des animals', 'des animeaux'], ['un pneu', 'des pneus', 'des pneux', 'des pneu']] : [['un œil', 'des yeux', 'des œils', 'des yeuxs'], ['un festival', 'des festivals', 'des festivaux', 'des festival'], ['un travail', 'des travaux', 'des travails', 'des traveaux'], ['un bal', 'des bals', 'des baux', 'des balles'], ['un vieux chat gris', 'de vieux chats gris', 'de vieuxs chats gris', 'de vieux chats griss'], ['un détail', 'des détails', 'des détaux', 'des détail'], ['un beau château', 'de beaux châteaux', 'de beaus châteaux', 'de beaux châteaus'], ['un carnaval', 'des carnavals', 'des carnavaux', 'des carnaval']];
    const x = pris(L); return { t: `Mets au pluriel : « ${x[0]} »`, r: x[1], opts: mel(x.slice(1)), ex: `${x[0]}, ${x[1]}.` };
  }
});
const gen = (k, n) => { const q = G[k](n); q.k = k; q.r = q.opts ? q.r : nb(q.r); return q; };
if (typeof module !== 'undefined') module.exports = { gen, THEMES, THEMES_FR, nb };
