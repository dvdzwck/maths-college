/* Escape game « Deux lampes au centre de la Terre » : crédits des images (img/terre) et des sons (sons/terre), affichés sur #/credits.
   Jules Verne, la luciole, la corde, le sac, le bois, les planches et le métal viennent des univers ys, foret, corail, himalaya, express et cavale.
   Les grottes et les murs sont peints par le programme grottes-terre.py du projet ; les sons sont faits par sons-terre.py. */
(function (MJ) {
  MJ.ART = MJ.ART || {};
  const o = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: 'https://openclipart.org/detail/' + id, licence: 'CC0 1.0 (domaine public)', usage });
  const fluid = { site: 'banque de sons FluidR3 GM, de Frank Wen', url: 'https://packages.debian.org/sid/fluid-soundfont-gm', licence: 'musique : domaine public ; banque de sons : licence MIT' };
  MJ.ART.terre = { nom: 'Escape game « Deux lampes au centre de la Terre » (4e)', credits: [
    o('gecko.png', 'gecko', 'TomBrough', 84709, 'Zoé, la géologue'),
    o('tatou.png', 'armadillo', 'tzunghaor', 137221, 'Otto, l’ingénieur'),
    o('champi.png', 'Red Fantasy Mushroom', 'j4p4n', 317116, 'Champignons géants'),
    o('bolets.png', 'Common Meadow Mushroom', 'ohsoniftyvintagegraphics', 192052, 'Petits champignons'),
    o('nessie.png', 'Cartoon Plesiosaur', 'StudioFibonacci', 28469, 'Le plésiosaure'),
    o('lampe.png', 'Miner lamp, Lámpara de minero', 'juliocesarfx', 188823, 'Lampe de mineur'),
    o('pioche.png', 'pickaxe', 'anarres', 985, 'Pioche'),
    o('conque.png', 'Horse conch', 'Firkin', 303913, 'Conque'),
    o('stalactite.png', 'Ilmenskie Cave Stalactite 1', 'glitch', 209915, 'Stalactites musicales'),
    o('volcan.png', 'Erupting volcano with ash plume and lava flow', 'Firkin', 278471, 'Le volcan de la sortie'),
    o('etai.png', 'mine timbering wooden support beams', 'j4p4n', 302872, 'Étais de la galerie'),
    o('caisse.png', 'wooden crate', 'Erulisseuiin', 62833, 'Caisse'),
    o('caissette.png', 'Wooden Crate', 'tatica', 194862, 'Caisse du radeau'),
    o('ammonite.png', 'Ammonite', 'Firkin', 222945, 'Ammonite'),
    o('meduse.png', 'Jellyfish', 'Child_of_Light', 177780, 'Méduse'),
    o('crane.png', 'Dinosaur skull', 'oksmith', 315272, 'Crâne de dinosaure'),
    o('fougere.png', 'Fern leaf', 'Moini', 171185, 'Fougère'),
    o('trilobite.jpg', 'russian trilobite', 'FLM', 345849, 'Trilobite'),
    o('chaussee.jpg', 'Giant’s Causeway', 'Firkin', 282834, 'Peinture de la Chaussée des Géants')
  ], sons: [
    { titre: '« Ah ! vous dirai-je, maman », XVIIIe siècle', auteur: 'Air traditionnel français', ...fluid, usage: 'Stalactites de la géode' },
    { titre: '« Largo » de la symphonie « Du Nouveau Monde », 1893', auteur: 'Antonín Dvořák', ...fluid, usage: 'Conque de la plage' },
    { titre: '« Jésus que ma joie demeure », 1723', auteur: 'Jean-Sébastien Bach', ...fluid, usage: 'Orgue de basalte' },
    { titre: 'Musiques de fond et bruitages', auteur: 'Composés et fabriqués pour le jeu', ...fluid, licence: 'banque de sons : licence MIT', usage: 'Grottes, eau, pierres, machines, clics et réponses' }
  ] };
})(window.MJ);
