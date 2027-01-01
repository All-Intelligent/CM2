window.APPLI_ENFANT = 1;
addEventListener('error', e => { if (document.querySelector('#nav button') || !e.message) return; const p = document.createElement('p'); p.className = 'av'; p.style.margin = '18px 16px'; p.textContent = 'L’appli n’a pas pu démarrer : ' + e.message; document.getElementById('app').append(p); });
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
