/* Catalogue du cycle 2 : niveaux CE1 et CE2, chapitres et jeux.
   Les titres et les numéros suivent la « Progression de mathématiques CE1-CE2 ».
   Ce fichier s'ajoute au catalogue existant : sur le site mère, il se charge juste après js/data.js.
   Un chapitre devient jouable quand il a un « theme » et une liste « games » (groupe A : application directe, groupe B : mini-jeu). */
(function (MJ) {
  const ch = (num, titre, extra = {}) => ({ num, titre, id: `ch${String(num).padStart(2, '0')}`, ...extra });
  const appli = (n, nom, resume) => ({ id: `partie${n}`, type: 'jg-appli', partie: `p${n}`, groupe: 'A', nom, genre: 'Partie ' + ['I', 'II', 'III'][n - 1], resume });
  const jeu = (type, nom, genre, resume) => ({ id: type.replace(/^(jg|nl|cv|ru)-/, ''), type, groupe: 'B', nom, genre, resume });
  const univers = (theme, univers) => (accroche, titre, pdf, games) => ({ theme, univers, accroche, cours: { titre, url: `https://drive.google.com/file/d/${pdf}/view` }, games });
  const jungle = univers('jungle', 'La jungle des explorateurs'), noel = univers('noel', 'Le marché de Noël et les lutins'), chevaliers = univers('chevaliers', 'Le château fort et les chevaliers'), ruche = univers('abeilles', 'La ruche et les abeilles');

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
      ch(11, 'Les euros et les centimes', noel('Pièces, billets et tirelire : fais tes achats au marché de Noël !', 'Chapitre 11 · Les euros et les centimes', '1jn76L0vilfvA7HdzrCsIRwpKnyyXhklr', [
        appli(1, 'Pièces et billets', 'Compte les euros d’une bourse.'),
        appli(2, '1 euro, 100 centimes', 'Échange des euros et des centimes.'),
        appli(3, 'Compter, comparer', 'Qui a le plus d’argent ?'),
        jeu('nl-tirelire', 'La tirelire de Nino', 'Compter', 'Compte les billets et les pièces.'),
        jeu('nl-comptoir', 'Au comptoir du marché', 'Payer', 'Donne juste le bon prix.'),
        jeu('nl-euro', 'Un euro tout rond', 'Compléter', 'Trouve les pièces qui manquent pour faire 1 €.'),
        jeu('nl-bourses', 'La bourse la plus riche', 'Comparer', 'Zoé ou Malo : qui a le plus d’argent ?')])),
      ch(12, 'La soustraction en colonnes', chevaliers('Baisse le pont-levis, allume les torches et corrige le dragon Filou !', 'Chapitre 12 · La soustraction en colonnes', '1nBKKl9uysbg0kSk9mMbhKuuaaU0YwwjU', [
        appli(1, 'Sans retenue', 'Aligne les chiffres, puis calcule.'),
        appli(2, 'La retenue', 'Un petit 1 en haut, un +1 en bas.'),
        appli(3, 'Vérifier', 'Contrôle le résultat avec une addition.'),
        jeu('cv-pont', 'Le pont-levis', 'Calculer', 'Une soustraction juste, et le pont descend !'),
        jeu('cv-torches', 'Les torches du couloir', 'Observer', 'Allume une torche là où il faut une retenue.'),
        jeu('cv-verifie', 'Filou a-t-il raison ?', 'Vérifier', 'Vérifie les calculs du dragon.'),
        jeu('cv-brule', 'Le parchemin brûlé', 'Énigme', 'Retrouve les chiffres brûlés.')])),
      ch(13, 'Ajouter et soustraire de tête', chevaliers('Des calculs rapides comme des flèches, sans rien poser !', 'Chapitre 13 · Ajouter et soustraire de tête', '1DcvltYVxaPweQ5mRNXrAym4xcmtx6Gw2', [
        appli(1, 'Dizaines, centaines', '234 + 60, 765 − 200…'),
        appli(2, 'Ajouter 9, retirer 9', 'Ajoute 10, puis retire 1.'),
        appli(3, 'Passer par la dizaine', '52 − 7, c’est 52 − 2 − 5.'),
        jeu('cv-escalier', 'Les marches du donjon', 'Étape par étape', 'Saute de 10, puis recule de 1.'),
        jeu('cv-arc', 'Le tir à l’arc', 'Viser', 'Touche la cible du bon résultat.'),
        jeu('cv-chemin', 'Le chemin du trésor', 'Enchaîner', 'Huit calculs pour atteindre le diamant.'),
        jeu('cv-pommes', 'Filou le gourmand', 'Passer par la dizaine', 'Combien de pommes reste-t-il ?')])),
      ch(14, 'Points, segments et angles droits', chevaliers('Prends ta règle et ton équerre : le château a besoin de bâtisseurs !', 'Chapitre 14 · Points, segments et angles droits', '1GVrPjF7eSWqoH_YzKeaAm1PpFYleV2Mw', [
        appli(1, 'Points et segments', 'Point, droite, segment, points alignés.'),
        appli(2, 'Le milieu', 'Deux longueurs égales.'),
        appli(3, 'Les angles', 'Aigu, droit ou obtus ?'),
        jeu('cv-alignes', 'Les boucliers alignés', 'Aligner', 'Trouve le bouclier sur la même droite.'),
        jeu('cv-milieu', 'Le milieu de la corde', 'Placer', 'Accroche le drapeau au milieu.'),
        jeu('cv-equerre', 'L’équerre du bâtisseur', 'Vérifier', 'Pose l’équerre et nomme l’angle.'),
        jeu('cv-tracer', 'Les plans du château', 'Tracer', 'Trace des segments et des droites.')])),
      ch(15, 'Fractions : prendre plusieurs parts', chevaliers('Tartes, bannières et blasons : trois quarts, deux tiers, cinq huitièmes !', 'Chapitre 15 · Fractions : prendre plusieurs parts', '1e4i_ICiWpUhSSMt8Zv2sHdi9dnlrNkmR', [
        appli(1, 'Haut et bas', 'Numérateur et dénominateur.'),
        appli(2, 'Plusieurs fois la part', 'Trois huitièmes, c’est 3 fois un huitième.'),
        appli(3, 'La fraction 1', 'Quand on prend toutes les parts.'),
        jeu('cv-tarte', 'Les tartes du banquet', 'Servir', 'Sers la bonne fraction de tarte.'),
        jeu('cv-banniere', 'La bannière de Zoé', 'Construire', 'Couds plusieurs fois le même morceau.'),
        jeu('cv-blasons', 'Les blasons jumeaux', 'Associer', 'Retrouve la même fraction.'),
        jeu('cv-entier', 'La galette entière', 'Compléter', 'Est-ce que la fraction vaut 1 ?')])),
      ch(16, 'Les longueurs', chevaliers('Une règle, une corde et un dragon distrait : mesure tout le château !', 'Chapitre 16 · Les longueurs', '1vcrfMhKIPSOkkksMWGiDbp7wNCbesvpD', [
        appli(1, 'Mesurer', 'Pose le 0 de la règle au bon endroit.'),
        appli(2, 'm, cm et km', '1 m, c’est 100 cm.'),
        appli(3, 'Estimer', 'Quelle longueur est possible ?'),
        jeu('cv-regle', 'La règle du bâtisseur', 'Mesurer', 'Fais glisser la règle, puis lis la longueur.'),
        jeu('cv-corde', 'La corde du pont', 'Couper', 'Coupe la corde à la bonne longueur.'),
        jeu('cv-unites', 'Les étiquettes de Filou', 'Estimer', 'Centimètres, mètres ou kilomètres ?'),
        jeu('cv-parchemins', 'Les parchemins jumeaux', 'Associer', 'Trouve deux longueurs égales.')])),
      ch(17, 'Les prix à virgule', chevaliers('Jour de marché au château : 2,05 € ou 2,50 € ? Ouvre l’œil !', 'Chapitre 17 · Les prix à virgule', '1SibAhGGF9oiTllDc2t5SDxz3W5_ZgT_q', [
        appli(1, 'Lire, écrire', 'Les euros avant la virgule, les centimes après.'),
        appli(2, 'Comparer', 'D’abord les euros, puis les centimes.'),
        appli(3, 'La monnaie', 'Pars du prix et avance.'),
        jeu('cv-virgule', 'Les étiquettes du marché', 'Écrire', 'Écris le prix avec une virgule.'),
        jeu('cv-etal', 'L’étal bien rangé', 'Ranger', 'Du moins cher au plus cher.'),
        jeu('cv-monnaie', 'La monnaie du marchand', 'Rendre', 'Rends les bonnes pièces au client.'),
        jeu('cv-coffre', 'Le coffre de Filou', 'Énigme', 'Trois pièces, 3,20 € : lesquelles ?')])),
      ch(18, 'Les tables de multiplication', ruche('Lili l’abeille compte ses alvéoles : apprends tes tables avec elle !', 'Chapitre 18 · Les tables de multiplication', '1imN_eV8LOK9KdO-mu-Ro5weubi0_1Ecm', [
        appli(1, 'Tables de 3, 4, 6', 'Double du double et autres astuces.'),
        appli(2, 'Tables de 7, 8, 9', 'Six résultats nouveaux à apprendre.'),
        appli(3, 'Nombre caché, 25', 'Complète l’égalité, compte de 25 en 25.'),
        jeu('ab-fleurs', 'Lili et les fleurs', 'Par cœur', 'Touche la fleur du bon résultat.'),
        jeu('ab-rayon', 'Le rayon de miel', 'Compléter', 'Remplis la table de Pythagore.'),
        jeu('ab-etageres', 'Les étagères de miel', 'Nombre caché', 'Combien d’étagères faut-il ?'),
        jeu('ab-mystere', 'Le nombre mystère', 'Énigme', 'Il est dans deux tables à la fois !')])),
      ch(19, 'Comparer et additionner des fractions', ruche('Tartines, pots de miel et gâteaux : qui a la plus grosse part ?', 'Chapitre 19 · Comparer et additionner des fractions', '1UtKx0sV_WiaNTE1QFhKPn5kacADgcpo4', [
        appli(1, 'Même dénominateur', 'Les parts ont la même taille.'),
        appli(2, 'Numérateur 1', 'Un tiers ou un sixième ?'),
        appli(3, 'Calculer', 'Ajoute, retire, complète à 1.'),
        jeu('ab-tartines', 'Les tartines de miel', 'Comparer', 'Zoé ou Malo : qui mange le plus ?'),
        jeu('ab-pots', 'Les pots bien rangés', 'Ranger', 'De la plus petite fraction à la plus grande.'),
        jeu('ab-miel', 'Le pot de Lili', 'Calculer', 'Remplis le pot, attention à l’ours !'),
        jeu('ab-gateaux', 'Les gâteaux entiers', 'Associer', 'Trouve deux morceaux qui font 1.')])),
      ch(20, 'Les figures planes et le cercle', ruche('Règle, équerre et compas : dessine le jardin des abeilles !', 'Chapitre 20 · Les figures planes et le cercle', '1rA9C3vS_DTONW4SqDNYXQLkfbMnE-_lJ', [
        appli(1, 'Les figures', 'Carré, rectangle, triangle, triangle rectangle.'),
        appli(2, 'Vérifier, tracer', 'Est-ce vraiment un rectangle ?'),
        appli(3, 'Le cercle', 'Centre, cercle et disque.'),
        jeu('ab-jardin', 'Le jardin des figures', 'Reconnaître', 'Touche toutes les figures demandées.'),
        jeu('ab-parterres', 'Les parterres de fleurs', 'Tracer', 'Plante le dernier piquet.'),
        jeu('ab-danse', 'La danse de Lili', 'Compas', 'Trace le cercle qui passe par le bon point.'),
        jeu('ab-portrait', 'Qui suis-je ?', 'Énigme', 'Trouve la figure qui se cache.')])),
      ch(21, 'L’heure et les durées'), ch(22, 'Problèmes : comparer, puis enchaîner deux étapes'),
      ch(23, 'Multiplier de tête'), ch(24, 'Problèmes : multiplier et partager'), ch(25, 'Les masses'), ch(26, 'Les solides'), ch(27, 'Rangs et suites'), ch(28, 'Tableaux et diagrammes en barres')
    ]
  };
  const ce2 = { id: 'ce2', nom: 'CE2', ecole: 'primaire', couleur: 'linear-gradient(135deg,#e08a3c,#b5482a)', ouvert: false, chapitres: [] };

  MJ.DATA = MJ.DATA || { niveaux: [] };
  MJ.DATA.niveaux.unshift(ce1, ce2);
  MJ.DATA.niveau = MJ.DATA.niveau || (id => MJ.DATA.niveaux.find(n => n.id === id));
  MJ.DATA.chapitre = MJ.DATA.chapitre || ((nid, cid) => (MJ.DATA.niveau(nid) || { chapitres: [] }).chapitres.find(c => c.id === cid));
})(window.MJ);
