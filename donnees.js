/* Listes d'exemple. Anglais : m mot, tr traduction, df définition en français, sans la traduction, de la même en anglais, ex phrase. Dictée : m mot, ph phrase. */
const EXEMPLES = [
  /* Mots, traductions et mots de la même famille : photos du classeur. Définitions et exemples : proposés par Claude. */
  { id: 'base-en', k: 'en', t: 'Fiches du classeur', ex: 'Définitions proposées par Claude, à relire. ', mots: [
    { m: 'ring', tr: 'anneau (bague)', df: 'Petit cercle en métal que l’on porte au doigt.', de: 'A small circle you wear on your finger.', ex: 'She has a gold ring.', bo: 'earring', bt: 'boucle d’oreille' },
    { m: 'light', tr: 'lumière', df: 'Elle permet de voir dans le noir.', de: 'It helps you see in the dark.', ex: 'Turn on the light, please.', bo: 'spotlight', bt: 'projecteur', aj: ['bt'] },
    { m: 'store', tr: 'magasin', df: 'Lieu où l’on achète des choses.', de: 'A place where you buy things.', ex: 'The store is open today.', bo: 'bookstore', bt: 'librairie' },
    { m: 'bird', tr: 'oiseau', df: 'Animal qui a des plumes et des ailes.', de: 'An animal with wings and feathers.', ex: 'The bird is in the tree.', bo: 'blackbird', bt: 'merle' },
    { m: 'to rock', tr: 'bercer', df: 'Balancer doucement un bébé pour l’endormir.', de: 'To move a baby gently from side to side.', ex: 'I rock the baby to sleep.', bo: 'rocking chair', bt: 'chaise pour bercer' },
    { m: 'to paint', tr: 'peindre', df: 'Faire une image avec des couleurs et un pinceau.', de: 'To make a picture with colours and a brush.', ex: 'I like to paint animals.', bo: 'painter', bt: 'peintre' },
    { m: 'flower', tr: 'fleur', df: 'Partie colorée d’une plante, souvent parfumée.', de: 'The colourful part of a plant.', ex: 'This flower is yellow.', bo: 'flower power', bt: 'le pouvoir des fleurs' },
    { m: 'beetle', tr: 'scarabée', df: 'Insecte au dos dur et brillant.', de: 'An insect with a hard back.', ex: 'A green beetle is on the leaf.', bo: 'new beetle', bt: 'la voiture Coccinelle' },
    { m: 'to rise', tr: 's’élever (monter)', df: 'Aller vers le haut.', de: 'To go up.', ex: 'I see the sun rise.', bo: 'sunrise', bt: 'lever du soleil', aj: ['tr'] },
    { m: 'pool', tr: 'bassin', df: 'Endroit rempli d’eau où l’on peut nager.', de: 'A place full of water where you can swim.', ex: 'The pool is big.', bo: 'swimming pool', bt: 'piscine' } ] },
  { id: 'ex-di', k: 'di', t: 'Mots de la semaine', ex: 'Liste d’exemple. ', mots: [
    { m: 'longtemps', ph: 'Nous avons marché longtemps dans la forêt.' },
    { m: 'aussitôt', ph: 'Il a répondu aussitôt à ma lettre.' },
    { m: 'bibliothèque', ph: 'Je rends mes livres à la bibliothèque.' },
    { m: 'accueillir', ph: 'La classe va accueillir un nouvel élève.' },
    { m: 'plusieurs', ph: 'Elle a visité plusieurs châteaux.' },
    { m: 'toujours', ph: 'Mon chat dort toujours sur le canapé.' },
    { m: 'développer', ph: 'Le sport aide à développer les muscles.' },
    { m: 'événement', ph: 'La fête du village est un grand événement.' } ] }
];
