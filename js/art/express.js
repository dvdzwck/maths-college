/* Escape game « Le Diamant de l’Express de nuit » : crédits des images (img/express) et des sons (sons/express), affichés sur #/credits.
   Les personnages sont des gravures anciennes, certaines mises en couleur pour le jeu. La mallette, le diamant et le robot viennent des univers agents, detective et robots. Les sons sont des montages courts. */
(function (MJ) {
  MJ.ART = MJ.ART || {};
  MJ.ART.express = { nom: 'Escape game « Le Diamant de l’Express de nuit » (3e)', credits: [
    { fichier: 'grizzli.png', titre: 'Orange Umbrella Bear', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/334165', licence: 'CC0 1.0 (domaine public)', usage: 'L’inspecteur Grizzli' },
    { fichier: 'grizzli-tete.png', titre: 'Orange Umbrella Bear', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/334165', licence: 'CC0 1.0 (domaine public)', usage: 'Portrait de l’inspecteur Grizzli' },
    { fichier: 'minuit.png', titre: 'Vintage Cat Playing Banjo', auteur: 'GDJ', site: 'Openclipart', url: 'https://openclipart.org/detail/230930', licence: 'CC0 1.0 (domaine public)', usage: 'Mademoiselle Minuit' },
    { fichier: 'goupil.png', titre: 'Fox and goose', auteur: 'Firkin', site: 'Openclipart', url: 'https://openclipart.org/detail/225010', licence: 'CC0 1.0 (domaine public)', usage: 'La cheffe Goupil (gravure mise en couleur pour le jeu)' },
    { fichier: 'garenne.png', titre: 'The white rabbit (isolated, colour)', auteur: 'Firkin', site: 'Openclipart', url: 'https://openclipart.org/detail/227411', licence: 'CC0 1.0 (domaine public)', usage: 'Le comte de Garenne' },
    { fichier: 'hulotte.png', titre: 'Wise Owl - Colour', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/303927', licence: 'CC0 1.0 (domaine public)', usage: 'Le professeur Hulotte' },
    { fichier: 'mirobol.png', titre: 'Badger in a Suit', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/320667', licence: 'CC0 1.0 (domaine public)', usage: 'Mirobol le magicien (gravure mise en couleur pour le jeu)' },
    { fichier: 'ivoire.png', titre: 'Elephant in a Suit', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/191232', licence: 'CC0 1.0 (domaine public)', usage: 'Le colonel Barrit (gravure mise en couleur pour le jeu)' },
    { fichier: 'montagne.jpg', titre: 'Oil painting landscapes', auteur: 'JAP', site: 'OpenGameArt', url: 'https://opengameart.org/content/oil-painting-landscapes', licence: 'CC0 1.0 (domaine public)', usage: 'Montagnes enneigées' },
    { fichier: 'bois.jpg', titre: 'Old wood', auteur: 'VladimirP', site: 'OpenGameArt', url: 'https://opengameart.org/content/old-wood', licence: 'CC0 1.0 (domaine public)', usage: 'Boiseries des wagons' },
    { fichier: 'piano.png', titre: 'Grand piano', auteur: 'Manuela', site: 'Openclipart', url: 'https://openclipart.org/detail/341215', licence: 'CC0 1.0 (domaine public)', usage: 'Piano du salon' },
    { fichier: 'gramophone.png', titre: 'Gramophone', auteur: 'Andy', site: 'Openclipart', url: 'https://openclipart.org/detail/25563', licence: 'CC0 1.0 (domaine public)', usage: 'Gramophone' },
    { fichier: 'valise.png', titre: 'Leather suitcase', auteur: 'rg1024', site: 'Openclipart', url: 'https://openclipart.org/detail/20083', licence: 'CC0 1.0 (domaine public)', usage: 'Valises' },
    { fichier: 'caisse2.png', titre: 'Crate Front', auteur: 'Rfc1394', site: 'Openclipart', url: 'https://openclipart.org/detail/29250', licence: 'CC0 1.0 (domaine public)', usage: 'Caisses du fourgon' },
    { fichier: 'poele.png', titre: 'stove', auteur: 'hatalar205', site: 'Openclipart', url: 'https://openclipart.org/detail/171116', licence: 'CC0 1.0 (domaine public)', usage: 'Poêle de la cuisine' },
    { fichier: 'marmite.png', titre: 'Cooking Pot', auteur: 'wildchief', site: 'Openclipart', url: 'https://openclipart.org/detail/327673', licence: 'CC0 1.0 (domaine public)', usage: 'Marmite' },
    { fichier: 'gateau.png', titre: 'Cake', auteur: 'vectorsme', site: 'Openclipart', url: 'https://openclipart.org/detail/181486', licence: 'CC0 1.0 (domaine public)', usage: 'Gâteaux' },
    { fichier: 'farine.png', titre: 'Bag of Flour', auteur: 'evilestmark', site: 'Openclipart', url: 'https://openclipart.org/detail/232077', licence: 'CC0 1.0 (domaine public)', usage: 'Sac de farine' },
    { fichier: 'lampe.png', titre: 'table lamp turn on', auteur: 'loveandread', site: 'Openclipart', url: 'https://openclipart.org/detail/190855', licence: 'CC0 1.0 (domaine public)', usage: 'Lampes' },
    { fichier: 'telescope.png', titre: 'telescope', auteur: 'Antoine', site: 'Openclipart', url: 'https://openclipart.org/detail/37147', licence: 'CC0 1.0 (domaine public)', usage: 'Télescope de la vigie' },
    { fichier: 'violon.png', titre: 'violin', auteur: 'papapishu', site: 'Openclipart', url: 'https://openclipart.org/detail/4802', licence: 'CC0 1.0 (domaine public)', usage: 'Violon' },
    { fichier: 'cadre.png', titre: 'Golden frame', auteur: 'anarres', site: 'Openclipart', url: 'https://openclipart.org/detail/279443', licence: 'CC0 1.0 (domaine public)', usage: 'Cadres dorés' },
    { fichier: 'tapis.png', titre: 'Basic Rug', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/326628', licence: 'CC0 1.0 (domaine public)', usage: 'Tapis' },
    { fichier: 'horloge.png', titre: 'wall clock', auteur: 'hatalar205', site: 'Openclipart', url: 'https://openclipart.org/detail/170782', licence: 'CC0 1.0 (domaine public)', usage: 'Horloge' },
    { fichier: 'billet.png', titre: 'ticket', auteur: 'rg1024', site: 'Openclipart', url: 'https://openclipart.org/detail/125359', licence: 'CC0 1.0 (domaine public)', usage: 'Billet de train' },
    { fichier: 'verre.png', titre: 'Wine glass 3d', auteur: 'davidblyons', site: 'Openclipart', url: 'https://openclipart.org/detail/279400', licence: 'CC0 1.0 (domaine public)', usage: 'Verres' },
    { fichier: 'theiere.png', titre: 'teapot', auteur: 'johnny_automatic', site: 'Openclipart', url: 'https://openclipart.org/detail/1552', licence: 'CC0 1.0 (domaine public)', usage: 'Théière' }
  ], sons: [
    { titre: 'Steam whistle', auteur: 'bart', site: 'OpenGameArt', url: 'https://opengameart.org/content/steam-whistle', licence: 'CC0 1.0 (domaine public)', usage: 'Sifflet du train' },
    { titre: 'Steam release sounds', auteur: 'bart', site: 'OpenGameArt', url: 'https://opengameart.org/content/steam-release-sounds', licence: 'CC0 1.0 (domaine public)', usage: 'Jets de vapeur' },
    { titre: 'Steamboat Engine Sound', auteur: 'Spring Spring', site: 'OpenGameArt', url: 'https://opengameart.org/content/steamboat-engine-sound', licence: 'CC0 1.0 (domaine public)', usage: 'Moteur de la locomotive' },
    { titre: '100 CC0 SFX', auteur: 'rubberduck', site: 'OpenGameArt', url: 'https://opengameart.org/content/100-cc0-sfx', licence: 'CC0 1.0 (domaine public)', usage: 'Machines, cloches, vaisselle, gong' },
    { titre: '100 CC0 metal and wood SFX', auteur: 'rubberduck', site: 'OpenGameArt', url: 'https://opengameart.org/content/100-cc0-metal-and-wood-sfx', licence: 'CC0 1.0 (domaine public)', usage: 'Serrures, pas, caisses, tampon' },
    { titre: 'Various Paper Sound Effects', auteur: 'Luckius', site: 'OpenGameArt', url: 'https://opengameart.org/content/various-paper-sound-effects', licence: 'CC0 1.0 (domaine public)', usage: 'Billets et registre' },
    { titre: 'Applause in a large hall or church', auteur: 'eXpl0it3r', site: 'OpenGameArt', url: 'https://opengameart.org/content/applause-in-a-large-hall-or-church', licence: 'CC0 1.0 (domaine public)', usage: 'Applaudissements de l’arrivée' },
    { titre: 'old elevator door', auteur: 'sinny', site: 'OpenGameArt', url: 'https://opengameart.org/content/old-elevator-door', licence: 'CC0 1.0 (domaine public)', usage: 'Portes des wagons' },
    { titre: 'Quick Drill Fix', auteur: 'qubodup', site: 'OpenGameArt', url: 'https://opengameart.org/content/quick-drill-fix', licence: 'CC0 1.0 (domaine public)', usage: 'Moteur du robot' },
    { titre: 'Lockpicking Sound', auteur: 'Tegurd', site: 'OpenGameArt', url: 'https://opengameart.org/content/lockpicking-sound', licence: 'CC0 1.0 (domaine public)', usage: 'Vitrine et mallette' }
  ] };
})(window.MJ);
