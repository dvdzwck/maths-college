/* Escape game « La Chambre qui n’existe pas » : crédits des images (img/vertigo) et des sons (sons/vertigo), affichés sur #/credits.
   Les autres images viennent d’autres univers du site (liste IMG de escape/3e-p2/decors.js). Le thème et les bruitages sont composés par l’outil sons-vertigo.py. */
(function (MJ) {
  MJ.ART = MJ.ART || {};
  const L = 'CC0 1.0 (domaine public)', cli = (fichier, titre, auteur, n, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: 'https://openclipart.org/detail/' + n, licence: L, usage });
  const mus = (titre, auteur, usage) => ({ titre, auteur, site: 'banque de sons FluidR3 GM, de Frank Wen', url: 'https://packages.debian.org/sid/fluid-soundfont-gm', licence: 'Œuvre du domaine public ; banque de sons sous licence MIT', usage });
  MJ.ART.vertigo = { nom: 'Escape game « La Chambre qui n’existe pas » (3e)', credits: [
    cli('taupe.png', 'Cartoon Mole', 'Magnesus', 168496, 'Octave Vertigo, l’architecte'),
    cli('sonnette.png', 'Service Bell', 'gubrww2', 316577, 'Sonnette du hall'),
    cli('cle.png', 'Vintage Golden Key', 'GDJ', 314172, 'Clé de la porte tambour'),
    cli('saxo.png', 'Alto Saxophone', 'ryanhoots', 216551, 'Saxophone de la salle de bal'),
    cli('citron.png', 'Lemon', 'nicubunu', 12979, 'Citron du jardin d’hiver'),
    cli('chocolat.png', 'Hot Chocolate', 'Arvin61r58', 306508, 'Chocolat chaud de Barnabé'),
    cli('machine.png', 'typewriter', 'andinuryadin', 171485, 'Machine à écrire'),
    { vignette: '../echelles/terre.webp', fichier: 'decors.js (E.globe)', titre: 'Contours des continents (1:110 m)', auteur: 'Natural Earth', site: 'Natural Earth', url: 'https://www.naturalearthdata.com/', licence: 'Domaine public', usage: 'Globe du salon des voyages' }
  ], sons: [
    { titre: 'Musique et bruitages du Grand Hôtel Vertigo', auteur: 'composés pour le site', site: 'banque de sons FluidR3 GM, de Frank Wen', url: 'https://packages.debian.org/sid/fluid-soundfont-gm', licence: 'Banque de sons sous licence MIT', usage: 'Ambiances, réussites, bonnes réponses et erreurs' },
    mus('Le Beau Danube bleu, op. 314 (1866)', 'Johann Strauss II', 'Valse d’Ophélie'),
    mus('The Entertainer (1902)', 'Scott Joplin', 'Piano de la salle de bal'),
    mus('When the Saints Go Marching In', 'traditionnel', 'Saxophone de la salle de bal')
  ] };
})(window.MJ);
