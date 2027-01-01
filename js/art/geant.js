/* Escape game « Le Cœur du géant » : crédits des images (img/geant) et des sons (sons/geant), affichés sur #/credits.
   Décors, objets et personnages : images de synthèse calculées avec Blender pour ce jeu (outil geant/decors.py du projet). */
(function (MJ) {
  MJ.ART = MJ.ART || {};
  const o = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: 'https://openclipart.org/detail/' + id, licence: 'CC0 1.0 (domaine public)', usage });
  const fluid = { site: 'banque de sons FluidR3 GM, de Frank Wen', url: 'https://packages.debian.org/sid/fluid-soundfont-gm', licence: 'musique : domaine public ; banque de sons : licence MIT' };
  MJ.ART.geant = { nom: 'Escape game « Le Cœur du géant » (3e)', credits: [
    o('galilee.jpg', 'Galileo Galilei (colour)', 'AdamStanislav', 251221, 'Portrait de Galilée'),
    o('colosse.jpg', 'Colossus Of Rhodes', 'GDJ', 325952, 'Gravure du colosse de Rhodes'),
    o('fresnel.jpg', 'Revolving light equipment', 'Firkin', 267640, 'Gravure d’un appareil de phare'),
    { fichier: 'pascal.jpg', titre: 'Portrait of Blaise Pascal, 1802', auteur: 'Augustin de Saint-Aubin, d’après Augustin Pajou', site: 'Metropolitan Museum of Art, Open Access', url: 'https://www.metmuseum.org/art/collection/search/423143', licence: 'CC0 1.0 (domaine public)', usage: 'Portrait de Blaise Pascal' }
  ], sons: [
    { titre: '« Berceuse » (Wiegenlied), 1868 (arrangements)', auteur: 'Johannes Brahms', ...fluid, usage: 'Musique de chaque lieu et de la fin' },
    { titre: '« My Bonnie », chanson de marins (arrangement)', auteur: 'Traditionnel', ...fluid, usage: 'Orgue de Barbarie' },
    { titre: 'Bruitages', auteur: 'Fabriqués pour le jeu', ...fluid, licence: 'banque de sons : licence MIT', usage: 'Géant, créature, machines, clics et réponses' }
  ] };
})(window.MJ);
