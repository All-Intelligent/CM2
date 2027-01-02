/* Questions à plusieurs bonnes réponses : une par chapitre. « chapitre | question | bonnes ; bonnes | fausses ; fausses ; fausses | explication » */
const MULTI = {}; `m-entiers|Quels nombres sont plus grands que 5 millions ?|5 200 000 ; 12 000 000|4 999 999 ; 500 000 ; 5 000|Un million s’écrit avec six zéros.
m-multiples|Quels nombres sont divisibles par 5 ?|35 ; 120|52 ; 54 ; 81|Ils finissent par 0 ou par 5.
m-fractions|Quelles fractions sont plus grandes que 1 ?|7/4 ; 9/8 ; 5/3|3/4 ; 5/5|Le numérateur est plus grand que le dénominateur.
m-decimaux|Quels nombres sont égaux à 2,5 ?|2,50 ; 25/10|2,05 ; 2,05 dizaines ; 250|On peut ajouter un zéro à la fin de la partie décimale.
m-operations|Quels calculs donnent 24 ?|3 × 8 ; 48 ÷ 2 ; 4 × (4 + 2)|4 × 4 + 2 ; 36 − 14|On commence par les parenthèses.
m-proportion|2 cahiers coûtent 3 €. Quels prix sont justes ?|4 cahiers : 6 € ; 6 cahiers : 9 €|3 cahiers : 4 € ; 8 cahiers : 9 € ; 10 cahiers : 13 €|Deux fois plus de cahiers, deux fois plus cher.
m-algebre|Quelles égalités sont vraies si ? = 7 ?|? + 5 = 12 ; 3 × ? = 21|? − 2 = 9 ; ? + ? = 17 ; 20 − ? = 12|On remplace ? par 7 et on calcule.
m-mesures|Quelles longueurs sont égales à 2 m ?|200 cm ; 20 dm|20 cm ; 2 000 cm ; 200 mm|1 m = 10 dm = 100 cm.
m-durees|Quelles durées sont plus longues qu’une heure ?|75 min ; 1 h 10|45 min ; 300 s ; 59 min|Une heure dure 60 minutes.
m-angles|Quelles phrases sont vraies ?|Un angle droit mesure 90°. ; Un angle aigu est plus petit qu’un angle droit.|Deux parallèles se coupent toujours. ; Un angle obtus mesure moins de 90°. ; Deux perpendiculaires ne se coupent jamais.|Des parallèles ne se coupent jamais.
m-figures|Quelles figures ont quatre angles droits ?|le carré ; le rectangle|le losange ; le pentagone ; le triangle|Un losange a quatre côtés égaux, mais pas toujours d’angle droit.
m-symetrie|Que garde la symétrie ?|les longueurs ; les angles|le sens de la figure ; la place de la figure ; la couleur du papier|La figure est retournée, mais elle garde sa forme.
m-solides|Quels solides sont des polyèdres ?|le cube ; le pavé droit|la boule ; le cône ; le cylindre|Un polyèdre n’a que des faces planes.
m-donnees|Que peut montrer un graphique ?|une évolution dans le temps ; une comparaison de quantités|une recette de cuisine ; une adresse postale ; une règle de grammaire|Une courbe montre une évolution, des barres comparent.
m-probas|On lance un dé à 6 faces. Qu’est-ce qui est possible ?|obtenir un 4 ; obtenir un nombre pair|obtenir un 7 ; obtenir un 0 ; obtenir plus de 6|Les issues vont de 1 à 6.
f-phrase|Quelles phrases sont complexes ?|Il pleut et je rentre. ; Je crois que tu dors.|Il pleut très fort. ; Le chat noir dort. ; Demain, nous partirons.|Elles ont deux verbes conjugués.
f-fonctions|Dans quelles phrases y a-t-il un COD ?|Léo lit un livre. ; Nous mangeons une tarte.|Léo parle à Nina. ; Nous pensons à toi. ; Le ciel est bleu.|Lit quoi ? Mangeons quoi ? Sans préposition : COD.
f-complements|Quels groupes disent quand se passe l’action ?|hier soir ; pendant la récréation|dans la cour ; à cause du froid ; sous la table|Ils répondent à la question « quand ? ».
f-classes|Quels mots sont des conjonctions de coordination ?|mais ; donc ; car|dans ; vite|Mais, ou, et, donc, or, ni, car.
f-gn|Dans quels groupes y a-t-il un complément du nom ?|un vélo de course ; la porte du garage|un grand vélo ; la porte rouge ; une jolie maison|Il est souvent relié au nom par « de », « du », « à »…
f-accords|Quels groupes sont bien accordés ?|de grandes maisons ; des chats noirs|des fleur rouges ; les petit chiens ; une robe vertes|Le déterminant, le nom et l’adjectif s’accordent.
f-present|Quels verbes sont au futur ?|nous jouerons ; tu finiras|nous jouions ; tu finis ; vous chantiez|On entend « r » juste avant la terminaison.
f-passe-simple|Quels verbes sont au passé simple ?|il chanta ; ils finirent ; elle fut|il chantait ; elle sera|Le passé simple raconte une action terminée.
f-composes|Quels verbes sont au plus-que-parfait ?|j’avais mangé ; elle était partie|j’ai mangé ; elle partait ; elle est partie|L’auxiliaire est à l’imparfait.
f-participe|Quelles phrases sont bien écrites ?|Elles sont parties. ; Elles ont mangé.|Elles sont parti. ; Elles ont mangées. ; Il est partis.|Avec être, on accorde avec le sujet. Avec avoir, non.
f-homophones|Quelles phrases sont bien écrites ?|Il a un chien. ; Ils sont là.|Il à un chien. ; Ils son là. ; Je vais a l’école.|« a » se remplace par « avait », « sont » par « étaient ».
f-vocab|Quels mots sont de la famille de « dent » ?|dentiste ; dentaire|dentelle fine ; prudent ; identité|Le sens doit être proche, pas seulement les lettres.
h-soleil|Pourquoi Louis XIV fait-il construire Versailles ?|pour montrer sa puissance ; pour surveiller les nobles|pour loger les paysans ; pour se rapprocher de la mer ; pour ouvrir une école|À la cour, il garde les nobles près de lui.
h-regimes|Quels régimes la France a-t-elle connus entre 1815 et 1870 ?|la Restauration ; le Second Empire ; la IIᵉ République|la Vᵉ République ; le régime de Vichy|Vichy et la Vᵉ République datent du XXᵉ siècle.
h-3rep|Quelles lois datent des années 1880 ?|la liberté de la presse ; l’école obligatoire|les congés payés ; le vote des femmes ; l’abolition de l’esclavage|1881 pour la presse, 1882 pour l’école obligatoire.
h-republique|Qu’apporte la Deuxième République en 1848 ?|le vote pour tous les hommes ; la fin de l’esclavage|le vote des femmes ; l’école gratuite ; les congés payés|Les femmes voteront à partir de 1945.
h-ecole|Comment devient l’école publique avec Jules Ferry ?|gratuite ; laïque|payante ; réservée aux garçons ; ouverte aux adultes seulement|Gratuite en 1881, laïque en 1882.
h-democratie|Quels événements datent du XXᵉ siècle ?|les premiers congés payés ; le droit de vote des femmes|la prise de la Bastille ; les lois de Jules Ferry ; le sacre de Napoléon|1936 et 1944.
h-industriel|Qu’est-ce qui change à l’âge industriel ?|les usines se multiplient ; les villes grandissent|les mines ferment toutes ; les trains disparaissent ; les ouvriers ne travaillent plus|Des paysans quittent la campagne : c’est l’exode rural.
h-guerre1|Quelles phrases parlent de la Première Guerre mondiale ?|Les poilus vivent dans des tranchées. ; L’armistice est signé le 11 novembre 1918.|Le débarquement a lieu en Normandie. ; De Gaulle lance l’appel du 18 juin. ; Elle commence en 1939.|Elle dure de 1914 à 1918.
h-guerre2|Quelles dates concernent la Seconde Guerre mondiale ?|le 18 juin 1940 ; le 8 mai 1945|le 11 novembre 1918 ; le 14 juillet 1789 ; le 4 septembre 1870|L’appel du général de Gaulle, puis la victoire en Europe.
h-europe|Quels pays ont signé le traité de Rome en 1957 ?|la France ; l’Allemagne|l’Espagne ; la Pologne ; la Suède|Avec l’Italie, la Belgique, les Pays-Bas et le Luxembourg.
g-deplacer|Que trouve-t-on parmi les transports en commun ?|le tramway ; le métro ; le bus|la moto ; le vélo|On les partage avec d’autres voyageurs.
g-villes|Quels lieux sont des nœuds du réseau de transport ?|une grande gare ; un aéroport|un jardin ; une piscine ; un immeuble|Plusieurs lignes s’y croisent.
g-rail|Quelles phrases sont vraies ?|Le TER est un train régional. ; La première ligne rapide relie Paris et Lyon.|Le fret transporte des voyageurs. ; Tous les trains roulent à 300 km/h. ; Le réseau rapide a pour centre Nice.|Le fret transporte des marchandises.
g-durable|Quels déplacements polluent peu ?|aller à l’école à pied ; prendre le tramway|prendre l’avion ; rouler seul en voiture ; faire tourner un moteur à l’arrêt|Marcher ne consomme pas de carburant.
g-internet|De quoi Internet a-t-il besoin pour marcher ?|de câbles sous la mer ; de centres de données|de timbres ; de facteurs ; de rails|Internet passe par des objets bien réels.
g-habiter|Que trouve-t-on dans un écoquartier ?|des pistes cyclables ; des bâtiments économes en énergie|une autoroute au milieu ; des décharges à ciel ouvert ; des usines à charbon|On y économise l’eau et l’énergie.
s-matiere|Quels changements d’état partent du liquide ?|la solidification ; la vaporisation|la fusion ; la condensation ; la respiration|Liquide vers solide, et liquide vers gaz.
s-melanges|Quels mélanges sont homogènes ?|l’eau et le sel dissous ; l’eau et le sirop|l’eau et l’huile ; l’eau et le sable ; l’eau et des cailloux|On ne distingue plus les constituants.
s-mouvement|Qu’est-ce qui a une trajectoire circulaire ?|une nacelle de grande roue ; le bout d’une aiguille d’horloge|une pomme qui tombe ; un ascenseur ; un tiroir qui s’ouvre|La ligne suivie est un cercle.
s-energie|Quelles sources d’énergie sont renouvelables ?|le vent ; le soleil|le pétrole ; le charbon ; le gaz|Elles ne s’épuisent pas à notre échelle.
s-lumiere|Quels objets sont opaques ?|un livre ; une planche en bois|une vitre propre ; l’air ; du papier calque|La lumière ne les traverse pas.
s-electricite|Quels matériaux conduisent le courant ?|le cuivre ; le fer|le plastique ; le bois sec ; le verre|Les métaux sont des conducteurs.
s-signal|Quels signaux sont lumineux ?|un feu rouge ; un phare|une sonnerie ; un sifflet ; une alarme sonore|On les voit, on ne les entend pas.
s-classer|Quels animaux sont des mammifères ?|la chauve-souris ; le dauphin|le pigeon ; la truite ; la grenouille|Leurs petits boivent du lait.
s-digestion|Quels organes sont traversés par les aliments ?|l’estomac ; l’intestin grêle ; l’œsophage|le cœur ; les poumons|Le cœur et les poumons ne font pas partie du trajet des aliments.
s-aliments|Quels aliments sont faits avec des micro-organismes ?|le yaourt ; le pain|le jus d’orange pressé ; la carotte crue ; l’œuf dur|Des bactéries pour le yaourt, de la levure pour le pain.
s-cycle|De quoi une graine a-t-elle besoin pour germer ?|d’eau ; d’une température qui convient|de feuilles ; de fleurs ; d’engrais chimique|Elle a ses propres réserves pour démarrer.
s-objets|Quels éléments servent à freiner un vélo ?|les patins ; les disques|la selle ; le panier ; la sonnette|Ce sont des solutions techniques de la fonction « freiner ».
s-robots|Quels éléments d’un robot sont des actionneurs ?|un moteur ; un haut-parleur|un capteur de lumière ; un détecteur d’obstacle ; un thermomètre|Un actionneur agit, un capteur détecte.
s-espace|Quelles planètes sont plus proches du Soleil que la Terre ?|Mercure ; Vénus|Mars ; Jupiter ; Neptune|Ordre : Mercure, Vénus, Terre, Mars…
s-meteo|Quels instruments mesurent quelque chose sur le vent ?|l’anémomètre ; la girouette|le thermomètre ; le pluviomètre ; la balance|La vitesse, et la direction.
s-volcans|Que rejette un volcan ?|de la lave ; des cendres|du pétrole ; du sable de plage ; du bois|La lave est du magma arrivé en surface.
s-ecosysteme|Quels êtres vivants sont des décomposeurs ?|les vers de terre ; les champignons|les renards ; les aigles ; les lapins|Ils transforment les restes en sels minéraux.
s-environnement|Quels gestes protègent l’environnement ?|réutiliser un sac ; fermer le robinet|jeter ses piles dans la nature ; laisser la lumière allumée ; gaspiller la nourriture|Économiser, réutiliser, trier.
e-citoyen|Quels sont des symboles de la République ?|Marianne ; La Marseillaise ; le drapeau tricolore|la tour de Pise ; le soleil de Louis XIV|On les voit ou on les entend lors des cérémonies.
e-libertes|Qu’est-ce que la liberté d’expression ne permet pas ?|insulter quelqu’un ; tenir des propos racistes|donner son avis ; critiquer un film ; écrire un article|Elle a des limites fixées par la loi.
e-respect|Que faire si un camarade est harcelé ?|en parler à un adulte ; appeler le 3018|ne rien dire ; filmer et partager ; se moquer aussi|Le 3018 est gratuit.
e-laicite|Que garantit la laïcité ?|la liberté de croire ; la liberté de ne pas croire|une religion pour tous ; l’interdiction de croire ; une religion choisie par l’État|L’État est neutre.
a-moi|Quelles phrases parlent de l’âge ?|I am ten. ; I’m eleven years old.|I have got a cat. ; I live in Paris. ; I like apples.|En anglais, on dit son âge avec « to be ».
a-questions|Quels mots servent à poser une question ?|where ; when ; why|with ; but|Où, quand, pourquoi.
a-lieu|Quels mots disent où est le chat ?|under ; behind|red ; happy ; ten|Sous, derrière.
a-temps|Quels mots sont des jours ?|Monday ; Friday|March ; winter ; morning|Lundi, vendredi.
a-culture|Que trouve-t-on à Londres ?|Big Ben ; la Tamise|la statue de la Liberté ; l’opéra de Sydney ; le Grand Canyon|New York, Sydney et l’Arizona ne sont pas au Royaume-Uni.`.split('\n').forEach(l => { const [id, t, b, f, ex] = l.split('|'); MULTI[id] = { t, b: b.split(' ; '), f: f.split(' ; '), ex }; });

