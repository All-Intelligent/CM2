window.APPLI_DATE = '02/01/2027 à 20:24';
window.APPLI_ENFANT = 1;
addEventListener('error', e => { if (document.querySelector('#nav button') || !e.message) return; const p = document.createElement('p'); p.className = 'av'; p.style.margin = '18px 16px'; p.textContent = 'L’appli n’a pas pu démarrer : ' + e.message; document.getElementById('app').append(p); });
addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.INSTALLE = e; });
/* Nouvelle version : l'appli se recharge seule, dès qu'aucun exercice, jeu ou champ n'est en cours. */
if ('serviceWorker' in navigator) {
  const avait = !!navigator.serviceWorker.controller; let fait = 0;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!avait || fait) return; fait = 1; const essai = () => { const n = document.getElementById('nav'), c = document.activeElement; if (n && !n.hidden && !(c && c.matches('input,textarea,select'))) location.reload(); else setTimeout(essai, 1500); }; essai(); });
  addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); })).catch(() => {}));
}
