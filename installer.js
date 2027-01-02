/* Installer l'appli de l'élève sur l'écran d'accueil. Le navigateur prévient (beforeinstallprompt) quand il sait le faire tout seul ; demarre.js garde cet évènement. Sinon, on montre les étapes. */
if (ENFANT) {
  const dejaLa = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const UA = navigator.userAgent, IOS = /iPhone|iPad|iPod/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1), DROID = /Android/.test(UA);
  let etapes = false, faite = false;
  const liste9 = () => IOS ? ['Ouvre cette page dans Safari.', 'Touche le bouton Partager : un carré avec une flèche vers le haut.', 'Choisis « Sur l’écran d’accueil », puis « Ajouter ».']
    : DROID ? ['Touche les trois points, en haut à droite.', 'Si tu vois « Ouvrir dans Chrome », touche-le, puis rouvre les trois points.', 'Choisis « Installer l’application » ou « Ajouter à l’écran d’accueil ».']
    : ['Ouvre cette page dans Chrome ou Edge.', 'Clique sur l’icône d’installation, à droite de l’adresse.', 'Sinon, ouvre le menu du navigateur et choisis « Installer ».'];
  const carteInst = acc => dejaLa() ? (acc ? '' : '<section class="card"><h2>Installer l’appli</h2><p class="info">C’est fait : l’appli est installée sur cet appareil.</p></section>')
    : acc && (S.vuInst && !faite) ? '' : `<section class="card" id="inst"><h2>Installer l’appli</h2>${faite ? '<p role="status">C’est installé ! Cherche l’icône du chat sur ton écran d’accueil.</p>' : `<p class="info">Elle aura son icône sur l’écran d’accueil et marchera même sans Internet.</p>${etapes ? `<ol class="ind9">${liste9().map(x => `<li>${x}</li>`).join('')}</ol>${IOS ? '<p class="info">Sur iPhone et iPad, l’appli installée repart de zéro. Installe-la avant de commencer.</p>' : ''}` : '<button class="btn" data-a="inst">Installer l’appli</button>'}${acc ? '<button class="lien" data-a="instnon">Plus tard</button>' : ''}`}</section>`;
  const va0 = V.accueil, vr0 = V.listes, apres9 = (t, x) => { const i = t.indexOf('>', t.indexOf('<main')) + 1; return t.slice(0, i) + x + t.slice(i); };
  V.accueil = (...a) => apres9(va0(...a), carteInst(true)); V.listes = (...a) => apres9(vr0(...a), carteInst(false));
  Object.assign(A, {
    async inst() { const e = window.INSTALLE; if (!e) { etapes = true; return dessine(); } window.INSTALLE = null; try { e.prompt(); const r = await e.userChoice; if (r.outcome !== 'accepted') etapes = true; } catch { etapes = true; } if (['accueil', 'listes'].includes(vue)) dessine(); },
    instnon() { S.vuInst = 1; garde(); dessine(); }
  });
  addEventListener('appinstalled', () => { faite = true; S.vuInst = 1; garde(); if (['accueil', 'listes'].includes(vue) && !ses && !J) dessine(); });
}
