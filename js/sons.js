/* Clics (pop), bonnes réponses (good) et erreurs (bad) des jeux du collège : un son tiré au hasard dans une famille,
   jamais deux fois de suite le même. La famille (carillon, bulles ou vaisseau) reste la même pendant toute une question.
   Mêmes fichiers que les escape games (escape/sons.js) : 5 clics (toutes les 0,6 s), 5 bonnes réponses (toutes les 1,6 s),
   5 erreurs (toutes les 1,2 s). À charger juste après ui.js, car beaucoup de jeux gardent U.sound dans une constante.
   Le primaire garde ses sons (js/games/jungle-sons.js). Sans réseau, les sons de ui.js prennent le relais.
     U.nouvelleQuestion()   change de famille ; appelé par U.parQuestion (cadres des jeux) et par U.serie.
   Un jeu qui ne l'appelle pas change de famille après chaque bonne réponse. */
(function (MJ) {
  const U = MJ.U, duSite = U.sound, S = 'sons/reponses/';
  const FAMILLES = ['carillon', 'bulles', 'vaisseau'];   // pour écarter une famille, l'enlever d'ici
  const PLAGES = { pop: [0, .6], good: [3, 1.6], bad: [11, 1.2] };   // [début, pas] dans chaque fichier, en secondes
  const decodes = {}, avant = {};
  let C = null, famille = null, annonce = false, trouve = false, servie = true;
  const college = () => /^#\/[3-6]e\//.test(location.hash);
  const hasard = L => L[Math.floor(Math.random() * L.length)];

  function charger() {
    if (C || U.muted || !college() || location.protocol === 'file:') return;
    try {
      C = new (window.AudioContext || window.webkitAudioContext)();
      FAMILLES.forEach(f => fetch(S + f + '.mp3').then(r => { if (!r.ok) throw new Error(f); return r.arrayBuffer(); })
        .then(b => C.decodeAudioData(b)).then(b => { decodes[f] = b; }).catch(() => {}));
    } catch (e) { /* pas de son */ }
  }
  function changer() {
    if (!servie && famille) return;   // deux annonces de suite : la famille n'a pas encore servi
    const L = FAMILLES.filter(f => decodes[f]), M = L.filter(f => f !== famille);
    famille = hasard(M.length ? M : L) || null; trouve = false; servie = false;
  }
  U.nouvelleQuestion = () => { annonce = true; changer(); };
  window.addEventListener('hashchange', () => { annonce = false; changer(); });
  ['pointerdown', 'keydown'].forEach(e => document.addEventListener(e, charger, true));

  U.sound = function (type) {
    if (U.muted) return;
    const plage = PLAGES[type];
    if (!plage || !college()) return duSite(type);
    charger();
    if (!famille || (trouve && !annonce)) changer();
    if (type === 'good') trouve = true;
    if (!famille) return duSite(type);
    servie = true;
    try {
      if (C.state === 'suspended') C.resume();
      const i = hasard([0, 1, 2, 3, 4].filter(k => famille + k !== avant[type])), s = C.createBufferSource();
      avant[type] = famille + i;
      s.buffer = decodes[famille]; s.connect(C.destination);
      s.start(0, plage[0] + i * plage[1], plage[1] - .05);
    } catch (e) { /* son indisponible : on ignore */ }
  };
})(window.MJ);
