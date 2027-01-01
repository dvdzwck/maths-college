/* Bruitages des escape games : montages courts de sons CC0 (banque OpenGameArt), aigus coupés et volume doux.
   E.bruitage('laser') en joue un ; le bouton du son les coupe. Sources : js/art/astro6.js et page des crédits. */
(function (MJ) {
  const E = MJ.Escape, U = MJ.U, S = '../../sons/', BRUITS = E.BRUITS = {
    porte: S + 'astro/porte.mp3',
    courant: S + 'astro/courant.mp3',
    antenne: S + 'astro/antenne.mp3',
    sonar: S + 'astro/sonar.mp3',
    leviers: S + 'astro/leviers.mp3',
    eau: S + 'astro/eau.mp3',
    reacteur: S + 'astro/reacteur.mp3',
    soudure: S + 'astro/soudure.mp3',
    laser: S + 'astro/laser.mp3',
    bouclier: S + 'astro/bouclier.mp3',
    ventilateur: S + 'astro/ventilateur.mp3',
    balayage: S + 'astro/balayage.mp3',
    oxygene: S + 'astro/oxygene.mp3',
    moteurs: S + 'astro/moteurs.mp3',
    saut: S + 'astro/saut.mp3'
  };
  /* Un autre jeu remplace la liste par la sienne : E.bruits({ porte: 'pyramide/porte.mp3', … }) */
  E.bruits = L => { Object.keys(BRUITS).forEach(n => { if (!FAMILLES[n]) delete BRUITS[n]; }); Object.entries(L).forEach(([n, f]) => { BRUITS[n] = f.startsWith('data:') ? f : S + f; }); };
  const prets = {}, decodes = {}; let C = null;
  /* La version en un seul fichier contient les sons en base64 : on les décode sans passer par le réseau */
  const lire = async u => u.startsWith('data:') ? Uint8Array.from(atob(u.split(',')[1]), c => c.charCodeAt(0)).buffer : (await fetch(u)).arrayBuffer();
  const charger = n => prets[n] || (prets[n] = lire(BRUITS[n]).then(b => C.decodeAudioData(b)).then(b => decodes[n] = b).catch(() => null));
  E.preparer = () => { if (C) return; try { C = new (window.AudioContext || window.webkitAudioContext)(); Object.keys(BRUITS).forEach(charger); } catch (e) { /* pas de son */ } };

  E.bruitage = async function (nom) {
    dernier = performance.now(); if (MJ.U.muted) return;
    if (nom === 'cristal') { MJ.U.sound('win'); return; }
    if (!BRUITS[nom]) return;
    try {
      E.preparer(); if (!C) return;
      if (C.state === 'suspended') C.resume();
      const demande = Date.now(), b = await charger(nom); if (!b || Date.now() - demande > 600 || MJ.U.muted) return;
      E.silence(); const s = C.createBufferSource(), g = C.createGain(); s.buffer = b; g.gain.value = .9; s.connect(g).connect(C.destination); s.start(); E.enCours = { s, g };
    } catch (e) { /* son indisponible : on ignore */ }
  };
  /* Coupe en douceur le bruitage en cours (bouton « Passer », son coupé) */
  E.silence = () => { if (!E.enCours) return; const { s, g } = E.enCours, t = C.currentTime; g.gain.setTargetAtTime(0, t, .06); s.stop(t + .4); E.enCours = null; };

  /* Morceau de musique d’un objet du décor : E.musique('piano', 'express/piano.mp3') le lance (chargé seulement à ce moment-là) et renvoie true ;
     toucher le même objet l’arrête. Le morceau s’arrête aussi en changeant de lieu, en ouvrant une épreuve ou en coupant le son.
     E.joue contient la zone qui joue ; pendant ce temps, elle porte la classe « joue ». */
  const morceaux = {}; let source = null, demandeM = 0;
  const marquer = () => document.querySelectorAll('.scene [data-z]').forEach(g => g.classList.toggle('joue', g.dataset.z === E.joue));
  E.finMusique = () => { demandeM++; E.joue = null; marquer(); if (fondVoulu) E.fond(fondVoulu); if (!source) return; const { s, g } = source; source = null; s.onended = null; g.gain.setTargetAtTime(0, C.currentTime, .12); s.stop(C.currentTime + .8); };
  E.musique = (zone, fichier) => {
    dernier = performance.now(); const meme = E.joue === zone; E.finMusique(); if (meme || U.muted) return false;
    E.preparer(); if (!C) return false; if (C.state === 'suspended') C.resume();
    E.joue = zone; marquer(); if (fondVoulu) E.fond(fondVoulu); const moi = demandeM, u = S + fichier;
    (morceaux[u] || (morceaux[u] = lire(u).then(b => C.decodeAudioData(b)))).then(b => {
      if (moi !== demandeM) return; const s = C.createBufferSource(), g = C.createGain(); s.buffer = b; g.gain.value = .85; s.connect(g).connect(C.destination); s.onended = () => { source = null; E.finMusique(); }; s.start(); source = { s, g };
    }).catch(() => { delete morceaux[u]; if (moi === demandeM) E.finMusique(); });
    return true;
  };

  /* Musique de fond, comme dans un film : jeu.fond(partie) donne le nom d’une boucle de E.fonds (ou null), choisie selon le lieu et le moment.
     E.fonds({ enquete: ['express/fond-enquete.mp3', 41.74, .2] }) : fichier, durée de la boucle, volume. Le fichier a 0,5 s de musique avant et après la boucle.
     E.fond(nom, part) passe d’une boucle à l’autre en fondu ; part (0 à 1) la baisse pendant une épreuve ou une animation. Un instrument qui joue la coupe. */
  let FONDS = {}, fondActuel = null, fondVoulu = null, fondPart = 1;
  E.fonds = L => { FONDS = L; };
  E.sansFond = false; try { E.sansFond = localStorage.getItem('mj.sansfond') === '1'; } catch {}
  const volumeFond = () => E.joue || U.muted || E.sansFond ? 0 : FONDS[fondVoulu][2] * fondPart;
  E.fond = (nom, part = fondPart) => {
    fondPart = part; if (!FONDS[nom] || U.muted || E.sansFond) nom = null;
    if (nom !== fondVoulu) {
      fondVoulu = nom; const f = fondActuel; fondActuel = null;
      if (f) { f.g.gain.setTargetAtTime(0, C.currentTime, .35); f.s.stop(C.currentTime + 2.5); }
      if (!nom) return; E.preparer(); if (!C) return; const [u, duree] = FONDS[nom];
      (morceaux[u] || (morceaux[u] = lire(S + u).then(b => C.decodeAudioData(b)))).then(b => {
        if (fondVoulu !== nom || fondActuel) return; const s = C.createBufferSource(), g = C.createGain(); s.buffer = b; s.loop = true; s.loopStart = .5; s.loopEnd = .5 + duree;
        g.gain.value = 0; s.connect(g).connect(C.destination); s.start(0, .5 + C.currentTime % duree); /* calée sur l’horloge : deux boucles de même durée s’enchaînent sans reprise */ fondActuel = { s, g }; g.gain.setTargetAtTime(fondActuel.v = volumeFond(), C.currentTime, .6);
      }).catch(() => { delete morceaux[u]; });
    } else if (fondActuel) { const v = volumeFond(); if (v !== fondActuel.v) fondActuel.g.gain.setTargetAtTime(fondActuel.v = v, C.currentTime, .25); }
  };
  document.addEventListener('visibilitychange', () => { if (C) document.hidden ? C.suspend() : C.resume(); });

  /* ---------- Clics, bonnes réponses et erreurs : un son tiré au hasard, jamais deux fois de suite le même ----------
     La famille reste la même pendant toute une épreuve ; elle change à l’ouverture de l’épreuve suivante.
     Un fichier par famille : 5 clics (toutes les 0,6 s), 5 bonnes réponses (toutes les 1,6 s), 5 erreurs (toutes les 1,2 s). Pour écarter une famille,
     l’enlever de cette liste. */
  const FAMILLES = E.FAMILLES = {
    carillon: S + 'reponses/carillon.mp3',
    bulles: S + 'reponses/bulles.mp3',
    vaisseau: S + 'reponses/vaisseau.mp3'
  };
  const duSite = U.sound, avant = {}; let dernier = -1, famille = null;
  Object.assign(BRUITS, FAMILLES);
  /* Un jeu peut avoir ses propres familles, dans son thème : E.familles({ piano: 'express/f-piano.mp3', … }) remplace celles des mini-jeux.
     Même découpage des fichiers ; outil : sons-train.py (dossier du projet). */
  let permises = null; // E.familles(L, () => ['noms permis ici']) : facultatif, des familles différentes selon le lieu
  E.familles = (L, choisir) => { permises = choisir || null; Object.keys(FAMILLES).forEach(n => { delete FAMILLES[n]; delete BRUITS[n]; }); Object.entries(L).forEach(([n, f]) => { FAMILLES[n] = S + f; }); Object.assign(BRUITS, FAMILLES); };
  /* Appelé par le moteur à l’ouverture d’une épreuve */
  let question = null; // rouvrir la même épreuve garde sa famille
  E.changerFamille = id => { if (id && id === question && famille) return; if (id) question = id; const L = Object.keys(FAMILLES).filter(f => decodes[f] && (!permises || permises().includes(f))), M = L.filter(f => f !== famille), P = M.length ? M : L; famille = P.length ? P[Math.floor(Math.random() * P.length)] : null; };
  const tirer = type => {
    dernier = performance.now(); if (U.muted) return;
    // pas encore chargés (tout premier clic) : le son du site prend le relais
    if (!C) E.preparer(); if (!famille) E.changerFamille();
    const f = famille, L = [0, 1, 2, 3, 4].filter(i => f + ',' + i !== avant[type]); if (!f) { duSite({ bien: 'good', faux: 'bad', clic: 'pop' }[type]); return; }
    const i = L[Math.floor(Math.random() * L.length)], s = C.createBufferSource(); avant[type] = f + ',' + i;
    if (C.state === 'suspended') C.resume();
    s.buffer = decodes[f]; s.connect(C.destination); const [debut, pas] = { clic: [0, .6], bien: [3, 1.6], faux: [11, 1.2] }[type]; s.start(0, debut + i * pas, pas - .05);
  };
  U.sound = type => { if (type === 'good') tirer('bien'); else if (type === 'pop') tirer('clic'); else if (type === 'bad') tirer('faux'); else { dernier = performance.now(); duSite(type); } };
  // tout bouton ou objet touché fait un clic, sauf si l’action vient déjà de jouer un son
  document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('button, [data-z]'); if (t && performance.now() - dernier > 60) tirer('clic'); });
})(window.MJ);
