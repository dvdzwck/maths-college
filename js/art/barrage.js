/* Escape game « La Nuit des trois vagues » : crédits des images (img/barrage) et des sons (sons/barrage), affichés sur #/credits.
   La loutre, la marmotte, les maisons, la grande vague et les matières viennent des univers zoo, montagne, chantier, express, velo, ferme, corail, tableaux et cavale.
   Musiques, pluie, tonnerre, eau et machines : composés pour le jeu (voir l’outil sons-barrage.py du projet). */
(function (MJ) {
  MJ.ART = MJ.ART || {};
  const o = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: 'https://openclipart.org/detail/' + id, licence: 'CC0 1.0 (domaine public)', usage });
  const m = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Metropolitan Museum of Art, Open Access', url: 'https://www.metmuseum.org/art/collection/search/' + id, licence: 'CC0 1.0 (domaine public)', usage });
  const fluid = { site: 'banque de sons FluidR3 GM, de Frank Wen', url: 'https://packages.debian.org/sid/fluid-soundfont-gm', licence: 'musique : domaine public ; banque de sons : licence MIT' };
  MJ.ART.barrage = { nom: 'Escape game « La Nuit des trois vagues » (3e)', credits: [
    o('castor.png', 'Cartoon beaver', 'Walnutty', 17814, 'Bièvre, chef du barrage'),
    o('bouquetin.png', 'Ibex', 'AreYouPrepared', 355408, 'Gaspard, le mécanicien'),
    o('car.png', 'Bus LiAZ-677 by Rones', 'rones', 331441, 'Le bus de l’école'),
    o('bouee.png', 'Lifesaver', 'barretr', 3332, 'Bouée'),
    o('sirene.png', 'Fire alarm siren by Rones', 'rones', 334608, 'Sirène du barrage'),
    o('talkie.png', 'walkie talkie', 'msevilla00', 217147, 'Talkie-walkie'),
    o('pylone.png', 'Pylon', 'davidoclubb', 305285, 'Pylône électrique'),
    o('fusible.png', 'Fuse 5 mm x 20 mm Electric', 'palomaironique', 46987, 'Fusible'),
    o('groupe.png', 'Portable Generator', 'algotruneman', 335427, 'Groupe électrogène'),
    o('telephone.png', 'Telephone set Bs-23', 'rones', 168787, 'Téléphone'),
    o('cle.png', 'Pipe wrench', 'Machovka', 2507, 'Clé de mécanicien'),
    o('harmonica.png', 'harmonica', 'ycteo', 170517, 'Harmonica de Gaspard'),
    o('roue.jpg', 'Water wheel', 'Firkin', 274921, 'Roue à augets'),
    o('levier.jpg', 'Archimedes’ Lever', 'AdamStanislav', 258357, 'Le levier d’Archimède'),
    m('pascal.jpg', 'Portrait of Blaise Pascal, 1802', 'Augustin de Saint-Aubin, d’après Augustin Pajou', 423143, 'Portrait de Blaise Pascal'),
    m('gard.jpg', 'Pont du Gard, vers 1861', 'Édouard Baldus', 287339, 'Le pont du Gard'),
    m('avignon.jpg', 'The Floods of 1856, Avignon', 'Édouard Baldus', 271912, 'Les inondations de 1856')
  ], sons: [
    { titre: '« La Moldau », 1874 (début, arrangement)', auteur: 'Bedřich Smetana', ...fluid, usage: 'Accordéon de Bièvre' },
    { titre: '« Hymne à la joie », 1824 (thème, arrangement)', auteur: 'Ludwig van Beethoven', ...fluid, usage: 'Harmonica de Gaspard' },
    { titre: 'Carillon de Westminster, 1793', auteur: 'attribué à William Crotch', ...fluid, usage: 'Cloches de l’église' },
    { titre: 'Musiques de fond et bruitages', auteur: 'Composés et fabriqués pour le jeu', ...fluid, licence: 'banque de sons : licence MIT', usage: 'Orage, eau, machines, vagues, clics et réponses' }
  ] };
})(window.MJ);
