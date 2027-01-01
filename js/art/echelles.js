/* Escape game « De l’atome aux étoiles » : crédits des images (img/echelles) et des sons (sons/echelles), affichés sur #/credits.
   Le hibou, le microscope, les flacons, la Lune, le satellite, le bois et La Nuit étoilée viennent d’autres univers du site. Le thème musical et les bruitages sont composés par l’outil sons-echelles.py. */
(function (MJ) {
  MJ.ART = MJ.ART || {};
  const L = 'CC0 1.0 (domaine public)', cli = (fichier, titre, auteur, n, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: 'https://openclipart.org/detail/' + n, licence: L, usage });
  const mus = (titre, auteur, usage) => ({ titre, auteur, site: 'banque de sons MuseScore General, de S. Christian Collins', url: 'https://packages.debian.org/sid/musescore-general-soundfont', licence: 'Œuvre du domaine public ; banque de sons sous licence MIT', usage });
  MJ.ART.echelles = { nom: 'Escape game « De l’atome aux étoiles » (3e)', credits: [
    { fichier: 'terre.webp', titre: 'Blue Marble', auteur: 'NASA', site: 'NASA Visible Earth', url: 'https://visibleearth.nasa.gov/collection/1484/blue-marble', licence: 'Domaine public', usage: 'La Terre, assemblée sur un globe pour le jeu' },
    cli('fourmi.png', 'ant', 'Crash', 66769, 'Fourmis de la mousse'),
    cli('sauterelle.png', 'Cricket', 'Dux_Phoenix', 189609, 'Grillon violoniste'),
    cli('violon.png', 'Violin', 'j4p4n', 8241, 'Violon du grillon'),
    cli('amanite.png', 'Red Fantasy Mushroom', 'j4p4n', 317116, 'Champignon de la mousse'),
    cli('coccinelle.png', 'Ladybug', 'jilagan', 5971, 'Coccinelle de la mousse'),
    cli('fougere.png', 'fern', 'molumen', 91, 'Fougères de la mousse'),
    cli('mitochondrie.png', 'Mitochondria', 'Scout', 203796, 'Mitochondries de la cellule'),
    cli('euro.png', 'One euro coin', 'Basurero', 302464, 'Pièce de la paillasse'),
    cli('puce.png', 'Very Detailed Vintage Flea Line Art', 'GDJ', 337350, 'Fiche de Robert Hooke'),
    cli('webb.png', 'James Webb Space Telescope', 'j4p4n', 334985, 'Télescope en orbite'),
    cli('iss.png', 'International Space Station', 'j4p4n', 353149, 'Station spatiale'),
    cli('saturne.png', 'Saturn', 'J_Alves', 46057, 'Saturne'),
    cli('poste.png', 'radio portable', 'crisg', 183544, 'Poste de radio en orbite'),
    cli('curie.jpg', 'Marie Curie', 'j4p4n', 348173, 'Portrait de Marie Curie'),
    cli('turing.jpg', 'Alan Turing', 'j4p4n', 344413, 'Portrait d’Alan Turing'),
    cli('kepler.jpg', 'johannes kepler', 'cactus_cowboy', 292649, 'Portrait de Johannes Kepler'),
    cli('johnson.jpg', 'Katherine Johnson', 'j4p4n', 273965, 'Portrait de Katherine Johnson'),
    cli('franklin.jpg', 'Femmes de sciences et féministes', 'ysabeau', 340868, 'Portrait de Rosalind Franklin, recadré'),
    cli('archimede.jpg', 'Archimedes’ Lever', 'AdamStanislav', 258357, 'Timbre d’Archimède'),
    cli('haeckel.jpg', 'Acanthophracta', 'Firkin', 229038, 'Planche d’Ernst Haeckel'),
    cli('disque.jpg', 'EarthsGreatestHits', 'philx', 348945, 'Disque d’or de Voyager')
  ], sons: [
    mus('« Ah ! vous dirai-je, maman », K. 265 (vers 1781)', 'Wolfgang Amadeus Mozart', 'Boîte à musique de la paillasse'),
    mus('Le Printemps (1725)', 'Antonio Vivaldi', 'Violon du grillon'),
    mus('Les Planètes, Jupiter (1916)', 'Gustav Holst', 'Poste de radio en orbite'),
    mus('Ainsi parlait Zarathoustra, ouverture (1896)', 'Richard Strauss', 'Retour au laboratoire')
  ] };
})(window.MJ);
