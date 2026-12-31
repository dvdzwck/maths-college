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
  const prets = {}; let C = null;
  /* La version en un seul fichier contient les sons en base64 : on les décode sans passer par le réseau */
  const lire = async u => u.startsWith('data:') ? Uint8Array.from(atob(u.split(',')[1]), c => c.charCodeAt(0)).buffer : (await fetch(u)).arrayBuffer();
  const charger = n => prets[n] || (prets[n] = lire(BRUITS[n]).then(b => C.decodeAudioData(b)).catch(() => null));

  E.bruitage = async function (nom) {
    if (MJ.U.muted) return;
    if (nom === 'cristal') { MJ.U.sound('win'); return; }
    if (!BRUITS[nom]) return;
    try {
      if (!C) { C = new (window.AudioContext || window.webkitAudioContext)(); Object.keys(BRUITS).forEach(charger); }
      if (C.state === 'suspended') C.resume();
      const demande = Date.now(), b = await charger(nom); if (!b || Date.now() - demande > 600 || MJ.U.muted) return;
      E.silence(); const s = C.createBufferSource(), g = C.createGain(); s.buffer = b; g.gain.value = .9; s.connect(g).connect(C.destination); s.start(); E.enCours = { s, g };
    } catch (e) { /* son indisponible : on ignore */ }
  };
  /* Coupe en douceur le bruitage en cours (bouton « Passer », son coupé) */
  E.silence = () => { if (!E.enCours) return; const { s, g } = E.enCours, t = C.currentTime; g.gain.setTargetAtTime(0, t, .06); s.stop(t + .4); E.enCours = null; };
})(window.MJ);
