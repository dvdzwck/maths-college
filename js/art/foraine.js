/* Escape game « La Fête du Grand Truqueur » : crédits des images (img/foraine) et des sons (sons/foraine), affichés sur #/credits.
   Les lots des stands, le canard et quelques objets viennent d’univers déjà crédités. */
(function (MJ) {
  const O = (fichier, titre, auteur, n, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: 'https://openclipart.org/detail/' + n, licence: 'CC0 1.0 (domaine public)', usage });
  const M = (fichier, titre, auteur, n, usage) => ({ fichier, titre, auteur, site: 'The Metropolitan Museum of Art, New York', url: 'https://www.metmuseum.org/art/collection/search/' + n, licence: 'CC0 1.0 (domaine public)', usage });
  const S = (titre, auteur, licence, usage) => ({ titre, auteur, site: 'banque de sons FluidR3 GM, de Frank Wen', url: 'https://packages.debian.org/sid/fluid-soundfont-gm', licence, usage });
  MJ.ART = MJ.ART || {};
  MJ.ART.foraine = { nom: 'Escape game « La Fête du Grand Truqueur » (5e)', credits: [
    O('croc.png', 'crocodile (or alligator)', 'tzunghaor', 176425, 'Le Grand Truqueur (fond retiré)'),
    O('cheval.png', 'Merry-go-round Horse', 'j4p4n', 336935, 'Cavale et les chevaux du manège'),
    O('cochon.png', 'Cartoon Pig', 'GDJ', 267841, 'Praline'),
    O('chien.png', 'Cartoon Dog', 'GDJ', 267845, 'Biscotte'),
    O('elephant.png', 'Cartoon elephant', 'Walnutty', 17810, 'Barnabé'),
    O('hibou.png', 'Owl with derby', 'bocian', 168872, 'Hublot'),
    O('herisson.png', 'Small Hedgehog', 'Magnesus', 170650, 'Pic'),
    O('ferris.png', 'Ferris Wheel Silhouette 4', 'GDJ', 327412, 'Grande roue'),
    M('parade.jpg', 'Parade de cirque (1887-1888)', 'Georges Seurat', 437654, 'Parade de cirque'),
    M('aventure.jpg', 'La Diseuse de bonne aventure (vers 1630)', 'Georges de La Tour', 436838, 'La Diseuse de bonne aventure'),
    M('de20.jpg', 'Twenty-sided die (icosahedron) with faces inscribed with Greek letters', 'Égypte, époque ptolémaïque ou romaine', 551072, 'Dé à vingt faces'),
    M('osselet.jpg', 'Glass astragal (knucklebone)', 'Grèce, époque hellénistique', 249805, 'Osselet')
  ], sons: [
    S('Le Beau Danube bleu (1866), première valse', 'Johann Strauss fils', 'Œuvre du domaine public ; banque de sons sous licence MIT', 'Limonaire du manège'),
    S('Galop infernal d’Orphée aux Enfers (1858)', 'Jacques Offenbach', 'Œuvre du domaine public ; banque de sons sous licence MIT', 'Orgue de Barbarie'),
    S('Valse de la fête et bruitages', 'Composés et fabriqués pour le jeu', 'Banque de sons sous licence MIT', 'Musiques de fond, attractions, clics et réponses')
  ] };
})(window.MJ);
