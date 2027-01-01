/* Escape game « Le Fantôme de l’opéra Bellombre » : crédits des images (img/opera) et des sons (sons/opera), affichés sur #/credits.
   La harpe vient de l’univers paradoxe. Les musiques et les bruitages sont fabriqués par l’outil sons-opera.py ; le thème de Séraphine a été composé pour le jeu. */
(function (MJ) {
  MJ.ART = MJ.ART || {};
  const L = 'CC0 1.0 (domaine public)', met = (fichier, titre, auteur, n, usage) => ({ fichier, titre, auteur, site: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/art/collection/search/' + n, licence: L, usage });
  const cli = (fichier, titre, auteur, n, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: 'https://openclipart.org/detail/' + n, licence: L, usage });
  const mus = (titre, auteur, usage) => ({ titre, auteur, site: 'banque de sons MuseScore General, de S. Christian Collins', url: 'https://packages.debian.org/sid/musescore-general-soundfont', licence: 'Œuvre du domaine public ; banque de sons sous licence MIT', usage });
  MJ.ART.opera = { nom: 'Escape game « Le Fantôme de l’opéra Bellombre » (5e)', credits: [
    met('etoiles.jpg', 'La Flûte enchantée : le palais de la Reine de la nuit (dessin de 1815-1816)', 'Karl Friedrich Schinkel', 359883, 'Toile de fond de La Reine de la nuit'),
    met('arenes.jpg', 'Course de taureaux dans une arène divisée', 'attribué à Francisco de Goya', 436554, 'Toile de fond de Carmen'),
    met('grotte.jpg', 'L’Entrée d’une grotte (1784)', 'Hubert Robert', 437470, 'Toile de fond de la montagne'),
    met('robert.jpg', 'Le Ballet de « Robert le Diable » (1871)', 'Edgar Degas', 436123, 'Tableau des coulisses'),
    met('lune.jpg', 'Deux hommes contemplant la lune (vers 1825-1830)', 'Caspar David Friedrich', 438417, 'Tableau du lac souterrain'),
    cli('rosalie.png', 'cartoon fox', 'frankes', 352970, 'Rosalie, la régisseuse'),
    cli('troll.png', 'Troll', 'Flying_Dutchman', 241809, 'Trolls de la montagne'),
    cli('reine.png', 'Enraged owl - front view', 'krzysiu', 262114, 'La Reine de la nuit'),
    cli('carmen.png', 'Lady Flamenco Dancer', 'j4p4n', 280928, 'Carmen'),
    cli('trompettiste.png', 'Anthropomorphic Trumpet Playing Cat', 'philx', 254711, 'Chats trompettistes, recolorés'),
    cli('cygne.png', 'swan - coloured', 'frankes', 214564, 'Cygnes'),
    cli('danseuse1.png', 'Puffy Dress Ballerina Silhouette', 'GDJ', 246118, 'Danseuse, recolorée'),
    cli('danseuse2.png', 'Arms Raised Ballerina Silhouette', 'GDJ', 244114, 'Danseuse, recolorée'),
    cli('danseuse3.png', 'Graceful Ballerina Silhouette', 'GDJ', 249002, 'Danseuse, recolorée'),
    cli('violoncelliste.png', 'Female Cello Player', 'GDJ', 236758, 'Musicienne du final'),
    cli('violoniste.png', 'Male Violinist (#2)', 'oksmith', 312107, 'Musicien du final'),
    cli('piano.png', 'Grand Piano', 'Mirek2', 174964, 'Piano de la salle'),
    cli('violoncelle.png', 'Cello', 'oksmith', 316362, 'Violoncelle de la salle, recoloré'),
    cli('trompette.png', 'trumpet coloured', 'frankes', 213686, 'Trompette de la salle'),
    cli('metronome.png', 'Metronome', 'algotruneman', 251816, 'Métronome des coulisses'),
    cli('castagnettes.png', 'Castanets', 'papapishu', 22880, 'Castagnettes, recolorées'),
    cli('tambourin.png', 'Tambourine', 'gramzon', 68395, 'Tambourin'),
    cli('projecteur.png', 'Stage spotlight on tripod, from Glitch', 'anarres', 281439, 'Projecteurs'),
    cli('spot.png', 'Theater or studio spotlight on roof mount', 'Juhele', 284958, 'Éclairage des coulisses'),
    cli('chateau.png', 'Neuschwanstein Castle', 'Helm42', 214979, 'Château du Lac des cygnes, recoloré'),
    cli('bouquet.png', 'Bouquet', 'jpenrici', 231497, 'Bouquets de fleurs'),
    cli('roses.png', 'rose', 'presquesage', 177016, 'Roses'),
    cli('tomate.png', 'tomato, pomidoras, food', 'Juhele', 179981, 'Tomate'),
    cli('coffre.png', 'treasure chest', 'j4p4n', 26711, 'Coffre des coulisses'),
    cli('pupitre.png', 'Music stand', 'J_Alves', 99325, 'Pupitres'),
    cli('candelabre.png', 'Candelabra 01', 'yamachem', 219801, 'Candélabres'),
    cli('lyre.png', 'Golden Lyre', 'terrybain', 177301, 'Lyre de l’opéra'),
    cli('robe.png', 'Wedding Dress', 'Artmaker', 151609, 'Costume des coulisses'),
    cli('mozart.jpg', 'Mozart', 'bemasc', 137491, 'Portrait de Mozart'),
    cli('saintgeorge.jpg', 'Joseph Bologne', 'j4p4n', 341731, 'Portrait du chevalier de Saint-George')
  ], sons: [
    mus('Une petite musique de nuit (1787)', 'Wolfgang Amadeus Mozart', 'La Reine de la nuit'),
    mus('Carmen, habanera et air du toréador (1875)', 'Georges Bizet', 'Carmen'),
    mus('Le Lac des cygnes (1876)', 'Piotr Ilitch Tchaïkovski', 'Le Lac des cygnes'),
    mus('Peer Gynt, Dans l’antre du roi de la montagne (1875)', 'Edvard Grieg', 'L’Antre du roi de la montagne'),
    mus('Sonate facile, K. 545 (1788)', 'Wolfgang Amadeus Mozart', 'Piano de la salle'),
    mus('Te Deum, prélude (vers 1690)', 'Marc-Antoine Charpentier', 'Trompette de la salle'),
    mus('Suite pour violoncelle n° 1, prélude (vers 1720)', 'Jean-Sébastien Bach', 'Violoncelle de la salle'),
    mus('Prélude en do majeur (1722)', 'Jean-Sébastien Bach', 'Harpe de la salle')
  ] };
})(window.MJ);
