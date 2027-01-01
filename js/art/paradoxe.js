/* Escape game « Paradoxe à l’Observatoire » : crédits des images (img/paradoxe) et des sons (sons/paradoxe), affichés sur #/credits.
   Le robot, le gland, la montre, le tricératops, les textures et quelques objets viennent des univers robots, cabanes, temps, oeufs, musee, detective, inventeurs, globe, express, cavale, pyramide et astro6.
   Les bruitages, les clics et les réponses sont fabriqués pour le jeu (synthèse, et instruments de la banque FluidR3 GM). */
(function (MJ) {
  MJ.ART = MJ.ART || {};
  MJ.ART.paradoxe = { nom: 'Escape game « Paradoxe à l’Observatoire » (3e)', credits: [
    { fichier: 'armillaire.png', titre: 'Armillary Sphere', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/318421', licence: 'CC0 1.0 (domaine public)', usage: 'Sphère armillaire' },
    { fichier: 'banc.png', titre: 'Wooden Bench Silhouette By maja7777', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/317571', licence: 'CC0 1.0 (domaine public)', usage: 'Banc du parc' },
    { fichier: 'blaireau.png', titre: 'Badger', auteur: 'aPAULcalypse', site: 'Openclipart', url: 'https://openclipart.org/detail/353940', licence: 'CC0 1.0 (domaine public)', usage: 'Blaise, le gardien' },
    { fichier: 'bras.png', titre: 'Robotic Arm', auteur: 'Inkie30', site: 'Openclipart', url: 'https://openclipart.org/detail/232968', licence: 'CC0 1.0 (domaine public)', usage: 'Bras robotisé' },
    { fichier: 'cadran.png', titre: 'Basic Sundial', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/338375', licence: 'CC0 1.0 (domaine public)', usage: 'Cadran solaire' },
    { fichier: 'chapeau.png', titre: 'Top hat', auteur: 'Arvin61r58', site: 'Openclipart', url: 'https://openclipart.org/detail/181579', licence: 'CC0 1.0 (domaine public)', usage: 'Chapeau' },
    { fichier: 'chene-hiver.png', titre: 'Oak Tree', auteur: 'IggyOblomov', site: 'Openclipart', url: 'https://openclipart.org/detail/188718', licence: 'CC0 1.0 (domaine public)', usage: 'Chêne mort' },
    { fichier: 'chene-vieux.png', titre: 'tree', auteur: 'flooredmusic', site: 'Openclipart', url: 'https://openclipart.org/detail/184451', licence: 'CC0 1.0 (domaine public)', usage: 'Grand chêne' },
    { fichier: 'chene.png', titre: 'Oak Tree redux', auteur: 'dearchichi', site: 'Openclipart', url: 'https://openclipart.org/detail/184572', licence: 'CC0 1.0 (domaine public)', usage: 'Petit chêne' },
    { fichier: 'chevre.png', titre: 'Cartoon goat', auteur: 'Walnutty', site: 'Openclipart', url: 'https://openclipart.org/detail/17824', licence: 'CC0 1.0 (domaine public)', usage: 'Capucine, l’horlogère' },
    { fichier: 'drone.png', titre: 'Drone / UAV with cameras', auteur: 'Juhele', site: 'Openclipart', url: 'https://openclipart.org/detail/313095', licence: 'CC0 1.0 (domaine public)', usage: 'Drone' },
    { fichier: 'eiffel.png', titre: 'Eiffel tower', auteur: 'monsterbraingames', site: 'Openclipart', url: 'https://openclipart.org/detail/303442', licence: 'CC0 1.0 (domaine public)', usage: 'Tour Eiffel' },
    { fichier: 'engrenage.png', titre: 'White Gears', auteur: 'ricardomaia', site: 'Openclipart', url: 'https://openclipart.org/detail/122377', licence: 'CC0 1.0 (domaine public)', usage: 'Rouages' },
    { fichier: 'enigma.png', titre: 'Enigma Machine', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/334265', licence: 'CC0 1.0 (domaine public)', usage: 'Machine Enigma' },
    { fichier: 'galilee.jpg', titre: 'Galileo Galilei (colour)', auteur: 'AdamStanislav', site: 'Openclipart', url: 'https://openclipart.org/detail/251221', licence: 'CC0 1.0 (domaine public)', usage: 'Portrait de Galilée' },
    { fichier: 'grandbi.png', titre: 'penny farthing bike Grand-Bi', auteur: 'luc', site: 'Openclipart', url: 'https://openclipart.org/detail/175046', licence: 'CC0 1.0 (domaine public)', usage: 'Grand-bi' },
    { fichier: 'guitare.png', titre: 'guitar 1', auteur: 'papapishu', site: 'Openclipart', url: 'https://openclipart.org/detail/9512', licence: 'CC0 1.0 (domaine public)', usage: 'Guitare' },
    { fichier: 'harpe.png', titre: 'Harp', auteur: 'Lazur', site: 'Openclipart', url: 'https://openclipart.org/detail/8464', licence: 'CC0 1.0 (domaine public)', usage: 'Harpe' },
    { fichier: 'herbe.png', titre: 'Grass Layered', auteur: 'jbaldus', site: 'Openclipart', url: 'https://openclipart.org/detail/243741', licence: 'CC0 1.0 (domaine public)', usage: 'Herbe' },
    { fichier: 'hopper.jpg', titre: 'Grace Hopper', auteur: 'gingercoons', site: 'Openclipart', url: 'https://openclipart.org/detail/137533', licence: 'CC0 1.0 (domaine public)', usage: 'Portrait de Grace Hopper' },
    { fichier: 'hublot.png', titre: 'Hubble Space Telescope', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/335088', licence: 'CC0 1.0 (domaine public)', usage: 'Télescope Hubble' },
    { fichier: 'lierre.png', titre: 'Ivy', auteur: 'Firkin', site: 'Openclipart', url: 'https://openclipart.org/detail/172273', licence: 'CC0 1.0 (domaine public)', usage: 'Lierre' },
    { fichier: 'lune.png', titre: 'Full Moon', auteur: 'rpm', site: 'Openclipart', url: 'https://openclipart.org/detail/121903', licence: 'CC0 1.0 (domaine public)', usage: 'Lune' },
    { fichier: 'machine.png', titre: 'typewriter', auteur: 'andinuryadin', site: 'Openclipart', url: 'https://openclipart.org/detail/171485', licence: 'CC0 1.0 (domaine public)', usage: 'Machine à écrire' },
    { fichier: 'newton.jpg', titre: 'Isaac Newton Portrait 3', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/338074', licence: 'CC0 1.0 (domaine public)', usage: 'Portrait d’Isaac Newton' },
    { fichier: 'noether.jpg', titre: 'Emmy Noether', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/351350', licence: 'CC0 1.0 (domaine public)', usage: 'Portrait d’Emmy Noether' },
    { fichier: 'phileas.png', titre: 'Tortoise', auteur: 'AreYouPrepared', site: 'Openclipart', url: 'https://openclipart.org/detail/355182', licence: 'CC0 1.0 (domaine public)', usage: 'Philéas la tortue' },
    { fichier: 'phonographe.png', titre: 'Cylinder Phonograph', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/218769', licence: 'CC0 1.0 (domaine public)', usage: 'Phonographe' },
    { fichier: 'pousse.png', titre: 'Germinating seed vectorized', auteur: 'oldifluff', site: 'Openclipart', url: 'https://openclipart.org/detail/282333', licence: 'CC0 1.0 (domaine public)', usage: 'Jeune pousse' },
    { fichier: 'solaire.png', titre: 'Solar Panel Closeup', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/302613', licence: 'CC0 1.0 (domaine public)', usage: 'Panneau solaire' },
    { fichier: 'solide.png', titre: 'Rhombicuboctahedron, by Leonardo da Vinci', auteur: 'AdamStanislav', site: 'Openclipart', url: 'https://openclipart.org/detail/251357', licence: 'CC0 1.0 (domaine public)', usage: 'Rhombicuboctaèdre, d’après Léonard de Vinci' },
    { fichier: 'telephone.png', titre: 'Smartphone', auteur: 'hank0071', site: 'Openclipart', url: 'https://openclipart.org/detail/49051', licence: 'CC0 1.0 (domaine public)', usage: 'Téléphone portable' },
    { fichier: 'toile.png', titre: 'spiders web', auteur: 'tom', site: 'Openclipart', url: 'https://openclipart.org/detail/23302', licence: 'CC0 1.0 (domaine public)', usage: 'Toiles d’araignée' },
    { fichier: 'vague.jpg', titre: 'Hokusai-Mount Fuji-36-Views-21', auteur: 'yamachem2', site: 'Openclipart', url: 'https://openclipart.org/detail/218956', licence: 'CC0 1.0 (domaine public)', usage: 'La Grande Vague de Kanagawa, de Hokusai' },
    { fichier: 'vapeur.png', titre: 'Vertical Steam Engine', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/317933', licence: 'CC0 1.0 (domaine public)', usage: 'Machine à vapeur' }
  ], sons: [
    { titre: 'Gymnopédie no 1 (1888)', auteur: 'Erik Satie', site: 'banque de sons MuseScore General', url: 'https://packages.debian.org/sid/musescore-general-soundfont', licence: 'Œuvre du domaine public ; banque de sons sous licence MIT', usage: 'Piano de 1889' },
    { titre: 'Canon en ré majeur (vers 1690)', auteur: 'Johann Pachelbel', site: 'banque de sons MuseScore General', url: 'https://packages.debian.org/sid/musescore-general-soundfont', licence: 'Œuvre du domaine public ; banque de sons sous licence MIT', usage: 'Guitare de 2027' },
    { titre: 'Prélude en do majeur, BWV 846 (1722)', auteur: 'Jean-Sébastien Bach', site: 'banque de sons MuseScore General', url: 'https://packages.debian.org/sid/musescore-general-soundfont', licence: 'Œuvre du domaine public ; banque de sons sous licence MIT', usage: 'Harpe de 2189' },
    { titre: 'Musiques de fond et moments forts', auteur: 'Composés pour le jeu', site: 'banque de sons FluidR3 GM, de Frank Wen', url: 'https://packages.debian.org/sid/fluid-soundfont-gm', licence: 'Banque de sons sous licence MIT', usage: 'Fond sonore des trois époques, tension, arrivées, minuit' },
    { titre: 'Bruitages des trois époques', auteur: 'Sons fabriqués pour le jeu', site: 'banque de sons FluidR3 GM, de Frank Wen', url: 'https://packages.debian.org/sid/fluid-soundfont-gm', licence: 'Banque de sons sous licence MIT', usage: 'Clics, réponses, portes et réussites' }
  ] };
})(window.MJ);
