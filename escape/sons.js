/* Bruitages des escape games : montages courts de sons CC0 (banque OpenGameArt), aigus coupés et volume doux.
   E.bruitage('laser') en joue un ; le bouton du son les coupe. Sources : js/art/astro6.js et page des crédits. */
(function (MJ) {
  const E = MJ.Escape, S = '../../sons/', BRUITS = E.BRUITS = {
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
      E.silence(); const s = C.createBufferSource(), g = C.createGain(); s.buffer = b; g.gain.value = .9; s.connect(g).connect(C.destination); s.start(); E.enCours = { s, g }; baisser(b.duration);
    } catch (e) { /* son indisponible : on ignore */ }
  };
  /* Coupe en douceur le bruitage en cours (bouton « Passer », son coupé) */
  E.silence = () => { if (!E.enCours) return; const { s, g } = E.enCours, t = C.currentTime; g.gain.setTargetAtTime(0, t, .06); s.stop(t + .4); E.enCours = null; };

  /* ---------- Fond sonore (facultatif) ----------
     E.fonds({ nom: ['dossier/fichier.mp3', durée de la boucle en s] }, voulu) : voulu() renvoie { noms: [...], force: 0 à 1 } ou null pour le silence.
     Chaque fichier contient 0,5 s de la boucle en plus de chaque côté, donc aucun raccord ne s’entend. Le fond baisse tout seul pendant un bruitage. */
  const FONDS = E.FONDS = {}, pistes = {}; let bus = null, calme = 0;
  const baisser = d => { if (C) calme = Math.max(calme, C.currentTime + d * .8); };
  const chargerFond = n => { const p = pistes[n] = { g: null, s: null }; lire(FONDS[n][0]).then(b => C.decodeAudioData(b)).then(b => { p.g = C.createGain(); p.g.gain.value = 0; p.g.connect(bus); p.s = C.createBufferSource(); p.s.buffer = b; p.s.loop = true; p.s.loopStart = .5; p.s.loopEnd = .5 + FONDS[n][1]; p.s.connect(p.g); p.s.start(0, .5); }).catch(() => {}); };
  E.fonds = (L, voulu) => {
    Object.entries(L).forEach(([n, [f, d]]) => { FONDS[n] = [f.startsWith('data:') ? f : S + f, d]; });
    try { E.sansFond = localStorage.getItem('mj.escape.fond') === '0'; } catch { E.sansFond = false; }
    setInterval(() => {
      if (!C || C.state !== 'running') return; if (!bus) { bus = C.createGain(); bus.connect(C.destination); }
      const v = MJ.U.muted || E.sansFond || document.hidden ? null : voulu(), t = C.currentTime; bus.gain.setTargetAtTime(v ? v.force * (t < calme ? .3 : 1) : 0, t, v ? .35 : .12);
      if (v) v.noms.forEach(n => { if (!pistes[n]) chargerFond(n); });
      // une piste inaudible depuis longtemps s’arrête, pour ne pas fatiguer un petit appareil
      Object.entries(pistes).forEach(([n, p]) => { if (!p.g) return; const oui = v && v.noms.includes(n); if (oui) p.vu = t; if (v || MJ.U.muted) p.g.gain.setTargetAtTime(oui ? 1 : 0, t, .7); if (t - (p.vu || 0) > 20) { p.s.stop(); delete pistes[n]; } });
    }, 250);
    document.addEventListener('visibilitychange', () => { if (bus) bus.gain.setTargetAtTime(0, C.currentTime, .05); });
  };
  E.basculerFond = () => { E.sansFond = !E.sansFond; try { localStorage.setItem('mj.escape.fond', E.sansFond ? '0' : '1'); } catch { /* réglage non gardé */ } return !E.sansFond; };

  /* ---------- Clics, bonnes réponses et erreurs : un son tiré au hasard, jamais deux fois de suite le même ----------
     La famille reste la même pendant toute une épreuve ; elle change à l’ouverture de l’épreuve suivante.
     Un fichier par famille : 5 clics (toutes les 0,6 s), 5 bonnes réponses (toutes les 1,6 s), 5 erreurs (toutes les 1,2 s). Pour écarter une famille,
     l’enlever de cette liste. */
  const FAMILLES = E.FAMILLES = {
    carillon: S + 'reponses/carillon.mp3',
    bulles: S + 'reponses/bulles.mp3',
    vaisseau: S + 'reponses/vaisseau.mp3'
  };
  /* Un jeu peut avoir ses propres familles : E.familles({ nom: 'dossier/fichier.mp3', … }, () => ['noms permis ici']) */
  let permises = null;
  E.familles = (L, choisir) => { Object.keys(FAMILLES).forEach(n => { delete FAMILLES[n]; delete BRUITS[n]; }); Object.entries(L).forEach(([n, f]) => { FAMILLES[n] = BRUITS[n] = S + f; }); permises = choisir || null; };
  const U = MJ.U, duSite = U.sound, avant = {}; let dernier = -1, famille = null;
  Object.assign(BRUITS, FAMILLES);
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
