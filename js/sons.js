/* Sons des jeux du collège : clic (pop), glissement (flip), bonne réponse (good), erreur (bad), fin de partie (win).
   Chaque chapitre a une seule ambiance, choisie selon son univers (THEMES). Une ambiance a deux ou trois familles de sons :
   la famille reste la même pendant toute une question, et le son y est tiré au hasard, jamais deux fois de suite le même.
   Les fichiers sont ceux des escape games : 5 clics (toutes les 0,6 s), 5 bonnes réponses (toutes les 1,6 s),
   5 erreurs (toutes les 1,2 s). À charger juste après ui.js, car beaucoup de jeux gardent U.sound dans une constante.
   Le primaire garde ses sons (js/games/jungle-sons.js). Sans réseau, les sons de ui.js prennent le relais.
     U.nouvelleQuestion()   change de famille ; appelé par U.parQuestion (cadres des jeux) et par U.serie.
   Un jeu qui ne l'appelle pas change de famille après chaque bonne réponse. */
(function (MJ) {
  const U = MJ.U, duSite = U.sound;
  /* fin : [fichier, volume] */
  const AMBIANCES = {
    piano: { familles: ['express/f-piano', 'express/f-cordes'], fin: ['express/e-preuve', .6] },
    opera: { familles: ['opera/f-harpe', 'opera/f-pizzicati', 'opera/f-celesta'], fin: ['opera/bravo', .6] },
    jazz: { familles: ['vertigo/f-jazz', 'vertigo/f-vibra', 'vertigo/f-cuivres'], fin: ['vertigo/etoile', .7] },
    marin: { familles: ['ys/f-goutte', 'ys/f-coquille', 'ys/f-nacre'], fin: ['ys/perles', 1] },
    pirates: { familles: ['corail/f-bambou', 'corail/f-corde', 'corail/f-pirate'], fin: ['corail/tresor', .5] }
  };
  /* Univers de chaque ambiance (champ theme de data.js) ; un univers absent d'ici prend le piano */
  const THEMES = {
    piano: 'musee rails temps sentier clinique detective aeroport batisseurs vitraux montgolfieres manoir himalaya inventeurs globe chantier montagne',
    opera: 'dragons cirque jouets carnaval cerfvolant ruche jardin magie chateau orchestre oeufs bonbons foret grece patinoire theatre lutins',
    jazz: 'patisserie stade skate pompiers demenageurs grandprix jetons station pizzeria football velo monstres agents robots foire farwest cinema arcade heros',
    marin: 'observatoire etang banquise labo abysses mars ocean espace chimie insectes',
    pirates: 'zoo potager cabanes epices savane pirates ferme ninja caravane volcan egypte explorateurs dinos vikings'
  };
  const PLAGES = { pop: [0, .6], flip: [0, .6], good: [3, 1.6], bad: [11, 1.2] };   // [début, pas] dans chaque fichier, en secondes
  const FLIP = .45;   // volume du glissement, par rapport au clic
  const octets = {}, decodes = {}, avant = {};
  let C = null, famille = null, annonce = false, trouve = false, servie = true, dernierFlip = -1e9, finEnCours = null;
  const hasard = L => L[Math.floor(Math.random() * L.length)];
  const college = () => /^#\/[3-6]e\//.test(location.hash);
  function ambiance() {
    const [, n, c] = location.hash.split('/'), ch = MJ.DATA && MJ.DATA.chapitre(n, c), t = ch && ch.theme;
    return AMBIANCES[Object.keys(THEMES).find(a => THEMES[a].split(' ').includes(t)) || 'piano'];
  }
  /* Les fichiers de l'ambiance sont téléchargés à l'ouverture du jeu, puis décodés au premier toucher */
  function telecharger() {
    if (U.muted || !college() || location.hash.split('/').length < 4 || location.protocol === 'file:') return [];
    const a = ambiance(), L = [...a.familles, a.fin[0]];
    L.forEach(f => {
      if (!octets[f]) octets[f] = fetch('sons/' + f + '.mp3').then(r => { if (!r.ok) throw new Error(f); return r.arrayBuffer(); }).catch(() => { delete octets[f]; });
    });
    return L;
  }
  function charger() {
    const L = telecharger(); if (!L.length) return;
    try {
      if (!C) C = new (window.AudioContext || window.webkitAudioContext)();
      L.forEach(f => {
        if (decodes[f] !== undefined || !octets[f]) return;
        decodes[f] = null;   // en cours
        octets[f].then(b => C.decodeAudioData(b.slice(0))).then(b => { decodes[f] = b; }).catch(() => { delete decodes[f]; });
      });
    } catch (e) { /* pas de son */ }
  }
  function changer() {
    const P = college() ? ambiance().familles.filter(f => decodes[f]) : [];
    if (!servie && P.includes(famille)) return;   // deux annonces de suite : la famille n'a pas encore servi
    const M = P.filter(f => f !== famille);
    famille = hasard(M.length ? M : P) || null; trouve = false; servie = false;
  }
  U.nouvelleQuestion = () => { annonce = true; changer(); };
  window.addEventListener('hashchange', () => { annonce = false; servie = true; telecharger(); changer(); });
  document.addEventListener('DOMContentLoaded', telecharger);
  ['pointerdown', 'keydown'].forEach(e => document.addEventListener(e, charger, true));

  function jouer(f, volume, debut, duree) {
    if (C.state === 'suspended') C.resume();
    const s = C.createBufferSource(), g = C.createGain();
    s.buffer = decodes[f]; g.gain.value = volume; s.connect(g).connect(C.destination);
    if (duree) s.start(0, debut, duree); else s.start(0);
    return s;
  }
  U.sound = function (type) {
    if (U.muted) return;
    const plage = PLAGES[type];
    if (!college() || (!plage && type !== 'win')) return duSite(type);
    charger();
    try {
      if (type === 'win') {
        const [f, volume] = ambiance().fin; if (!decodes[f]) return duSite(type);
        if (finEnCours) finEnCours.stop();
        finEnCours = jouer(f, volume); return;
      }
      if (type === 'flip') {   // un curseur que l'on fait glisser en envoie beaucoup
        const t = performance.now(); if (t - dernierFlip < 140) return; dernierFlip = t;
      }
      if (!famille || (trouve && !annonce)) changer();
      if (type === 'good') trouve = true;
      if (!famille) return duSite(type);
      servie = true;
      const i = hasard([0, 1, 2, 3, 4].filter(k => famille + k !== avant[type])); avant[type] = famille + i;
      jouer(famille, type === 'flip' ? FLIP : 1, plage[0] + i * plage[1], plage[1] - .05);
    } catch (e) { /* son indisponible : on ignore */ }
  };
})(window.MJ);
