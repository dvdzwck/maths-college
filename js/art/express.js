/* Escape game « Le Diamant de l’Express de nuit » : crédits des images (img/express) et des sons (sons/express), affichés sur #/credits.
   Basile, la mallette, le robot et le diamant viennent des univers agents, robots et detective. Les sons sont des montages courts. */
(function (MJ) {
  MJ.ART = MJ.ART || {};
  MJ.ART.express = { nom: 'Escape game « Le Diamant de l’Express de nuit » (3e)', credits: [
    { fichier: 'montagne.jpg', titre: 'Oil painting landscapes', auteur: 'JAP', site: 'OpenGameArt', url: 'https://opengameart.org/content/oil-painting-landscapes', licence: 'CC0 1.0 (domaine public)', usage: 'Montagnes enneigées' },
    { fichier: 'bois.jpg', titre: 'Old wood', auteur: 'VladimirP', site: 'OpenGameArt', url: 'https://opengameart.org/content/old-wood', licence: 'CC0 1.0 (domaine public)', usage: 'Boiseries des wagons' },
    { fichier: 'mouton.png', titre: 'Cartoon Black Sheep', auteur: 'Schplook', site: 'Openclipart', url: 'https://openclipart.org/detail/190737', licence: 'CC0 1.0 (domaine public)', usage: 'La comtesse de Bêlépine' },
    { fichier: 'canard.png', titre: 'Cartoon Mallard', auteur: '14thWarrior', site: 'Openclipart', url: 'https://openclipart.org/detail/83473', licence: 'CC0 1.0 (domaine public)', usage: 'Le chef Colvert' },
    { fichier: 'hibou.png', titre: 'Cartoon owl', auteur: 'lemmling', site: 'Openclipart', url: 'https://openclipart.org/detail/17566', licence: 'CC0 1.0 (domaine public)', usage: 'Le professeur Hululu' },
    { fichier: 'raton.png', titre: 'Cartoon Raccoon', auteur: 'pumby_rhino', site: 'Openclipart', url: 'https://openclipart.org/detail/348680', licence: 'CC0 1.0 (domaine public)', usage: 'Mirobol le magicien' },
    { fichier: 'elephant.png', titre: 'Elephant', auteur: 'j4p4n', site: 'Openclipart', url: 'https://openclipart.org/detail/355430', licence: 'CC0 1.0 (domaine public)', usage: 'Le colonel Ivoire' },
    { fichier: 'hippo.png', titre: 'Cartoon hippo', auteur: 'StudioFibonacci', site: 'Openclipart', url: 'https://openclipart.org/detail/22337', licence: 'CC0 1.0 (domaine public)', usage: 'La diva Hippolyta' },
    { fichier: 'toque.png', titre: 'Chef Hat', auteur: 'Arvin61r58', site: 'Openclipart', url: 'https://openclipart.org/detail/189636', licence: 'CC0 1.0 (domaine public)', usage: 'Toque du chef' },
    { fichier: 'chapeau.png', titre: 'Top hat yellow', auteur: 'cschreuders', site: 'Openclipart', url: 'https://openclipart.org/detail/276325', licence: 'CC0 1.0 (domaine public)', usage: 'Chapeau du magicien' },
    { fichier: 'medaille.png', titre: 'Medal', auteur: 'Ehecatl1138', site: 'Openclipart', url: 'https://openclipart.org/detail/78067', licence: 'CC0 1.0 (domaine public)', usage: 'Médaille du colonel' },
    { fichier: 'piano.png', titre: 'Grand piano', auteur: 'Manuela', site: 'Openclipart', url: 'https://openclipart.org/detail/341215', licence: 'CC0 1.0 (domaine public)', usage: 'Piano du salon' },
    { fichier: 'gramophone.png', titre: 'Gramophone', auteur: 'Andy', site: 'Openclipart', url: 'https://openclipart.org/detail/25563', licence: 'CC0 1.0 (domaine public)', usage: 'Gramophone' },
    { fichier: 'fauteuil.png', titre: 'old-fashioned armchair', auteur: 'hatalar205', site: 'Openclipart', url: 'https://openclipart.org/detail/169443', licence: 'CC0 1.0 (domaine public)', usage: 'Fauteuil' },
    { fichier: 'valise.png', titre: 'Leather suitcase', auteur: 'rg1024', site: 'Openclipart', url: 'https://openclipart.org/detail/20083', licence: 'CC0 1.0 (domaine public)', usage: 'Valises' },
    { fichier: 'caisse2.png', titre: 'Crate Front', auteur: 'Rfc1394', site: 'Openclipart', url: 'https://openclipart.org/detail/29250', licence: 'CC0 1.0 (domaine public)', usage: 'Caisses du fourgon' },
    { fichier: 'poele.png', titre: 'stove', auteur: 'hatalar205', site: 'Openclipart', url: 'https://openclipart.org/detail/171116', licence: 'CC0 1.0 (domaine public)', usage: 'Poêle de la cuisine' },
    { fichier: 'marmite.png', titre: 'Cooking Pot', auteur: 'wildchief', site: 'Openclipart', url: 'https://openclipart.org/detail/327673', licence: 'CC0 1.0 (domaine public)', usage: 'Marmite' },
    { fichier: 'gateau.png', titre: 'Cake', auteur: 'vectorsme', site: 'Openclipart', url: 'https://openclipart.org/detail/181486', licence: 'CC0 1.0 (domaine public)', usage: 'Gâteaux' },
    { fichier: 'farine.png', titre: 'Bag of Flour', auteur: 'evilestmark', site: 'Openclipart', url: 'https://openclipart.org/detail/232077', licence: 'CC0 1.0 (domaine public)', usage: 'Sac de farine' },
    { fichier: 'lampe.png', titre: 'table lamp turn on', auteur: 'loveandread', site: 'Openclipart', url: 'https://openclipart.org/detail/190855', licence: 'CC0 1.0 (domaine public)', usage: 'Lampes' },
    { fichier: 'telescope.png', titre: 'telescope', auteur: 'Antoine', site: 'Openclipart', url: 'https://openclipart.org/detail/37147', licence: 'CC0 1.0 (domaine public)', usage: 'Télescope de la vigie' },
    { fichier: 'plante.png', titre: 'potted plant - coloured', auteur: 'frankes', site: 'Openclipart', url: 'https://openclipart.org/detail/264098', licence: 'CC0 1.0 (domaine public)', usage: 'Plante verte' },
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
