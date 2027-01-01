/* Escape game « Cavale à la tour Obsidienne » : crédits des images (img/cavale) et des sons (sons/cavale), affichés sur #/credits.
   Octave, la couronne, Brutus, le piano et les objets du chantier viennent des univers agents, detective, demenageurs, express et chantier.
   La musique est originale ; les bruitages sont des montages des sons cités plus bas avec l’orchestre. Outil : bande-son-cavale.py (dossier du projet). */
(function (MJ) {
  MJ.ART = MJ.ART || {};
  MJ.ART.cavale = { nom: 'Escape game « Cavale à la tour Obsidienne » (3e)', credits: [
    { fichier: 'nox.png', titre: 'Black Cat Isolated', auteur: 'liftarn', site: 'Openclipart', url: 'https://openclipart.org/detail/337994', licence: 'CC0 1.0 (domaine public)', usage: 'Nox' },
    { fichier: 'nox-assise.png', titre: 'Black cat with transparency', auteur: 'liftarn', site: 'Openclipart', url: 'https://openclipart.org/detail/348615', licence: 'CC0 1.0 (domaine public)', usage: 'Nox assise' },
    { fichier: 'nox-course.png', titre: 'Running Cat', auteur: 'algotruneman', site: 'Openclipart', url: 'https://openclipart.org/detail/258775', licence: 'CC0 1.0 (domaine public)', usage: 'Nox qui court' },
    { fichier: 'chien.png', titre: 'Bulldog', auteur: 'Firkin', site: 'Openclipart', url: 'https://openclipart.org/detail/234639', licence: 'CC0 1.0 (domaine public)', usage: 'La meute' },
    { fichier: 'helico.png', titre: 'Helicopter Silhouette 2', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/255372', licence: 'CC0 1.0 (domaine public)', usage: 'Hélicoptère' },
    { fichier: 'serveur.png', titre: 'Server rack', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/139525', licence: 'CC0 1.0 (domaine public)', usage: 'Salle des serveurs' },
    { fichier: 'cargo.png', titre: 'MV Rhosus', auteur: 'TVLuke', site: 'Openclipart', url: 'https://openclipart.org/detail/322234', licence: 'CC0 1.0 (domaine public)', usage: 'Cargo du port' },
    { fichier: 'descartes.jpg', titre: 'René Descartes', auteur: 'OnceInAWhile', site: 'Openclipart', url: 'https://openclipart.org/detail/354733', licence: 'CC0 1.0 (domaine public)', usage: 'Portrait de René Descartes' },
    { fichier: 'regiomontanus.jpg', titre: 'Regiomontanus', auteur: 'AdamStanislav', site: 'Openclipart', url: 'https://openclipart.org/detail/250879', licence: 'CC0 1.0 (domaine public)', usage: 'Portrait de Regiomontanus' },
    { fichier: 'nightingale.jpg', titre: 'Florence', auteur: 'bedpanner', site: 'Openclipart', url: 'https://openclipart.org/detail/167757', licence: 'CC0 1.0 (domaine public)', usage: 'Portrait de Florence Nightingale' },
    { fichier: 'boole.jpg', titre: 'George Boole', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/327020', licence: 'CC0 1.0 (domaine public)', usage: 'Portrait de George Boole' },
    { fichier: 'ada.jpg', titre: 'Ada King', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/237398', licence: 'CC0 1.0 (domaine public)', usage: 'Portrait d’Ada Lovelace' },
    { fichier: 'joconde.jpg', titre: 'Mona Lisa', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/218796', licence: 'CC0 1.0 (domaine public)', usage: 'La Joconde, de Léonard de Vinci' },
    { fichier: 'nuit-etoilee.jpg', titre: 'Van Gogh Starry Night', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/219606', licence: 'CC0 1.0 (domaine public)', usage: 'La Nuit étoilée, de Vincent van Gogh' },
    { fichier: 'perle.jpg', titre: 'Girl with a Pearl Earring', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/219609', licence: 'CC0 1.0 (domaine public)', usage: 'La Jeune Fille à la perle, de Johannes Vermeer' },
    { fichier: 'marbre.jpg', titre: 'Dark marble seamless', auteur: 'PagDev', site: 'OpenGameArt', url: 'https://opengameart.org/content/dark-marble-seamless', licence: 'CC0 1.0 (domaine public)', usage: 'Marbre de la galerie' },
    { fichier: 'tole.jpg', titre: 'Tileable metal textures', auteur: 'nublet', site: 'OpenGameArt', url: 'https://opengameart.org/content/tileable-metal-textures', licence: 'CC0 1.0 (domaine public)', usage: 'Sols et portes en métal' },
    { fichier: 'metal.jpg', titre: 'Tileable metal textures', auteur: 'nublet', site: 'OpenGameArt', url: 'https://opengameart.org/content/tileable-metal-textures', licence: 'CC0 1.0 (domaine public)', usage: 'Portes blindées' },
    { fichier: 'beton.jpg', titre: 'Concrete textures seamless 1K', auteur: 'YCbCr', site: 'OpenGameArt', url: 'https://opengameart.org/content/concrete-textures-seamless-1k', licence: 'CC0 1.0 (domaine public)', usage: 'Béton' },
    { fichier: 'brique.jpg', titre: 'Seamless brick and concrete textures', auteur: 'BMacZero', site: 'OpenGameArt', url: 'https://opengameart.org/content/seamless-brickconcrete-textures', licence: 'CC0 1.0 (domaine public)', usage: 'Briques' },
    { fichier: 'conteneur.jpg', titre: 'Scratched and rusted metal panel', auteur: 'Luke.RUSTLTD', site: 'OpenGameArt', url: 'https://opengameart.org/content/scrached-and-rusted-metal-panel', licence: 'CC0 1.0 (domaine public)', usage: 'Conteneurs' }
  ], sons: [
    { titre: 'Helicopter SFX', auteur: 'WuxiaScrub', site: 'OpenGameArt', url: 'https://opengameart.org/content/helicopter-sfx', licence: 'CC0 1.0 (domaine public)', usage: 'Hélicoptère' },
    { titre: 'Dog sounds', auteur: 'pauliuw', site: 'OpenGameArt', url: 'https://opengameart.org/content/dog-sounds', licence: 'CC0 1.0 (domaine public)', usage: 'Aboiements de la meute' },
    { titre: 'Dog snarl, grunt, grumble', auteur: 'qubodup', site: 'OpenGameArt', url: 'https://opengameart.org/content/dog-snarl-grunt-grumble', licence: 'CC0 1.0 (domaine public)', usage: 'Grognements de la meute' },
    { titre: 'Metal footsteps on concrete', auteur: 'Thimras', site: 'OpenGameArt', url: 'https://opengameart.org/content/metal-footsteps-on-concrete', licence: 'CC0 1.0 (domaine public)', usage: 'Course de Nox' },
    { titre: 'Heartbeat sounds', auteur: 'bart', site: 'OpenGameArt', url: 'https://opengameart.org/content/heartbeat-sounds', licence: 'CC0 1.0 (domaine public)', usage: 'Cœur qui bat' },
    { titre: 'Helicopter sounds', auteur: 'aquinn', site: 'OpenGameArt', url: 'https://opengameart.org/content/helicopter-sounds', licence: 'CC0 1.0 (domaine public)', usage: 'Course sur les toits' },
    { titre: 'Wind', auteur: 'Luke.RUSTLTD', site: 'OpenGameArt', url: 'https://opengameart.org/content/wind1', licence: 'CC0 1.0 (domaine public)', usage: 'Vent des hauteurs' },
    { titre: 'Solo seagull sound effects', auteur: 'Rango Mango', site: 'OpenGameArt', url: 'https://opengameart.org/content/solo-seagull-sound-effects', licence: 'CC0 1.0 (domaine public)', usage: 'Mouettes du port' },
    { titre: 'Steamboat Engine Sound', auteur: 'Spring Spring', site: 'OpenGameArt', url: 'https://opengameart.org/content/steamboat-engine-sound', licence: 'CC0 1.0 (domaine public)', usage: 'Moteur du bateau' },
    { titre: 'Chain winch sounds', auteur: 'bart', site: 'OpenGameArt', url: 'https://opengameart.org/content/chain-winch-sounds', licence: 'CC0 1.0 (domaine public)', usage: 'Grille, grue et treuil' },
    { titre: 'Metal impact sounds', auteur: 'BMacZero', site: 'OpenGameArt', url: 'https://opengameart.org/content/metal-impact-sounds', licence: 'CC0 1.0 (domaine public)', usage: 'Portes et conteneurs' },
    { titre: 'Mechanical sounds', auteur: 'BMacZero', site: 'OpenGameArt', url: 'https://opengameart.org/content/mechanical-sounds', licence: 'CC0 1.0 (domaine public)', usage: 'Serrures et mécanismes' },
    { titre: '60 CC0 Sci-Fi SFX', auteur: 'rubberduck', site: 'OpenGameArt', url: 'https://opengameart.org/content/60-cc0-sci-fi-sfx', licence: 'CC0 1.0 (domaine public)', usage: 'Caméra' },
    { titre: '100 CC0 SFX 2', auteur: 'rubberduck', site: 'OpenGameArt', url: 'https://opengameart.org/content/100-cc0-sfx-2', licence: 'CC0 1.0 (domaine public)', usage: 'Clics et serrures' },
    { titre: 'War on Water sndfx', auteur: 'yd', site: 'OpenGameArt', url: 'https://opengameart.org/content/war-on-water-sndfx', licence: 'CC0 1.0 (domaine public)', usage: 'Radio des gardes' },
    { titre: 'Musiques et réponses de la cavale', auteur: 'composées pour le site', site: 'banque de sons MuseScore General, de S. Christian Collins', url: 'https://packages.debian.org/sid/musescore-general-soundfont-small', licence: 'Banque de sons sous licence MIT', usage: 'Ambiances, poursuites, bonnes réponses et erreurs' },
    { titre: 'Sonate au clair de lune, op. 27 no 2 (1801)', auteur: 'Ludwig van Beethoven', site: 'banque de sons FluidR3 GM, de Frank Wen', url: 'https://packages.debian.org/sid/fluid-soundfont-gm', licence: 'Œuvre du domaine public ; banque de sons sous licence MIT', usage: 'Piano de la galerie' }
  ] };
})(window.MJ);
