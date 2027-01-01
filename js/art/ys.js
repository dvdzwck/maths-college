/* Escape game « Le Réveil de la cité d’Ys » : crédits des images (img/ys) et des sons (sons/ys), affichés sur #/credits.
   Le marbre et le sable sont des textures créées pour le jeu. Le sous-marin, la tortue, la pieuvre, les algues… viennent des univers abysses, ocean et musee. */
(function (MJ) {
  MJ.ART = MJ.ART || {};
  MJ.ART.ys = { nom: 'Escape game « Le Réveil de la cité d’Ys » (6e)', credits: [
    { fichier: 'roi.png', titre: 'King Crab remix', auteur: 'Arvin61r58', site: 'Openclipart', url: 'https://openclipart.org/detail/263381', licence: 'CC0 1.0 (domaine public)', usage: 'Sa Majesté Pince Ier' },
    { fichier: 'meduse.png', titre: 'Jellyfish', auteur: 'Moini', site: 'Openclipart', url: 'https://openclipart.org/detail/137089', licence: 'CC0 1.0 (domaine public)', usage: 'Méduses' },
    { fichier: 'anemone.png', titre: 'sea anemone', auteur: 'presquesage', site: 'Openclipart', url: 'https://openclipart.org/detail/172293', licence: 'CC0 1.0 (domaine public)', usage: 'Anémones' },
    { fichier: 'idole.png', titre: 'striped tropical fish', auteur: 'johnny_automatic', site: 'Openclipart', url: 'https://openclipart.org/detail/2150', licence: 'CC0 1.0 (domaine public)', usage: 'Poissons rayés' },
    { fichier: 'ange.png', titre: 'Angelfish', auteur: 'VoroN', site: 'Openclipart', url: 'https://openclipart.org/detail/170229', licence: 'CC0 1.0 (domaine public)', usage: 'Poissons-anges' },
    { fichier: 'bleu.png', titre: 'Tropical Fish - Isolated', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/343027', licence: 'CC0 1.0 (domaine public)', usage: 'Poissons bleus' },
    { fichier: 'hippo.png', titre: 'Seahorse', auteur: 'Moini', site: 'Openclipart', url: 'https://openclipart.org/detail/137083', licence: 'CC0 1.0 (domaine public)', usage: 'Maître Hippolyte' },
    { fichier: 'dauphin.png', titre: 'Dolphin', auteur: 'emeza', site: 'Openclipart', url: 'https://openclipart.org/detail/23478', licence: 'CC0 1.0 (domaine public)', usage: 'Écume, l’éclusière' },
    { fichier: 'baleine.png', titre: 'Big whale', auteur: 'liftarn', site: 'Openclipart', url: 'https://openclipart.org/detail/319346', licence: 'CC0 1.0 (domaine public)', usage: 'La baleine' },
    { fichier: 'etoile.png', titre: 'red starfish', auteur: 'addon', site: 'Openclipart', url: 'https://openclipart.org/detail/6544', licence: 'CC0 1.0 (domaine public)', usage: 'Étoiles de mer' },
    { fichier: 'perle.png', titre: 'One pearl', auteur: 'J_Alves', site: 'Openclipart', url: 'https://openclipart.org/detail/59893', licence: 'CC0 1.0 (domaine public)', usage: 'Perles' },
    { fichier: 'anticythere.png', titre: 'Antikythera Mechanism', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/249240', licence: 'CC0 1.0 (domaine public)', usage: 'La machine d’Anticythère' },
    { fichier: 'verne.jpg', titre: 'Jules Verne Portrait Restoration By Felix Nadar', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/253396', licence: 'CC0 1.0 (domaine public)', usage: 'Portrait de Jules Verne, d’après Nadar' },
    { fichier: 'hypatie.png', titre: 'Hypatia of Alexandria', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/319076', licence: 'CC0 1.0 (domaine public)', usage: 'Portrait imaginé d’Hypatie' },
    { fichier: 'archimede.jpg', titre: 'Archimedes’ Lever', auteur: 'AdamStanislav', site: 'Openclipart', url: 'https://openclipart.org/detail/258357', licence: 'CC0 1.0 (domaine public)', usage: 'Le levier d’Archimède' },
    { fichier: 'nautile.png', titre: 'Nautilus', auteur: 'marauder', site: 'Openclipart', url: 'https://openclipart.org/detail/117895', licence: 'CC0 1.0 (domaine public)', usage: 'Le nautile' },
    { fichier: 'lyre.png', titre: 'Harp', auteur: 'SDW', site: 'Openclipart', url: 'https://openclipart.org/detail/322258', licence: 'CC0 1.0 (domaine public)', usage: 'La lyre des Archives' },
    { fichier: 'boulier.png', titre: 'Abacus (#2)', auteur: 'oksmith', site: 'Openclipart', url: 'https://openclipart.org/detail/298276', licence: 'CC0 1.0 (domaine public)', usage: 'Le boulier géant' },
    { fichier: 'caryatide.png', titre: 'Ancient Greek Woman 3D', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/330751', licence: 'CC0 1.0 (domaine public)', usage: 'Les cinq rois' },
    { fichier: 'coquille.png', titre: 'Sea shell 45 (colour 2)', auteur: 'Firkin', site: 'Openclipart', url: 'https://openclipart.org/detail/281206', licence: 'CC0 1.0 (domaine public)', usage: 'Frises de coquillages' },
    { fichier: 'coffre.png', titre: 'Treasure Chest with Diamonds and Gold Coins', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/336905', licence: 'CC0 1.0 (domaine public)', usage: 'Le coffre de l’épave' },
    { fichier: 'murene.png', titre: 'Giant Oarfish', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/351368', licence: 'CC0 1.0 (domaine public)', usage: 'Le régalec' },
    { fichier: 'espadon.png', titre: 'Swordfish', auteur: 'AreYouPrepared', site: 'Openclipart', url: 'https://openclipart.org/detail/355413', licence: 'CC0 1.0 (domaine public)', usage: 'L’espadon' },
    { fichier: 'phare.png', titre: 'Lighthouse Colorized', auteur: 'Woofer', site: 'Openclipart', url: 'https://openclipart.org/detail/193119', licence: 'CC0 1.0 (domaine public)', usage: 'Le phare' },
    { fichier: 'eponge.png', titre: 'sponge shrimp', auteur: 'presquesage', site: 'Openclipart', url: 'https://openclipart.org/detail/172294', licence: 'CC0 1.0 (domaine public)', usage: 'Éponges' },
    { fichier: 'carte.jpg', titre: 'Old World Map', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/317450', licence: 'CC0 1.0 (domaine public)', usage: 'La mappemonde' },
    { fichier: 'aurige.jpg', titre: 'Statue( Ancient Greece)', auteur: 'yamachem', site: 'Openclipart', url: 'https://openclipart.org/detail/216759', licence: 'CC0 1.0 (domaine public)', usage: 'L’aurige de Delphes' },
    { fichier: 'livres.png', titre: 'Stack of books 3', auteur: 'Firkin', site: 'Openclipart', url: 'https://openclipart.org/detail/302398', licence: 'CC0 1.0 (domaine public)', usage: 'Livres des Archives' },
    { fichier: 'homard.png', titre: 'cartoon lobster', auteur: 'hatso1', site: 'Openclipart', url: 'https://openclipart.org/detail/172473', licence: 'CC0 1.0 (domaine public)', usage: 'Homardin, le marchand' },
    { fichier: 'ancre.png', titre: 'golden anchor', auteur: 'marauder', site: 'Openclipart', url: 'https://openclipart.org/detail/117847', licence: 'CC0 1.0 (domaine public)', usage: 'L’ancre' },
    { fichier: 'trident.png', titre: 'Trident', auteur: 'eady', site: 'Openclipart', url: 'https://openclipart.org/detail/64267', licence: 'CC0 1.0 (domaine public)', usage: 'Le trident du roi' },
    { fichier: 'rose.png', titre: 'Compass rose', auteur: 'Firkin', site: 'Openclipart', url: 'https://openclipart.org/detail/233062', licence: 'CC0 1.0 (domaine public)', usage: 'La rose des vents' },
    { fichier: 'tonneau.png', titre: 'Barrel Fish', auteur: 'TheJChaps', site: 'Openclipart', url: 'https://openclipart.org/detail/217565', licence: 'CC0 1.0 (domaine public)', usage: 'Le poisson-tonneau' },
    { fichier: 'serpent.png', titre: 'Sea Serpent', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/315881', licence: 'CC0 1.0 (domaine public)', usage: 'Le serpent de mer d’Olaus Magnus' },
    { fichier: 'astrolabe.png', titre: 'Armillary sphere', auteur: 'Firkin', site: 'Openclipart', url: 'https://openclipart.org/detail/248986', licence: 'CC0 1.0 (domaine public)', usage: 'Le projecteur du Dôme' }
  ], sons: [
    { titre: 'MuseScore General et FluidR3 GM (sons d’instruments)', auteur: 'S. Christian Collins, Frank Wen', site: 'MuseScore', url: 'https://musescore.org/en/handbook/3/soundfonts-and-sfz-files', licence: 'MIT', usage: 'Musique de fond et effets composés pour le jeu, clics et réponses, lyre, orgue, carillon et boîte à musique. Œuvres du domaine public : Greensleeves, Frère Jacques, Ah ! vous dirai-je maman, Bach (Toccata), Grieg (Au matin)' }
  ] };
})(window.MJ);
