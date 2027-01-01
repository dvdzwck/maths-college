/* Escape game « La Nuit des tableaux gris » : crédits des images (img/tableaux) et des sons (sons/tableaux), affichés sur #/credits.
   Les tableaux sont de vraies œuvres du Metropolitan Museum of Art (libre accès, CC0), recadrées en 16:9 par l’outil tableaux-images.py.
   La grenouille vient de l’univers etang et le parquet de l’univers express. Les bruitages et les musiques de fond sont fabriqués par l’outil sons-tableaux.py. */
(function (MJ) {
  MJ.ART = MJ.ART || {};
  const L = 'CC0 1.0 (domaine public)', met = (fichier, titre, auteur, n, usage = 'Tableau du jeu') => ({ fichier, titre, auteur, site: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/art/collection/search/' + n, licence: L, usage });
  const cli = (fichier, titre, auteur, n, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: 'https://openclipart.org/detail/' + n, licence: L, usage });
  const mus = (titre, auteur, usage) => ({ titre, auteur, site: 'banque de sons FluidR3 GM, de Frank Wen', url: 'https://packages.debian.org/sid/fluid-soundfont-gm', licence: 'Œuvre du domaine public ; banque de sons sous licence MIT', usage });
  MJ.ART.tableaux = { nom: 'Escape game « La Nuit des tableaux gris » (6e)', credits: [
    met('vague.jpg', 'Sous la vague au large de Kanagawa (vers 1831)', 'Katsushika Hokusai', 45434),
    met('ble.jpg', 'Champ de blé avec cyprès (1889)', 'Vincent van Gogh', 436535),
    met('nympheas.jpg', 'Pont sur un étang de nénuphars (1899)', 'Claude Monet', 437127),
    met('aiguiere.jpg', 'La Jeune Femme à l’aiguière (vers 1662)', 'Johannes Vermeer', 437881, 'Tableau du jeu, prolongé sur les côtés'),
    met('cartes.jpg', 'Les Joueurs de cartes (1890-1892)', 'Paul Cézanne', 435868),
    met('danse.jpg', 'La Classe de danse (vers 1870)', 'Edgar Degas', 436141),
    met('lion.jpg', 'Le Repas du lion (vers 1907)', 'Henri Rousseau', 438822, 'Tableau du jeu, la proie du lion est cachée par de l’herbe'),
    met('jatte.jpg', 'Étude pour « Un dimanche à la Grande Jatte » (1884)', 'Georges Seurat', 437658, 'Grande toile du musée'),
    met('lavoisier.jpg', 'Antoine Laurent Lavoisier et sa femme (1788)', 'Jacques-Louis David', 436106, 'Salle du musée'),
    met('melencolia.jpg', 'Melencolia I (1514)', 'Albrecht Dürer', 336228, 'Salle du musée'),
    met('piano.jpg', 'Jeunes filles au piano (1892)', 'Auguste Renoir', 459112, 'Salle du musée'),
    met('chanteur.jpg', 'Le Chanteur espagnol (1860)', 'Édouard Manet', 436944, 'Salle du musée'),
    cli('camaieu.png', 'Chameleon 2', 'Firkin', 302844, 'Camaïeu, le caméléon'), cli('grisaille.png', 'Cartoon Raccoon', 'GDJ', 267840, 'Grisaille, le raton laveur'),
    cli('tube-bleu.png', 'Paint tube', 'Firkin', 282273, 'Tubes de peinture, recolorés'), cli('seau.png', 'wooden bucket', 'hatalar205', 170806, 'Seau de Grisaille')
  ], sons: [
    mus('Sakura, Sakura', 'chanson traditionnelle japonaise', 'Musique de la Grande Vague'), mus('Greensleeves', 'chanson traditionnelle anglaise', 'Musique de la Femme à l’aiguière'), mus('Orphée aux Enfers, galop (1858)', 'Jacques Offenbach', 'Duel de peinture'),
    mus('Le Beau Danube bleu (1866)', 'Johann Strauss fils', 'Violoniste de la Classe de danse'), mus('La Lettre à Élise (1810)', 'Ludwig van Beethoven', 'Jeunes filles au piano'), mus('La Folia', 'danse ancienne, auteur inconnu', 'Le Chanteur espagnol'), mus('Tableaux d’une exposition, Promenade (1874)', 'Modeste Moussorgski', 'Cadre de la grande toile')
  ] };
})(window.MJ);
