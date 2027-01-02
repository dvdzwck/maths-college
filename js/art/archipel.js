/* Escape game « L’Archipel décroché » : crédits des images (img/archipel) et des sons (sons/archipel), affichés sur #/credits.
   Les montgolfières, les cerfs-volants, les matières et quelques objets viennent des univers montgolfieres, corail, express, cerfvolant et epices. */
(function (MJ) {
  MJ.ART = MJ.ART || {};
  const o = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: 'https://openclipart.org/detail/' + id, licence: 'CC0 1.0 (domaine public)', usage });
  const fluid = { site: 'banque de sons FluidR3 GM, de Frank Wen', url: 'https://packages.debian.org/sid/fluid-soundfont-gm' }, dp = 'Œuvre du domaine public ; banque de sons sous licence MIT';
  MJ.ART.archipel = { nom: 'Escape game « L’Archipel décroché » (6e)', credits: [
    o('anemo.png', 'Anemometer 2', 'Firkin', 260467, 'Anémomètre'),
    o('castor.png', 'Cartoon beaver', 'Walnutty', 17814, 'Maître Queue-Plate, le castor'),
    o('chevre.png', 'Cartoon goat', 'Walnutty', 17824, 'Dame Biquette'),
    o('couture.png', 'Sewing machine 05', 'Karolus_BR', 251101, 'Machine à coudre'),
    { fichier: 'ejiri.jpg', titre: 'Ejiri dans la province de Suruga', auteur: 'Katsushika Hokusai', site: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/art/collection/search/55735', licence: 'CC0 1.0 (domaine public)', usage: 'Estampe « Le coup de vent »' },
    o('garcons.png', 'Boys with a Kite', 'j4p4n', 335391, 'Gravure du cerf-volant'),
    o('grenouille.png', 'frog on stool', 'ruthirsty', 189739, 'Rainette'),
    o('ile.png', 'Floating Island Silhouette', 'GDJ', 229197, 'Île volante'),
    o('lyre.png', 'harp', 'crisg', 182170, 'Harpe à vent'),
    o('minerve.png', 'The fantasy balloon Minerva', 'Darkmoon-Art', 334194, 'Le ballon « La Minerve »'),
    o('phono.png', 'Cylinder Phonograph', 'j4p4n', 218769, 'Phonographe à cylindre'),
    o('rubik.png', 'Cube', 'Keistutis', 189105, 'Cube de Rubik'),
    o('verne.png', 'Jules Verne Portrait Restoration By Felix Nadar', 'GDJ', 253396, 'Portrait de Jules Verne')
  ], sons: [
    { titre: '« Au clair de la lune »', auteur: 'Chanson traditionnelle', ...fluid, licence: dp, usage: 'Phonographe du phare' },
    { titre: 'Galop d’« Orphée aux Enfers » (1858)', auteur: 'Jacques Offenbach', ...fluid, licence: dp, usage: 'Orgue de Barbarie du marché' },
    { titre: 'Prélude en do majeur, « Le Clavier bien tempéré » (1722)', auteur: 'Jean-Sébastien Bach', ...fluid, licence: dp, usage: 'Harpe à vent des citernes' },
    { titre: 'Musiques de fond et bruitages', auteur: 'Composés et fabriqués pour le jeu', ...fluid, licence: 'Banque de sons sous licence MIT', usage: 'Orage, ciel, lieux, grappin, réparations, clics et réponses' }
  ] };
})(window.MJ);
