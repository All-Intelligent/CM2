/* Programme de CM2 2026-2027. Chapitres tirés des programmes officiels ; fiches et questions rédigées par Claude, à faire relire.
   @ matière ; # id | titre ; - ligne de fiche ; ! piège ou astuce ; ? question | bonne | fausse | fausse | explication ; ~ texte à trous [mot] | mots intrus */
const MAT = { ma: 'Maths', fr: 'Français', hi: 'Histoire', ge: 'Géographie', sc: 'Sciences', em: 'EMC', an: 'Anglais' };
const TEXTE = `
@ ma
# m-entiers | Les grands nombres
- On lit un grand nombre par **classes** de trois chiffres : millions, milliers, unités.
- 24 305 018 se lit « vingt-quatre-millions-trois-cent-cinq-mille-dix-huit ».
- Le **chiffre** des centaines est un seul chiffre. Le **nombre** de centaines compte toutes les centaines : dans 4 372, il y a 43 centaines.
- Pour comparer, on regarde d’abord le nombre de chiffres, puis chaque chiffre en partant de la gauche.
! N’oublie pas les zéros : trois-millions-quatre-mille s’écrit 3 004 000.
? Comment écrit-on « deux-millions-cinquante-mille » ? | 2 050 000 | 2 500 000 | 250 000 | La classe des milliers contient 050.
? Combien y a-t-il de centaines dans 7 845 ? | 78 | 8 | 784 | 7 845 = 78 centaines + 45 unités.
? Quel est le plus grand nombre ? | 1 000 200 | 999 999 | 1 000 199 | 1 000 200 a sept chiffres, et 200 est plus grand que 199.
? Dans 36 412 905, que vaut le chiffre 6 ? | 6 millions | 6 milliers | 60 millions | Il est à la place des unités de millions.
~ Dans 52 418 907, le nombre de [millions] est 52. La classe des [milliers] contient 418. Le chiffre des [centaines] est 9. | dizaines, milliards
# m-multiples | Multiples et diviseurs
- 42 est un **multiple** de 6, car 6 × 7 = 42. On dit aussi que 6 est un **diviseur** de 42.
- Un nombre est divisible par **2** s’il finit par 0, 2, 4, 6 ou 8.
- Un nombre est divisible par **5** s’il finit par 0 ou 5.
- Un nombre est divisible par **10** s’il finit par 0.
! Tout nombre est multiple de 1 et de lui-même.
? Lequel est un multiple de 5 ? | 385 | 553 | 502 | Il finit par 5.
? Lequel est divisible par 2 et par 5 ? | 470 | 475 | 472 | Il finit par 0, donc il est divisible par 10, par 2 et par 5.
? 8 est un diviseur de… | 56 | 46 | 54 | 8 × 7 = 56.
? Quel nombre n’est pas un multiple de 7 ? | 48 | 49 | 63 | 7 × 7 = 49 et 7 × 9 = 63. 48 n’est pas dans la table de 7.
~ 45 est un [multiple] de 9. 9 est un [diviseur] de 45. Comme 45 finit par [5], il est divisible par 5. | reste, 0
# m-fractions | Les fractions
- Dans 3/4, le **dénominateur** 4 dit en combien de parts égales on coupe l’unité. Le **numérateur** 3 dit combien on en prend.
- Une fraction plus grande que 1 s’écrit avec un entier : 7/4 = 1 + 3/4.
- Pour ajouter deux fractions de même dénominateur, on ajoute les numérateurs : 2/5 + 1/5 = 3/5.
- Prendre 2/3 de 12 : 12 ÷ 3 = 4, puis 4 × 2 = 8.
! On n’ajoute jamais les dénominateurs.
? Quelle fraction est plus grande que 1 ? | 9/8 | 7/8 | 8/8 | 8/8 = 1, donc 9/8 dépasse 1.
? 1/2 est égal à… | 3/6 | 2/6 | 1/4 | 3 est la moitié de 6.
? 3 × 2/7 = ? | 6/7 | 6/21 | 5/7 | Trois fois deux septièmes font six septièmes.
? Entre quels entiers se trouve 11/4 ? | 2 et 3 | 1 et 2 | 3 et 4 | 8/4 = 2 et 12/4 = 3.
~ Dans 5/8, 5 est le [numérateur] et 8 est le [dénominateur]. Cette fraction est plus [petite] que 1. | grande, quotient
# m-decimaux | Les nombres décimaux
- Après la virgule viennent les **dixièmes**, les **centièmes**, puis les **millièmes**.
- 3,47 = 3 + 4/10 + 7/100 = 347/100.
- On peut ajouter des zéros à droite de la partie décimale : 2,5 = 2,50 = 2,500.
- Pour comparer, on regarde la partie entière, puis les dixièmes, puis les centièmes.
! 2,15 est plus petit que 2,3, car 2,3 = 2,30.
? Quel nombre est entre 4,2 et 4,3 ? | 4,25 | 4,31 | 4,19 | 4,20 < 4,25 < 4,30.
? 8/1 000 s’écrit… | 0,008 | 0,08 | 0,8 | Huit millièmes : le 8 est au troisième rang après la virgule.
? L’arrondi à l’unité de 6,7 est… | 7 | 6 | 6,5 | 6,7 est plus près de 7 que de 6.
? 5,06 est égal à… | 5 + 6/100 | 5 + 6/10 | 56/100 | Le 6 est au rang des centièmes.
~ Dans 12,345, la partie [entière] est 12. Le chiffre des [dixièmes] est 3. Le chiffre des [millièmes] est 5. | dizaines, milliers
# m-operations | Les quatre opérations
- Avant de calculer, on cherche un **ordre de grandeur** : 398 × 21, c’est environ 400 × 20 = 8 000.
- Pour ajouter ou soustraire des décimaux, on aligne les **virgules**.
- Dans une division : dividende = diviseur × quotient + **reste**. Le reste est plus petit que le diviseur.
- On calcule d’abord ce qui est entre **parenthèses** : 3 × (4 + 2) = 18.
! On peut continuer une division après la virgule : 15 ÷ 4 = 3,75.
? 47 = 6 × 7 + 5. Dans la division de 47 par 6, le quotient est… | 7 | 5 | 6 | On prend 7 fois 6, et il reste 5.
? (12 − 4) × 3 = ? | 24 | 0 | 36 | On calcule d’abord 12 − 4 = 8.
? Quel est l’ordre de grandeur de 612 × 9 ? | 5 400 | 540 | 54 000 | 600 × 9 = 5 400.
? 9 ÷ 2 = ? | 4,5 | 4,1 | 4,2 | La moitié de 9 est 4,5.
~ Dans la division de 38 par 5, 38 est le [dividende] et 5 le [diviseur]. Le [quotient] est 7 et le [reste] est 3. | produit, terme
# m-proportion | La proportionnalité
- Deux grandeurs sont **proportionnelles** si, quand l’une double, l’autre double aussi.
- Exemple : 2 kg de pommes coûtent 5 €. Alors 4 kg coûtent 10 € et 6 kg coûtent 15 €.
- On peut passer par **l’unité** : 3 stylos coûtent 6 €, donc 1 stylo coûte 2 € et 5 stylos coûtent 10 €.
! L’âge et la taille ne sont pas proportionnels : à 20 ans, on n’est pas deux fois plus grand qu’à 10 ans.
? 4 croissants coûtent 6 €. Combien coûtent 8 croissants ? | 12 € | 10 € | 14 € | Deux fois plus de croissants, donc deux fois plus cher.
? 5 cahiers pèsent 750 g. Combien pèsent 2 cahiers ? | 300 g | 150 g | 375 g | 1 cahier pèse 150 g, donc 2 cahiers pèsent 300 g.
? Quelle situation est proportionnelle ? | la quantité d’essence et son prix | l’âge d’un enfant et sa pointure | l’âge d’une personne et son poids | Chaque litre coûte le même prix.
? Pour 6 personnes, il faut 300 g de farine. Et pour 3 personnes ? | 150 g | 100 g | 200 g | Deux fois moins de personnes, donc la moitié.
~ Si 3 places coûtent 21 €, 1 place coûte [7] € et 5 places coûtent [35] €. Ces grandeurs sont [proportionnelles]. | 28, égales
# m-algebre | Nombres cachés et suites
- Dans une **égalité à trous**, on cherche le nombre manquant : ? + 18 = 50, donc ? = 50 − 18 = 32.
- Un **programme de calcul** est une suite d’instructions : choisis un nombre, ajoute 3, multiplie par 2.
- Pour prolonger une **suite**, on cherche la règle : 4, 9, 14, 19… on ajoute 5 à chaque fois.
! Vérifie toujours en remettant le nombre trouvé dans l’égalité.
? 3 × ? = 51. Quel est le nombre caché ? | 17 | 48 | 16 | 51 ÷ 3 = 17.
? Quel nombre suit : 2, 6, 18, 54… ? | 162 | 58 | 108 | On multiplie par 3 à chaque fois.
? Choisis 5, ajoute 4, multiplie par 3. Tu obtiens… | 27 | 17 | 60 | 5 + 4 = 9, puis 9 × 3 = 27.
? Étape 1 : 3 carrés. Étape 2 : 5 carrés. Étape 3 : 7 carrés. Et à l’étape 5 ? | 11 | 9 | 10 | On ajoute 2 carrés à chaque étape : 9, puis 11.
~ Dans la suite 7, 14, 21, la règle est d’ajouter [7]. Le nombre suivant est [28]. Dans ? − 6 = 10, le nombre caché est [16]. | 4, 27
# m-mesures | Longueurs, périmètres et aires
- 1 km = 1 000 m. 1 m = 10 dm = 100 cm = 1 000 mm.
- Le **périmètre** est la longueur du tour d’une figure. Il se mesure en cm, en m…
- L’**aire** est la mesure de la surface. Elle se mesure en cm², en dm², en m².
- Rectangle : périmètre = (longueur + largeur) × 2, et aire = longueur × largeur.
! 1 m² = 100 dm², et non 10 dm².
? Quelle est l’aire d’un carré de 6 cm de côté ? | 36 cm² | 24 cm² | 12 cm² | 6 × 6 = 36.
? Pour clôturer un jardin, on calcule… | son périmètre | son aire | son volume | La clôture fait le tour du jardin.
? 2,5 km = ? | 2 500 m | 250 m | 25 000 m | 2,5 × 1 000 = 2 500.
? 1 dm² = ? | 100 cm² | 10 cm² | 1 000 cm² | Un carré de 10 cm de côté contient 10 × 10 = 100 cm².
~ Le [périmètre] est le tour d’une figure. L’[aire] mesure sa surface. Un rectangle de 5 cm sur 3 cm a un périmètre de [16] cm et une aire de [15] cm². | 8, angle
# m-durees | Les durées
- 1 h = 60 min. 1 min = 60 s. 1 jour = 24 h.
- Pour calculer une durée, on avance par étapes : de 9 h 40 à 11 h 05, il y a 20 min jusqu’à 10 h, puis 1 h 05. Total : 1 h 25.
- 1 h 30 = 90 min. Une demi-heure = 30 min. Un quart d’heure = 15 min.
! 1,5 h n’est pas 1 h 50, mais 1 h 30.
? 135 min = ? | 2 h 15 | 1 h 35 | 2 h 35 | 120 min font 2 h, et il reste 15 min.
? Le train part à 8 h 50 et arrive à 10 h 10. Il roule pendant… | 1 h 20 | 1 h 40 | 2 h 20 | 10 min jusqu’à 9 h, puis 1 h 10.
? Un film de 1 h 45 commence à 14 h 30. Il finit à… | 16 h 15 | 15 h 75 | 16 h 05 | 14 h 30 + 1 h = 15 h 30, puis + 45 min = 16 h 15.
? 3 min = ? | 180 s | 300 s | 130 s | 3 × 60 = 180.
~ Une heure compte [60] minutes. Trois quarts d’heure font [45] minutes. 75 minutes font 1 h [15]. | 100, 30
# m-angles | Droites et angles
- Deux droites **perpendiculaires** se coupent en formant un angle droit. On vérifie avec l’**équerre**.
- Deux droites **parallèles** ne se coupent jamais : leur écart est toujours le même.
- Un angle **droit** mesure 90°. Un angle **aigu** est plus petit. Un angle **obtus** est plus grand.
! La longueur des côtés dessinés ne change pas la taille d’un angle.
? Un angle plus petit que l’angle droit est… | aigu | obtus | plat | Aigu veut dire pointu.
? Quel outil sert à vérifier un angle droit ? | l’équerre | le compas | la calculatrice | On pose le coin de l’équerre sur l’angle.
? Les deux rails d’une voie droite sont… | parallèles | perpendiculaires | sécants | Leur écart reste le même.
? Combien mesure la moitié d’un angle droit ? | 45° | 30° | 60° | 90 ÷ 2 = 45.
~ Deux droites [parallèles] ne se coupent jamais. Deux droites [perpendiculaires] forment un angle [droit]. | aigu, obtuses
# m-figures | Polygones et cercle
- Un **polygone** est une figure fermée tracée à la règle. Triangle : 3 côtés. Quadrilatère : 4. Pentagone : 5. Hexagone : 6.
- Triangle **isocèle** : 2 côtés égaux. **Équilatéral** : 3 côtés égaux. **Rectangle** : un angle droit.
- **Carré** : 4 côtés égaux et 4 angles droits. **Losange** : 4 côtés égaux. **Rectangle** : 4 angles droits.
- Tous les points du **cercle** sont à la même distance du **centre** : c’est le **rayon**. Le **diamètre** est le double du rayon.
! Le carré est à la fois un rectangle et un losange.
? Un cercle a un rayon de 4 cm. Son diamètre est de… | 8 cm | 2 cm | 16 cm | Le diamètre est le double du rayon.
? Un quadrilatère avec 4 angles droits est toujours… | un rectangle | un losange | un carré | C’est aussi un carré seulement si ses 4 côtés sont égaux.
? Combien de côtés a un hexagone ? | 6 | 5 | 8 | Penta : 5. Hexa : 6. Octo : 8.
? Un triangle avec 3 côtés égaux est… | équilatéral | rectangle | quelconque | Équi veut dire égal, latéral veut dire côté.
~ Le [rayon] relie le centre au cercle. Le [diamètre] passe par le centre et mesure le double. Un polygone à cinq côtés est un [pentagone]. | hexagone, sommet
# m-symetrie | La symétrie
- Deux figures sont **symétriques** si elles se superposent quand on plie la feuille le long de l’**axe**.
- Un point et son symétrique sont à la **même distance** de l’axe, de chaque côté.
- La symétrie garde les **longueurs**, les **angles** et les formes, mais retourne la figure.
! Compte les carreaux perpendiculairement à l’axe.
? Combien d’axes de symétrie a un carré ? | 4 | 2 | 1 | Les deux médianes et les deux diagonales.
? Un point est à 3 carreaux de l’axe. Son symétrique est à… | 3 carreaux | 6 carreaux | 1 carreau | Les deux distances sont égales.
? Quelle lettre a un axe de symétrie vertical ? | A | F | L | Les deux moitiés du A se superposent.
? Combien d’axes de symétrie a un rectangle qui n’est pas un carré ? | 2 | 4 | 0 | Ses diagonales ne sont pas des axes de symétrie.
~ Si je plie la feuille le long de l’[axe], les deux figures se [superposent]. Les longueurs ne [changent] pas. | tournent, cercle
# m-solides | Les solides
- Un **polyèdre** a des **faces** planes, des **arêtes** et des **sommets**.
- Le **cube** a 6 faces carrées, 12 arêtes et 8 sommets. Le **pavé droit** a 6 faces rectangulaires.
- La boule, le cylindre et le cône ne sont pas des polyèdres : ils ont une surface courbe.
- Un **patron** est le dessin à plat qui permet de construire le solide en le pliant.
! Un patron de cube a toujours 6 carrés, mais 6 carrés ne donnent pas toujours un cube.
? Combien d’arêtes a un cube ? | 12 | 8 | 6 | 4 en bas, 4 en haut et 4 debout.
? Une boîte de conserve ressemble à… | un cylindre | un cône | un prisme | Elle a deux disques et une surface courbe.
? Quel solide a une base et des faces triangulaires qui se rejoignent en un sommet ? | la pyramide | le pavé | le cylindre | Comme les pyramides d’Égypte.
? Combien de sommets a un pavé droit ? | 8 | 6 | 12 | 4 en bas et 4 en haut.
~ Un cube a [6] faces, [8] sommets et [12] arêtes. Le dessin à plat d’un solide s’appelle un [patron]. | 10, plan
# m-donnees | Tableaux et graphiques
- Un **tableau** range les données en lignes et en colonnes.
- Un **diagramme en barres** compare des quantités : plus la barre est haute, plus la quantité est grande.
- Un **diagramme circulaire** montre les parts d’un tout.
- Une **courbe** montre une évolution dans le temps, comme la température d’une journée.
! Lis toujours le titre et la graduation des axes avant de répondre.
? Pour montrer la température heure par heure, on choisit… | une courbe | un diagramme circulaire | un patron | La courbe montre une évolution.
? Sur un diagramme circulaire, la moitié du disque représente… | la moitié du total | le quart du total | 180 élèves | Le disque entier est le total.
? Une graduation va de 0 à 50 en 5 intervalles égaux. Chaque intervalle vaut… | 10 | 5 | 50 | 50 ÷ 5 = 10.
? Lundi 12 livres, mardi 18, mercredi 9. Combien en tout ? | 39 | 30 | 27 | 12 + 18 + 9 = 39.
~ Un diagramme en [barres] compare des quantités. Une [courbe] montre une évolution. Un diagramme [circulaire] montre les parts d’un tout. | carré, colonne
# m-probas | Les probabilités
- Une **expérience aléatoire** a un résultat que l’on ne peut pas prévoir : lancer un dé, tirer une bille.
- Chaque résultat possible est une **issue**. Un dé a 6 issues.
- On exprime une probabilité avec « **a chances sur b** » : obtenir 5 avec un dé, c’est 1 chance sur 6.
- Un événement peut être **impossible**, **possible** ou **certain**.
! Le dé n’a pas de mémoire : après trois 6 de suite, il y a toujours 1 chance sur 6 d’avoir un 6.
? Avec un dé, obtenir un nombre pair, c’est… | 3 chances sur 6 | 2 chances sur 6 | 1 chance sur 6 | Les issues paires sont 2, 4 et 6.
? Un sac contient 3 billes rouges et 1 bleue. Tirer une rouge, c’est… | 3 chances sur 4 | 1 chance sur 4 | 3 chances sur 1 | Il y a 4 billes en tout.
? Obtenir 7 avec un dé à 6 faces est… | impossible | certain | possible | Il n’y a pas de face 7.
? Une pièce est tombée trois fois sur pile. Au lancer suivant, pile a… | 1 chance sur 2 | aucune chance | 3 chances sur 4 | Les lancers sont indépendants.
~ Lancer un dé est une expérience [aléatoire]. Elle a six [issues]. Obtenir un nombre plus petit que 7 est [certain]. | impossible, régulière
@ fr
# f-phrase | Phrase simple, phrase complexe
- Une phrase commence par une majuscule et se termine par un point. Elle a un sens.
- Une **phrase simple** contient un seul **verbe conjugué**.
- Une **phrase complexe** contient plusieurs verbes conjugués, donc plusieurs **propositions**.
- Types de phrases : déclarative (elle dit), interrogative (elle demande), injonctive (elle ordonne).
! Un infinitif n’est pas un verbe conjugué : « Je veux partir » est une phrase simple.
? « Le chat dort et le chien joue. » C’est une phrase… | complexe | simple | injonctive | Il y a deux verbes conjugués : dort et joue.
? Laquelle est une phrase simple ? | Tom aime lire le soir. | Tom lit quand il pleut. | Tom lit et Léa dessine. | Seul « aime » est conjugué.
? « Ferme la porte ! » est une phrase… | injonctive | interrogative | déclarative | Elle donne un ordre.
? Combien de propositions : « Je pense que tu as raison » ? | deux | une | trois | Deux verbes conjugués : pense et as.
~ Une phrase [simple] a un seul verbe conjugué. Une phrase [complexe] en a plusieurs. Chaque verbe conjugué forme une [proposition]. | nominale, syllabe
# f-fonctions | Sujet, COD, COI, attribut
- Le **sujet** commande l’accord du verbe. On le trouve avec « C’est… qui ».
- Le **COD** complète le verbe sans préposition : Léa mange **une pomme**.
- Le **COI** complète le verbe avec une préposition (à, de) : Léa parle **à son frère**.
- L’**attribut du sujet** suit un verbe d’état (être, sembler, devenir, rester…) et décrit le sujet : Léa est **contente**.
! Après « être », ce n’est pas un COD mais un attribut du sujet.
? « Paul regarde la mer. » « la mer » est… | COD | COI | attribut du sujet | Paul regarde quoi ? La mer, sans préposition.
? « Le ciel devient gris. » « gris » est… | attribut du sujet | complément d’objet direct | sujet de la phrase | « devenir » est un verbe d’état.
? « Nous pensons à nos vacances. » « à nos vacances » est… | COI | COD | attribut du sujet | Penser à : il y a une préposition.
? « Dans le jardin chantent les oiseaux. » Quel est le sujet ? | les oiseaux | le jardin | dans le jardin | Ce sont les oiseaux qui chantent. Le sujet est inversé.
~ Dans « Marie offre un livre à Léo », « Marie » est le [sujet], « un livre » est le [COD] et « à Léo » est le [COI]. | attribut, verbe
# f-complements | Les compléments circonstanciels
- Ils précisent les circonstances : le **lieu**, le **temps**, la **cause**.
- On peut souvent les **supprimer** ou les **déplacer** : « Ce matin, il neige » ou « Il neige ce matin ».
- Lieu : où ? Temps : quand ? Cause : pourquoi ?
! Le COD, lui, ne se déplace pas facilement : on ne dit pas « Une pomme Léa mange ».
? « Hier, j’ai nagé. » « Hier » indique… | le temps | le lieu | la cause | Quand ? Hier.
? « À cause de la grippe, il reste au fond de son lit. » Quel est le complément de cause ? | à cause de la grippe | au fond de son lit | il reste au fond | Pourquoi ? À cause de la grippe.
? « Les enfants jouent derrière l’école. » « derrière l’école » indique… | le lieu | le temps | la cause | Où ? Derrière l’école.
? Quel groupe peut-on supprimer : « Le soir, Zoé lit un roman » ? | Le soir | Zoé lit | un roman | C’est un complément circonstanciel de temps.
~ « Demain » répond à la question [quand]. « Sous la table » répond à la question [où]. « À cause du bruit » répond à la question [pourquoi]. | combien, qui
# f-classes | Les classes de mots
- La **classe** (ou nature) est l’identité d’un mot. La **fonction** est son rôle dans la phrase.
- Mots **variables** : nom, déterminant, adjectif, pronom, verbe.
- Mots **invariables** : adverbe, préposition (à, de, dans, sur…), conjonction.
- Conjonctions de coordination : mais, ou, et, donc, or, ni, car. De subordination : que, quand, si, comme, lorsque…
! « le » est un déterminant dans « le chat », mais un pronom dans « je le vois ».
? Dans « Elle court vite », « vite » est… | un adverbe | un adjectif | un nom | Il précise le verbe et ne s’accorde pas.
? Lequel est une préposition ? | sous | car | vite | « Sous le lit ». « Car » est une conjonction.
? « Je reste parce que tu es là. » « parce que » est… | une conjonction de subordination | une conjonction de coordination | une préposition de deux mots | Elle introduit une proposition.
? Dans « Je les appelle », « les » est… | un pronom personnel | un déterminant pluriel | un article défini | Il remplace un nom et se trouve devant un verbe.
~ Un [nom] désigne une personne, un animal ou une chose. L’[adjectif] le décrit. Le [pronom] le remplace. L’[adverbe] est invariable. | verbe, sujet
# f-gn | Enrichir le groupe nominal
- Le groupe nominal minimal : un **déterminant** et un **nom** : « un vélo ».
- On l’enrichit avec des **expansions** : un adjectif **épithète** (un vélo rouge) ou un **complément du nom** (un vélo de course).
- L’épithète est à côté du nom. L’attribut est séparé du nom par un verbe d’état.
! Le complément du nom commence par une préposition : à, de, en, sans, pour…
? Dans « une tarte aux pommes », « aux pommes » est… | complément du nom | attribut du sujet | adjectif épithète | Il complète « tarte » avec une préposition.
? Dans « un long voyage », « long » est… | épithète | attribut | complément du nom | L’adjectif est juste à côté du nom.
? Dans « Ce voyage est long », « long » est… | attribut du sujet | adjectif épithète | complément d’objet | Il est relié au sujet par « est ».
? Quel groupe a deux expansions ? | un petit sac à dos | le sac neuf de Léa et Tom | mon très beau sac | « petit » et « à dos ».
~ Dans « la jolie maison de ma tante », « maison » est le [nom] noyau, « jolie » est une [épithète] et « de ma tante » est un [complément] du nom. | attribut, verbe
# f-accords | Les accords
- Le **verbe** s’accorde avec son sujet : Les enfants jou**ent**.
- Dans le groupe nominal, le déterminant, le nom et l’adjectif s’accordent en **genre** et en **nombre** : de grand**es** maison**s** blanch**es**.
- L’**attribut** s’accorde avec le sujet : Elles sont content**es**.
- Plusieurs sujets au singulier donnent un verbe au pluriel : Léa et Tom jouent.
! Cherche toujours le sujet, même loin du verbe ou placé après lui.
? Les fleurs du jardin … au printemps. | poussent | pousse | pousses | Le sujet est « les fleurs ».
? Quelle écriture est juste ? | des chevaux blancs | des chevals blancs | des chevaux blanc | Cheval fait chevaux, et blanc prend un s.
? Dans la cour … les élèves. | jouent | joue | jouer | Le sujet inversé est « les élèves ».
? Ma sœur et ma mère sont… | grandes | grands | grande | Deux sujets féminins : féminin pluriel.
~ Les [petits] oiseaux [chantent] dans les arbres [verts]. | chante, petites, vert
# f-present | Présent, imparfait, futur
- **Présent** : ce qui se passe maintenant. Je chante, nous finissons, ils font.
- **Imparfait** : le passé qui dure ou une description. Terminaisons : -ais, -ais, -ait, -ions, -iez, -aient.
- **Futur** : ce qui va arriver. Terminaisons : -ai, -as, -a, -ons, -ez, -ont.
- Dans une terminaison, on repère la marque du **temps** et celle de la **personne** : nous chant-**er**-**ons**.
! Au présent : vous faites, vous dites. Et non « vous faisez ».
? Demain, nous … au cinéma. (aller) | irons | allons | allions | Futur d’aller : j’irai, nous irons.
? Autrefois, on … à la bougie. (lire) | lisait | lira | lit | « Autrefois » appelle l’imparfait.
? Vous … la vérité. (dire, présent) | dites | disez | dîtes | Dire fait « vous dites » au présent.
? Ils … venir. (pouvoir, futur) | pourront | pouvront | pouvaient | Pouvoir : je pourrai, ils pourront.
~ Hier soir, il [faisait] froid. Aujourd’hui, il [fait] doux. Demain, il [fera] beau. | font, faisais
# f-passe-simple | Le passé simple
- Il raconte une action terminée du passé, surtout dans les récits écrits.
- Verbes en -er : je chant**ai**, tu chant**as**, il chant**a**, nous chant**âmes**, vous chant**âtes**, ils chant**èrent**.
- Verbes comme finir : je fin**is**, il fin**it**, ils fin**irent**.
- À connaître : il fut (être), il eut (avoir), il fit (faire), il vint (venir), il prit (prendre), il vit (voir), il put (pouvoir), il voulut (vouloir), il dit (dire), il alla (aller).
! L’imparfait décrit le décor, le passé simple fait avancer l’action : « Il dormait quand l’orage éclata. »
? Le loup … dans la forêt. (entrer) | entra | entrait | entre | Verbe en -er, il : -a.
? Les enfants … leur repas. (finir) | finirent | finissèrent | finurent | Deuxième groupe, ils : -irent.
? « Ils furent » est une forme du verbe… | être | avoir | faire | Il fut, ils furent : être. Il eut : avoir.
? Soudain, elle … un bruit. (entendre) | entendit | entendait | entendra | « Soudain » annonce une action brève : passé simple.
~ La nuit tombait. Soudain, la porte [grinça]. Le roi se [leva] et [prit] son épée. | prenait, leve
# f-composes | Les temps composés
- Un temps composé a deux parties : l’**auxiliaire** (être ou avoir) et le **participe passé**.
- **Passé composé** : auxiliaire au présent. J’ai mangé, je suis parti.
- **Plus-que-parfait** : auxiliaire à l’imparfait. J’avais mangé, j’étais parti.
- Le plus-que-parfait raconte ce qui s’est passé **avant** une autre action du passé.
! Regarde l’auxiliaire pour trouver le temps.
? « Nous avions gagné » est au… | plus-que-parfait | passé composé | imparfait | L’auxiliaire « avions » est à l’imparfait.
? « Elle est venue » est au… | passé composé | plus-que-parfait | présent | L’auxiliaire « est » est au présent.
? Quand je suis arrivé, le film … | avait commencé | a commencer | commencera | Le film a commencé avant : plus-que-parfait.
? Le participe passé de « prendre » est… | pris | prenu | prendu | J’ai pris.
~ Dans « ils avaient fini », « avaient » est l’[auxiliaire] et « fini » est le [participe] passé. Le verbe est au [plus-que-parfait]. | futur, infinitif
# f-participe | L’accord du participe passé
- Avec **être**, il s’accorde avec le **sujet** : Elles sont parti**es**.
- Avec **avoir**, il ne s’accorde jamais avec le sujet : Elles ont mangé.
- Avec **avoir**, il s’accorde avec le **COD** si ce COD est placé **avant** le verbe : les pommes que j’ai mangé**es**.
! Pour choisir entre -é et -er, remplace par « vendre » ou « vendu » : vendu, c’est -é ; vendre, c’est -er.
? Mes cousines sont … hier. | arrivées | arrivés | arrivé | Avec être, accord avec « mes cousines ».
? Les filles ont … un gâteau. | préparé | préparées | préparer | Avec avoir, le COD est après : pas d’accord.
? La lettre que j’ai … est longue. | écrite | écrit | écrites | Le COD « que » remplace la lettre et se trouve avant le verbe.
? Il va … la table. | ranger | rangé | rangée | On dirait « il va vendre » : infinitif.
~ Léa est [tombée] dans la cour. Ses amies l’ont [aidée] à se relever. Elles ont [appelé] le maître. | tomber, appelées
# f-homophones | Les homophones
- **a** / **à** : « a » se remplace par « avait ».
- **et** / **est** : « est » se remplace par « était ».
- **son** / **sont** : « sont » se remplace par « étaient ».
- **ou** / **où** : « ou » se remplace par « ou bien ».
- **ces** / **ses** : « ses » veut dire les siens. **c’est** / **s’est** : « c’est » veut dire « cela est ».
! Fais le remplacement dans ta tête à chaque doute.
? Il … mal à la tête. | a | à | as | Il avait mal : sans accent.
? Les chats … sur le toit. | sont | son | s’ont | Ils étaient sur le toit.
? … vas-tu ? | Où | Ou | Houx | On demande un lieu.
? Tom range … affaires. | ses | ces | c’est | Ce sont les siennes.
~ Léo [et] Zoé [sont] partis [à] la mer. Il [a] oublié [son] ballon. | est, ont
# f-vocab | Le sens et la famille des mots
- **Synonymes** : sens proche (content, joyeux). **Antonymes** : sens contraire (grand, petit).
- Une **famille de mots** partage un **radical** : dent, dentiste, dentaire.
- Un **préfixe** se place avant le radical (re-, in-, dé-), un **suffixe** après (-eur, -able, -ment).
- Un mot **polysémique** a plusieurs sens : une feuille d’arbre, une feuille de papier.
! Sens **figuré** : « avoir un cœur d’or » ne veut pas dire que le cœur est en or.
? Quel mot est de la famille de « terre » ? | atterrir | terrible | terminer | Atterrir, c’est se poser sur la terre.
? Quel est le contraire de « prudent » ? | imprudent | déprudent | reprudent | Le préfixe im- donne le contraire.
? « Il a un cœur de pierre. » C’est un sens… | figuré | propre | technique | On veut dire qu’il est insensible.
? Un synonyme de « bâtir » est… | construire | détruire | habiter | Ils ont presque le même sens.
~ Dans « incroyable », « in- » est un [préfixe] et « -able » est un [suffixe]. « Croire » et « incroyable » sont de la même [famille]. | radical, phrase
@ hi
# h-soleil | Louis XIV, le Roi-Soleil
- **1643** : Louis XIII meurt. Louis XIV devient roi à presque **5 ans**. Sa mère, **Anne d’Autriche**, dirige le pays avec **Mazarin** : c’est la **régence**.
- **La Fronde** : des nobles se révoltent et veulent prendre le pouvoir. Ils échouent, mais Louis XIV se méfiera d’eux toute sa vie.
- **1661** : il décide de gouverner **seul**. C’est la **monarchie absolue de droit divin** : il dit tenir son pouvoir de Dieu. Il fait les lois, rend la justice, décide des impôts et de la guerre.
- **Versailles** : il transforme un pavillon de chasse en un immense palais. Il montre sa puissance et **surveille les nobles**. La vie de la cour suit des règles strictes : l’**étiquette**.
- **1685** : il supprime l’**édit de Nantes**. Les protestants sont persécutés et beaucoup quittent la France.
- Guerres, impôts, fêtes, hivers glacés, famine : le peuple souffre. Le roi meurt en **1715**, à 76 ans.
! Le soleil est son emblème : il veut briller au-dessus de tous, et que tout tourne autour de lui.
? Pourquoi Anne d’Autriche dirige-t-elle le pays en 1643 ? | Louis XIV est trop jeune | Louis XIV est très malade | Louis XIV est à la guerre | Il a presque 5 ans : c’est la régence.
? Qu’est-ce que la Fronde ? | une révolte de nobles | une fête à Versailles | un impôt sur le sel | Certains seigneurs veulent prendre le pouvoir.
? « De droit divin » veut dire que le roi… | tient son pouvoir de Dieu | est élu par les évêques | partage son pouvoir | Il n’a de comptes à rendre à personne.
? Pourquoi Louis XIV fait-il venir les nobles à la cour ? | pour les surveiller | pour les enrichir | pour les instruire | Il craint de nouveaux complots.
~ Louis XIV a pour emblème le [soleil]. Il fait agrandir le château de [Versailles]. La vie de la cour suit une règle stricte, l’[étiquette]. | lion, Paris
# h-regimes | Rois, empereur et républiques, 1815-1870
- **1815-1830, la Restauration** : les rois reviennent. **Louis XVIII** règne avec modération, puis son frère **Charles X** veut rétablir la monarchie absolue.
- **Juillet 1830** : trois jours de révolution à Paris, les **Trois Glorieuses**. Charles X s’enfuit.
- **1830-1848, la monarchie de Juillet** : **Louis-Philippe** est « roi des Français ».
- **Février 1848** : nouvelle révolution. La **IIᵉ République** donne le droit de vote à tous les hommes et abolit l’**esclavage**.
- **Décembre 1851** : le président **Louis-Napoléon Bonaparte** fait un **coup d’État**.
- **1852-1870, le Second Empire** : il devient l’empereur **Napoléon III**. Il perd la guerre contre la Prusse à **Sedan**.
! Un régime politique, c’est la façon dont un pays est gouverné : monarchie, empire ou république.
? Qui est roi pendant la monarchie de Juillet ? | Louis-Philippe | Charles X | Louis XVIII | On l’appelle le roi des Français.
? Comment appelle-t-on la révolution de juillet 1830 ? | les Trois Glorieuses | la Semaine sanglante | la Grande Fronde | Elle dure trois jours : les 27, 28 et 29 juillet.
? Qui est Napoléon III ? | le neveu de Napoléon Iᵉʳ | le frère de Louis XVI | le fils de Charles X | Il s’appelle Louis-Napoléon Bonaparte.
? Un coup d’État, c’est… | prendre le pouvoir par la force | gagner une grande élection | signer un traité de paix | Louis-Napoléon Bonaparte en fait un en décembre 1851.
~ De 1815 à 1830, les rois reviennent : c’est la [Restauration]. En 1848 naît la [IIᵉ] République. En 1852 commence le Second [Empire]. | Ve, traité
# h-3rep | La IIIᵉ République, 1870-1892
- **1870** : la France entre en guerre contre la **Prusse**. Le **2 septembre**, Napoléon III est battu à **Sedan**. Le **4 septembre**, la **IIIᵉ République** est proclamée.
- **Janvier 1871** : la France est vaincue. Par le **traité de Francfort**, en mai, elle perd l’**Alsace** et une partie de la **Lorraine**.
- **Mars à mai 1871, la Commune de Paris** : les Parisiens se révoltent contre le gouvernement d’**Adolphe Thiers**. L’armée écrase la révolte.
- **1875** : des lois constitutionnelles organisent la **séparation des pouvoirs** : exécutif, législatif et judiciaire.
- **Grandes lois** : liberté de la presse et de réunion (**1881**), école de Jules Ferry (**1881-1882**), syndicats autorisés (**1884**, loi Waldeck-Rousseau).
- **1889** : exposition universelle et tour Eiffel. **1892** : la République fête ses **cent ans**.
! Cent ans après quoi ? Après la Iʳᵉ République, proclamée en 1792.
? Quand la IIIᵉ République est-elle proclamée ? | le 4 septembre 1870 | le 14 juillet 1789 | le 11 novembre 1918 | Deux jours après la défaite de Sedan.
? Que perd la France avec le traité de Francfort ? | l’Alsace et la Lorraine | la Savoie et Nice | la Corse et la Bretagne | Une partie de la Lorraine seulement.
? La Commune de Paris est une révolte… | des Parisiens | des Prussiens | des rois d’Europe | Ils se dressent contre le gouvernement de Thiers.
? Qu’autorise la loi Waldeck-Rousseau de 1884 ? | les syndicats | les partis royalistes | les congés payés | Un syndicat défend les travailleurs.
~ Napoléon III est battu à [Sedan]. En 1871, Paris se révolte : c’est la [Commune]. En 1892, la République fête ses [cent] ans. | Versailles, mille
# h-republique | Vers la République
- **1792** : la Première République est proclamée, pendant la Révolution française.
- Au XIXᵉ siècle, la France change souvent de régime : rois, empereurs, républiques. Il y a des révolutions en **1830** et en **1848**.
- **1848** : la Deuxième République donne le droit de vote à tous les hommes et abolit l’esclavage.
- **1870** : la Troisième République est proclamée. En **1892**, on fête les cent ans de la République.
- À la même époque, la France étend son empire : elle **colonise** des territoires, surtout en Afrique et en Asie, et y impose sa domination.
! En 1848, le suffrage est dit « universel », mais les femmes ne votent pas.
? Quand la Première République est-elle proclamée ? | en 1792 | en 1892 | en 1870 | 1892 est la fête de ses cent ans.
? Que se passe-t-il en 1848 ? | l’abolition de l’esclavage | la prise de la Bastille | la fin de la Grande Guerre | La Deuxième République abolit l’esclavage.
? Après 1848, qui peut voter ? | tous les hommes adultes | tous les adultes | seulement les riches | Les femmes devront attendre 1944.
? Quel symbole représente la République ? | Marianne | la couronne | l’aigle | La couronne est un symbole royal.
~ La République est proclamée en [1792]. En 1848, l’[esclavage] est aboli. La [Troisième] République commence en 1870. | Cinquième, 1914
# h-ecole | L’école de Jules Ferry
- **Jules Ferry** est ministre de l’Instruction publique.
- **1881** : l’école primaire publique devient **gratuite**.
- **1882** : l’instruction devient **obligatoire** de 6 à 13 ans, et l’école publique **laïque**.
- On y apprend à lire, écrire et compter, mais aussi à aimer la République et la patrie.
! Gratuite, laïque, obligatoire : les trois mots à retenir.
? Que veut dire « école laïque » ? | elle est neutre en matière de religion | elle est dirigée par l’Église catholique | elle est réservée aux élèves croyants | La religion n’y est pas enseignée comme une croyance.
? En 1882, l’instruction est obligatoire jusqu’à… | 13 ans | 16 ans | 10 ans | De 6 à 13 ans. Aujourd’hui, c’est jusqu’à 16 ans.
? Quelle loi date de 1881 ? | l’école gratuite | l’école mixte | les congés payés | La gratuité vient en premier.
? Qui a fait voter ces lois scolaires ? | Jules Ferry | Victor Hugo | Jean Moulin | Il était ministre.
~ Grâce aux lois de Jules [Ferry], l’école primaire publique devient [gratuite], puis [laïque] et l’instruction [obligatoire]. | payante, Moulin
# h-democratie | Républiques et démocratie
- Depuis **1958**, nous vivons sous la **Cinquième République**.
- Dans une **démocratie**, les citoyens choisissent leurs représentants en votant.
- **1905** : la loi sépare les Églises et l’État.
- **1936** : premiers congés payés, deux semaines. **1944** : les femmes obtiennent le droit de vote. Elles votent pour la première fois en 1945.
! Les droits que nous avons aujourd’hui ont été conquis peu à peu.
? Dans quelle République vivons-nous ? | la Cinquième | la Troisième | la Sixième | Depuis 1958.
? Quand les Françaises obtiennent-elles le droit de vote ? | en 1944 | en 1848 | en 1958 | Elles votent pour la première fois en 1945.
? Que se passe-t-il en 1936 ? | les premiers congés payés | l’abolition de l’esclavage | la création de l’euro | Les travailleurs obtiennent deux semaines.
? Une démocratie, c’est un régime où… | le peuple choisit ses représentants | le roi décide seul pour le peuple | l’armée gouverne tout le pays | Les citoyens votent.
~ Les femmes obtiennent le droit de [vote] en [1944]. La [Cinquième] République date de 1958. | 1848, Deuxième
# h-industriel | L’âge industriel
- Au **XIXᵉ siècle**, les machines changent la façon de travailler. La **machine à vapeur** fonctionne avec du **charbon**.
- Le charbon est extrait dans les **mines**. Plus tard, on utilise aussi le **pétrole** et l’électricité.
- Les **usines** se multiplient. Des paysans quittent la campagne : c’est l’**exode rural**. Les villes grandissent.
- Les journées des ouvriers sont longues et dangereuses. Des enfants travaillent. Des grèves et des lois améliorent peu à peu les conditions.
- Le **chemin de fer** relie les villes. Les **grands magasins** ouvrent.
! L’industrialisation enrichit le pays, mais elle pollue et crée de fortes inégalités.
? Quelle énergie fait marcher les premières machines à vapeur ? | le charbon | le pétrole | le soleil | On brûle du charbon pour faire bouillir l’eau.
? L’exode rural, c’est… | le départ des campagnes vers les villes | le départ des villes vers la mer | un voyage en train | Les paysans cherchent du travail à l’usine.
? Qui descend dans la mine ? | le mineur | le contremaître de grand magasin | le meunier | Il extrait le charbon.
? Quel transport se développe au XIXᵉ siècle ? | le train | l’avion | la fusée | Les lignes de chemin de fer couvrent la France.
~ La machine à [vapeur] utilise du [charbon]. Les ouvriers travaillent à l’[usine]. Beaucoup de paysans quittent la [campagne]. | ville, pétrolier
# h-guerre1 | La Première Guerre mondiale
- Elle dure de **1914 à 1918**. La France, le Royaume-Uni et leurs alliés combattent l’Allemagne, l’Autriche-Hongrie et leurs alliés.
- Les soldats français, les **poilus**, vivent dans des **tranchées**, dans la boue et sous les obus.
- **1916** : bataille de **Verdun**, l’une des plus meurtrières.
- À l’arrière, les femmes remplacent les hommes dans les champs et dans les usines.
- L’**armistice** est signé le **11 novembre 1918**.
! Les monuments aux morts de nos communes rappellent leurs noms.
? Quand l’armistice est-il signé ? | le 11 novembre 1918 | le 8 mai 1945 | le 14 juillet 1914 | Le 11 novembre est un jour férié.
? Comment appelait-on les soldats français ? | les poilus | les grognards | les mousquetaires | Ils ne pouvaient pas toujours se raser.
? Où vivaient les soldats sur le front ? | dans des tranchées | dans des châteaux forts | dans des mines | De longs fossés creusés dans la terre.
? Quelle grande bataille a lieu en 1916 ? | Verdun | Waterloo | Austerlitz | Waterloo et Austerlitz datent de Napoléon.
~ La guerre commence en [1914]. Les [poilus] combattent dans les [tranchées]. L’[armistice] est signé le 11 novembre 1918. | 1939, victoires
# h-guerre2 | La Seconde Guerre mondiale
- Elle dure de **1939 à 1945**. En 1940, l’Allemagne nazie d’**Hitler** bat la France et l’occupe.
- Le maréchal **Pétain** dirige le régime de Vichy, qui **collabore** avec l’occupant.
- Le général **de Gaulle** lance un appel depuis Londres le **18 juin 1940**. Des femmes et des hommes entrent dans la **Résistance**, comme **Jean Moulin**.
- Les nazis assassinent environ six millions de **Juifs** d’Europe : c’est un **génocide**. Ils persécutent aussi d’autres populations, comme les Tsiganes.
- **6 juin 1944** : débarquement en Normandie. **8 mai 1945** : victoire des Alliés en Europe.
! Le 8 mai, on commémore la fin de la guerre en Europe.
? Qui lance l’appel du 18 juin 1940 ? | Charles de Gaulle | Philippe Pétain | Jules Ferry | Il parle à la radio depuis Londres.
? Où a lieu le débarquement du 6 juin 1944 ? | en Normandie | en Bretagne | à Londres | Les Alliés débarquent sur les plages normandes.
? Un génocide, c’est… | l’extermination voulue d’un peuple | une grande bataille entre deux armées | un traité signé entre deux peuples | Les Juifs d’Europe en ont été victimes.
? Que faisaient les résistants ? | ils luttaient contre l’occupant | ils travaillaient pour les nazis | ils dirigeaient le régime de Vichy | Renseignement, sabotage, journaux interdits…
~ En 1940, la France est occupée par l’Allemagne [nazie]. De Gaulle appelle à la [Résistance]. Les Alliés débarquent en [Normandie] en 1944. La guerre finit en Europe le 8 mai [1945]. | 1918, collaboration
# h-europe | L’Union européenne
- Après deux guerres, des pays autrefois ennemis décident de s’unir pour garder la **paix**.
- **1957** : le traité de Rome crée la Communauté économique européenne, avec **6 pays**, dont la France et l’Allemagne.
- **1992** : le traité de Maastricht crée l’**Union européenne**.
- **2002** : les pièces et les billets en **euros** arrivent. Tous les pays de l’Union ne l’utilisent pas.
- L’Union compte aujourd’hui **27 pays**. Son drapeau est bleu avec 12 étoiles d’or.
! Les 12 étoiles ne représentent pas le nombre de pays.
? Combien de pays fondent la Communauté européenne en 1957 ? | 6 | 12 | 27 | France, Allemagne de l’Ouest, Italie, Belgique, Pays-Bas, Luxembourg.
? Quelle est la journée de l’Europe ? | le 9 mai | le 8 mai | le 1er mai | Le 9 mai 1950, Robert Schuman propose d’unir des pays d’Europe.
? Depuis quand paie-t-on avec des pièces en euros ? | 2002 | 1957 | 1992 | Elles remplacent les francs.
? Quel pays a quitté l’Union européenne en 2020 ? | le Royaume-Uni | le Luxembourg | la Belgique | Ce départ s’appelle le Brexit.
~ Le traité de [Rome] est signé en 1957. L’Union européenne compte [27] pays. Sa monnaie est l’[euro]. | franc, 12, Londres
@ ge
# g-deplacer | Se déplacer au quotidien
- On se déplace chaque jour pour aller à l’école, au travail, faire ses courses ou se distraire.
- **Modes de transport** : marche, vélo, voiture, bus, tramway, métro, train.
- Les **infrastructures** permettent les déplacements : routes, rails, gares, pistes cyclables, aéroports.
- Dans une grande ville, les **transports en commun** limitent les embouteillages. À la campagne, la voiture est souvent nécessaire.
! Ailleurs dans le monde, on n’a pas toujours les mêmes moyens de se déplacer.
? Lequel est un transport en commun ? | le tramway | le vélo | la trottinette | Il transporte beaucoup de voyageurs à la fois.
? Une gare est… | une infrastructure | un mode de transport | un trajet | C’est une construction qui sert au transport.
? Pourquoi la voiture est-elle plus utilisée à la campagne ? | il y a moins de transports en commun | il est interdit d’y prendre le train | les trajets y sont toujours très courts | Les habitants sont plus dispersés.
? Aller chaque jour de chez soi au travail est un déplacement… | quotidien | touristique | rare | Quotidien veut dire de chaque jour.
~ Le bus et le métro sont des transports en [commun]. Une route est une [infrastructure]. Un trajet fait chaque jour est [quotidien]. | annuel, privé
# g-villes | De ville en ville
- Pour relier les villes : **autoroutes**, trains, **TGV** et avions.
- Un **réseau** est un ensemble de lignes reliées entre elles. Un **nœud** ou carrefour est un point où les lignes se croisent, comme une grande gare.
- Le TGV roule à environ 300 km/h. Le tunnel sous la Manche relie la France au Royaume-Uni.
- Plus un transport est rapide, plus les villes semblent proches.
! Le chemin le plus court en kilomètres n’est pas toujours le plus rapide.
? Un réseau, c’est… | des lignes reliées entre elles | une seule route très longue | des villes placées sur une carte | Routes, rails et lignes aériennes forment des réseaux.
? Que relie le tunnel sous la Manche ? | la France et le Royaume-Uni | la France et l’Espagne | l’Italie et la Suisse | On le traverse en train.
? Pour aller de Paris à New York, on prend surtout… | l’avion | le TGV | l’autoroute | Il faut traverser l’océan Atlantique.
? Quel transport pollue le moins par voyageur sur un trajet Paris–Lyon ? | le train | l’avion | la voiture avec une personne | Le train électrique émet très peu de CO₂ en France.
~ Les lignes de train forment un [réseau]. Une grande gare où les lignes se croisent est un [nœud]. Le [TGV] relie vite les grandes villes. | tramway, quai
# g-rail | Le réseau ferré
- Le **réseau ferré** français compte environ **27 000 km** de lignes. Il relie les villes entre elles et avec les pays voisins.
- Les **LGV**, lignes à grande vitesse, sont réservées aux trains rapides. La première, entre **Paris et Lyon**, date de **1981**.
- Vu sur une carte, le réseau rapide a la forme d’une **étoile** dont le centre est **Paris**.
- Les **TER** sont les trains régionaux : ils s’arrêtent dans les villes moyennes et les petites gares.
- Les trains de **marchandises** font le **fret** : ils transportent des céréales, des voitures, des conteneurs…
! Sur une carte, regarde la légende : elle dit quel trait montre une ligne rapide.
? Vu sur une carte, le réseau des TGV ressemble à… | une étoile autour de Paris | un cercle autour de Lyon | une ligne au bord de la mer | Presque toutes les lignes rapides partent de Paris.
? Quelles villes la première ligne de TGV reliait-elle en 1981 ? | Paris et Lyon | Lille et Nice | Nantes et Brest | C’est la ligne Sud-Est.
? Un TER est un train… | régional | souterrain | de marchandises | TER : transport express régional.
? Le fret ferroviaire, c’est le transport… | de marchandises | de voyageurs | d’électricité | Un train de fret remplace des dizaines de camions.
~ Le réseau rapide forme une [étoile] autour de Paris. Les trains régionaux s’appellent des [TER]. Le transport de marchandises s’appelle le [fret]. | tramways, cercle
# g-durable | Déplacements et environnement
- Les voitures et les avions rejettent des **gaz à effet de serre** et polluent l’air.
- Le **développement durable** cherche à répondre à nos besoins sans abîmer l’avenir de ceux qui viendront après nous.
- Solutions : marche, vélo, covoiturage, transports en commun, véhicules qui polluent moins.
- Les **circulations douces** (à pied, à vélo) ne consomment pas de carburant.
! Une voiture électrique ne rejette pas de gaz en roulant, mais il faut de l’énergie pour la fabriquer et la recharger.
? Le covoiturage, c’est… | partager une voiture à plusieurs | louer un bus pour sa classe | acheter une deuxième voiture | Moins de voitures pour le même nombre de personnes.
? Laquelle est une circulation douce ? | le vélo | la moto | l’avion | Sans moteur à essence.
? Le développement durable pense… | aussi aux générations futures | aux habitants actuels et c’est tout | au plus grand bénéfice possible | Il protège l’avenir.
? Que rejette une voiture à essence ? | du CO₂ | de l’oxygène pur | rien | Le CO₂ est un gaz à effet de serre.
~ Le [vélo] est une circulation douce. Le [covoiturage] permet de partager une voiture. Les moteurs à essence rejettent du [CO₂]. | tunnel, oxygène
# g-internet | Communiquer grâce à Internet
- **Internet** est un réseau mondial qui relie des ordinateurs, des téléphones et des serveurs.
- Il a besoin d’objets bien réels : **câbles** sous la mer, antennes, **centres de données**.
- Il rapproche les gens : messages, visioconférence, recherches, achats.
- L’accès est **inégal** : certaines régions du monde et certaines personnes sont mal connectées.
! Sur Internet, on protège ses informations personnelles et on vérifie ce qu’on lit.
? Par où passent surtout les données entre les continents ? | par des câbles sous-marins | par des camions spéciaux | par des lignes de chemin de fer | Des câbles traversent les océans.
? Un centre de données contient… | des serveurs | des livres | des satellites | Ils stockent et envoient les informations.
? Tout le monde a-t-il accès à Internet ? | non, l’accès est inégal | oui, partout dans le monde | non, seulement en France | Cela dépend des équipements et des moyens.
? Que faut-il garder pour soi en ligne ? | son mot de passe | son livre préféré | la météo | On ne le partage jamais, sauf avec ses parents.
~ Internet est un [réseau] mondial. Les données passent par des [câbles] au fond des mers. Elles sont stockées sur des [serveurs]. | bateaux, rails
# g-habiter | Mieux habiter
- On améliore la vie en ville avec des **espaces verts** : parcs, jardins partagés, arbres.
- La nature en ville rafraîchit l’air et abrite la **biodiversité**.
- **Trier** et **recycler** donne une nouvelle vie aux déchets : le verre redevient du verre.
- Un **écoquartier** économise l’énergie et l’eau, favorise les transports doux et mélange logements, commerces et services.
! Le meilleur déchet est celui qu’on ne produit pas.
? Un écoquartier cherche à… | économiser l’énergie et l’eau | construire de grands parkings | remplacer les arbres par du béton | Il respecte mieux l’environnement.
? Recycler une bouteille en verre, c’est… | la transformer en un nouvel objet | la jeter dans une poubelle fermée | la cacher sous la terre | Le verre se recycle très bien.
? À quoi servent les arbres en ville ? | à rafraîchir l’air | à chauffer les rues | à produire de l’essence | Leur ombre et leurs feuilles rafraîchissent.
? Un jardin partagé est… | cultivé par des habitants ensemble | réservé aux employés de la mairie | un parking décoré avec des fleurs | Il crée aussi des rencontres.
~ Les parcs sont des espaces [verts]. Un [écoquartier] économise l’énergie. [Trier] ses déchets permet de les [recycler]. | brûler, garages
@ sc
# s-matiere | La matière et ses états
- La matière existe sous trois états : **solide**, **liquide**, **gazeux**.
- **Fusion** : solide vers liquide. **Solidification** : liquide vers solide. **Vaporisation** : liquide vers gaz. **Condensation** : gaz vers liquide.
- L’eau gèle et fond à **0 °C**. Elle bout à **100 °C** au niveau de la mer.
- La **masse** se mesure avec une balance, en grammes. Le **volume** se mesure avec une éprouvette, en litres.
! Quand la glace fond, sa masse ne change pas.
? Le passage de la glace à l’eau liquide est… | la fusion | la vaporisation | la pression | Solide vers liquide : ça fond.
? Dans quel état est l’air ? | gazeux | liquide | solide | On ne le voit pas, mais c’est de la matière.
? Quel instrument mesure une masse ? | la balance | l’éprouvette | le thermomètre | L’éprouvette mesure un volume.
? De la buée se forme sur une vitre froide. C’est… | une condensation | une fusion | une vaporisation | La vapeur d’eau de l’air devient liquide.
~ La glace est de l’eau à l’état [solide]. Quand elle fond, c’est la [fusion]. Quand l’eau bout, elle devient un [gaz]. | liquide, solidification
# s-melanges | Les mélanges
- Mélange **hétérogène** : on distingue les constituants (eau et sable). **Homogène** : on ne les distingue pas (eau salée).
- Le sel se **dissout** dans l’eau : il est toujours là, mais on ne le voit plus.
- Pour séparer : **décanter** (laisser reposer), **filtrer**, tamiser. Pour récupérer le sel : faire **évaporer** l’eau.
! 100 g d’eau et 10 g de sel donnent 110 g d’eau salée : la masse se conserve.
? Comment récupérer le sel de l’eau de mer ? | en faisant évaporer l’eau | en versant l’eau dans un filtre | en remuant avec un aimant | C’est ce qu’on fait dans les marais salants.
? L’eau et l’huile forment un mélange… | hétérogène | homogène | gazeux | On voit deux couches.
? 200 g d’eau + 15 g de sucre dissous = ? | 215 g | 200 g | 185 g | Le sucre dissous est toujours là.
? Pour séparer l’eau et le sable, on peut… | filtrer | aimanter | dissoudre | Le filtre retient le sable.
~ Le sucre se [dissout] dans l’eau. L’eau sucrée est un mélange [homogène]. Un [filtre] retient les grains de sable. | hétérogène, fond
# s-mouvement | Les mouvements
- La **trajectoire** est la ligne suivie par un objet. Elle est **rectiligne** (droite) ou **circulaire** (en cercle).
- Un mouvement dépend du **point de vue** : assis dans un train, tu es immobile par rapport au siège, mais tu avances par rapport au quai.
- La **vitesse** dit quelle distance est parcourue en un temps donné : 80 km/h, c’est 80 km en une heure.
! Pour décrire un mouvement, dis toujours par rapport à quoi.
? La nacelle d’une grande roue a une trajectoire… | circulaire | rectiligne | immobile | Elle tourne autour du centre.
? Dans un bus qui roule, le passager assis est immobile par rapport… | à son siège | à la route | aux arbres | Il avance par rapport à la route.
? Un vélo roule à 15 km/h. En 2 heures, il parcourt… | 30 km | 15 km | 17 km | 15 × 2 = 30.
? Une pomme qui tombe tout droit a une trajectoire… | rectiligne | circulaire | en zigzag | Elle suit une ligne droite.
~ La [trajectoire] est le chemin suivi. Un ascenseur a un mouvement [rectiligne]. Un manège a un mouvement [circulaire]. | vitesse, immobile
# s-energie | L’énergie
- On a besoin d’**énergie** pour bouger, chauffer, éclairer, faire marcher des machines.
- Sources **renouvelables** : soleil, vent, eau, bois bien géré. Non renouvelables : pétrole, charbon, gaz, uranium.
- L’énergie se **convertit** : une éolienne transforme l’énergie du vent en énergie **électrique**.
- Un barrage utilise l’eau placée en hauteur : en tombant, elle fait tourner une **turbine**, reliée à un **alternateur**.
! Une lampe convertit l’électricité en lumière, mais aussi un peu en chaleur.
? Laquelle est une source renouvelable ? | le vent | le pétrole | le charbon | Le vent ne s’épuise pas.
? Une éolienne convertit l’énergie du vent en énergie… | électrique | chimique | musculaire | Elle produit de l’électricité.
? Dans un barrage, l’eau fait tourner… | une turbine | une ampoule | un panneau solaire | La turbine entraîne l’alternateur.
? Un radiateur électrique convertit l’électricité en… | chaleur | vent | essence | Il chauffe la pièce.
~ Le soleil et le vent sont des énergies [renouvelables]. Le [pétrole] s’épuise. Une [éolienne] produit de l’électricité avec le vent. | batterie, fossiles
# s-lumiere | Lumière, ombres et Lune
- Objet **transparent** : on voit à travers. **Translucide** : la lumière passe, mais on voit flou. **Opaque** : la lumière ne passe pas.
- L’**ombre propre** est la partie non éclairée de l’objet. L’**ombre portée** se forme derrière lui, sur le sol ou un mur.
- La **Lune** ne fabrique pas de lumière : elle est éclairée par le Soleil.
- Phases : nouvelle lune, premier quartier, pleine lune, dernier quartier. Le cycle dure environ 29 jours et demi.
! Plus le Soleil est bas, plus l’ombre est longue.
? Une planche de bois est… | opaque | brillante | transparente | La lumière ne la traverse pas.
? Pourquoi la Lune brille-t-elle ? | elle est éclairée par le Soleil | elle brûle comme une étoile | elle est éclairée par la Terre seule | Elle renvoie la lumière du Soleil.
? Quand on voit le disque de la Lune en entier, c’est… | la pleine lune | la nouvelle lune | le premier quartier | Toute la face visible est éclairée.
? Où se trouve l’ombre portée ? | derrière l’objet, à l’opposé de la lumière | devant l’objet, du côté de la lumière | sur la lampe qui éclaire l’objet | L’objet arrête la lumière.
~ Une vitre est [transparente]. Un mur est [opaque]. Derrière un objet éclairé se forme son ombre [portée]. | propre, translucide
# s-electricite | Le circuit électrique
- Un circuit simple : une **pile**, des **fils**, une **lampe**, un **interrupteur**.
- Le courant circule seulement si le circuit est **fermé**, sans coupure.
- Interrupteur ouvert : la lampe est éteinte. Interrupteur fermé : elle brille.
- Les métaux laissent passer le courant : ce sont des **conducteurs**. Le plastique et le bois sec sont des **isolants**.
! Danger : ne touche jamais une prise, et jamais un appareil branché avec les mains mouillées.
? La lampe brille si le circuit est… | fermé | ouvert | coupé | Le courant doit faire toute la boucle.
? Lequel est un isolant ? | le plastique | le cuivre | le fer | C’est pourquoi les fils sont entourés de plastique.
? Quel est le rôle de la pile ? | fournir l’énergie électrique | transformer le courant en lumière | ouvrir et fermer le circuit | C’est le générateur.
? Dans une boucle avec deux lampes, on en dévisse une. L’autre… | s’éteint | brille plus | ne change pas | Le circuit est coupé.
~ La [pile] fournit l’énergie. L’[interrupteur] ouvre ou ferme le circuit. Le cuivre est un [conducteur]. | isolant, moteur
# s-signal | Signal et information
- Un **signal** transporte une information : il peut être **sonore**, **lumineux** ou **électrique**.
- Un feu rouge est un signal lumineux : il veut dire « arrête-toi ».
- Une sonnerie est un signal sonore. Dans un fil de téléphone ou d’ordinateur circulent des signaux électriques.
! Le même signal peut ne rien dire à quelqu’un qui ne connaît pas le code.
? La sirène des pompiers est un signal… | sonore | lumineux | électrique | On l’entend. Le gyrophare, lui, est lumineux.
? Un phare en mer envoie un signal… | lumineux | sonore | électrique | Il guide les bateaux la nuit.
? Un feu vert donne l’information… | tu peux passer | tu dois t’arrêter | il y a un danger | Si la voie est libre.
? Dans le câble d’un ordinateur circule un signal… | électrique | mécanique | chimique | L’ordinateur le traduit en images ou en sons.
~ Le feu tricolore envoie un signal [lumineux]. Le klaxon envoie un signal [sonore]. Chaque signal porte une [information]. | électrique, couleur
# s-classer | Classer les êtres vivants
- On classe les êtres vivants selon ce qu’ils **possèdent** en commun : squelette, plumes, poils, antennes…
- **Mammifères** : poils et mamelles. **Oiseaux** : plumes. **Insectes** : 6 pattes et 2 antennes. **Arachnides** : 8 pattes.
- Plus deux espèces ont de points communs, plus elles sont **proches parentes**.
- Une **espèce** regroupe des êtres qui se ressemblent et peuvent avoir ensemble des petits, eux-mêmes capables d’en avoir.
- Les **fossiles** montrent que les espèces changent au cours du temps. Certaines ont disparu, comme les ammonites.
! La baleine est un mammifère, pas un poisson : elle allaite ses petits.
? L’araignée n’est pas un insecte, car elle a… | 8 pattes | des yeux | 6 pattes | Un insecte a 6 pattes.
? La chauve-souris est… | un mammifère | un oiseau | un insecte | Elle a des poils et allaite ses petits.
? Un fossile est… | un reste ou une trace d’un être vivant ancien | une pierre précieuse trouvée dans une grotte | un animal qui dort tout l’hiver sous la terre | Il s’est conservé dans la roche.
? Quel caractère est propre aux oiseaux actuels ? | les plumes | les ailes | les œufs | Les papillons ont des ailes, et les lézards pondent des œufs.
~ Les [insectes] ont six pattes. Les oiseaux ont des [plumes]. Les [fossiles] sont des traces d’êtres vivants du passé. | écailles, mammifères
# s-digestion | La digestion et l’alimentation
- Trajet des aliments : **bouche**, **œsophage**, **estomac**, **intestin grêle**, **gros intestin**, anus.
- La digestion transforme les aliments en **nutriments** très petits.
- Dans l’intestin grêle, les nutriments passent dans le **sang**, qui les apporte à tous les organes.
- Nos besoins changent avec l’âge, la croissance et l’activité. Il faut manger varié, boire de l’eau et bouger.
! L’estomac n’est pas le seul endroit de la digestion : elle commence dans la bouche.
? Où les nutriments passent-ils dans le sang ? | dans l’intestin grêle | dans la gorge et l’estomac | dans l’œsophage | Sa paroi est très fine.
? Quel organe relie la bouche à l’estomac ? | l’œsophage | le gros intestin | le poumon | C’est un tube d’environ 25 cm.
? Qui transporte les nutriments vers les organes ? | le sang | l’air | les os | Le cœur fait circuler le sang.
? Quelle boisson est indispensable au corps ? | l’eau | le soda | le jus | Le corps en a besoin chaque jour.
~ Les aliments passent par l’[œsophage], puis l’[estomac], puis l’[intestin] grêle. Là, les [nutriments] passent dans le sang. | poumon, cœur
# s-aliments | Fabriquer et conserver les aliments
- Certains aliments sont transformés par des **micro-organismes**, des êtres vivants très petits.
- **Pain** : la **levure** produit un gaz qui fait lever la pâte. **Yaourt** : des **bactéries lactiques** transforment le lait.
- Pour conserver : le froid, la chaleur, le sel, le séchage, l’absence d’air. Cela ralentit ou arrête les microbes.
- **Hygiène** : se laver les mains, respecter la date limite et la chaîne du froid.
! Tous les microbes ne sont pas dangereux : certains sont utiles.
? Qu’est-ce qui fait lever la pâte à pain ? | la levure | le sel | l’eau froide | Elle produit un gaz.
? Le yaourt est fabriqué avec du lait et… | des bactéries | de la farine | du vinaigre | Des ferments lactiques.
? Pourquoi met-on les aliments au réfrigérateur ? | pour ralentir les microbes | pour tuer tous les microbes | pour rendre les aliments plus sucrés | Le froid freine leur multiplication.
? Que faut-il faire avant de cuisiner ? | se laver les mains | goûter tous les plats | ouvrir le congélateur | Pour ne pas apporter de microbes.
~ La [levure] fait gonfler le pain. Les [bactéries] transforment le lait en yaourt. Le [froid] ralentit les microbes. | sucre, sable
# s-cycle | Les cycles de vie
- Un être vivant naît, grandit, se reproduit, vieillit et meurt.
- **Plante à fleurs** : graine, plantule, plante, fleur, fruit qui contient de nouvelles graines.
- **Papillon** : œuf, **larve** (chenille), **chrysalide**, adulte. Ce grand changement est une **métamorphose**.
- Pour **germer**, une graine a besoin d’eau et d’une température qui convient.
- À la **puberté**, le corps des filles et des garçons change et devient peu à peu capable d’avoir des enfants. Chacun change à son rythme.
! Le fruit vient de la fleur.
? Dans le cycle du papillon, que devient la chenille ? | une chrysalide | une jeune larve | un œuf | Puis le papillon adulte en sort.
? D’où vient le fruit ? | de la fleur | de la racine | de la feuille | La fleur se transforme en fruit.
? De quoi une graine a-t-elle toujours besoin pour germer ? | d’eau | d’engrais | de vent | Et d’une température qui convient.
? Le têtard est la larve… | de la grenouille | de la libellule | du poisson rouge | Il vit dans l’eau puis se transforme.
~ La chenille est une [larve]. Elle devient [chrysalide], puis papillon [adulte]. Ce changement est une [métamorphose]. | graine, œuf
# s-objets | Les objets techniques
- Un objet technique est fabriqué pour répondre à un **besoin** : le vélo répond au besoin de se déplacer.
- Il remplit des **fonctions** : rouler, freiner, diriger. À chaque fonction, des **solutions techniques** : les freins à patins ou à disque.
- **Matériaux** : métaux, plastiques, verre, bois, textiles. On les choisit pour leurs propriétés : solide, léger, imperméable.
- **Cycle de vie** : matières premières, fabrication, transport, utilisation, fin de vie et recyclage.
! Réparer un objet évite d’en fabriquer un nouveau.
? À quel besoin répond une lampe frontale ? | s’éclairer | se déplacer | se nourrir | Elle éclaire en laissant les mains libres.
? Quelle est la fonction du guidon ? | diriger | freiner | éclairer | Il permet de tourner.
? Pourquoi une veste de pluie est-elle en tissu traité ? | pour être imperméable | pour être plus lourde | pour être transparente | Elle ne doit pas laisser passer l’eau.
? Quelle est la première étape du cycle de vie ? | extraire des matières premières | recycler les pièces de l’objet usé | utiliser l’objet tous les jours | Il faut d’abord des matières pour fabriquer.
~ Un objet technique répond à un [besoin]. Il a des [fonctions]. Le verre et l’acier sont des [matériaux]. | nombres, animaux
# s-robots | Robots et programmes
- Un objet programmable **capte** des informations, les **traite**, puis **agit**.
- **Capteur** : il détecte (lumière, obstacle, température). **Actionneur** : il agit (moteur, lampe, haut-parleur).
- Un **algorithme** est une suite d’instructions dans un ordre précis.
- « **Si** obstacle, **alors** tourner à droite » est une instruction avec une condition.
! Le robot fait exactement ce qui est écrit, même si c’est une erreur.
? Un moteur de robot est… | un actionneur | un capteur | un algorithme | Il fait bouger le robot.
? Une porte automatique s’ouvre grâce à… | un capteur de présence | un capteur de pluie | un moteur de voiture | Il détecte une personne.
? Avancer 2, tourner à droite, avancer 1. C’est… | un algorithme | un matériau | un circuit | Une suite d’instructions.
? « Si la nuit tombe, alors allumer la lampe. » Quel capteur faut-il ? | un capteur de lumière | un capteur de bruit | un moteur | Il détecte qu’il fait sombre.
~ Le [capteur] détecte un obstacle. L’[actionneur] fait bouger le robot. La suite d’instructions est un [algorithme]. | câble, besoin
# s-espace | La Terre dans le Système solaire
- Le **Soleil** est une étoile. Huit **planètes** tournent autour de lui.
- Dans l’ordre : Mercure, Vénus, **Terre**, Mars, Jupiter, Saturne, Uranus, Neptune.
- La Terre tourne sur elle-même en **24 heures** : c’est l’alternance du jour et de la nuit.
- Elle tourne autour du Soleil en **365 jours** et environ un quart. Son axe est incliné, ce qui explique les **saisons**.
- La **Lune** est le satellite naturel de la Terre.
! Il ne fait pas plus chaud en été parce qu’on est plus près du Soleil : c’est l’inclinaison de la Terre qui compte.
? Quelle est la troisième planète à partir du Soleil ? | la Terre | Mars | Vénus | Mercure, Vénus, Terre.
? Le Soleil est… | une étoile | une planète | un satellite | Il produit sa propre lumière.
? Combien de temps met la Terre pour tourner sur elle-même ? | 24 heures | un mois | un an | C’est une journée.
? Quelle est la plus grande planète du Système solaire ? | Jupiter | Saturne | Neptune | Jupiter est une géante gazeuse.
~ Le Soleil est une [étoile]. La Terre est une [planète]. La Lune est son [satellite]. L’inclinaison de la Terre explique les [saisons]. | comète, marées
# s-meteo | Météo et climat
- La **météo** décrit le temps qu’il fait en un lieu, à un moment donné.
- Le **climat** se calcule sur une longue durée, environ 30 ans.
- Instruments : **thermomètre** (température), **pluviomètre** (pluie), **anémomètre** (vitesse du vent), **girouette** (direction du vent).
- Le climat de la Terre se réchauffe, surtout à cause des gaz à effet de serre produits par les humains.
! Une journée froide ne prouve pas que le climat se refroidit.
? Quel instrument mesure la vitesse du vent ? | l’anémomètre | le pluviomètre | le thermomètre | La girouette, elle, donne sa direction.
? « Il pleuvra demain à Lille. » C’est une information de… | météo | climat | géologie | Un lieu et un moment précis.
? Le pluviomètre mesure… | la quantité de pluie | la température de l’air | la direction du vent | En millimètres.
? Pour connaître un climat, on étudie le temps pendant… | environ 30 ans | environ 30 jours | environ 30 semaines | Il faut une longue durée.
~ Le [thermomètre] mesure la température. L’[anémomètre] mesure la vitesse du vent. Le [climat] s’étudie sur 30 ans. | nuage, pluviomètre
# s-volcans | Volcans, séismes et risques
- Un **volcan** laisse sortir du **magma**, une roche fondue venue des profondeurs. En surface, on l’appelle **lave**.
- Éruption **effusive** : la lave coule. Éruption **explosive** : cendres et roches sont projetées.
- Un **séisme** est un tremblement de terre. Il montre que l’intérieur de la Terre est actif.
- Se protéger : surveiller, prévenir, construire solide, savoir quoi faire.
- L’humain utilise des **ressources** de la Terre : roches pour construire, chaleur du sous-sol (**géothermie**).
! Pendant un séisme, on s’abrite sous une table solide, loin des vitres.
? Le magma qui sort du volcan s’appelle… | la lave | la cendre | la vapeur | Une fois en surface.
? Une éruption avec de longues coulées est… | effusive | explosive | sismique | La lave est fluide et s’écoule.
? Que faire pendant un séisme, à l’intérieur ? | s’abriter sous une table solide | descendre vite par l’ascenseur | se coller contre une grande vitre | On se protège des chutes d’objets.
? La géothermie utilise… | la chaleur du sous-sol | la force du vent en mer | la lumière du Soleil | Géo : Terre. Thermie : chaleur.
~ Le [magma] remonte par la [cheminée] du volcan. Il sort par le [cratère]. À l’air, on l’appelle la [lave]. | neige, séisme
# s-ecosysteme | Les écosystèmes
- Un **écosystème**, c’est un **milieu** (forêt, mare…) et les êtres vivants qui y vivent, avec leurs relations.
- Une **chaîne alimentaire** montre qui est mangé par qui. Elle commence presque toujours par un **végétal**.
- Les plantes fabriquent leur matière avec de l’eau, des sels minéraux, du dioxyde de carbone et de la **lumière**.
- Relations : **prédation** (le renard mange le lapin), **coopération** (l’abeille et la fleur).
- Les **décomposeurs** (champignons, vers, bactéries) transforment les restes en sels minéraux.
! Dans une chaîne, la flèche veut dire « est mangé par ».
? Laquelle est une bonne chaîne alimentaire ? | herbe → lapin → renard | renard → lapin → herbe | lapin → herbe → renard | On commence par le végétal.
? De quoi une plante verte a-t-elle besoin ? | de lumière | de viande | de bruit | Avec l’eau, les sels minéraux et le CO₂.
? Le lion qui chasse la gazelle est… | un prédateur | un décomposeur | une proie | La gazelle est la proie.
? Si les lapins disparaissent, les renards… | ont moins à manger | ont plus à manger | deviennent végétariens | Tout est lié dans un écosystème.
~ Une chaîne alimentaire commence par un [végétal]. Le renard est un [prédateur]. Les champignons sont des [décomposeurs]. | minéral, proie
# s-environnement | Agir pour l’environnement
- Les humains modifient les milieux : villes, champs, routes, déchets, pollution.
- Effets **négatifs** : destruction des habitats, plastiques en mer, air pollué. Effets **positifs** : planter des haies, créer des réserves, dépolluer.
- La **biodiversité**, c’est la variété des êtres vivants. Elle est fragile.
- Gestes utiles : économiser l’eau et l’énergie, trier, réutiliser, éviter le gaspillage.
! L’eau du robinet a été nettoyée avant d’arriver chez toi, puis elle est nettoyée après : elle est précieuse.
? La biodiversité, c’est… | la variété des êtres vivants | la quantité de pluie dans l’année | le nombre d’habitants d’un pays | Espèces, milieux et différences entre individus.
? Quelle action aide la nature ? | planter une haie | assécher une mare | jeter un sac dans la rivière | Elle abrite des oiseaux et des insectes.
? Pour économiser l’eau, on peut… | prendre une douche plutôt qu’un bain | laisser couler l’eau en se brossant les dents | arroser le jardin à midi en été | À midi, l’eau s’évapore vite.
? Où finit une partie des plastiques jetés dans la nature ? | dans les océans | dans l’espace | nulle part | Les rivières les emportent.
~ La variété des êtres vivants s’appelle la [biodiversité]. Détruire un [habitat] menace les espèces. Éviter le [gaspillage] protège les ressources. | climat, recyclage
@ em
# e-citoyen | Citoyens et nationalité
- Un **citoyen** a des droits et des devoirs. À **18 ans**, les Français peuvent voter et se présenter aux élections.
- On est français par ses parents, en naissant et en vivant en France sous certaines conditions, ou par **naturalisation**.
- **Devoirs** : respecter la loi, payer ses impôts, respecter les autres. Voter est un devoir civique.
- La **loi** est votée par le Parlement : l’**Assemblée nationale** et le **Sénat**.
- **Symboles** : drapeau bleu blanc rouge, *La Marseillaise*, Marianne, « Liberté, Égalité, Fraternité », le 14 juillet.
! Les impôts paient l’école, les hôpitaux et les routes.
? À quel âge peut-on voter en France ? | 18 ans | 16 ans | 21 ans | C’est l’âge de la majorité.
? Qui vote les lois ? | le Parlement | les juges | les maires | L’Assemblée nationale et le Sénat.
? Quelle est la devise de la République ? | Liberté, Égalité, Fraternité | Unie dans la diversité | Un pour tous, tous pour un | « Unie dans la diversité » est celle de l’Union européenne.
? À quoi servent les impôts ? | à payer les services publics | à payer les vacances du maire | à fabriquer des drapeaux | Écoles, hôpitaux, routes, sécurité…
~ À [18] ans, un Français peut [voter]. Les [lois] sont votées par le Parlement. L’hymne national est La [Marseillaise]. | 16, Marianne
# e-libertes | Libertés et droits fondamentaux
- **1789** : la Déclaration des droits de l’homme et du citoyen dit que les hommes naissent libres et égaux en droits.
- **1948** : la Déclaration universelle des droits de l’homme est adoptée par les Nations unies.
- Droits : vivre en sécurité, s’exprimer, être instruit, être soigné, vivre dans un environnement sain.
- La **liberté d’expression** a des limites : l’injure, la diffamation et les propos racistes sont interdits.
! Ma liberté s’arrête là où commence celle des autres.
? De quand date la Déclaration des droits de l’homme et du citoyen ? | 1789 | 1948 | 1905 | Pendant la Révolution française.
? Que ne protège pas la liberté d’expression ? | l’injure raciste | l’avis sur un film | la critique d’une idée | La loi la punit.
? Sur Internet, un pseudonyme permet… | de ne pas montrer son vrai nom | de faire ce qu’on veut sans risque | d’éviter la loi | La loi s’applique aussi en ligne.
? Une fausse information diffusée pour tromper, c’est… | de la désinformation | une opinion personnelle | une erreur de calcul | On vérifie la source avant de partager.
~ En [1789], la Déclaration affirme que les hommes naissent [libres] et [égaux] en droits. L’injure est [interdite]. | 1948, permise
# e-respect | Respecter les droits de tous
- Un **stéréotype** est une idée toute faite sur un groupe. Un **préjugé** est un jugement fait avant de connaître.
- Une **discrimination** : traiter quelqu’un moins bien à cause de son origine, de son sexe, de sa religion, de son handicap… C’est **interdit** par la loi.
- Le **harcèlement**, c’est une violence qui se répète : moqueries, coups, rejet, messages méchants.
- Victime ou témoin, on en **parle** à un adulte. En France, on peut appeler le **3018**, gratuit.
! Ne rien dire aide le harceleur. En parler n’est pas « rapporter », c’est protéger.
? « Les filles sont nulles au foot » est… | un stéréotype | une vérité | une loi | C’est une idée toute faite et fausse.
? Refuser un élève dans un club à cause de son origine est… | une discrimination | une règle normale | un avis | La loi l’interdit.
? Le harcèlement, c’est une violence… | qui se répète | qui arrive une seule fois | sans victime | La répétition fait le harcèlement.
? Je vois un camarade se faire harceler. Que faire ? | en parler à un adulte | filmer et partager la vidéo | attendre que cela s’arrête | Le témoin a un rôle important.
~ Un [stéréotype] est une idée toute faite. Une [discrimination] est interdite par la loi. Si je suis témoin de [harcèlement], j’en parle à un [adulte]. | secret, compliment
# e-laicite | La laïcité à l’école
- La **laïcité** garantit la liberté de **croire**, de ne pas croire ou de changer de croyance.
- L’État est **neutre** : il ne favorise aucune religion.
- **1882** : l’école publique devient laïque. **1905** : séparation des Églises et de l’État.
- À l’école, on apprend des **savoirs**. Une croyance est personnelle et ne s’impose pas aux autres.
- La **journée de la laïcité** a lieu le **9 décembre**.
! La laïcité n’est pas contre les religions : elle protège la liberté de chacun.
? La loi de séparation des Églises et de l’État date de… | 1905 | 1789 | 1958 | Le 9 décembre 1905.
? La laïcité permet… | de croire ou de ne pas croire | d’imposer sa religion aux autres | d’interdire toutes les religions | Chacun est libre.
? « La Terre tourne autour du Soleil » est… | un savoir | une croyance | un goût | On peut le démontrer.
? Dans une école publique, les professeurs doivent être… | neutres | tous de la même religion | élus | Ils ne montrent pas leurs croyances aux élèves.
~ La [laïcité] protège la liberté de croire ou de ne pas croire. L’État est [neutre]. La loi de [1905] sépare les Églises et l’État. | 1789, religieux
@ an
# a-moi | Parler de soi
- **Hello, my name is Emma.** : je m’appelle Emma.
- **I am ten.** ou **I’m ten years old.** : j’ai dix ans. En anglais, on utilise *to be* pour l’âge.
- **I live in Lyon. I’m French.** : j’habite à Lyon, je suis français ou française.
- **I have got a brother.** : j’ai un frère. **I like… / I don’t like…** : j’aime, je n’aime pas.
! « I » s’écrit toujours avec une majuscule.
? Comment dit-on « j’ai onze ans » ? | I am eleven. | I have eleven. | I eleven years. | Pour l’âge, on utilise « be ».
? « I don’t like fish » veut dire… | je n’aime pas le poisson | je n’ai pas de poisson | je ne mange jamais de poisson rouge | Don’t like : ne pas aimer.
? Quelle phrase est bien écrite ? | I live in Paris. | i live in paris. | I lives in Paris. | Majuscules à I et à Paris, et pas de s avec I.
? « My sister » veut dire… | ma sœur | mon frère | ma mère | Sister : sœur. Brother : frère.
~ Hello, my [name] is Tom. I [am] eleven. I [live] in Nantes. I [like] football. | have, old
# a-questions | Poser des questions
- **What’s your name?** Comment t’appelles-tu ? **How old are you?** Quel âge as-tu ?
- **Where** : où. **When** : quand. **Who** : qui. **What** : quoi. **Why** : pourquoi. **How** : comment.
- **How are you?** : comment vas-tu ? **Can you swim?** : sais-tu nager ?
- Réponses courtes : **Yes, I can. / No, I can’t.**
! On ne met pas d’espace avant le point d’interrogation en anglais.
? « Where do you live? » On répond… | In Bordeaux. | I’m fine. | At seven o’clock. | Where : où.
? Quel mot veut dire « quand » ? | when | who | why | When : quand. Who : qui. Why : pourquoi.
? « How old are you? » demande… | ton âge | ton nom | ton adresse | Old : vieux, âgé.
? « Can you ride a bike? » On répond… | Yes, I can. | Yes, I am. | Yes, I have. | On reprend « can ».
~ [What]’s your name? [How] old are you? [Where] do you live? [Can] you play the piano? | Who, Is
# a-lieu | Where are you? Se repérer
- **Where are you?** : où es-tu ? On répond **I am…** ou **I’m…** suivi du lieu.
- **in** the box : dans la boîte. **on** the box : sur la boîte. **under** the box : sous la boîte.
- **behind** the box : derrière la boîte. **in front of** the box : devant la boîte.
- **next to** the box : à côté de la boîte. **between** the boxes : entre les boîtes.
! On dit **between the boxes**, au pluriel : il faut être entre deux choses.
? « Where is the cat? » | under the box | on the box | in the box | Under : sous.
? « Where is the cat? » Regarde bien ! | behind the box | on the box | under the box | Behind : derrière.
? « next to » veut dire… | à côté de | à l’intérieur de | au-dessus de | Next to the box : à côté de la boîte.
? « Where are you? » On répond… | I am in the garden. | I am ten years old. | I am very happy. | Where : où. On donne un lieu.
~ The cat is not in the box, it is [behind] it. The ball is [under] the table, on the floor. I am [between] two boxes. | who, when
# a-temps | Dates, heures et météo
- Jours : Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.
- Mois : January, February, March, April, May, June, July, August, September, October, November, December.
- **It’s half past three.** : il est trois heures et demie. **It’s a quarter to five.** : cinq heures moins le quart.
- **It’s sunny / rainy / cloudy / windy / cold / hot.**
! Les jours et les mois prennent une majuscule en anglais.
? « Thursday » est… | jeudi | mardi | samedi | Tuesday : mardi. Thursday : jeudi.
? « It’s half past four. » Il est… | 4 h 30 | 3 h 30 | 4 h 15 | Half past : et demie.
? Quel mois vient après « July » ? | August | June | October | June, July, August.
? « It’s raining » veut dire… | il pleut | il neige | il fait chaud | Rain : la pluie.
~ The day after Monday is [Tuesday]. The first month is [January]. In winter, it’s [cold]. | hot, Thursday, June
# a-culture | Le monde anglophone
- On parle anglais au **Royaume-Uni**, en Irlande, aux **États-Unis**, en Australie, au Canada et dans bien d’autres pays.
- Le Royaume-Uni réunit l’**Angleterre**, l’**Écosse**, le **pays de Galles** et l’**Irlande du Nord**. Sa capitale est **Londres**.
- À Londres : **Big Ben**, Buckingham Palace, la Tamise (*the Thames*), les bus rouges à étage.
- Fêtes : **Halloween** le 31 octobre, **Thanksgiving** aux États-Unis en novembre.
! Au Royaume-Uni, on roule à gauche.
? Quelle est la capitale du Royaume-Uni ? | London | Dublin | New York | Dublin est la capitale de l’Irlande.
? Quel pays ne fait pas partie du Royaume-Uni ? | l’Australie | l’Écosse | le pays de Galles | Elle est dans l’hémisphère sud.
? Quelle fête est célébrée le 31 octobre ? | Halloween | Thanksgiving | Easter | On dit « Trick or treat! ».
? Quelle est la capitale des États-Unis ? | Washington | New York | Los Angeles | New York est plus grande, mais n’est pas la capitale.
~ The capital of the United Kingdom is [London]. The river is the [Thames]. [Halloween] is on 31 October. | Dublin, Seine
`;
const CH = {}; { let m, c; for (const l of TEXTE.split('\n')) { const t = l.slice(2).trim(), p = t.split(' | '); switch (l[0]) {
  case '@': m = t; break; case '#': c = CH[p[0]] = { id: p[0], mat: m, t: p[1], e: [], qcm: [] }; break; case '-': c.e.push(t); break; case '!': c.p = t; break;
  case '?': c.qcm.push({ t: p[0], r: p[1], f: [p[2], p[3]], ex: p[4] }); break; case '~': c.trou = p[0]; c.intrus = p[1].split(', '); } } }
