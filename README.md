# Objectif CM2

Application web de révision du CM2, pour un usage familial : fiches, schémas, quiz, mots de la semaine (anglais et dictée), jeux et contrôles à venir.

- Site statique, sans IA. Les progrès restent sur l'appareil, sauf si la famille choisit de les relier (point suivant).
- **Progrès sur un autre appareil** (`serveur.js`, désactivé par défaut) : une fois « Autoriser la synchronisation » coché dans Réglages, et avec un **code propre à cette appli et à chaque famille**, créé grâce au code d'autorisation que donne le créateur de l'appli, sans lien avec les comptes de l'appli Piano ni des autres applis, les scores et la progression vont sur son serveur, dans un espace séparé par famille, dans un carnet numéroté par élève. N'y vont jamais : prénom, listes de mots, cours, contrôles. Un mot y est remplacé par une empreinte. L'adresse du serveur est aussi dans la règle `connect-src` de `index.html`.
- **Si les fichiers sont reconstruits ailleurs**, repartir de ceux de ce dépôt : `serveur.js`, sa balise dans `index.html` (juste avant `progres.js`), `connect-src`, la liste de `sw.js` et les textes de `aide.js`. Le contrôle `.github/workflows/controle.yml` prévient s'il en manque un.
- Un parent prépare des cours et des listes dans une autre version de l'appli, puis envoie un lien. Les données sont dans le lien, après le `#`. L'appli les contrôle et demande avant de les ajouter (`envoi.js`).
- Chapitres tirés des programmes officiels de CM2 pour 2026-2027. Fiches et questions rédigées avec l'aide d'une IA, **non validées par un enseignant**.
- **Dépôt public : n'y déposer ni photo de cahier, ni nom, ni cours d'élève.**

Polices Atkinson Hyperlegible et Bricolage Grotesque : licences dans `fonts/`. Mascotte et dessins générés par IA et fournis pour le projet.
