/* Mini-jeu « Le crayon laser » (6e · points et droites, construire).
   Un message codé demande trois tracés : on choisit l'outil (droite, demi-droite, segment), puis on touche les deux étoiles.
   Pour une demi-droite, on commence par l'origine. Série de 6 constellations sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  let W = 640, H = 360, ecartMin = 140;
  const COUL = ['bleu', 'rouge', 'vert'];

  function tirer() {
    const { lettres, dDroite, dist } = MJ.Ciel;
    for (;;) {
      const n = pick([3, 4]), nm = lettres(n), pts = {};
      const L = [];
      for (let i = 0; i < 300 && L.length < n; i++) { const p = [rand(70, W - 70), rand(60, H - 60)]; if (L.every(q => dist(p, q) > ecartMin) && !L.some((a, x) => L.some((b, y) => y > x && Math.min(dDroite(p, a, b), dDroite(a, p, b), dDroite(b, p, a)) < 55))) L.push(p); }
      if (L.length < n) continue;
      L.forEach((p, i) => { pts[nm[i]] = p; });
      const paires = shuffle(nm.flatMap((a, i) => nm.slice(i + 1).map(b => shuffle([a, b])))).slice(0, 3);
      const ordres = shuffle(['d', 'dd', 's']).map((t, i) => ({ t, a: paires[i][0], b: paires[i][1], mots: i === 1 && Math.random() < .6 }));
      return { pts, ordres };
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    if (innerWidth < 620) [W, H, ecartMin] = [430, 380, 115];   // téléphone : cadre moins large, donc étoiles et lettres plus grandes
    const { fig, T, ecrire, phrase, NOM, ecoute } = MJ.Ciel;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 6, classe: 'ob-stage', titre: 'Le crayon laser', bouton: '✏️ Allumer le laser', titreFin: 'Toutes les figures sont tracées !', unite: ['figure réussie', 'figures réussies'],
      consigne: 'Choisis l’outil, puis touche les deux étoiles.',
      regles: ['Suis le message codé : choisis <strong>droite</strong>, <strong>demi-droite</strong> ou <strong>segment</strong>, puis touche les deux étoiles.', 'Pour une demi-droite, touche d’abord son <strong>origine</strong>.'],
      tour(api) {
        const E = tirer();
        let k = 0, outil = null, un = null, rates = 0, fait = false;
        const zone = h('div', { class: 'ob-ciel' }), liste = h('ol', { class: 'ob-ordres' }), traits = [];
        const icone = t => fig({ w: 92, h: 34, fond: false, pts: { _a: [24, 17], _b: [68, 17] }, traits: [{ t, p: ['_a', '_b'] }], classe: 'ob-outil' });
        const outils = h('div', { class: 'ob-outils' }, ['d', 'dd', 's'].map(t => h('button', { class: 'fo-rep', type: 'button', 'data-t': t, 'aria-pressed': 'false', html: `${icone(t)}${NOM[t]}`, onclick: () => { if (fait) return; outil = t; un = null; dessiner(); api.info.textContent = t === 'dd' ? 'Touche l’origine, puis l’autre étoile.' : 'Touche les deux étoiles.'; } })));
        function dessiner() {
          zone.innerHTML = fig({ w: W, h: H, nuit: true, pts: E.pts, traits, clic: !fait, choisis: un ? [un] : [], aria: 'Le ciel et ses étoiles' });
          liste.replaceChildren(...E.ordres.map((o, i) => h('li', { class: i < k ? 'ob-fait' : i === k && !fait ? 'ob-ici' : '', html: T(o.mots ? phrase(o.t, o.a, o.b) : `$${ecrire(o.t, o.a, o.b)}$`) })));
          outils.querySelectorAll('button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.t === outil); b.classList.toggle('rj-choisi', b.dataset.t === outil); });
        }
        const poser = (o, i) => traits.push({ t: o.t, p: [o.a, o.b], c: COUL[i], cl: 'ob-laser' });
        ecoute(zone, p => {
          if (fait || api.fini()) return;
          if (!outil) { api.info.textContent = 'Choisis d’abord un outil : droite, demi-droite ou segment.'; return; }
          if (!un) { un = p; return dessiner(); }
          if (un === p) { un = null; return dessiner(); }
          const o = E.ordres[k], memes = [un, p].sort().join('') === [o.a, o.b].sort().join(''), ok = outil === o.t && memes && (o.t !== 'dd' || un === o.a);
          const quoi = `$${ecrire(o.t, o.a, o.b)}$ est ${phrase(o.t, o.a, o.b)}.`, trace = { t: outil, p: [un, p], c: '#ff6b6b', dash: true };
          un = null;
          if (!ok && !rates++) {
            traits.push(trace); dessiner(); traits.pop();
            return api.essai(T(outil !== o.t ? 'Ce n’est pas le bon outil : regarde bien les crochets et les parenthèses.' : !memes ? 'Ce ne sont pas les bonnes étoiles.' : `L’origine est $${o.a}$ : c’est elle qu’on touche en premier.`));
          }
          if (!ok) { fait = true; E.ordres.slice(k).forEach((x, i) => poser(x, k + i)); k = 3; outils.remove(); dessiner(); api.faux(T(quoi)); return api.continuer(); }
          poser(o, k); k++; outil = null; MJ.U.sound('pop');
          if (k < 3) { dessiner(); api.info.innerHTML = 'Bien tracé ! Passe au tracé suivant.'; return; }
          fait = true; outils.remove(); dessiner();
          api.bon('Le message est respecté.'); api.continuer();
        });
        api.stage.replaceChildren(h('div', { class: 'ob-msg' }, h('img', { src: art.img.hibou, alt: '' }), h('div', {}, h('b', {}, 'Trace, dans l’ordre :'), liste)), outils, zone);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ob-trace'] = mount;
  MJ.GAMES['ob-trace'].tirer = tirer;   // pour les vérifications
})(window.MJ);