/* Frise : [année, événement, chapitre, précision] */
const FRISE = [[1643, 'Louis XIV devient roi', 'h-soleil', 'Il a presque 5 ans.'], [1661, 'Louis XIV gouverne seul', 'h-soleil', 'Après la mort de Mazarin.'], [1682, 'La cour à Versailles', 'h-soleil', 'Le roi y surveille les nobles.'], [1685, 'Fin de l’édit de Nantes', 'h-soleil', 'Les protestants sont persécutés.'], [1715, 'Mort de Louis XIV', 'h-soleil', 'Après 72 ans de règne.'], [1789, 'Révolution française', 'h-republique', 'Déclaration des droits de l’homme et du citoyen.'], [1792, 'Première République', 'h-republique', 'La royauté est abolie.'], [1815, 'La Restauration', 'h-regimes', 'Retour des rois.'], [1830, 'Les Trois Glorieuses', 'h-regimes', 'Charles X est chassé.'], [1837, 'Train de Paris à Saint-Germain', 'h-industriel', 'L’une des premières lignes de voyageurs en France.'], [1848, 'Abolition de l’esclavage', 'h-republique', 'Et droit de vote pour tous les hommes.'], [1852, 'Second Empire', 'h-regimes', 'Napoléon III devient empereur.'], [1870, 'Troisième République', 'h-republique', 'Elle dure jusqu’en 1940.'], [1871, 'Traité de Francfort', 'h-3rep', 'La France perd l’Alsace.'], [1875, 'Lois constitutionnelles', 'h-3rep', 'Les pouvoirs sont séparés.'], [1881, 'Liberté de la presse', 'h-3rep', 'Les journaux sont libres.'], [1882, 'Instruction obligatoire', 'h-ecole', 'Lois de Jules Ferry.'], [1884, 'Syndicats autorisés', 'h-3rep', 'Loi Waldeck-Rousseau.'], [1889, 'Tour Eiffel', 'h-industriel', 'Construite pour l’Exposition universelle.'], [1892, 'Cent ans de la République', 'h-3rep', 'Née en 1792.'], [1905, 'Églises et État séparés', 'h-democratie', 'Loi de séparation.'], [1914, 'Début de la Grande Guerre', 'h-guerre1', 'Elle dure quatre ans.'], [1918, 'Armistice du 11 novembre', 'h-guerre1', 'Fin des combats de la Première Guerre mondiale.'], [1936, 'Premiers congés payés', 'h-democratie', 'Deux semaines par an.'], [1939, 'Début de la Seconde Guerre', 'h-guerre2', 'Elle dure jusqu’en 1945.'], [1940, 'Appel du 18 juin', 'h-guerre2', 'De Gaulle parle depuis Londres.'], [1944, 'Droit de vote des femmes', 'h-democratie', 'Elles votent pour la première fois en 1945.'], [1945, 'Victoire du 8 mai', 'h-guerre2', 'Fin de la guerre en Europe.'], [1957, 'Traité de Rome', 'h-europe', 'Six pays s’unissent.'], [1958, 'Cinquième République', 'h-democratie', 'C’est la nôtre aujourd’hui.'], [1992, 'Traité de Maastricht', 'h-europe', 'Naissance de l’Union européenne.'], [2002, 'Pièces et billets en euros', 'h-europe', 'Ils remplacent les francs.']];
