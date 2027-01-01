/* Questions de maths fabriquées au hasard. gen(theme, niveau 1-3) -> {t énoncé, r réponse, opts?, u unité?, ex explication} */
const al = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pris = a => a[al(0, a.length - 1)];
const mel = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = al(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nb = x => { const [e, d] = String(Math.round(x * 1000) / 1000).split('.'); return e.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (d ? ',' + d : ''); };
const pgcd = (a, b) => b ? pgcd(b, a % b) : a;
const THEMES = {
  tables: 'Tables', mental: 'Calcul mental', decimaux: 'Nombres décimaux', fractions: 'Fractions', mesures: 'Mesures', problemes: 'Problèmes' };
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
const gen = (k, n) => { const q = G[k](n); q.k = k; q.r = q.opts ? q.r : nb(q.r); return q; };
if (typeof module !== 'undefined') module.exports = { gen, THEMES, nb };
