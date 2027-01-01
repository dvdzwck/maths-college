/* L’orchestre de l’usine : une valse en six pistes jouées ensemble (sons/choco/v0…v5), composée pour le jeu (outil sons-chocolaterie.py).
   v0 = les pistons et les cliquets ; v1 à v4 = un pupitre par atelier, qui monte à chaque machine réparée ; v5 = le grand orgue.
   Comme au cinéma, la musique suit l’action : elle dérape pendant la panne et à chaque erreur, s’adoucit pendant une énigme et presse le pas à la fin du temps.
   Remplace E.fond (escape/sons.js), appelé par le moteur avec null (silence) ou un nom, et une part (0 à 1). À charger après sons.js. */
(function (MJ) {
  const E = MJ.Escape, U = MJ.U, DEBUT = 1, DUREE = 38.4, S = '../../sons/choco/';
  const PISTES = E.MORCEAUX = Object.fromEntries([...[0, 1, 2, 3, 4, 5].map(i => 'v' + i), ...[1, 2, 3, 4].map(i => 'hoquet' + i)].map(n => [n, S + n + '.mp3']));
  const lire = async u => u.startsWith('data:') ? Uint8Array.from(atob(u.split(',')[1]), c => c.charCodeAt(0)).buffer : (await fetch(u)).arrayBuffer();
  let C = null, maitre, pistes = null, sons = {}, voulu = null, part = 1, derape = 0, panne = false, prochain = 0;
  const ATELIERS = E.ATELIERS = { feves: ['pointeuse', 'sacs', 'four'], melanges: ['doseur', 'pompe', 'pupitre'], moules: ['bras', 'presse', 'plateau'], finitions: ['balance', 'triage', 'glaceuse'] };
  const volumes = () => { if (!E.etat()) return [0, 0, 0, 0, 0, 0]; if (!E.fait('commande')) return [.9, .8, .7, .7, .8, 0]; return [1, ...Object.values(ATELIERS).map(L => [0, .45, .75, 1][L.filter(E.fait).length]), E.fait('orgue') ? 1 : 0]; };
  async function demarrer() {
    if (C) return; try { C = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    maitre = C.createGain(); maitre.gain.value = 0; maitre.connect(C.destination);
    try { await Promise.all(Object.entries(PISTES).map(async ([n, u]) => { sons[n] = await C.decodeAudioData(await lire(u)); })); } catch (e) { return; }
    const t = C.currentTime + .1, v = volumes();
    pistes = [0, 1, 2, 3, 4, 5].map(i => { const s = C.createBufferSource(), g = C.createGain(); s.buffer = sons['v' + i]; s.loop = true; s.loopStart = DEBUT; s.loopEnd = DEBUT + DUREE; g.gain.value = v[i]; s.connect(g).connect(maitre); s.start(t, DEBUT); return { s, g }; });
    regler();
  }
  function regler() {
    if (!pistes) return; const t = C.currentTime, tu = !voulu || U.muted || E.sansFond || E.joue || panne, e = E.etat();
    maitre.gain.setTargetAtTime(tu ? 0 : .62 * part, t, tu ? .25 : .5);
    if (panne) return; const v = volumes(); pistes.forEach((p, i) => p.g.gain.setTargetAtTime(v[i], t, 1.1));
    if (performance.now() > derape) pistes.forEach(p => p.s.playbackRate.setTargetAtTime(e && e.reste < 300 && !e.fini ? 1.07 : 1, t, .12));
  }
  E.fond = (nom, p = part) => { if (nom) demarrer(); voulu = nom; part = p; regler(); };
  const musique = E.musique; E.musique = (...a) => { const r = musique(...a); regler(); return r; };
  /* Une erreur : le disque ralentit un court instant, puis repart */
  const son = U.sound; U.sound = type => { son(type); if (type === 'bad' && pistes && !panne) { derape = performance.now() + 420; pistes.forEach(p => p.s.playbackRate.setTargetAtTime(.74, C.currentTime, .05)); setTimeout(regler, 460); } };
  /* La grande panne : tout l’orchestre s’essouffle, puis il ne reste que les pistons */
  E.grandePanne = () => { if (!pistes) return; const t = C.currentTime; derape = performance.now() + 5200; pistes.forEach(p => { p.s.playbackRate.cancelScheduledValues(t); p.s.playbackRate.setTargetAtTime(.25, t, .55); }); setTimeout(() => { panne = true; regler(); }, 1300); setTimeout(() => { panne = false; derape = 0; pistes.forEach(p => { p.s.playbackRate.value = 1; }); regler(); }, 5200); };
  /* De temps en temps, une machine encore détraquée hoquète */
  setInterval(() => { const e = E.etat(); if (!pistes || !voulu || part < 1 || U.muted || E.sansFond || E.joue || document.hidden || !E.fait('commande') || !(ATELIERS[e.lieu] || []).some(z => !E.fait(z)) || performance.now() < prochain) return; prochain = performance.now() + 9000 + Math.random() * 9000; const s = C.createBufferSource(), g = C.createGain(); s.buffer = sons['hoquet' + (1 + Math.floor(Math.random() * 4))]; g.gain.value = .8; s.connect(g).connect(C.destination); s.start(); }, 1500);
  document.addEventListener('visibilitychange', () => { if (C) document.hidden ? C.suspend() : C.resume(); });
  document.addEventListener('pointerdown', () => { if (C && C.state === 'suspended' && !document.hidden) C.resume(); });
})(window.MJ);