/* L'intrus : « matière | consigne | trois qui vont ensemble | l'intrus | explication ». « img: » = des dessins. */
const INTRUS = `ma|Quel nombre n’est pas pair ?|12 ; 38 ; 54|27|Un nombre pair finit par 0, 2, 4, 6 ou 8.
ma|Quel nombre n’est pas un multiple de 3 ?|9 ; 15 ; 21|16|3 × 3, 3 × 5, 3 × 7.
ma|Quel nombre n’est pas dans la table de 7 ?|28 ; 42 ; 63|54|54, c’est 6 × 9.
ma|Quelle fraction n’est pas égale à un demi ?|2/4 ; 5/10 ; 3/6|2/3|La moitié du dénominateur : 2 sur 4, 5 sur 10, 3 sur 6.
ma|Quel nombre n’est pas égal aux autres ?|0,5 ; 5/10 ; 0,50|0,05|0,05, c’est cinq centièmes.
ma|Quelle figure n’est pas un quadrilatère ?|carré ; losange ; rectangle|hexagone|Un hexagone a six côtés.
ma|Quel solide n’a pas de surface courbe ?|boule ; cône ; cylindre|cube|Le cube est un polyèdre.
ma|Quelle unité ne mesure pas une longueur ?|mètre ; kilomètre ; centimètre|litre|Le litre mesure un volume.
ma|Quel calcul ne donne pas 36 ?|6 × 6 ; 4 × 9 ; 72 ÷ 2|5 × 7|5 × 7 = 35.
fr|Quel mot n’est pas un verbe ?|courir ; finir ; prendre|jardin|« Jardin » est un nom.
fr|Quel mot n’est pas un adjectif ?|rouge ; petit ; joyeux|vite|« Vite » est un adverbe, il est invariable.
fr|Quel mot n’est pas une préposition ?|dans ; sur ; avec|mais|« Mais » est une conjonction de coordination.
fr|Quel verbe n’est pas au futur ?|je mangerai ; tu iras ; nous verrons|il mangeait|« Il mangeait » est à l’imparfait.
fr|Quel verbe n’est pas à l’imparfait ?|je jouais ; nous allions ; ils étaient|tu joueras|« Tu joueras » est au futur.
fr|Quel verbe n’est pas au passé simple ?|il prit ; elle fit ; ils chantèrent|il prend|« Il prend » est au présent.
fr|Quel mot n’est pas un synonyme de « content » ?|joyeux ; heureux ; ravi|furieux|« Furieux » veut dire très en colère.
fr|Quel mot n’est pas de la même famille ?|terrain ; terrasse ; enterrer|terrible|« Terrible » vient d’un mot qui veut dire effrayer.
fr|Quel mot n’a pas de préfixe ?|refaire ; impossible ; démonter|maison|re-, im- et dé- sont des préfixes.
hi|Quel roi n’a pas régné après 1815 ?|Louis XVIII ; Charles X ; Louis-Philippe|Louis XIV|Louis XIV est mort en 1715.
hi|Quelle date ne parle pas d’une guerre mondiale ?|1914 ; 1918 ; 1945|1882|1882 : l’école devient obligatoire.
hi|Quel mot ne va pas avec la Première Guerre mondiale ?|tranchée ; poilu ; Verdun|Versailles de Louis XIV|Le roi Louis XIV a vécu plus de 200 ans avant.
hi|Quel mot ne va pas avec l’âge industriel ?|usine ; machine à vapeur ; charbon|ordinateur|L’ordinateur arrive au XXᵉ siècle.
hi|Qui n’a pas vécu au temps de Louis XIV ?|Mazarin ; Anne d’Autriche ; Le Vau|Jules Ferry|Jules Ferry a vécu au XIXᵉ siècle.
ge|Quelle ville n’est pas en France ?|Lyon ; Lille ; Bordeaux|Londres|Londres est la capitale du Royaume-Uni.
ge|Quelle ville n’est pas au bord de la mer ?|Marseille ; Nice ; Brest|Lyon|Lyon est au bord du Rhône et de la Saône.
ge|Quel transport ne roule pas sur des rails ?|tramway ; TGV ; métro|autocar|L’autocar roule sur la route.
ge|Quel lieu n’est pas fait pour les transports ?|gare ; aéroport ; port|musée|Les trois autres sont des points de départ et d’arrivée.
ge|Quel déplacement n’est pas « doux » ?|à pied ; à vélo ; en trottinette sans moteur|en avion|L’avion brûle beaucoup de carburant.
sc|Quel animal n’est pas un insecte ?|abeille ; fourmi ; papillon|araignée|L’araignée a 8 pattes, un insecte en a 6.
sc|Quel animal n’est pas un oiseau ?|aigle ; pingouin ; poule|chauve-souris|La chauve-souris a des poils : c’est un mammifère.
sc|Quel astre n’est pas une planète ?|Mars ; Vénus ; Saturne|Lune|La Lune est un satellite de la Terre.
sc|Quelle énergie n’est pas renouvelable ?|vent ; soleil ; eau|pétrole|Le pétrole met des millions d’années à se former.
sc|Quel matériau ne conduit pas le courant ?|fer ; cuivre ; aluminium|plastique|Le plastique est un isolant.
sc|Quel organe ne digère pas les aliments ?|estomac ; intestin grêle ; bouche|poumon|Les poumons servent à respirer.
sc|Quel instrument ne sert pas à la météo ?|girouette ; pluviomètre ; anémomètre|microscope|Le microscope montre des choses minuscules.
sc|Quelle matière n’est pas liquide à 20 °C ?|eau ; huile ; lait|sucre|Le sucre est un solide, même en poudre.
em|Quel mot n’est pas dans la devise de la République ?|Liberté ; Égalité ; Fraternité|Autorité|Liberté, Égalité, Fraternité.
em|Qu’est-ce qui n’est pas un symbole de la République ?|Marianne ; La Marseillaise ; le 14 juillet|le père Noël|Les trois autres représentent la France.
em|Quel comportement n’est pas respectueux ?|écouter ; partager ; aider|se moquer|Se moquer peut blesser.
an|Quel mot n’est pas une couleur ?|red ; blue ; green|dog|« Dog » veut dire chien.
an|Quel mot n’est pas un animal ?|cat ; horse ; bird|table|« Table » est un meuble.
an|Quel mot n’est pas un jour ?|Monday ; Sunday ; Thursday|May|« May » est le mois de mai.
an|Quel mot ne sert pas à dire où ?|under ; behind ; between|happy|« Happy » veut dire heureux.
an|Quel pays n’a pas l’anglais comme langue principale ?|Australia ; Ireland ; the United States|Spain|En Espagne, on parle surtout espagnol.
sc|Quel dessin ne fait pas partie du cycle du papillon ?|img:v-oeuf ; img:v-chenille ; img:v-chrysalide|img:v-tetard|Le têtard deviendra une grenouille.
sc|Quel dessin ne fait pas partie du cycle de la grenouille ?|img:v-ponte ; img:v-tetard ; img:v-pattes|img:v-poisson|Un poisson reste un poisson toute sa vie.
sc|Quel dessin ne montre pas une plante ?|img:v-plantule ; img:v-fleur ; img:v-fruit|img:v-chrysalide|La chrysalide deviendra un papillon.
sc|Quel animal n’a pas de squelette à l’intérieur ?|img:oiseau ; img:chauve ; img:v-grenouille|img:araignee|L’araignée est un arachnide.
sc|Quel dessin ne montre pas une source de lumière ?|img:phare ; img:frontale ; img:feu|img:pleine|La Lune renvoie la lumière du Soleil.
sc|Quelle énergie ne vient pas d’une source renouvelable ?|img:eolienne ; img:barrage ; img:geothermie|img:v-mine|On extrait du charbon de la mine.
ge|Quel dessin ne montre pas un moyen de transport ?|img:bus ; img:velo ; img:v-camion|img:v-usine|Une usine fabrique des objets.`.split('\n').map(l => { const [m, t, b, x, ex] = l.split('|'); return { m, t, b: b.split(' ; '), x, ex }; });
