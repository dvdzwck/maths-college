/* Escape game « Le Cœur sous la glace » : crédits des images (img/polaire) et des sons (sons/polaire), affichés sur #/credits.
   La baleine, le phoque, la gravure de Dürer, la lanterne, le sac et les matières viennent des univers banquise, tableaux, himalaya, express et cavale. */
(function (MJ) {
  MJ.ART = MJ.ART || {};
  const o = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: 'https://openclipart.org/detail/' + id, licence: 'CC0 1.0 (domaine public)', usage });
  const fluid = { site: 'banque de sons FluidR3 GM, de Frank Wen', url: 'https://packages.debian.org/sid/fluid-soundfont-gm' };
  MJ.ART.polaire = { nom: 'Escape game « Le Cœur sous la glace » (5e)', credits: [
    o('caisse.png', 'Isometric wooden crate', 'Erulisseuiin', 62827, 'Caisse en bois'),
    o('carte.jpg', 'Map Of The Arctic (1598) By Willem Barendsz', 'GDJ', 336660, 'Carte de Barents'),
    o('flocon.png', 'snow flake', 'buggi', 189445, 'Flocon de neige'),
    o('gramophone.png', 'Gramaphone - No Text', 'Andy', 294720, 'Gramophone'),
    o('husky.png', 'Siberian Husky', 'oksmith', 315477, 'Nouk, la chienne de traîneau'),
    o('kelvin.png', 'Sir William Thomson, Baron Kelvin by T. & R. Annan & Sons', 'Crash', 355108, 'Portrait de Lord Kelvin'),
    o('laineux.jpg', 'Wolly Mammoth', 'j4p4n', 330285, 'Gravure du mammouth laineux'),
    o('levier.jpg', 'Archimedes’ Lever', 'AdamStanislav', 258357, 'Le levier d’Archimède'),
    o('mammouth.png', 'Baby Mammoth', 'beaver', 286036, 'Boum, le petit mammouth'),
    o('morse.png', 'Cartoon Walrus', 'Walnutty', 169963, 'Morso, le morse'),
    o('navire.jpg', 'Old Ship at the South Pole', 'j4p4n', 189901, 'Navire pris dans les glaces'),
    o('ours.png', 'Polar bear', 'culturalibre', 350856, 'Le capitaine Bourrasque'),
    o('platon.png', 'Platonic Solids', 'howlar', 267990, 'Les solides de Platon'),
    o('poele.png', 'stove', 'hatalar205', 171116, 'Poêle à bois'),
    o('radar.png', 'Radar remix', 'mola', 297983, 'Écran du sonar'),
    o('renard.png', 'Arctic Fox', 'Cosmogonic', 355306, 'Tournevis, la renarde'),
    o('squelette.png', 'Mammoth Skeleton', 'j4p4n', 315887, 'Squelette de mammouth')
  ], sons: [
    { titre: '« Au matin », Peer Gynt (1875)', auteur: 'Edvard Grieg', ...fluid, licence: 'Œuvre du domaine public ; banque de sons sous licence MIT', usage: 'Gramophone et réveil du mammouth' },
    { titre: 'Musiques de fond et bruitages', auteur: 'Composés et fabriqués pour le jeu', ...fluid, licence: 'Banque de sons sous licence MIT', usage: 'Ambiances, machines, dégel, clics et réponses' }
  ] };
})(window.MJ);
