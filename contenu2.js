/* Questions et textes à trous ajoutés aux chapitres. Même écriture que contenu.js. 6e champ facultatif : image (voir figures.js). */
const TEXTE2 = `
# m-entiers
? Comment se lit 3 040 200 ? | trois-millions-quarante-mille-deux-cents | trois-millions-quatre-cent-mille-deux-cents | trois-cent-quatre-mille-deux-cents | La classe des milliers contient 040.
? Quel nombre vient juste après 999 999 ? | 1 000 000 | 9 999 910 | 1 999 999 | On passe au million.
? Quel nombre est égal à 5 000 000 + 30 000 + 7 ? | 5 030 007 | 5 300 007 | 5 003 007 | 30 mille s’écrit 030 dans la classe des milliers.
? Dans 82 640, combien y a-t-il de milliers ? | 82 | 2 | 826 | 82 640 = 82 milliers + 640 unités.
? Arrondis 47 812 au millier le plus proche. | 48 000 | 47 000 | 47 800 | 812 est plus près de 1 000 que de 0.
? Quelle liste est rangée du plus petit au plus grand ? | 90 800 ; 98 000 ; 908 000 | 98 000 ; 90 800 ; 908 000 | 908 000 ; 98 000 ; 90 800 | On compte d’abord les chiffres, puis on compare.
~ 7 206 045 se lit sept-millions-deux-cent-six-[mille]-quarante-cinq. Le chiffre des [dizaines] est 4. Le nombre juste avant est 7 206 [044]. | cent, 046
# m-multiples
? Quel nombre est un diviseur de 24 ? | 8 | 9 | 7 | 8 × 3 = 24.
? 45 est-il un multiple de 9 ? | oui, car 9 × 5 = 45 | non, car 45 est impair | non, car 4 + 5 = 9 | Un multiple peut être impair.
? Lequel est divisible par 10 ? | 730 | 705 | 173 | Il finit par 0.
? Quels sont tous les diviseurs de 6 ? | 1, 2, 3 et 6 | 2 et 3 | 6, 12 et 18 | 6, 12 et 18 sont des multiples de 6.
? Un nombre pair est un multiple de… | 2 | 4 | 5 | Tous les nombres pairs sont dans la suite 2, 4, 6…
? On range 30 œufs par boîtes de 6, sans reste. Pourquoi ? | 30 est un multiple de 6 | 30 est un nombre pair | 30 est plus grand que 6 | 6 × 5 = 30.
~ 36 est un multiple de 4, car 4 × [9] = 36. Un nombre [pair] est divisible par 2. 1 est un [diviseur] de tous les nombres. | 8, impair
# m-fractions
? Combien font 3/4 de 20 ? | 15 | 5 | 12 | 20 ÷ 4 = 5, puis 5 × 3 = 15.
? 2/9 + 5/9 = ? | 7/9 | 7/18 | 10/9 | On ajoute les numérateurs seulement.
? 13/5 est égal à… | 2 + 3/5 | 3 + 1/5 | 1 + 3/5 | 10/5 = 2, et il reste 3/5.
? Quelle fraction est égale à 1 ? | 6/6 | 1/6 | 6/1 | Six sixièmes font l’unité entière.
? Laquelle est la plus grande ? | 1/2 | 1/3 | 1/5 | Moins on coupe de parts, plus chaque part est grande.
? Trois quarts d’une pizza coupée en 8, c’est… | 6 parts | 3 parts | 4 parts | 3/4 = 6/8.
~ 7/3 est plus [grand] que 1. 7/3 = [2] + 1/3. Pour additionner 1/8 et 4/8, on garde le [dénominateur] 8. | petit, numérateur
# m-decimaux
? Quel est le plus petit ? | 3,09 | 3,1 | 3,9 | 3,1 = 3,10 et 3,9 = 3,90.
? 47/10 s’écrit… | 4,7 | 0,47 | 47,10 | 47 dixièmes, c’est 4 unités et 7 dixièmes.
? Dans 8,365, le chiffre des centièmes est… | 6 | 3 | 5 | Dixièmes : 3. Centièmes : 6. Millièmes : 5.
? Quel nombre est égal à 0,5 ? | 1/2 | 1/5 | 5/100 | 0,5, c’est cinq dixièmes, donc la moitié.
? Quel nombre est entre 7 et 7,1 ? | 7,05 | 7,5 | 7,15 | 7,00 < 7,05 < 7,10.
? Combien de dixièmes y a-t-il dans 2,3 ? | 23 | 3 | 230 | 2 unités font 20 dixièmes, plus 3.
~ 0,01 se lit un [centième]. 6,40 est [égal] à 6,4. 5,19 est plus [petit] que 5,2. | dixième, grand
# m-operations
? Dans une division par 7, quel reste est impossible ? | 7 | 0 | 6 | Le reste est toujours plus petit que le diviseur.
? 18 + 2 × 5 = ? Attention à la priorité. | 28 | 100 | 50 | On calcule la multiplication d’abord : 2 × 5 = 10.
? 3,4 + 2,75 = ? | 6,15 | 5,79 | 6,79 | 3,40 + 2,75 = 6,15.
? 25 × 16 est égal à… | 100 × 4 | 20 × 11 | 50 × 32 | 25 × 4 = 100, et 16 = 4 × 4.
? Quel est le quotient de 84 ÷ 4 ? | 21 | 20 | 24 | 80 ÷ 4 = 20 et 4 ÷ 4 = 1.
? 10 − 3,6 = ? | 6,4 | 7,4 | 7,6 | 10,0 − 3,6 = 6,4.
~ Le résultat d’une addition est une [somme]. Le résultat d’une soustraction est une [différence]. Le résultat d’une multiplication est un [produit]. | quotient, reste
# m-proportion
? 10 stylos coûtent 15 €. Combien coûte 1 stylo ? | 1,50 € | 5 € | 0,15 € | 15 ÷ 10 = 1,5.
? Une voiture roule à 90 km/h. En 2 heures, elle parcourt… | 180 km | 92 km | 45 km | 90 × 2 = 180.
? 3 kg coûtent 12 €. Combien coûtent 5 kg ? | 20 € | 14 € | 17 € | 1 kg coûte 4 €, et 5 × 4 = 20.
? Sur un plan, 1 cm représente 5 m. Que représentent 4 cm ? | 20 m | 9 m | 4 m | 4 × 5 = 20.
? 50 % de 80, c’est… | 40 | 30 | 50 | 50 %, c’est la moitié.
? Laquelle n’est pas une situation de proportionnalité ? | la taille et l’âge d’une personne | le nombre de pains et le prix | la distance sur la carte et en vrai | On ne grandit pas de la même façon chaque année.
~ Pour trouver le prix de 7 objets à partir de 4, on peut chercher le prix d’[un] seul. 25 % d’une quantité, c’est le [quart]. 50 %, c’est la [moitié]. | double, tiers
# m-algebre
? ? − 15 = 40. Quel est le nombre caché ? | 55 | 25 | 45 | 40 + 15 = 55.
? Quel nombre suit : 100, 92, 84, 76… ? | 68 | 70 | 66 | On enlève 8 à chaque fois.
? Je pense à un nombre. Je le double et j’ajoute 1 : 15. C’est… | 7 | 8 | 14 | 15 − 1 = 14, et 14 ÷ 2 = 7.
? Deux cahiers et un stylo à 2 € coûtent 8 €. Un cahier coûte… | 3 € | 4 € | 6 € | 8 − 2 = 6, et 6 ÷ 2 = 3.
? 48 ÷ ? = 6. Quel est le nombre caché ? | 8 | 42 | 7 | 6 × 8 = 48.
? Quel nombre suit : 1, 4, 9, 16… ? | 25 | 20 | 23 | 1 × 1, 2 × 2, 3 × 3, 4 × 4, puis 5 × 5.
~ Dans ? × 4 = 28, le nombre caché est [7]. Pour le trouver, on fait une [division]. Dans la suite 3, 6, 12, on multiplie par [2]. | 24, soustraction
# m-mesures
? Le périmètre d’un carré de 7 cm de côté est de… | 28 cm | 49 cm | 14 cm | 4 × 7 = 28.
? Quelle unité convient pour l’aire d’une chambre ? | le m² | le km | le cm | Une aire se mesure en unités carrées.
? 350 cm = ? | 3,5 m | 35 m | 0,35 m | 100 cm font 1 m.
? L’aire d’un rectangle de 8 m sur 3 m est de… | 24 m² | 22 m² | 11 m² | 8 × 3 = 24. Le périmètre, lui, est de 22 m.
? Le contenu d’une bouteille d’eau est d’environ… | 1 L | 1 cL | 100 L | 1 L = 100 cL.
? 2 t = ? | 2 000 kg | 200 kg | 20 kg | Une tonne fait 1 000 kg.
~ 1 L = [100] cL. 1 kg = [1 000] g. Deux figures peuvent avoir la même aire et un [périmètre] différent. | 10, sommet
# m-durees
? Combien de minutes y a-t-il dans 2 h 20 ? | 140 min | 220 min | 120 min | 120 + 20 = 140.
? Il est 17 h 45. Dans une demi-heure, il sera… | 18 h 15 | 18 h 45 | 17 h 75 | 15 min jusqu’à 18 h, puis 15 min.
? Combien de secondes y a-t-il dans 5 minutes ? | 300 | 500 | 65 | 5 × 60 = 300.
? L’école commence à 8 h 30 et finit à 11 h 45. La matinée dure… | 3 h 15 | 3 h 45 | 2 h 15 | De 8 h 30 à 11 h 30, 3 h, puis 15 min.
? Deux jours et 6 heures font… | 54 h | 26 h | 48 h | 24 × 2 = 48, puis + 6.
? Un siècle dure… | 100 ans | 10 ans | 1 000 ans | Mille ans, c’est un millénaire.
~ Un quart d’heure fait [15] minutes. Il y a [24] heures dans un jour. 90 minutes font une heure et [demie]. | 25, quart
# m-angles
? Les côtés qui se touchent dans un carré sont… | perpendiculaires | parallèles | sans angle droit | Ils forment un angle droit.
? Un angle de 120° est… | obtus | aigu | droit | Il dépasse 90°.
? Pour tracer deux droites parallèles, on utilise… | la règle et l’équerre | la balance et le compas | la règle seulement | On trace deux perpendiculaires à une même droite.
? À 3 heures, les aiguilles d’une horloge forment un angle… | droit | aigu | obtus | Un quart de tour mesure 90°.
? Lequel est un angle aigu ? | 35° | 90° | 110° | Il est plus petit que 90°.
? On allonge les côtés dessinés d’un angle. L’angle… | reste le même | devient plus grand | devient obtus | Seule l’ouverture compte.
~ Un angle [obtus] est plus grand que l’angle droit. Un quart de tour mesure [90] degrés. L’outil pour vérifier l’angle droit est l’[équerre]. | aigu, 45
# m-figures
? Un losange a toujours… | 4 côtés égaux | 4 angles droits | 3 côtés | S’il a aussi 4 angles droits, c’est un carré.
? Un triangle avec un angle droit est un triangle… | rectangle | équilatéral | isocèle | Comme le coin d’une équerre.
? Pour tracer un cercle, on utilise… | un compas | une équerre | une balance | L’écartement du compas est le rayon.
? Un cercle a un diamètre de 10 cm. Son rayon mesure… | 5 cm | 20 cm | 10 cm | Le rayon est la moitié du diamètre.
? Laquelle n’est pas un polygone ? | le disque | le triangle | l’hexagone | Son bord est courbe.
? Le segment qui relie deux sommets opposés d’un carré est… | une diagonale | un rayon du carré | un demi-côté | Un carré en a deux, de même longueur.
~ Un [triangle] a trois côtés. Un [carré] a quatre côtés égaux et quatre angles droits. Le point au milieu du cercle est le [centre]. | pentagone, rayon
# m-symetrie
? Combien d’axes de symétrie a un triangle équilatéral ? | 3 | 1 | 2 | Un axe passe par chaque sommet.
? Après une symétrie, la figure a… | la même taille | une taille double | une taille plus petite | La symétrie garde les longueurs.
? Un point est placé sur l’axe. Son symétrique est… | au même endroit | de l’autre côté de la feuille | à 1 cm de l’axe | Sa distance à l’axe est zéro.
? Quelle lettre a un axe de symétrie horizontal ? | B | A | F | Le haut et le bas du B se superposent.
? Combien d’axes de symétrie a un disque ? | une infinité | un seul axe | quatre axes | Toute droite qui passe par le centre convient.
? Pour vérifier une symétrie, on peut… | plier la feuille sur l’axe | mesurer le tour de la figure | colorier les deux moitiés | Les deux moitiés se superposent.
~ L’image d’une figure dans un [miroir] est symétrique. Un carré a [quatre] axes de symétrie. Un rectangle qui n’est pas un carré en a [deux]. | trois, compas
# m-solides
? Quelle est la forme des faces d’un cube ? | des carrés | des rectangles allongés | des triangles | Les six faces sont identiques.
? Lequel n’a aucune arête droite ? | la boule | le cube | la pyramide | Sa surface est entièrement courbe.
? Une balle de tennis ressemble à… | une boule | un cylindre | un cône | Un solide parfaitement rond.
? Un cornet de glace ressemble à… | un cône | un pavé | un cylindre | Une base en disque et une pointe.
? Combien de faces a un pavé droit ? | 6 | 8 | 12 | Comme une boîte à chaussures.
? Une arête relie… | deux sommets | deux faces opposées | deux patrons | C’est aussi le bord commun à deux faces.
~ Un [pavé] droit a six faces rectangulaires. Le [cylindre] a deux disques pour bases. Un coin du cube est un [sommet]. | cône, axe
# m-donnees
? Dans un tableau, une colonne se lit… | de haut en bas | de gauche à droite | en diagonale | Une ligne se lit de gauche à droite.
? Une barre arrive au milieu entre 20 et 30. Elle vaut… | 25 | 20 | 5 | Le milieu de 20 et 30 est 25.
? Notes : 12, 15, 9. Quelle est la plus basse ? | 9 | 12 | 15 | On compare les trois valeurs.
? Un quart d’un diagramme circulaire de 40 élèves représente… | 10 élèves | 4 élèves | 20 élèves | 40 ÷ 4 = 10.
? Une courbe descend. Cela veut dire que la valeur… | diminue | augmente | reste la même | Une courbe plate montre une valeur stable.
? Pour savoir de quoi parle un graphique, on lit d’abord… | le titre en haut | la couleur des barres | le dernier nombre | Puis les axes et leurs unités.
~ Dans un tableau, on croise une [ligne] et une [colonne]. La [légende] explique les couleurs d’un graphique. | compas, règle
# m-probas
? Une roue a 4 parts égales, dont 1 rouge. Tomber sur le rouge, c’est… | 1 chance sur 4 | 1 chance sur 3 | 4 chances sur 1 | Une part sur les quatre.
? Tirer une bille verte dans un sac de billes vertes est… | certain | impossible | peu probable | Il n’y a pas d’autre couleur.
? Lequel est le plus probable avec un dé ? | entre 1 et 5 | le nombre 6 | le nombre 1 | 5 issues sur 6 conviennent.
? Sac A : 1 rouge sur 2. Sac B : 1 rouge sur 10. Pour tirer une rouge, je choisis… | le sac A | le sac B | l’un ou l’autre, c’est pareil | 1 chance sur 2 vaut mieux qu’une sur 10.
? Combien d’issues a le lancer d’une pièce ? | 2 | 1 | 6 | Pile ou face.
? Avec un dé, obtenir au moins 5, c’est… | 2 chances sur 6 | 5 chances sur 6 | 1 chance sur 6 | Les issues sont 5 et 6.
~ Obtenir 8 avec un dé est [impossible]. Obtenir pile a une chance sur [deux]. Chaque résultat possible est une [issue]. | six, certain
# f-phrase
? Laquelle est une phrase interrogative ? | Viens-tu demain ? | Viens demain ! | Tu viens demain. | Elle pose une question.
? « Il pleut, je prends mon parapluie. » Combien de verbes conjugués ? | deux | un | trois | Pleut et prends.
? Quelle phrase est négative ? | Il ne dort jamais. | Il dort encore. | Dort-il ? | Ne… jamais est une négation.
? Quel mot est le verbe conjugué : « Léo veut dormir » ? | veut | dormir | Léo | « dormir » est à l’infinitif.
? La forme négative de « Elle a faim » est… | Elle n’a pas faim. | Elle a pas faim. | A-t-elle faim ? | À l’écrit, on n’oublie pas « n’ ».
? Laquelle est une phrase complexe ? | Je dessine et tu écris. | Je lis un très long livre. | Je voudrais lire ce livre. | Deux verbes conjugués : lis et écris.
~ La phrase « Quelle belle journée ! » se termine par un point d’[exclamation]. Une phrase [interrogative] pose une question. « Ne… pas » marque la [négation]. | virgule, déclarative
# f-fonctions
? « Mon oncle est pompier. » « pompier » est… | attribut du sujet | complément d’objet | sujet du verbe « est » | « Être » est un verbe d’état.
? « Zoé téléphone à sa mère. » « à sa mère » est… | COI | COD | sujet | Téléphoner à quelqu’un.
? « Les loups hurlent. » Quel est le sujet ? | Les loups | hurlent | les | C’est le groupe entier qui commande le verbe.
? « Je la regarde. » « la » est… | COD | sujet | attribut | « la » remplace une chose ou une personne regardée.
? Quel verbe est un verbe d’état ? | sembler | courir | manger | Il relie le sujet à son attribut.
? Dans quelle phrase y a-t-il un COD ? | Tom lit un roman. | Tom dort bien. | Tom semble triste. | Il lit quoi ? Un roman.
~ On trouve le [sujet] avec « C’est… qui ». Le COD répond souvent à la question [quoi]. Le COI est introduit par une [préposition]. | quand, virgule
# f-complements
? « Elle chante avec joie. » « avec joie » indique… | la manière | le lieu | le temps | Elle chante comment ? Avec joie.
? Quel groupe indique le lieu : « Le matin, Max court au parc » ? | au parc | Le matin | Max court | Il court où ?
? « Pendant la nuit, il a neigé. » Le complément de temps est… | Pendant la nuit | il a neigé | il a neigé la nuit | Quand ? Pendant la nuit.
? Quelle phrase contient un complément de lieu ? | Le chat dort sur le lit. | Le chat dort longtemps. | Le chat veut dormir. | Où ? Sur le lit.
? On déplace « demain » dans « Je pars demain ». On obtient… | Demain, je pars. | Je demain, pars. | Pars demain, je. | Le complément se déplace, la phrase garde son sens.
? « Il rit parce qu’il est content. » Il rit pour quelle raison ? | sa bonne humeur | sa grande tristesse | son retard | La cause répond à « pourquoi ».
~ Un complément circonstanciel peut souvent être [supprimé] ou [déplacé]. « Chaque été » indique le [temps]. | conjugué, lieu
# f-classes
? « joyeux » est… | un adjectif | un adverbe | un verbe | Il varie : joyeux, joyeuse.
? Lequel est un adverbe ? | lentement | lenteur | lent | Il est invariable et précise un verbe.
? « mes » dans « mes amis » est… | un déterminant | un pronom | une conjonction | Il est placé devant un nom.
? Quelle est la conjonction de coordination ? | donc | dans | dont | Mais, ou, et, donc, or, ni, car.
? « Ils » est… | un pronom | un nom | un article | Il remplace un groupe nominal.
? Quel mot est un nom ? | courage | courageux | courageusement | On peut dire « le courage ».
~ « Paris » est un nom [propre], « ville » est un nom [commun]. « Dans » est une [préposition]. | adverbe, variable
# f-gn
? Dans « un gros chien noir », le nom noyau est… | chien | gros | noir | Les adjectifs le complètent.
? Quel groupe contient un complément du nom ? | un verre d’eau | un grand verre | mon verre | « d’eau » complète « verre ».
? Dans « des rues étroites », l’adjectif est au… | féminin pluriel | masculin pluriel | féminin singulier | Il s’accorde avec « rues ».
? Quel est le groupe nominal minimal de « la petite maison de bois » ? | la maison | petite maison | de bois | Un déterminant et un nom.
? « une boîte en métal » : quelle est la préposition ? | en | une | métal | Elle introduit le complément du nom.
? Dans quelle phrase « rouge » est-il épithète ? | Je porte un pull rouge. | Mon pull est rouge. | Ce pull devient rouge. | Il est collé au nom « pull ».
~ Le [déterminant] se place devant le nom. L’[adjectif] s’accorde avec le nom. « à pois » dans « une robe à pois » est un [complément] du nom. | sujet, verbe
# f-accords
? Le chien de mes voisins … toute la nuit. | aboie | aboient | aboies | Le sujet est « le chien », au singulier.
? Quel groupe est bien accordé ? | une histoire vraie | une histoire vrai | une histoire vraies | Histoire est féminin singulier.
? Toi et moi … amis. | sommes | êtes | sont | Toi et moi, c’est nous.
? Les élèves que je connais … bien. | travaillent | travaille | travailles | Le sujet est « les élèves ».
? Quel pluriel est juste ? | des bijoux | des bijous | des bijou | Bijou, caillou, chou, genou, hibou, joujou, pou.
? Paul et ses sœurs sont… | grands | grandes | grand | Un garçon dans le groupe : masculin pluriel.
~ Mes deux [chats] gris [dorment]. Leur gamelle est [vide]. | dort, vides
# f-present
? Je … mes devoirs. (finir, présent) | finis | finit | fini | Finir : je finis, il finit.
? Nous … du pain. (manger, présent) | mangeons | mangons | mangerons | On garde le « e » devant « o ».
? Quand j’étais petit, je … peur du noir. (avoir) | avais | aurai | ai | Un état passé qui dure : imparfait.
? Tu … ton bureau demain. (ranger) | rangeras | rangeais | ranges | Demain appelle le futur.
? « Vous alliez » est une forme de… | l’imparfait | futur simple | présent | Terminaison -iez du passé.
? Elles … leur bus. (prendre, présent) | prennent | prenent | prend | Elles prennent, avec deux n.
~ Maintenant, je [suis] au CM2. L’an dernier, j’[étais] au CM1. L’an prochain, je [serai] en sixième. | étaient, sera
# f-passe-simple
? Il … son manteau et sortit. (prendre) | prit | prena | prendit | À connaître : il prit, ils prirent.
? Les chevaliers … le pont. (traverser) | traversèrent | traversaient | traversa | Verbe en -er, ils : -èrent.
? « Il eut peur. » Le verbe est… | avoir | être | aller | Il eut : avoir. Il fut : être.
? Dans « Il lisait quand le téléphone sonna », le décor est à… | l’imparfait | au futur | au passé simple | « Lisait » dure, « sonna » arrive d’un coup.
? Le lendemain, ils … la mer. (voir) | virent | voyèrent | verront | Il vit, ils virent.
? Où trouve-t-on surtout le passé simple ? | dans les contes et les romans | dans les messages entre amis | dans les recettes | C’est un temps du récit écrit.
~ Le prince [monta] à cheval et [partit] au galop. Ses amis le [suivirent]. | partait, suivit
# f-composes
? « J’avais oublié » est au… | plus-que-parfait | passé composé | futur | Auxiliaire à l’imparfait.
? Le participe passé de « voir » est… | vu | voyé | vit | J’ai vu.
? Quel auxiliaire : « Elle … tombée » ? | est | a | ai | Tomber se conjugue avec être.
? Mets au passé composé : « Il mange. » | Il a mangé. | Il mangeait. | Il avait mangé. | Auxiliaire au présent et participe passé.
? Combien de mots forment le verbe dans « Nous avons ri » ? | deux | un | trois | L’auxiliaire et le participe passé.
? Le participe passé de « ouvrir » est… | ouvert | ouvri | ouvru | J’ai ouvert.
~ « Tu as couru » est au [passé] composé. « As » est l’auxiliaire [avoir]. Le participe passé de « courir » est [couru]. | être, courri
# f-participe
? Marie est … à la piscine. | allée | allé | aller | Avec être, accord avec « Marie ».
? Nous avons … le match. | gagné | gagnés | gagner | Avec avoir, pas d’accord avec « nous ».
? Les gâteaux que tu as … sont bons. | faits | fait | faites | Le COD « que », les gâteaux, est avant le verbe.
? J’ai envie de … | chanter | chanté | chantée | On dirait « envie de vendre ».
? Les portes sont… | fermées | fermés | fermer | Portes est féminin pluriel.
? Il a … sa veste. | oublié | oublier | oubliée | Le COD est après le verbe : pas d’accord.
~ Les filles sont [parties] tôt. Elles ont [pris] le train. Elles vont [arriver] à midi. | parti, arrivées
# f-homophones
? Elle va … l’école. | à | a | as | « avait » ne convient pas.
? … livres sont à toi, là-bas ? | Ces | Ses | C’est | On les montre : ceux-là.
? Veux-tu du thé … du lait ? | ou | où | houx | Ou bien du lait.
? Mon frère … malade. | est | et | es | Mon frère était malade.
? Il … levé tôt. | s’est | c’est | ses | Se lever : il s’est levé.
? … un beau jour. | C’est | S’est | Ces | Cela est un beau jour.
~ [Où] est [ton] sac ? Il [est] sur la chaise. | ou, et
# f-vocab
? Quel est le radical de « jardinier » ? | jardin | jar | nier | Jardin, jardinage, jardinier.
? Dans « refaire », le préfixe « re- » veut dire… | à nouveau | le contraire | avant | Refaire, c’est faire encore.
? Un antonyme de « rapide » est… | lent | vite | pressé | Un antonyme est un mot de sens contraire.
? « Le pied de la montagne » : « pied » est employé au sens… | figuré | propre | contraire | La montagne n’a pas de vrai pied.
? Quel suffixe transforme « calme » en adverbe ? | -ment | -eur | -age | Calmement.
? Dans le dictionnaire, quel mot vient en premier ? | lapin | lavage | lecture | On compare lettre après lettre : lap, lav, lec.
~ « Content » et « heureux » sont des [synonymes]. « Chaud » et « froid » sont des [antonymes]. Dans « parapluie », « para- » est un [préfixe]. | suffixe, homonymes
# h-soleil
? À quel âge Louis XIV devient-il roi ? | presque 5 ans | presque 15 ans | presque 25 ans | Son père, Louis XIII, meurt en 1643.
? Que décide Louis XIV en 1661 ? | de gouverner seul | de quitter le trône | de faire voter le peuple | Mazarin vient de mourir.
? L’étiquette, à la cour, c’est… | des règles très strictes | le prix des vêtements | la liste des impôts | Elle fixe le rôle de chacun, du lever au coucher du roi.
? Qu’était Versailles à l’origine ? | un pavillon de chasse | une prison royale | une grande église | Louis XIII l’avait fait construire dans la forêt.
? Que se passe-t-il pour les protestants en 1685 ? | ils sont persécutés | ils prennent le pouvoir | ils deviennent nobles | Le roi a supprimé l’édit de Nantes.
? Pourquoi le peuple aime-t-il peu le roi à la fin du règne ? | à cause des impôts et de la faim | à cause de sa grande jeunesse | à cause de la fin des guerres | Les guerres et les fêtes coûtent cher.
~ Louis XIV gouverne [seul] à partir de 1661. Son pouvoir est dit de droit [divin]. Il meurt en [1715]. | 1815, humain
# h-regimes
? Quels sont les rois de la Restauration ? | Louis XVIII et Charles X | Louis XIV et Louis XV | Napoléon Iᵉʳ et Napoléon III | Ce sont deux frères de Louis XVI.
? Que fait la IIᵉ République en 1848 ? | elle abolit l’esclavage | elle rappelle le roi | elle supprime le vote | Et tous les hommes peuvent voter.
? Comment finit le Second Empire ? | par la défaite de Sedan | par la mort de l’empereur | par une élection perdue | En 1870, face à la Prusse.
? Quel régime vient juste avant la IIIᵉ République ? | le Second Empire | la Restauration | la monarchie de Juillet | Il dure de 1852 à 1870.
? Que veut Charles X ? | rétablir la monarchie absolue | donner le vote aux femmes | fonder une république | Le peuple de Paris se révolte en juillet 1830.
? Dans une république, le chef de l’État… | n’est pas un roi | règne toute sa vie | est le fils du précédent | Il est élu pour un temps limité.
~ [Charles] X doit fuir en 1830. Louis-Philippe lui succède et règne jusqu’en [1848]. Louis-Napoléon devient l’empereur Napoléon [III]. | Ier, 1870
# h-3rep
? Contre quel pays la France entre-t-elle en guerre en 1870 ? | la Prusse | l’Angleterre | l’Espagne | Elle est alliée à d’autres États allemands.
? Qui dirige le gouvernement au moment de la Commune ? | Adolphe Thiers | Jules Ferry | Louis-Philippe | Les Parisiens lui reprochent la défaite.
? Que sépare-t-on en 1875 ? | les trois pouvoirs | les trois régions | les trois armées | Exécutif, législatif et judiciaire.
? Quelle liberté est garantie par une loi de 1881 ? | celle de la presse | celle de la chasse | celle du commerce | Les journaux peuvent publier librement.
? Pourquoi fête-t-on la République en 1892 ? | elle est née cent ans avant | elle vient de gagner la guerre | elle a changé de drapeau | La Iʳᵉ République date de 1792.
? Que montre l’exposition universelle de 1889 ? | la réussite de la France | la défaite de la Prusse | le retour du roi | La tour Eiffel en est le symbole.
~ La IIIᵉ République naît le 4 [septembre] 1870. Les lois de Jules [Ferry] concernent l’école. En 1889, on admire la tour [Eiffel]. | juillet, Thiers
# h-republique
? Quel événement commence en 1789 ? | la Révolution française | la Première Guerre mondiale | l’Empire de Napoléon | La République vient trois ans plus tard.
? La Troisième République est proclamée en… | 1870 | 1848 | 1958 | La Deuxième date de 1848. | av:republiques
? En 1848, qui reste privé du droit de vote ? | les femmes | les ouvriers | les paysans | Le suffrage dit universel oublie la moitié des adultes.
? Que fait un pays qui en colonise un autre ? | il lui impose sa domination | il lui achète des terres vides | il y envoie des touristes | La France étend alors son empire en Afrique et en Asie.
? La France du XIXᵉ siècle connaît des rois et… | des empereurs et des républiques | des rois sans aucune révolution | une seule et longue république | Elle change souvent de régime.
? Abolir l’esclavage, c’est… | le supprimer | le limiter | l’organiser | L’abolition définitive date de 1848.
~ La Révolution commence en [1789]. En 1848, la [Deuxième] République abolit l’esclavage. En [1870] commence la Troisième. | Première, 1958
# h-ecole
? Une école gratuite, c’est une école… | que les familles ne paient pas | qui n’a ni livres ni cahiers | où l’on va quand on le veut | L’école publique est payée par l’impôt.
? En 1882, l’instruction est obligatoire à partir de… | 6 ans | 3 ans | 10 ans | De 6 à 13 ans.
? Quel métier politique Jules Ferry exerce-t-il ? | ministre | empereur | maire de Lyon | Ministre de l’Instruction publique.
? Qu’apprend-on aussi, en plus de lire et compter ? | à aimer la République | à conduire un train | à parler latin | L’école forme de futurs citoyens.
? Aujourd’hui, l’instruction est obligatoire de… | 3 à 16 ans | 6 à 13 ans | 6 à 18 ans | 6 à 13 ans, c’était en 1882.
? Lequel n’est pas l’un des trois mots de l’école de Jules Ferry ? | payante | laïque | obligatoire | Gratuite, laïque, obligatoire.
~ En 1881, l’école primaire publique devient [gratuite]. En [1882], l’instruction devient obligatoire. L’école publique ne favorise aucune [religion]. | 1958, payante
# h-democratie
? Que fait la loi de 1905 ? | elle sépare les Églises et l’État | elle donne des congés payés | elle crée la Cinquième République | C’est la base de la laïcité.
? En quelle année les Françaises votent-elles pour la première fois ? | en 1945 | en 1936 | en 1905 | Elles ont obtenu ce droit en 1944.
? Combien de semaines de congés payés sont accordées en 1936 ? | deux | cinq | une | Aujourd’hui, c’est cinq.
? Quel événement est le plus ancien ? | la loi de 1905 | les congés payés | le vote des femmes | 1905, puis 1936, puis 1944.
? Comment appelle-t-on celui qui a le droit de vote dans son pays ? | un citoyen | un sujet du roi | un ministre | Le citoyen participe aux choix du pays.
? La Cinquième République commence en… | 1958 | 1945 | 1905 | C’est toujours la nôtre. | av:republiques
~ En [1936], les ouvriers obtiennent des congés payés. En 1944, les [femmes] obtiennent le droit de vote. Nous vivons sous la [Cinquième] République. | 1905, Troisième
# h-industriel
? Où extrait-on le charbon ? | dans une mine | dans une usine | dans un port | Les mineurs descendent sous terre.
? Où travaillent les ouvriers ? | à l’usine | au château | au tribunal | Les usines se multiplient au XIXᵉ siècle. | av:ville:0
? Que faisaient certains enfants à cette époque ? | ils travaillaient | ils votaient | ils dirigeaient des mines | Des lois ont peu à peu interdit ce travail.
? Une grève, c’est… | un arrêt du travail pour protester | une fête organisée par les ouvriers | une machine pour tisser les draps | Elle aide à obtenir de meilleures conditions.
? Où peut-on acheter de tout, dans les grandes villes ? | dans les grands magasins | dans les mines | dans les gares seulement | Ils ouvrent à cette époque.
? Quel est un effet négatif de l’industrie ? | la pollution de l’air | l’arrivée du train | l’ouverture de magasins | Les fumées de charbon salissent les villes. | ap:ville:1
~ Les ouvriers travaillent dans des [usines]. Ils font parfois [grève]. Le chemin de [fer] relie les villes. | pierre, vacances
# h-guerre1
? Quand la Première Guerre mondiale commence-t-elle ? | en 1914 | en 1918 | en 1939 | Elle dure quatre ans.
? Qui remplace les hommes dans les usines et les champs ? | les femmes | les prisonniers seulement | les soldats | Les hommes sont au front.
? Quel pays combat aux côtés de la France ? | le Royaume-Uni | l’Allemagne | l’Autriche-Hongrie | Les deux autres sont dans le camp adverse.
? Un armistice, c’est… | un accord qui arrête les combats | une arme lourde à longue portée | une bataille gagnée en un jour | Le traité de paix vient plus tard.
? À quoi servent les barbelés devant la tranchée ? | à ralentir l’ennemi | à abriter les soldats | à porter des messages | Ils empêchent d’approcher. | av:tranchee:0
? Que rappellent les monuments aux morts ? | les noms des soldats tués | les noms des anciens maires | les dates des jours de fête | Presque chaque commune en a un.
~ Les soldats vivent dans des [tranchées]. L’[armistice] est signé en 1918. À l’[arrière], les femmes travaillent à l’usine. | châteaux, victoire
# h-guerre2
? Quand la Seconde Guerre mondiale commence-t-elle ? | en 1939 | en 1914 | en 1945 | Elle se termine en 1945.
? Qui dirige le régime de Vichy ? | Philippe Pétain | Charles de Gaulle | Jean Moulin | Il collabore avec l’occupant.
? Jean Moulin est connu comme… | un résistant | un général allemand | un roi | Il unit des mouvements de la Résistance.
? Que commémore-t-on le 8 mai ? | la victoire de 1945 en Europe | l’armistice signé en 1918 | la prise de la Bastille en 1789 | Le 11 novembre, c’est 1918.
? Combien de Juifs d’Europe ont été assassinés par les nazis ? | environ six millions | environ six mille | environ soixante mille | C’est un génocide.
? « Collaborer » veut dire ici… | aider l’occupant | combattre l’occupant | fuir à l’étranger | Le régime de Vichy collabore.
~ En [1940], de Gaulle lance un appel. Les [résistants] luttent contre l’occupant. Le débarquement a lieu en [Normandie]. | 1914, Provence
# h-europe
? Pourquoi des pays s’unissent-ils après 1945 ? | pour garder la paix | pour faire la guerre | pour avoir un seul roi | D’anciens ennemis coopèrent.
? Combien d’étoiles a le drapeau européen ? | 12 | 27 | 6 | Ce n’est pas le nombre de pays.
? Combien de pays compte l’Union européenne aujourd’hui ? | 27 | 12 | 50 | Ils étaient 6 en 1957.
? Quel traité crée l’Union européenne en 1992 ? | Maastricht | Rome | Versailles | Rome, c’est 1957.
? Quel pays est l’un des six fondateurs ? | l’Italie | l’Espagne | la Pologne | Avec la France, l’Allemagne, la Belgique, les Pays-Bas et le Luxembourg.
? L’euro est utilisé… | dans la plupart des pays de l’Union | dans les pays du monde entier | en France et en Suisse uniquement | La Suède, par exemple, a gardé sa monnaie.
~ En 1957, le traité de [Rome] réunit six pays. Le drapeau est bleu avec des étoiles [d’or]. La monnaie commune est l’[euro]. | Paris, franc
# g-deplacer
? Laquelle est une infrastructure de transport ? | une piste cyclable | un bus électrique | un groupe de passagers | Elle est construite pour se déplacer.
? À quoi servent les transports en commun dans une grande ville ? | à limiter les embouteillages | à agrandir les routes | à supprimer les piétons | Un bus remplace beaucoup de voitures.
? Lequel circule sous terre dans certaines villes ? | le métro | le tramway | le vélo | Le tramway roule le plus souvent dans la rue.
? Habiter loin de son travail oblige à… | faire de longs trajets | prendre toujours l’avion | dormir au bureau | On parle de temps de trajet.
? Lequel est un mode de transport ? | la marche | la gare | la route | La gare et la route sont des infrastructures.
? Un embouteillage, c’est… | un blocage de la circulation | une bouteille tombée sur la route | un parking sans aucune voiture | La circulation est bloquée.
~ Le bus et le tramway sont des transports en [commun]. Une [gare] accueille les trains. À la [campagne], on utilise souvent la voiture. | privé, ville
# g-villes
? À quelle vitesse roule un TGV ? | environ 300 km/h | environ 30 km/h | environ 3 000 km/h | Une voiture sur autoroute roule à 130 km/h au plus.
? Un nœud de réseau, c’est… | un point où les lignes se croisent | une ligne qui tourne en rond | un train arrêté par une panne | Une grande gare, par exemple.
? Le TGV fait paraître les villes… | plus proches | plus petites | plus anciennes | Le temps de trajet diminue.
? Quelle voie est faite pour relier vite les villes en voiture ? | l’autoroute | la rue piétonne | le sentier | On y roule sans carrefour.
? Où prend-on l’avion ? | à l’aéroport | à la gare | au port | C’est l’infrastructure des avions.
? Deux routes mènent à la mer : 100 km en 2 h, ou 130 km en 1 h 15. La plus rapide est… | celle de 130 km | celle de 100 km | aucune, c’est pareil | Plus longue en distance, plus courte en temps.
~ Routes et rails forment des [réseaux]. Une grande gare est un [nœud]. Pour traverser l’océan vite, on prend l’[avion]. | tramway, pays
# g-rail
? Que veut dire LGV ? | ligne à grande vitesse | longue gare de voyageurs | locomotive à gaz verte | Les TGV y roulent à environ 300 km/h.
? Quelle est la longueur du réseau ferré français ? | environ 27 000 km | environ 270 km | environ 2 700 000 km | Dont un peu plus de 2 700 km de lignes rapides.
? De Lille à Marseille en TGV, on traverse la France… | du nord au sud | d’est en ouest | du sud au nord | Lille est au nord, Marseille au sud.
? Quelle ville est au bout de la ligne rapide de l’Est ? | Strasbourg | Bordeaux | Rennes | Elle est tout près de l’Allemagne.
? Pour aller dans un village, après le TGV, on prend souvent… | un TER ou un car | un autre TGV | un avion de ligne | Le TGV ne s’arrête que dans quelques gares.
? Où se trouve Bordeaux ? | dans le sud-ouest | dans le nord-est | au centre du pays | Le TGV la relie à Paris en 2 heures environ.
~ La [première] ligne de TGV reliait Paris à [Lyon]. Les trains rapides roulent sur des [LGV]. | dernière, TER
# g-durable
? Lequel ne consomme pas de carburant ? | la marche | le bus à essence | l’avion | C’est une circulation douce.
? Quel geste réduit la pollution ? | aller à l’école à pied | laisser tourner le moteur | prendre la voiture pour 300 m | Pas de moteur, pas de gaz.
? Une voiture électrique… | a besoin d’énergie pour rouler | roule sans aucune énergie | consomme de l’essence | Il faut la recharger.
? Les gaz à effet de serre… | réchauffent la planète | refroidissent la mer | nettoient l’air | Ils gardent la chaleur autour de la Terre.
? Quatre collègues dans une voiture au lieu de quatre voitures : c’est… | du covoiturage | du recyclage | de la location | Trois voitures de moins sur la route.
? Pourquoi construit-on des pistes cyclables ? | pour rouler à vélo en sécurité | pour garer les voitures | pour faire courir les chevaux | Elles encouragent les déplacements doux.
~ Marcher est une circulation [douce]. Les moteurs à essence rejettent du [CO₂]. Partager sa voiture, c’est du [covoiturage]. | sel, rapide
# g-internet
? Internet, c’est… | un réseau mondial | une marque de téléphone | un ordinateur géant | Il relie des machines du monde entier. | ap:message
? Une visioconférence permet de… | se voir et se parler à distance | envoyer un colis par la poste | réparer un câble sous la mer | L’image et le son passent par le réseau.
? Que stocke un serveur ? | des données | de l’essence | du papier | Il les envoie quand on les demande.
? Avant de partager une information, il faut… | vérifier sa source | la recopier plusieurs fois | changer son titre | Tout n’est pas vrai en ligne.
? Pourquoi un village isolé peut-il être mal connecté ? | il manque des équipements | il y fait trop froid | les habitants sont trop jeunes | Câbles et antennes coûtent cher.
? Où passe le câble entre la France et l’Amérique ? | au fond de l’océan | dans l’espace | au-dessus des nuages | Des milliers de kilomètres sous la mer. | ap:message
~ Un centre de [données] contient des serveurs. Les continents sont reliés par des [câbles]. On ne donne pas son mot de [passe]. | avions, jeu
# g-habiter
? Trier, c’est… | séparer les déchets | brûler les déchets | cacher les déchets | Chaque matière va dans le bon bac.
? Lequel est un espace vert ? | un parc | un parking | un centre commercial | Il rafraîchit la ville.
? Où peut-on placer des panneaux solaires dans un écoquartier ? | sur les toits | dans les caves | sous les arbres | Ils ont besoin de soleil. | av:eco
? Comment avoir moins de déchets à la maison ? | acheter moins d’emballages | prendre des sacs plus grands | vider la poubelle la nuit | Le meilleur déchet est celui qu’on ne produit pas.
? La biodiversité en ville profite… | aux insectes et aux oiseaux | aux conducteurs de camions | aux vendeurs de parkings | La nature leur donne abri et nourriture.
? Mélanger logements, commerces et services permet de… | faire ses courses à pied | rouler plus vite en ville | construire des routes larges | Tout est près de chez soi.
~ Le verre se [recycle]. Les [arbres] rafraîchissent la ville. Un [écoquartier] économise l’eau et l’énergie. | jette, parkings
# s-matiere
? À quelle température l’eau gèle-t-elle ? | 0 °C | 10 °C | 100 °C | À 100 °C, elle bout.
? Passer de liquide à solide, c’est… | la solidification | la fusion | la condensation | L’eau devient de la glace. | av:etats:3
? 50 g de glace fondent. L’eau obtenue pèse… | 50 g | 45 g | 55 g | La masse ne change pas.
? Quel état garde sa forme quand on change de récipient ? | solide | liquide | gazeux | Un caillou reste un caillou.
? Passer de liquide à gaz, c’est… | la vaporisation | la solidification | la fusion | Comme l’eau qui bout. | av:etats:1
? Une éprouvette graduée mesure… | un volume | une masse | une température | La balance mesure la masse. | av:instruments
~ L’eau bout à [100] °C. La glace qui fond devient [liquide]. On mesure une masse en [grammes]. | 50, litres
# s-melanges
? Dans l’eau salée, le sel est… | dissous | détruit | évaporé | Il est là, mais invisible.
? Laisser reposer de l’eau boueuse, c’est… | décanter | filtrer | dissoudre | La terre tombe au fond.
? Quel mélange est homogène ? | l’eau sucrée | l’eau sableuse | l’eau et l’huile | On ne distingue plus le sucre.
? Que laisse passer le filtre ? | l’eau | les cailloux | le sable | Ses trous sont très petits. | av:filtre
? 500 g d’eau salée contiennent 20 g de sel. Combien d’eau ? | 480 g | 520 g | 500 g | 500 − 20 = 480.
? Pour séparer du sable et des cailloux, on utilise… | un tamis | un thermomètre | une pile | Le sable passe, les cailloux restent.
~ Un mélange où l’on voit les constituants est [hétérogène]. Quand on filtre, les grains sont [retenus]. L’eau qui [s’évapore] laisse le sel. | homogène, gèle
# s-mouvement
? Une voiture roule à 50 km/h. En une demi-heure, elle parcourt… | 25 km | 50 km | 100 km | La moitié du temps, la moitié de la distance.
? L’aiguille d’une montre tourne. Sa pointe a une trajectoire… | circulaire | rectiligne | en zigzag | Elle reste à la même distance du centre.
? Qui est le plus rapide ? | un train à 200 km/h | une voiture à 110 km/h | un vélo à 25 km/h | On compare les vitesses.
? Assise dans le train, Zoé avance par rapport… | au quai de la gare | au siège du train | à sa valise posée | Son siège avance avec elle.
? La vitesse se mesure en… | km/h | km | h | Une distance pour un temps donné.
? Un marcheur fait 4 km en 1 h. Pour 12 km, il met… | 3 h | 8 h | 16 h | 12 ÷ 4 = 3.
~ La [trajectoire] est la ligne suivie par un objet. Une ligne droite est [rectiligne]. 80 km/h, c’est 80 km en une [heure]. | minute, circulaire
# s-energie
? Lequel n’est pas renouvelable ? | le pétrole | le soleil | le vent | Il a mis des millions d’années à se former.
? D’où vient l’énergie d’un panneau solaire ? | de la lumière du Soleil | de la chaleur de la Terre | du charbon qu’on brûle | Il la convertit en électricité.
? Que fait l’alternateur d’un barrage ? | il produit de l’électricité | il retient l’eau du lac | il chauffe l’eau de la rivière | La turbine le fait tourner. | av:barrage:3
? Une lampe transforme l’électricité en lumière et en… | chaleur | vent | eau | Une ampoule allumée chauffe : ne la touche pas.
? Quel geste économise l’énergie ? | éteindre la lampe en sortant | chauffer fenêtre ouverte | laisser les écrans allumés | Une lampe éteinte ne consomme rien.
? D’où vient l’énergie de ton corps ? | des aliments | des vêtements | du sommeil seulement | Manger donne de l’énergie pour bouger.
~ Le Soleil et le vent sont des énergies [renouvelables]. Le charbon n’est pas [inépuisable]. L’eau qui tombe fait tourner une [turbine]. | pile, fossiles
# s-lumiere
? Une vitre propre est… | transparente | opaque | translucide | On voit nettement à travers.
? Le papier calque est… | translucide | transparent | opaque | La lumière passe, mais on voit flou.
? Quand les ombres sont-elles les plus longues ? | le soir | à midi | en pleine nuit | Le Soleil est bas dans le ciel.
? Le cycle de la Lune dure environ… | 29 jours | 7 jours | 365 jours | Presque un mois.
? Lequel produit sa propre lumière ? | une bougie allumée | un miroir au soleil | la Lune en pleine nuit | Les deux autres renvoient la lumière.
? La Lune est invisible : c’est… | la nouvelle lune | la pleine lune | le dernier quartier | Sa face éclairée est de l’autre côté. | ap:lune:0
~ Un objet [opaque] arrête la lumière. La Lune est éclairée par le [Soleil]. Quand elle est toute ronde, c’est la [pleine] lune. | transparent, nouvelle
# s-electricite
? Lequel est un conducteur ? | le fer | le bois sec | le verre | Les métaux laissent passer le courant.
? On ouvre l’interrupteur. La lampe… | s’éteint | brille plus | clignote | Le circuit est coupé.
? Quelle pièce permet d’allumer et d’éteindre ? | l’interrupteur | la pile neuve | le fil électrique | Il ferme ou ouvre le circuit. | av:circuit:1
? Lequel est dangereux ? | toucher une prise du mur | toucher une pile ronde | allumer une lampe de poche | Le courant des prises peut tuer.
? Combien de bornes a une pile ? | deux | une | quatre | Une borne + et une borne −.
? La lampe ne brille pas. Que vérifier en premier ? | les fils sont-ils bien reliés ? | les fils sont-ils de la bonne couleur ? | la pile est-elle jolie ? | Il faut une boucle sans coupure.
~ La pile a une borne [plus] et une borne [moins]. Le plastique est un [isolant]. | conducteur, égale
# s-signal
? Lequel est un signal sonore ? | la sonnerie de l’école | le feu orange | le clignotant vu de loin | On l’entend.
? Un feu rouge veut dire… | arrête-toi | passe vite | tourne à droite | Tout le monde connaît ce code.
? En langue des signes, l’information passe par… | des gestes | des sons | de l’électricité | On la voit.
? Le clignotant d’une voiture informe… | qu’elle va tourner | qu’elle est en panne | qu’elle va vite | C’est un signal lumineux.
? Pourquoi faut-il apprendre le code de la route ? | pour comprendre les signaux | pour savoir réparer les feux | pour pouvoir rouler plus vite | Un signal inconnu n’apprend rien.
? Le signal qui arrive au haut-parleur est… | électrique | lumineux | sonore | Le haut-parleur le transforme en son.
~ Une [sirène] est un signal sonore. Un feu est un signal [lumineux]. Un signal transporte une [information]. | pile, muet
# s-classer
? Combien de pattes a un insecte ? | 6 | 8 | 4 | L’araignée en a 8 : ce n’est pas un insecte.
? Quel animal allaite ses petits ? | la baleine | le requin | la truite | C’est un mammifère.
? Lequel est un insecte ? | la fourmi | l’araignée | l’escargot | 6 pattes et 2 antennes.
? Le manchot est un oiseau, car il a… | des plumes | des nageoires | froid | Il nage bien mais ne vole pas.
? Que nous apprennent les fossiles ? | que les espèces ont changé | que rien ne change | l’âge des humains d’aujourd’hui | Certaines espèces ont disparu.
? Deux espèces avec beaucoup de points communs sont… | proches parentes | toujours de la même taille | du même pays | On classe selon ce que les êtres possèdent.
~ Les mammifères ont des [poils]. Les oiseaux ont des [plumes]. L’araignée a [huit] pattes. | six, écailles
# s-digestion
? Où commence la digestion ? | dans la bouche | dans l’estomac | dans le gros intestin | Les dents et la salive commencent le travail. | av:digestion:0
? Que récupère surtout le gros intestin ? | de l’eau | de l’air | du sang | Les restes deviennent les selles. | av:digestion:4
? Les nutriments sont… | des éléments utiles au corps | des microbes venus de l’air | des morceaux de dents de lait | Ils passent dans le sang.
? Quel organe brasse les aliments avec des sucs ? | l’estomac | le cœur | le poumon | Il est après l’œsophage. | av:digestion:2
? Pourquoi faut-il manger varié ? | pour couvrir tous nos besoins | pour finir plus vite son repas | pour ne plus avoir à boire | Le corps a plusieurs besoins.
? Quel est le bon ordre ? | bouche, œsophage, estomac | bouche, estomac, œsophage | estomac, bouche, œsophage | L’œsophage relie les deux autres.
~ L’[œsophage] mène à l’estomac. Les [nutriments] passent dans le sang dans l’intestin [grêle]. | os, gros
# s-aliments
? Un micro-organisme est… | un être vivant très petit | un petit grain de sel | un robot plus petit qu’une fourmi | On le voit au microscope.
? Lequel est un moyen de conserver les aliments ? | le séchage | le mélange | la découpe | Sans eau, les microbes se multiplient mal.
? La chaîne du froid, c’est… | garder l’aliment toujours frais | attacher les plats avec du métal | servir un dessert glacé | Du magasin jusqu’à la maison.
? Quel aliment a besoin de bactéries pour être fabriqué ? | le yaourt | le jus d’orange pressé | l’œuf dur | Les bactéries lactiques transforment le lait.
? Tous les microbes sont-ils dangereux ? | non, certains sont utiles | oui, sans exception | non, ils sont tous utiles | Levure et ferments nous aident.
? Une date limite est dépassée sur de la viande. Il faut… | ne pas la manger | la manger vite | la saler un peu | Les microbes ont pu se multiplier.
~ La [levure] fait lever le pain. Le [froid] ralentit les microbes. Avant de cuisiner, on se lave les [mains]. | dents, vent
# s-cycle
? Que contient le fruit ? | des graines | des racines | des œufs | Elles donneront de nouvelles plantes.
? La chenille est… | la larve du papillon | un petit serpent | un papillon adulte | Elle se transforme ensuite.
? Un grand changement de forme s’appelle… | une métamorphose | une germination | une digestion | Comme pour le papillon ou la grenouille.
? Que puisent les racines ? | l’eau et les sels minéraux | la lumière et la chaleur | les graines tombées au sol | Elles nourrissent la plante par le sol. | av:graine:4
? À la puberté, chacun change… | à son rythme | le même jour | à 18 ans pile | C’est normal d’être en avance ou en retard.
? Quelle est la première étape pour une graine qui pousse ? | la germination | la floraison | la formation du fruit | La racine sort en premier.
~ La graine [germe] et donne une plantule. La [fleur] se transforme en fruit. La [chrysalide] vient après la chenille. | fond, feuille
# s-objets
? À quel besoin répond un réfrigérateur ? | garder les aliments au frais | se déplacer plus facilement | communiquer avec ses amis | Il garde les aliments au froid.
? Quelle pièce permet de ralentir un vélo ? | les freins | la selle | le guidon | Ils serrent la roue ou un disque.
? Pourquoi fait-on des casseroles en métal ? | il conduit bien la chaleur | il est transparent à la lumière | il se plie avec les doigts | La chaleur arrive vite aux aliments.
? Quel matériau est transparent ? | le verre | le bois | l’acier | On en fait des fenêtres.
? Réparer un objet permet… | d’éviter d’en fabriquer un autre | de le rendre neuf pour toujours | de lui donner une autre fonction | On économise des matières.
? Que se passe-t-il après l’utilisation d’un objet usé ? | on peut le recycler | on le vend en magasin | on extrait ses matières | Les matières servent à nouveau. | ap:vieobjetok
~ Le vélo répond au besoin de se [déplacer]. Le métal est [solide]. À la fin de sa vie, un objet peut être [recyclé]. | mou, mangé
# s-robots
? Un thermomètre relié au robot est… | un capteur | un actionneur | un moteur | Il détecte la température.
? Lequel est un actionneur ? | un haut-parleur | un détecteur de lumière | un bouton | Il agit en produisant un son.
? Le robot tombe dans l’escalier. Pourquoi ? | son programme n’a rien prévu | ses piles sont trop lourdes | il n’écoute pas son maître | Il fait ce qui est écrit, rien de plus.
? « Répéter 4 fois : avancer, tourner d’un quart de tour. » Le robot trace… | un carré | un cercle | un triangle | Quatre côtés et quatre angles droits.
? Dans « Si obstacle, alors tourner », la condition est… | obstacle | tourner | alors | Le robot vérifie d’abord s’il y en a un.
? Dans quel ordre travaille un objet programmable ? | il capte, il traite, il agit | il agit, il capte, il traite | il traite, il agit, il capte | Il lui faut d’abord une information.
~ Un [capteur] détecte un obstacle. Un [moteur] fait avancer le robot. Une suite d’instructions est un [algorithme]. | aimant, dessin
# s-espace
? Combien de planètes tournent autour du Soleil ? | 8 | 9 | 7 | Pluton n’est plus classée parmi les planètes.
? Quelle planète est la plus proche du Soleil ? | Mercure | Mars | la Terre | Puis Vénus, la Terre et Mars. | av:planetes:1
? La Lune tourne autour… | de la Terre | du Soleil seulement | de Mars | C’est notre satellite naturel.
? Pourquoi y a-t-il des saisons ? | l’axe de la Terre est incliné | la Terre s’arrête en hiver | le Soleil s’éteint un peu | La distance au Soleil n’explique pas l’été.
? La Terre fait le tour du Soleil en… | un an | un jour | un mois | 365 jours et environ un quart.
? Il fait jour à Paris. De l’autre côté de la Terre, il fait… | nuit | jour | très chaud | Le Soleil n’éclaire qu’une moitié à la fois. | av:journuit
~ La planète rouge est [Mars]. La Terre tourne sur elle-même en [24] heures. La Lune est un [satellite]. | 365, soleil
# s-meteo
? Quel instrument mesure la température ? | le thermomètre | la girouette | le pluviomètre | En degrés Celsius. | av:meteo:0
? La girouette montre… | d’où vient le vent | la force de la pluie | la température | Elle tourne avec le vent. | av:meteo:3
? « En Bretagne, les hivers sont doux. » On parle de… | climat | météo | saison | C’est une habitude sur de longues années.
? Il neige un jour d’avril. Cela prouve-t-il que le climat refroidit ? | non, un jour ne suffit pas | oui, c’est une preuve | oui, s’il neige beaucoup | Le climat se mesure sur 30 ans environ.
? Pourquoi le climat se réchauffe-t-il ? | à cause des gaz à effet de serre | à cause des nuages de pluie | à cause des phases de la Lune | Surtout ceux produits par les humains.
? Il est tombé 12 mm. On parle… | de la pluie | du vent | de la température | La pluie se mesure en millimètres.
~ La [météo] parle du temps de demain. Le [climat] se calcule sur environ 30 ans. Le [vent] fait tourner l’anémomètre. | soleil, volcan
# s-volcans
? Un séisme, c’est… | un tremblement de terre | une éruption de volcan | une très forte tempête | Le sol bouge.
? Sous terre, la roche fondue s’appelle… | le magma | la lave | la cendre | On dit lave une fois en surface.
? Une éruption explosive projette… | des cendres et des roches | de longues rivières de lave | de la neige | Les coulées, c’est l’éruption effusive.
? Par où monte le magma ? | par la cheminée | par la coulée | par le nuage | C’est le conduit du volcan. | av:volcan:1
? Comment réduire les dégâts d’un séisme ? | construire des bâtiments solides | fermer les volets de la maison | arroser le sol chaque matin | On ne peut pas empêcher un séisme.
? Pourquoi surveille-t-on les volcans ? | pour prévenir les habitants | pour arrêter la lave à temps | pour choisir le jour de l’éruption | On peut évacuer à temps.
~ Le magma s’accumule dans un [réservoir]. L’ouverture du volcan est le [cratère]. Pendant un séisme, on s’éloigne des [vitres]. | tables, glacier
# s-ecosysteme
? Que font les décomposeurs ? | ils transforment les restes | ils chassent les lapins | ils fabriquent de la lumière | Champignons, vers et bactéries. | av:chaine:3
? Par quoi commence presque toujours une chaîne alimentaire ? | un végétal | un prédateur | un décomposeur | Il fabrique sa propre matière. | av:chaine:0
? L’abeille prend le nectar et transporte le pollen. C’est une… | coopération | prédation | chasse | L’abeille et la fleur y gagnent toutes les deux.
? Dans une chaîne, la flèche veut dire… | est mangé par | mange | est plus grand que | Herbe → lapin : l’herbe est mangée par le lapin.
? Lequel est un écosystème ? | une mare et ses habitants | un aquarium encore vide | une photo de forêt en automne | Un milieu, des êtres vivants et leurs relations.
? Une plante placée longtemps dans le noir… | finit par mourir | grandit beaucoup mieux | change d’espèce | Il lui manque la lumière.
~ Le renard est un [prédateur]. Le lapin est sa [proie]. Les champignons sont des [décomposeurs]. | végétal, ami
# s-environnement
? Lequel détruit l’habitat des animaux ? | raser une forêt | planter des arbres | créer une réserve | Ils perdent leur abri et leur nourriture.
? Une réserve naturelle sert à… | protéger des espèces | construire des routes | vendre des animaux | La nature y est préservée.
? Quel geste évite le gaspillage ? | finir les restes du repas | jeter le pain de la veille | laisser la lumière allumée | On ne jette que ce qu’on ne peut plus utiliser.
? Que devient l’eau sale de la maison ? | elle est nettoyée dans une station | elle disparaît | elle repart au robinet tout de suite | Elle est ensuite rendue à la rivière.
? Réutiliser, c’est… | se servir à nouveau d’un objet | jeter un objet puis en racheter un | brûler un objet dans le jardin | Une gourde remplace beaucoup de bouteilles.
? Un effet positif de l’action humaine est… | dépolluer une rivière | goudronner un champ | vider un étang | Les poissons et les plantes y reviennent.
~ Planter une haie protège la [biodiversité]. Une [gourde] évite des bouteilles jetables. Les plastiques finissent souvent dans l’[océan]. | pollution, école
# e-citoyen
? L’hymne national de la France est… | La Marseillaise | Le Chant des oiseaux | l’Hymne à la joie | L’Hymne à la joie est celui de l’Europe.
? Quelles sont les couleurs du drapeau français ? | bleu, blanc, rouge | rouge, blanc, bleu clair et or | bleu et or | Bleu et or, c’est le drapeau européen.
? Quelle est la fête nationale ? | le 14 juillet | le 11 novembre | le 1er mai | Elle rappelle la Révolution.
? Lequel est un devoir ? | respecter la loi | aller au cinéma | avoir un téléphone | Tout citoyen y est obligé.
? Comment un étranger peut-il devenir français ? | par naturalisation | en passant la frontière | en achetant une maison | Il en fait la demande, sous conditions.
? Quelles sont les deux chambres du Parlement ? | l’Assemblée nationale et le Sénat | la mairie et la préfecture de région | le tribunal et le palais de l’Élysée | Elles discutent et votent les lois. | ap:vote
~ Un citoyen a des droits et des [devoirs]. Les [impôts] paient les écoles et les hôpitaux. La fête nationale est le 14 [juillet]. | vacances, mai
# e-libertes
? Que dit la Déclaration de 1789 ? | les hommes naissent libres et égaux | le roi décide seul pour son peuple | les plus riches ont plus de droits | C’est son premier article.
? Qui adopte la Déclaration universelle de 1948 ? | les Nations unies | Napoléon | l’Union européenne | Elle concerne le monde entier.
? Lequel est un droit de l’enfant ? | aller à l’école | conduire une voiture | voter | Être instruit est un droit.
? Je critique un livre sur un blog. C’est… | la liberté d’expression | une injure envers l’auteur | un délit puni par la loi | On peut donner son avis sans insulter.
? Une photo de ton ami : avant de la publier, tu dois… | lui demander son accord | la retoucher pour faire joli | attendre qu’il soit tard le soir | Chacun a droit à son image.
? « Ma liberté s’arrête où commence celle des autres » veut dire… | je dois respecter les autres | je n’ai pas le droit de parler | je peux faire ce que je veux | La liberté de chacun a des limites.
~ La liberté d’[expression] permet de donner son avis. Les propos [racistes] sont interdits. Être soigné est un [droit]. | silence, devoir
# e-respect
? Un préjugé, c’est… | juger avant de connaître | une décision du juge | un conseil d’ami | Pré- veut dire avant.
? Quel numéro peut-on appeler en cas de harcèlement ? | le 3018 | le 2000 | le 1789 | Il est gratuit.
? « Ce métier n’est pas pour les garçons. » C’est… | un stéréotype | une loi | une preuve | Tous les métiers sont ouverts à tous.
? Des messages méchants envoyés chaque jour, c’est… | du cyberharcèlement | une blague sans importance | de la liberté | La violence se répète, même en ligne.
? Parler d’un harcèlement à un adulte, c’est… | protéger quelqu’un | trahir un secret | se mêler de tout | Se taire aide le harceleur.
? Un élève en fauteuil ne peut pas entrer au gymnase. Il faut… | installer une rampe | le laisser dans la cour | lui trouver une autre école | Chacun a le même droit d’apprendre.
~ Le harcèlement est une violence qui se [répète]. Les [témoins] peuvent aider. Le numéro gratuit est le [3018]. | termine, 1905
# e-laicite
? Que protège la laïcité ? | la liberté de croire ou non | une seule religion | le droit d’insulter les croyants | Chacun choisit librement.
? La journée de la laïcité a lieu… | le 9 décembre | le 14 juillet | le 8 mai | C’est la date de la loi de 1905.
? Lequel est une croyance ? | penser qu’il y a une vie après la mort | savoir que l’eau pure gèle à 0 degré | savoir que le cœur fait circuler le sang | Une croyance ne se démontre pas.
? L’État neutre… | ne favorise aucune religion | choisit la religion du pays | interdit de croire chez soi | Il traite tous les citoyens de la même façon.
? Un camarade a une autre religion que moi. Je dois… | respecter sa croyance | le convaincre de changer | l’éviter | Et il doit respecter la mienne.
? À l’école publique, on peut parler des religions… | pour apprendre leur histoire | pour prier en classe | pour choisir la meilleure | On les étudie comme des connaissances.
~ La journée de la laïcité est le 9 [décembre]. L’État ne favorise aucune [religion]. Une [croyance] est personnelle. | juillet, couleur
# a-moi
? « I have got a brother » veut dire… | j’ai un frère | j’ai une sœur | je suis ton frère | Have got : avoir.
? Comment dit-on « je m’appelle Tom » ? | My name is Tom. | I name Tom. | My Tom is name. | Name : nom.
? « I live in France » : « live » veut dire… | habiter | aimer | partir | I live in… : j’habite à, en.
? « She is French. » Elle est… | française | anglaise | fraîche | French prend une majuscule.
? « I like music » veut dire… | j’aime la musique | je fais de la musique | je déteste la musique | Like : aimer.
? Comment dit-on « mon père » ? | my father | my mother | my brother | Father : père. Mother : mère.
~ My [mother] is English. I have [got] two sisters. I [don’t] like spiders. | not, is
# a-questions
? « What’s your name? » On répond… | I’m Léa. | I’m ten. | I’m fine. | Name : nom.
? Quel mot veut dire « où » ? | where | when | who | Where : où.
? « How are you? » On répond… | Fine, thank you. | Eleven, I think. | In Paris, of course. | On demande comment tu vas.
? Quel mot veut dire « pourquoi » ? | why | what | how | Why : pourquoi. What : quoi.
? « When is your birthday? » On répond… | In May. | In London. | My cake. | When : quand.
? « Do you like tea? » On répond… | Yes, I do. | Yes, I am. | Yes, I can. | On reprend « do ».
~ [When] is your birthday? [Who] is this boy? [Do] you like apples? | Are, Why
# a-lieu
? « Where is the cat? » It is… | between the boxes | behind the boxes | under the boxes | Between : entre deux choses.
? « Where is the cat? » It is… the box. | in front of | on top of | inside | In front of : devant.
? « on the box » veut dire… | sur la boîte | sous la boîte | dans la boîte | On : sur. Under : sous. In : dans.
? « Where is the cat? » It is… the box. | next to | under | behind | Next to : à côté de.
? « The keys are in the bag. » Les clés sont… | dans le sac | sur le sac | près du sac | In : dans.
? Comment dit-on « derrière l’école » ? | behind the school | between the schools | in the school | Behind : derrière.
~ The book is [on] the table. My shoes are [under] the bed. The dog is [next] to me. | between, where
# a-temps
? Quel jour vient après « Friday » ? | Saturday | Sunday | Thursday | Vendredi, puis samedi.
? « It’s a quarter past two. » Il est… | 2 h 15 | 1 h 45 | 2 h 45 | Past : après l’heure.
? « It’s windy » veut dire qu’il y a… | du vent | de la neige | du soleil | Wind : le vent.
? Quel mois est « March » ? | mars | mai | mardi | March : mars. May : mai.
? « It’s ten to six. » Il est… | 5 h 50 | 6 h 10 | 10 h 06 | To : avant l’heure.
? « Wednesday » est… | mercredi | vendredi | lundi | Le milieu de la semaine.
~ [Sunday] comes after Saturday. December is the [last] month. It’s [sunny]: take your sunglasses! | first, Monday
# a-culture
? Comment s’appelle le fleuve de Londres ? | the Thames | the Seine | the Nile | La Tamise, en français.
? Quels bus voit-on à Londres ? | des bus rouges à étage | des bus verts sans toit | des bus bleus à rails | Double-decker buses.
? Quelle est la capitale de l’Écosse ? | Edinburgh | Cardiff | Dublin | Cardiff est la capitale du pays de Galles.
? Dans quel pays fête-t-on Thanksgiving en novembre ? | aux États-Unis | en Nouvelle-Zélande | au Royaume-Uni | On partage un grand repas en famille.
? Dans quel pays parle-t-on surtout anglais ? | en Australie | au Brésil | en Italie | Au Brésil, on parle portugais.
? Au Royaume-Uni, les voitures roulent… | à gauche | à droite | au milieu | Regarde bien avant de traverser !
~ The capital of the USA is [Washington]. In the UK, cars drive on the [left]. [Thanksgiving] is in November. | right, Easter
`;
{ let c; for (const l of TEXTE2.split('\n')) { const p = l.slice(2).trim().split(' | '); if (l[0] === '#') c = CH[p[0]]; else if (l[0] === '?') c.qcm.push({ t: p[0], r: p[1], f: [p[2], p[3]], ex: p[4].replace(/ \|$/, ''), im: p[5] || '' }); else if (l[0] === '~') c.trou2 = { t: p[0], x: p[1].split(', ') }; } }
