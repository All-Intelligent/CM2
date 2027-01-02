/* Visite guidée et aide. Chaque étape : [image, titre, texte, écran à ouvrir]. Chaque aide : [question, réponse en lignes, écran à ouvrir, libellé]. */
const TUTO = {
  eleve: [
    ['assise', 'Bienvenue !', 'Cette appli t’aide à réviser ton CM2. Je te montre l’essentiel en une minute.'],
    ['livres', 'Le programme', 'Dans « Matières », chaque chapitre a une fiche, un quiz et un texte à trous. Décoche ce que tu n’as pas encore vu en classe.', 'matieres'],
    ['anglais', 'Mes mots', 'Dans « Perso », apprends tes mots d’anglais et de dictée. Écoute, complète les lettres, puis écris-les dans une histoire.', 'dictee'],
    ['maths', 'Mes contrôles', 'Sur l’accueil, ajoute tes prochains contrôles. « Mon calendrier » prépare ensuite ton programme jour par jour.', 'accueil'],
    ['lunettes', 'Cinq minutes ?', 'Sur l’accueil, dis ton temps : l’appli choisit les questions. « Mes erreurs » fait revenir celles que tu as ratées.', 'accueil'],
    ['manette', 'Les jeux', 'Révise tes tables, partage des poissons, garnis des pizzas, range la frise… On révise aussi en jouant.', 'jeux'],
    ['diplome', 'Mes progrès', 'Le radar montre ce que tu sais bien et ce qu’il faut revoir. Pour changer d’onglet, glisse le doigt vers la gauche ou la droite.', 'progres'],
    ['emc', 'Prêt(e) pour le collège ?', 'Quand tu te sens prêt(e), lance le grand quiz de l’accueil. Il te dit ce qui est su et ce qu’il faut revoir.'],
    ['assise', 'C’est parti !', 'Un peu chaque jour suffit : dix minutes, c’est déjà très bien. L’aide est toujours en bas de l’accueil.']
  ],
  parent: [
    ['meca', 'Deux applis', 'Ici, vous préparez les mots et les leçons avec Claude. L’élève révise dans son appli, sur son appareil, sans compte et sans IA.'],
    ['anglais', 'Ajouter des mots', 'Dans « Parents », choisissez Anglais ou Dictée, puis ajoutez une photo ou écrivez les mots. Claude prépare la liste : relisez-la avant d’enregistrer.', 'listes'],
    ['maths', 'La semaine', 'Donnez à chaque liste le numéro de semaine de l’école, et dites quand l’apprendre. L’élève choisira les semaines à réviser.'],
    ['lunettes', 'Leçons et devoirs', 'Dans « Perso », « Créer un outil de révision » transforme la photo d’une leçon ou d’un devoir en quiz, cartes ou exercices.', 'cours'],
    ['globe', 'Envoyer à l’élève', 'Dans « Parents », « Envoyer des cours et des mots » prépare un lien. Envoyez-le par message : l’élève l’ouvre et touche « Ajouter ».', 'listes'],
    ['assise', 'À vous !', 'Commencez par une petite liste, pour voir. L’aide est en bas de l’accueil et dans « Parents ».']
  ]
};
const AIDE = {
  eleve: [
    ['Comment apprendre mes mots ?', ['Va dans « Perso », puis Anglais ou Dictée.', 'Commence par « Découvrir » pour bien regarder les mots.', 'Continue avec « Lettres manquantes », puis « S’entraîner ».', 'Termine avec le texte à trous.', 'Reviens le lendemain : l’appli te redonne les mots difficiles.'], 'dictee', 'Mes mots'],
    ['Comment choisir les semaines à réviser ?', ['En haut de tes mots, touche « La dernière », « Plusieurs » ou « Toutes ».', 'Avec « Plusieurs », écris les numéros, par exemple 12, 14 à 16. Tu peux aussi les toucher.', 'Tu ne vois pas ce choix ? Tes listes n’ont pas encore de numéro de semaine.'], 'dictee', 'Mes mots'],
    ['Comment marche « Lettres manquantes » ?', ['Écoute le mot avec le haut-parleur.', 'Tape seulement les lettres cachées par une étoile, dans l’ordre.', 'Touche « Valider ».']],
    ['Comment marche le texte à trous de mes mots ?', ['La case jaune est le mot à écrire.', 'En dictée, touche « Écouter le mot ». En anglais, lis la traduction.', 'Tu es bloqué(e) ? Touche « Voir les mots ».']],
    ['Comment répondre à la voix ?', ['Touche « Répondre à la voix », attends un instant, puis dis ta réponse.', 'Si deux réponses se ressemblent, dis « la première » ou « la deuxième ».', 'Pour écrire un mot, épelle-le : « L, O, N, G ». Pour les accents, dis « E accent aigu ». Dis « efface » pour enlever une lettre.', 'Vérifie ce que l’appli a compris, puis valide. Une erreur du micro ne compte pas.', 'VOIX']],
    ['Comment réviser un chapitre ?', ['Va dans « Matières » et choisis la matière, puis le chapitre.', 'Lis la fiche ou écoute-la.', 'Fais le quiz du chapitre. Les questions ratées reviennent un peu plus loin.'], 'matieres', 'Les matières'],
    ['Par où commencer ?', ['Sur l’accueil, ouvre « Mon évaluation » et choisis une matière.', 'Réponds à 10 questions, sans aide.', 'L’appli te dit quels chapitres revoir en premier.'], 'evaluation', 'Mon évaluation'],
    ['Je n’ai que quelques minutes', ['Sur l’accueil, touche « 5 minutes » ou « 10 minutes ».', 'L’appli mélange tes erreurs, tes prochains contrôles et un peu de tout.'], 'accueil', 'L’accueil'],
    ['Comment revoir mes erreurs ?', ['Sur l’accueil, ouvre « Mes erreurs ».', 'Une question disparaît après deux bonnes réponses, sans indice.'], 'erreurs', 'Mes erreurs'],
    ['Je suis bloqué(e) sur une question', ['Touche « Un indice ». La réponse compte quand même, mais la question reviendra.', 'Après une erreur, la ligne utile de la fiche s’affiche. « Voir toute la fiche » l’ouvre sans quitter le quiz.']],
    ['Je dois m’arrêter au milieu', ['Touche la croix. Ton quiz ou ton jeu t’attend sur l’accueil, dans « En pause ».', 'Il reste 30 jours. Le jeu de dessin, la ligne et le calcul en une minute ne se mettent pas en pause.']],
    ['Comment faire mon programme de révision ?', ['Ajoute d’abord tes contrôles sur l’accueil.', 'Ouvre « Mon calendrier », choisis tes jours et ton temps, puis « Créer mon calendrier ».', 'Une activité se coche toute seule quand tu la termines. Tu peux aussi la cocher.', 'Plus bas, « Google Agenda » y ajoute tes contrôles.'], 'calendrier', 'Mon calendrier'],
    ['Comment réviser une matière d’un coup d’œil ?', ['Dans « Matières », ouvre « Résumés ». L’essentiel de chaque matière tient sur une page.'], 'resumes', 'Les résumés'],
    ['Comment faire lire l’appli à voix haute ?', ['Touche le haut-parleur, en haut ou à côté de la question.', 'Dans « REG », coche « Lire chaque question et sa correction » pour que ce soit automatique.'], 'listes', 'La voix'],
    ['Un chapitre n’a pas encore été vu en classe ?', ['Ouvre la matière et décoche-le.', 'Il ne sera plus dans les quiz ni dans les jeux. Tu peux le recocher quand tu veux.'], 'matieres', 'Les matières'],
    ['Comment préparer un contrôle ?', ['Sur l’accueil, touche « Ajouter un contrôle ».', 'Choisis la date, la matière et le chapitre.', 'Touche le contrôle dans « Ma semaine » pour réviser.'], 'accueil', 'L’accueil'],
    ['Comment lire mon radar ?', ['Ouvre « Progrès ». Chaque pointe est une matière. Plus elle va loin du centre, mieux tu sais.', 'Le trait plein, c’est aujourd’hui. Les pointillés, c’est le départ.', 'Touche une matière pour voir son radar, puis « Réviser » à côté d’un point.', 'Il faut au moins 3 réponses pour placer un point. Les jeux ne comptent pas.'], 'progres', 'Mes progrès'],
    ['Comment changer d’onglet sans toucher la barre ?', ['Glisse le doigt vers la gauche pour l’onglet suivant, vers la droite pour le précédent.', 'Pendant un quiz, un exercice ou un jeu, c’est désactivé. Tu ne perds pas ta partie.']],
    ['Comment apprendre mes tables ?', ['Dans « Jeux », ouvre « Calcul éclair ». Choisis tes tables, puis « C’est parti ! ».', 'Un calcul raté revient un peu plus tard. Le petit nombre, comme 5/9, montre ce que tu sais dans chaque table.', 'Le « Mode × 2 » double le nombre à chaque fois : 2, 4, 8, 16… jusqu’au million.'], 'jeux', 'Ouvrir les jeux'],
    ['Comment utiliser l’équerre dans le jeu ?', ['Fais glisser l’équerre avec le doigt : un côté de l’angle droit se pose sur la droite (d).', 'Pour la tourner, tire le rond jaune ou touche « Quart de tour ».', 'Fais-la glisser jusqu’au point A, puis touche « Tracer la droite ».'], 'jeux', 'Ouvrir les jeux'],
    ['Comment apprendre une leçon avec le Parcours ?', ['Dans « Perso », choisis ta leçon sous « Parcours ». Le chat avance à chaque bonne réponse.', 'Une question ratée revient plus tard.', 'Pour certaines leçons, « À savoir » pose les questions comme à l’école : réponds à voix haute, puis compare avec la réponse.', 'Une leçon prise en photo par tes parents a aussi son Parcours.'], 'cours', 'Révision perso'],
    ['Je ne sais pas faire une division, une dictée…', ['Dans « Matières », ouvre « Méthodes ». Chaque fiche montre les étapes.', 'Pour la division, essaie aussi le jeu « Division posée ».'], 'methodes', 'Les méthodes'],
    ['Comment mettre mon prénom ?', ['En bas de l’accueil, touche « Mettre mon prénom ».', 'Il reste sur cet appareil. Tu peux le changer ou l’effacer.'], 'moi', 'Mon prénom']
  ],
  commun: [
    ['On n’entend pas la voix', ['Monte le son et vérifie que l’appareil n’est pas en silencieux.', 'Dans « REG », touche « Essayer en français » ou « Essayer en anglais ».', 'Au même endroit, choisis une autre voix. Elles viennent de l’appareil (Google, Apple…), sans compte.', 'Si une langue manque, un adulte peut l’ajouter dans les réglages de l’appareil, à « Synthèse vocale » ou « Contenu énoncé ».'], 'listes', 'Essayer la voix'],
    ['L’appli n’affiche pas les nouveautés', ['Reste quelques secondes sur l’accueil avec Internet : l’appli se met à jour seule.', ENFANT ? 'Sinon, ouvre « Réglages » et touche « Mettre à jour l’appli ».' : 'Sinon, ferme l’appli, puis rouvre-la.', 'Les progrès sont gardés.']]
  ],
  enfant: [
    ['J’ai reçu un lien de mes parents', ['Ouvre le lien sur cet appareil, puis touche « Ajouter ».', 'Si rien ne se passe, copie le lien en entier. Colle-le dans « Réglages », « Recevoir ».', 'Le même lien peut servir deux fois : rien n’est mis en double.'], 'listes', 'Recevoir'],
    ['Garder mes progrès ou changer d’appareil', ['Dans « Réglages », « Sauvegarde », touche « Enregistrer mes progrès ». Un fichier se crée.', 'Envoie ce fichier sur l’autre appareil, puis ouvre-le avec « Ouvrir une sauvegarde ».', 'Rien n’est effacé : les deux s’ajoutent. Ton prénom n’est pas dans le fichier.'], 'listes', 'Sauvegarde'],
    ['Retrouver mes progrès sur un autre appareil', ['Demande le code familial à un parent : c’est celui de l’appli Piano.', 'Dans « Réglages », à « Mes progrès sur un autre appareil », écris ce code et touche « Se connecter ».', 'Fais pareil sur l’autre appareil, puis choisis ton numéro d’élève.', 'Tes mots et tes cours n’y vont pas : ouvre aussi là-bas les liens de tes parents.'], 'listes', 'Me connecter'],
    ['Est-ce que ça marche sans Internet ?', ['Oui, après la première ouverture. Seules les vidéos ont besoin d’Internet.']],
    ['Parents : installer l’appli', ['Ouvrez l’adresse de l’appli dans Chrome, ou dans Safari sur iPhone et iPad.', 'Sur l’accueil ou dans « Réglages », touchez « Installer l’appli ».', 'Si rien ne se passe, suivez les étapes affichées.', 'Sur iPhone et iPad, installez l’appli avant de commencer : ses données peuvent être séparées de celles de Safari.']],
    ['Parents : quelles données ?', ['Il n’y a ni publicité, ni IA. Les mots, les leçons et les progrès restent sur cet appareil.', 'Si vous entrez le code familial de l’appli Piano, les scores et la progression vont aussi sur le serveur de votre famille, pour les retrouver sur un autre appareil. Le prénom, les mots, les cours et les contrôles n’y vont pas. Dans « Réglages », vous pouvez déconnecter l’appareil ou tout effacer du serveur.', 'Si vous autorisez le micro, le navigateur peut envoyer la voix à son éditeur pour la comprendre. L’appli ne l’enregistre pas.', 'Si l’on efface les données du navigateur, tout disparaît. Gardez une sauvegarde de temps en temps (« Réglages »).', 'Les vidéos s’ouvrent sur un autre site, avec un adulte.']]
  ],
  parent: [
    ['Ajouter les mots de la semaine', ['Dans « Parents », choisissez Anglais ou Dictée.', 'Ajoutez jusqu’à 4 photos, un fichier PDF ou Word, ou écrivez les mots, un par ligne.', 'Relisez chaque mot : Claude peut mal lire une photo.', 'Ajoutez le numéro de semaine de l’école, puis enregistrez.'], 'listes', 'Ajouter des mots'],
    ['Numéro de l’école ou semaine du calendrier ?', ['Le numéro de l’école est celui écrit par l’enseignant. L’élève s’en sert pour choisir ses révisions.', '« À apprendre quand ? » est la semaine du calendrier. Elle décide de ce qui apparaît dans « Cette semaine ».']],
    ['Créer le texte à trous des mots', ['Claude l’écrit quand vous ajoutez une liste.', 'Pour une liste déjà enregistrée : « Modifier », puis « Claude écrit le texte ».', 'Chaque mot à trouver est entre crochets. Vous pouvez corriger le texte.'], 'listes', 'Mes listes'],
    ['Créer un quiz à partir d’une leçon ou d’un devoir', ['Dans « Perso », touchez « Créer un outil de révision ».', 'Choisissez la matière, puis « Une leçon » ou « Un devoir ».', 'Cochez ce que vous voulez : QCM, cartes, texte à trous, exercices.', 'Ajoutez les photos, sans nom ni visage, et relisez le résultat.'], 'cours', 'Créer un outil'],
    ['Envoyer à l’élève', ['Dans « Parents », touchez « Envoyer des cours et des mots ».', 'Cochez ce que vous envoyez, préparez le lien, puis copiez-le.', 'Envoyez-le par message sur l’appareil de l’élève, qui touche « Ajouter ».', 'Après une modification, renvoyez la liste : elle remplace l’ancienne.'], 'listes', 'Envoyer'],
    ['Installer l’appli de l’élève', ['Sur son appareil, ouvrez all-intelligent.github.io/CM2 dans Chrome, ou dans Safari sur iPhone et iPad.', 'Touchez « Installer l’appli » sur l’accueil ou dans « Réglages », puis suivez les étapes affichées.']],
    ['Voir les progrès de l’élève', ['Ses progrès restent sur son appareil. Ils ne remontent pas ici.', 'Regardez avec lui le radar de l’onglet « Progrès » et le bilan « Prêt(e) pour le collège ».']],
    ['Claude ne répond pas', ['Attendez quelques minutes : votre compte a peut-être atteint sa limite.', 'Essayez une photo plus nette, une page à la fois.', 'Vous pouvez toujours écrire les mots à la main.']],
    ['Quelles données sont envoyées ?', ['Les photos et les textes que vous ajoutez sont lus par Claude, avec votre compte. L’appli ne garde pas les photos.', 'Le lien envoyé à l’élève contient les leçons et les mots : ne l’envoyez qu’à lui.', 'Le prénom de l’élève ne quitte jamais l’appareil.']]
  ]
};
let pas = 0;
const ligneTuto = () => S.vuTuto ? '' : `<section class="card"><div class="row"><div class="g"><h2>Première visite ?</h2><p class="info">${ENFANT ? 'Je te montre l’appli en une minute.' : 'Une minute pour comprendre l’appli.'}</p></div><button class="x" style="border:0;background:none;min-width:44px;min-height:44px;font-size:24px" data-a="tutofin" aria-label="Ne plus proposer">×</button></div><button class="btn" data-a="tuto" data-k="${ENFANT ? 'eleve' : 'parent'}">Commencer la visite</button></section>`;
const liensAide = () => '<button class="lien" data-v="aide">Aide et visite guidée</button>';
V.tuto = k => { const L = TUTO[k] || TUTO.eleve, n = Math.min(pas, L.length - 1), [i, t, x, v] = L[n], fin9 = n === L.length - 1; return `<div class="barre co"><button data-a="tutofin" aria-label="Quitter la visite">✕</button><div class="pts" role="img" aria-label="Étape ${n + 1} sur ${L.length}">${L.map((_, j) => `<i class="${j <= n ? 'ok' : ''}"></i>`).join('')}</div></div><main class="co tuto"><img src="img/${i}.webp" alt=""><h1>${t}</h1><p>${x}</p>${son(1, 'tutolire')}${AV}<button class="btn" data-a="${fin9 ? 'tutofin' : 'tutopas'}" data-n="1">${fin9 ? 'Commencer' : 'Suivant'}</button><div class="row" style="justify-content:center">${n ? '<button class="lien" data-a="tutopas" data-n="-1">Retour</button>' : ''}${v && !fin9 ? `<button class="lien" data-a="tutova" data-k="${v}">Y aller tout de suite</button>` : ''}</div></main>`; };
const sansAcc = s => String(s).normalize('NFD').replace(/\p{M}/gu, '').replace(/œ/g, 'oe').toLowerCase();
V.aide = () => {
  const reg = ENFANT ? 'Réglages' : 'Parents', bloc = (t, L) => `<section class="card aid"><h2>${t}</h2>${L.map(([q, r, v, b]) => `<details><summary>${q}</summary><ol>${r.map(x => `<li>${h(x.replace('REG', reg).replace('VOIX', ENFANT ? 'Le bouton n’apparaît pas ? Un adulte doit d’abord autoriser le micro dans « Réglages ».' : 'Ici, le micro marche dans un navigateur comme Chrome, pas dans l’appli Claude.'))}</li>`).join('')}</ol>${v ? `<button class="btn gris" data-v="${v}">${b}</button>` : ''}</details>`).join('')}</section>`;
  return hero('co', 'Aide', ENFANT ? 'Une question ? Cherche ici.' : 'Pour vous et pour l’élève.', 'meca') + `<main class="co"><section class="card"><h2>Visite guidée</h2><div class="chips"><button class="chip co" data-a="tuto" data-k="eleve"><b>${ENFANT ? 'Revoir la visite' : 'Visite de l’élève'}</b><small>Une minute</small></button>${ENFANT ? '' : '<button class="chip co" data-a="tuto" data-k="parent"><b>Visite des parents</b><small>Une minute</small></button>'}</div></section>
    <label for="chaide" class="info">Chercher dans l’aide</label><input type="text" id="chaide" autocomplete="off" placeholder="voix, lien, semaine…"><p class="av" id="aidrien" hidden>Rien trouvé. Essaie un autre mot.</p>
    ${ENFANT ? bloc('Je révise', AIDE.eleve) + bloc('Recevoir et installer', AIDE.enfant) : bloc('Parents', AIDE.parent) + bloc('L’élève révise', AIDE.eleve)}${bloc('Un souci ?', AIDE.commun)}</main>`;
};
const finTuto = () => { S.vuTuto = 1; local(); pas = 0; };
Object.assign(A, {
  tuto(d) { pas = 0; va('tuto', d.k); }, tutopas(d) { silence(); pas = Math.max(0, pas + +d.n); dessine(); scrollTo(0, 0); },
  tutofin() { finTuto(); va('accueil'); }, tutova(d) { finTuto(); va(d.k); },
  tutolire() { const [, t, x] = (TUTO[arg] || TUTO.eleve)[pas]; dire((t + '. ' + x).replace(/\(e\)/g, ''), 'fr'); }
});
document.addEventListener('input', e => { if (e.target.id !== 'chaide') return; const M = sansAcc(e.target.value).split(/\s+/).filter(x => x.length > 1); let n = 0;
  document.querySelectorAll('.aid').forEach(s => { let k = 0; s.querySelectorAll('details').forEach(d => { const T = sansAcc(d.textContent), ok = M.every(m => T.includes(m)); d.hidden = !ok; if (ok) k++; }); s.hidden = !k; n += k; }); $('#aidrien').hidden = !!n; });
