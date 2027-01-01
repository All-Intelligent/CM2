/* Petit calculateur exact (fractions) : vérifie les exercices fabriqués et les réponses. Accepte + - * / ( ), q(a,b) quotient et r(a,b) reste. Jamais d'eval. */
const pg = (a, b) => b ? pg(b, a % b) : a < 0n ? -a : a, fra = (n, d = 1n) => { if (d === 0n) throw 0; if (d < 0n) { n = -n; d = -d; } const g = pg(n, d) || 1n; return [n / g, d / g]; };
function valeur(txt) {
  const T = String(txt).replace(/[\s\u202f\u00a0]/g, '').replace(/×/g, '*').replace(/÷|:/g, '/').replace(/−|–/g, '-').match(/\d+(?:\.\d+)?|[-+*/(),qr]|./g) || []; let i = 0;
  if (T.length > 60) throw 0; const pris1 = c => { if (T[i++] !== c) throw 0; };
  const fac = () => { const t = T[i++]; if (t === '-') { const [n, d] = fac(); return [-n, d]; } if (t === '(') { const v = som(); pris1(')'); return v; }
    if (t === 'q' || t === 'r') { pris1('('); const a = som(); pris1(','); const b = som(); pris1(')'); if (a[1] !== 1n || b[1] !== 1n || a[0] < 0n || b[0] <= 0n) throw 0; return fra(t === 'q' ? a[0] / b[0] : a[0] % b[0]); }
    if (!/^\d/.test(t || '') || t.length > 15) throw 0; const [e, f = ''] = t.split('.'); return fra(BigInt(e + f), 10n ** BigInt(f.length)); };
  const pro = () => { let a = fac(); while (T[i] === '*' || T[i] === '/') { const o = T[i++], b = fac(); a = o === '*' ? fra(a[0] * b[0], a[1] * b[1]) : fra(a[0] * b[1], a[1] * b[0]); } return a; };
  const som = () => { let a = pro(); while (T[i] === '+' || T[i] === '-') { const o = T[i++], b = pro(); a = fra(a[0] * b[1] + (o === '+' ? 1n : -1n) * b[0] * a[1], a[1] * b[1]); } return a; };
  const v = som(); if (i !== T.length) throw 0; return v;
}
const nombre = t => { try { return valeur(String(t).replace(/,/g, '.')); } catch { return null; } };
const egal = (a, b) => { const x = nombre(a), y = nombre(b); return !!x && !!y && x[0] === y[0] && x[1] === y[1]; };
/* 1 : calcul confirmé ; 0 : pas vérifiable ; -1 : faux */
const verifie = x => { if (!nombre(x.r)) return -1; if (!x.calc) return 0; let v; try { v = valeur(x.calc); } catch { return 0; } const y = nombre(x.r); return v[0] === y[0] && v[1] === y[1] ? 1 : -1; };
if (typeof module !== 'undefined') module.exports = { valeur, egal, verifie };
