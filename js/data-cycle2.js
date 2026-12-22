/* Catalogue du cycle 2 : niveaux CE1 et CE2, chapitres et jeux.
   Les titres et les numéros suivent la « Progression de mathématiques CE1-CE2 ».
   Ce fichier s'ajoute au catalogue existant : sur le site mère, il se charge juste après js/data.js.
   Un chapitre devient jouable quand il a un « theme » et une liste « games » (groupe A : application directe, groupe B : mini-jeu). */
(function (MJ) {
  const ch = (num, titre, extra = {}) => ({ num, titre, id: `ch${String(num).padStart(2, '0')}`, ...extra });
  const appli = (n, nom, resume) => ({ id: `partie${n}`, type: 'jg-appli', partie: `p${n}`, groupe: 'A', nom, genre: 'Partie ' + ['I', 'II', 'III'][n - 1], resume });
  const jeu = (type, nom, genre, resume) => ({ id: type.replace(/^(jg|nl)-/, ''), type, groupe: 'B', nom, genre, resume });
  const univers = (theme, univers) => (accroche, titre, pdf, games) => ({ theme, univers, accroche, cours: { titre, url: `https://drive.google.com/file/d/${pdf}/view` }, games });
  const jungle = univers('jungle', 'La jungle des explorateurs'), noel = univers('noel', 'Le marché de Noël et les lutins');

  const ce1 = {
    id: 'ce1', nom: 'CE1', ecole: 'primaire', couleur: 'linear-gradient(135deg,#2f9e57,#14603f)', ouvert: true,
    periodes: [
      { num: 1, univers: 'La jungle des explorateurs', chapitres: [1, 5] }, { num: 2, univers: 'Le marché de Noël et les lutins', chapitres: [6, 11] }, { num: 3, univers: 'Le château fort et les chevaliers', chapitres: [12, 17] },
      { num: 4, univers: 'La ruche et les abeilles', chapitres: [18, 22] }, { num: 5, univers: 'Le parc des dinosaures', chapitres: [23, 28] }
    ],
    chapitres: [
      ch(1, 'Centaines, dizaines et unités', jungle('Des paquets de 10, des paquets de 100 : en route avec Zoé et Malo !', 'Chapitre 1 · Centaines, dizaines et unités', '1IDgZH9bc0tSiJe3AimXkkFUtElUQMTI6', [
        appli(1, 'Grouper', 'Compte des plaques, des barres et des cubes.'),
        appli(2, 'Échanger', 'Échange 10 unités, puis 10 dizaines.'),
        appli(3, 'Construire', 'Prépare la bonne quantité, compte l’argent.'),
        jeu('jg-bananes', 'La cueillette de bananes', 'Faire des paquets', 'Cueille les bananes et fais des paquets de 10.'),
        jeu('jg-echange', 'La banque de la jungle', 'Échanger', 'Échange 10 cubes contre 1 barre.'),
        jeu('jg-coco', 'La pirogue de coco', 'Construire', 'Charge le bon nombre de noix de coco.'),
        jeu('jg-lianes', 'Le singe sur les lianes', 'Reconnaître', 'Trouve le nombre pour faire avancer le singe.')])),
      ch(2, 'Les tables d’addition', jungle('Des œufs, des mouches et une grenouille : apprends tes tables par cœur !', 'Chapitre 2 · Les tables d’addition', '1DBZkgNDT3vuPDi4lJN-JNfgKxqsep-aH', [
        appli(1, 'Les sommes par cœur', 'Amis de 10, doubles, passage par 10.'),
        appli(2, 'Le nombre manquant', 'Trouve le nombre caché.'),
        jeu('jg-amis', 'Les œufs amis de 10', 'Associer', 'Touche deux œufs qui font 10.'),
        jeu('jg-mouches', 'La grenouille gourmande', 'Par cœur', 'Attrape la mouche qui a le bon résultat.'),
        jeu('jg-bonds', 'Les bonds de la grenouille', 'Nombre manquant', 'De combien doit-elle avancer ?'),
        jeu('jg-pyramide', 'La pyramide du temple', 'Énigme', 'Complète les briques du temple.')])),
      ch(3, 'L’addition en colonnes', jungle('Aligne les pierres, n’oublie pas la retenue et construis un temple !', 'Chapitre 3 · L’addition en colonnes', '1czI3Hot8rDeLq73-NMof6W7CA711ghBt', [
        appli(1, 'Bien aligner', 'Unités sous unités, dizaines sous dizaines.'),
        appli(2, 'La retenue', 'Calcule sans oublier la retenue.'),
        appli(3, 'Trois nombres', 'Additionne trois nombres.'),
        jeu('jg-aligne', 'Les blocs de pierre', 'Aligner', 'Pousse les nombres dans les bonnes colonnes.'),
        jeu('jg-temple', 'Le temple de l’éléphant', 'Calculer', 'Une addition juste, un étage de plus !'),
        jeu('jg-farceur', 'Le singe farceur', 'Trouver l’erreur', 'Le singe a-t-il bien calculé ?'),
        jeu('jg-pluie', 'Les chiffres effacés', 'Énigme', 'Retrouve les chiffres effacés par la pluie.')])),
      ch(4, 'Problèmes : le tout et les parties', jungle('Lis l’histoire, fais le schéma, puis calcule comme un explorateur !', 'Chapitre 4 · Problèmes : le tout et les parties', '1OudZ8ClAgQnNEy7xYF3Wigs4Cggoo8YW', [
        appli(1, 'Le schéma en barre', 'Quel schéma va avec l’histoire ?'),
        appli(2, 'Tout ou partie', 'Cherche le tout ou une partie.'),
        appli(3, 'Ajouter, retirer', 'Trouve la fin ou le début de l’histoire.'),
        jeu('jg-coffre', 'Le coffre magique', 'Observer', 'Des objets entrent et sortent. Combien ?'),
        jeu('jg-dessin', 'L’album de Zoé', 'Reconnaître', 'Trouve le dessin qui raconte l’histoire.'),
        jeu('jg-schema', 'Le schéma en morceaux', 'Construire', 'Place les étiquettes, puis calcule.'),
        jeu('jg-pont', 'Le pont de planches', 'Choisir', 'Addition ou soustraction ? Répare le pont.')])),
      ch(5, 'Se repérer et se déplacer', jungle('Prends ta boussole : lis le plan et trouve la hutte secrète !', 'Chapitre 5 · Se repérer et se déplacer', '1HaCgLp5UsECZal1_vQb0dnlmX-qBkZ3O', [
        appli(1, 'Les mots pour situer', 'Sur, sous, devant, derrière, à gauche…'),
        appli(2, 'Lire un plan', 'Vu d’en haut, qui est à côté de qui ?'),
        appli(3, 'Coder un déplacement', 'Avancer, pivoter à droite ou à gauche.'),
        jeu('jg-camp', 'La photo du campement', 'Situer', 'Place chaque animal au bon endroit.'),
        jeu('jg-plan', 'Le plan au trésor', 'Lire un plan', 'Trouve où le trésor est caché.'),
        jeu('jg-piste', 'Où va Zoé ?', 'Suivre', 'Lis le programme et trouve la case d’arrivée.'),
        jeu('jg-code', 'La hutte secrète', 'Programmer', 'Écris le programme pour rejoindre la hutte.')])),
      ch(6, 'Les nombres jusqu’à 1 000', noel('Le lutin Nino a besoin d’aide : courrier, cartons, petit train et cadenas !', 'Chapitre 6 · Les nombres jusqu’à 1 000', '1WGq31148JhzE0hHUqStsJMMPDcaHv7OO', [
        appli(1, 'Chiffres et lettres', 'Lis et écris les nombres.'),
        appli(2, 'La valeur des chiffres', 'Unités, dizaines, centaines : que vaut ce chiffre ?'),
        appli(3, 'Décomposer', '635 = 600 + 30 + 5.'),
        jeu('nl-lettre', 'La boîte aux lettres', 'Reconnaître', 'Porte chaque lettre dans la bonne boîte.'),
        jeu('nl-cartons', 'Les cartons du lutin', 'Construire', 'Superpose les cartons pour fabriquer un nombre.'),
        jeu('nl-train', 'Le petit train', 'Compléter', 'Écris les nombres effacés sur les wagons.'),
        jeu('nl-cadenas', 'Le cadenas du coffre', 'Énigme', 'Lis la devinette et trouve le code.')])),
      ch(7, 'Comparer, ranger et placer les nombres', noel('Rennes, paquets et traîneau : qui est le plus grand ?', 'Chapitre 7 · Comparer, ranger et placer les nombres', '1Cbp7hgi1eLBCqVaWxSxbLcT2YgeED-Hb', [
        appli(1, 'Comparer', 'Choisis entre <, > et =.'),
        appli(2, 'Ranger, encadrer', 'Du plus petit au plus grand.'),
        appli(3, 'La demi-droite graduée', 'Lis le nombre sous le drapeau.'),
        jeu('nl-balance', 'Le renne gourmand', 'Comparer', 'Il va toujours vers le plus grand tas.'),
        jeu('nl-ranger', 'Les paquets en ordre', 'Ranger', 'Range les paquets sur l’étagère.'),
        jeu('nl-maisons', 'La rue des lampions', 'Encadrer', 'Accroche le lampion entre les bons poteaux.'),
        jeu('nl-traineau', 'Le traîneau sur la ligne', 'Placer', 'Arrête le traîneau sur le bon nombre.')])),
      ch(8, 'Le sens de la multiplication', noel('Des biscuits par rangées et des chaussettes par paires !', 'Chapitre 8 · Le sens de la multiplication', '1YGwejk-DRKme3TINOsNOhka_Dia-wCsv', [
        appli(1, 'Le signe ×', 'De l’addition répétée à la multiplication.'),
        appli(2, 'Changer l’ordre', '8 × 4, c’est pareil que 4 × 8.'),
        appli(3, 'Tables de 2, 5 et 10', 'Apprends trois tables par cœur.'),
        jeu('nl-biscuits', 'La fournée de Nino', 'Construire', 'Prépare la plaque de biscuits demandée.'),
        jeu('nl-guirlandes', 'Les étiquettes jumelles', 'Associer', 'Trouve deux étiquettes qui disent la même chose.'),
        jeu('nl-chaussettes', 'Les chaussettes de Noël', 'Par cœur', 'Touche la chaussette du bon résultat.'),
        jeu('nl-plaque', 'La plaque grignotée', 'Énigme', 'Combien y avait-il de biscuits au début ?')])),
      ch(9, 'Doubles, moitiés, pairs et impairs', noel('Moufles jumelles, partages justes et sentier dans la neige !', 'Chapitre 9 · Doubles, moitiés, pairs et impairs', '1RUBLMG-aIR98UNiUpliLQuS-cOBqs3e9', [
        appli(1, 'Doubles et moitiés', 'Le double de 7, la moitié de 18…'),
        appli(2, 'Pair ou impair', 'Est-ce que tout va par deux ?'),
        appli(3, 'Calculer une moitié', 'Décompose, puis prends les moitiés.'),
        jeu('nl-machine', 'La machine à doubler', 'Calculer', 'Qu’est-ce qui sort de la machine ?'),
        jeu('nl-moufles', 'Les moufles jumelles', 'Associer', 'Trouve un nombre et son double.'),
        jeu('nl-partage', 'Le partage juste', 'Partager', 'Autant de perles pour Zoé que pour Malo.'),
        jeu('nl-sentier', 'Le sentier enneigé', 'Trier', 'Marche seulement sur les nombres pairs.')])),
      ch(10, 'Fractions : partager en parts égales', noel('Un demi, un tiers, un quart : partage les gâteaux de Noël !', 'Chapitre 10 · Fractions : partager en parts égales', '16InqYVzgScDF19YrKBV_CC_CEMrcfnPa', [
        appli(1, 'Moitié, tiers, quart', 'Des parts égales ou pas ?'),
        appli(2, 'Écrire une fraction', 'Un nombre en haut, un nombre en bas.'),
        jeu('nl-gateau', 'La part de gâteau', 'Reconnaître', 'Trouve le gâteau qui montre la fraction.'),
        jeu('nl-ruban', 'Couper le ruban', 'Partager', 'Coupe le ruban en parts égales.'),
        jeu('nl-vitrail', 'Les vitraux', 'Colorier', 'Colorie la fraction demandée.'),
        jeu('nl-etiquette', 'L’étiquette du gâteau', 'Écrire', 'Écris la fraction coloriée.')])),
      ch(11, 'Les euros et les centimes'),
      ch(12, 'La soustraction en colonnes'), ch(13, 'Ajouter et soustraire de tête'), ch(14, 'Points, segments et angles droits'), ch(15, 'Fractions : prendre plusieurs parts'), ch(16, 'Les longueurs'), ch(17, 'Les prix à virgule'),
      ch(18, 'Les tables de multiplication'), ch(19, 'Comparer et additionner des fractions'), ch(20, 'Les figures planes et le cercle'), ch(21, 'L’heure et les durées'), ch(22, 'Problèmes : comparer, puis enchaîner deux étapes'),
      ch(23, 'Multiplier de tête'), ch(24, 'Problèmes : multiplier et partager'), ch(25, 'Les masses'), ch(26, 'Les solides'), ch(27, 'Rangs et suites'), ch(28, 'Tableaux et diagrammes en barres')
    ]
  };
  const ce2 = { id: 'ce2', nom: 'CE2', ecole: 'primaire', couleur: 'linear-gradient(135deg,#e08a3c,#b5482a)', ouvert: false, chapitres: [] };

  MJ.DATA = MJ.DATA || { niveaux: [] };
  MJ.DATA.niveaux.unshift(ce1, ce2);
  MJ.DATA.niveau = MJ.DATA.niveau || (id => MJ.DATA.niveaux.find(n => n.id === id));
  MJ.DATA.chapitre = MJ.DATA.chapitre || ((nid, cid) => (MJ.DATA.niveau(nid) || { chapitres: [] }).chapitres.find(c => c.id === cid));
})(window.MJ);
