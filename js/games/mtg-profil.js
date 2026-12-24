/* Mini-jeu « Le carnet de vol » (4e · proportionnalité et fonctions, partie III : lire un graphique).
   La courbe donne l'altitude du ballon au cours du temps. Tantôt on lit une altitude ou une durée, tantôt on amène le ballon au bon instant.
   Jeu de réflexion : 8 lectures sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;
  const REP = { nx: 10, ny: 13, py: 10, ey: 2, u: 46, v: 20, lx: 'temps (min)', ly: 'altitude (m)' };
  const base = V => ({ ...REP, alt: 'Altitude du ballon, en mètres, en fonction du temps, en minutes', courbes: [{ pts: V.map((y, i) => [i, y]) }] });

  /* { V, consigne, place: minute à atteindre } ou { V, consigne, bon, faux: [...], u, repere } */
  function tirer(genre) {
    const { VOLS, instants, paliers } = MJ.Montg, V = pick(VOLS);
    if (genre === 'place') {
      const L = [...new Set(V)].filter(y => { const t = instants(V, y); return t && t.length === 1 && t[0] > 0; }), y = pick(L);
      if (y == null) return tirer(genre);
      return { V, genre, consigne: `Quand le ballon est-il à <strong>${y} m</strong> d’altitude ?`, place: V.indexOf(y), repere: [V.indexOf(y), y], why: `On part de ${y} sur l’axe vertical, on rejoint la courbe et on descend : ${V.indexOf(y)} min.` };
    }
    if (genre === 'altitude') {
      const x = pick([1, 2, 3, 7, 8, 9]), y = V[x];
      return { V, genre, consigne: `À quelle altitude est le ballon au bout de <strong>${x} min</strong> ?`, bon: y, faux: [y + 10, y - 10, y + 20, y - 20].filter(z => z >= 0 && z <= 130), u: 'm', repere: [x, y], why: `On part de ${x} sur l’axe horizontal, on rejoint la courbe et on lit ${y} m sur l’axe vertical.` };
    }
    if (genre === 'max') {
      const y = Math.max(...V), d = V.indexOf(y);
      return { V, genre, consigne: 'Quelle est la plus grande altitude atteinte ?', bon: y, faux: [y - 10, y - 20, y + 10].filter(z => z > 0), u: 'm', repere: [d, y], why: `Le point le plus haut de la courbe est à ${y} m.` };
    }
    const P = paliers(V), [d, f] = P.reduce((a, b) => (b[1] - b[0] > a[1] - a[0] ? b : a));
    if (P.filter(p => p[1] - p[0] === f - d).length > 1) return tirer(genre);
    return { V, genre, consigne: 'Combien de temps dure la <strong>plus longue pause</strong> à altitude constante ?', bon: f - d, faux: [1, 2, 3, 4, 5, f].filter(z => z !== f - d), u: 'min', bande: [d, f], why: `La courbe est horizontale entre ${d} min et ${f} min : ${f} − ${d} = ${f - d} min.` };
  }

  function mount(root, { art, scoreId, backHref }) {
    const M = MJ.Montg; let sac = [], avant = '';
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'mtg-stage', titre: 'Le carnet de vol', bouton: '📖 Ouvrir le carnet', titreFin: 'Carnet de vol complet !', unite: ['lecture juste', 'lectures justes'],
      consigne: 'Lis le graphique du vol.',
      regles: ['La courbe montre l’altitude du ballon <strong>en fonction</strong> du temps.', 'Choisis la bonne réponse, ou fais avancer le ballon le long de la courbe jusqu’au bon instant : touche le graphique ou utilise les flèches. Tu as deux essais.'],
      tour(api) {
        if (!sac.length) sac = shuffle(['place', 'place', 'place', 'altitude', 'altitude', 'altitude', 'pause', 'max']);
        const genre = sac.pop(); let E; do E = tirer(genre); while (E.consigne + E.V === avant); avant = E.consigne + E.V;
        const o = base(E.V), vue = h('div', { class: 'mtg-ecran' }); let pos = 0, essais = 0, fait = false;
        const trace = fin => {
          vue.innerHTML = M.graphe({ ...o, repere: fin && E.repere });
          const c = vue.querySelector('.mtg-calque'), X = M.posX(o, pos), Y = M.posY(o, E.V[pos]);
          let s = '';
          if (fin && E.bande) s += `<path d="M${M.posX(o, E.bande[0])} ${M.posY(o, E.V[E.bande[0]])}H${M.posX(o, E.bande[1])}" stroke="#7a3b9c" stroke-width="11" stroke-linecap="round" opacity=".75"/>`;
          if (E.genre === 'place') s += `<circle cx="${X}" cy="${Y}" r="6" fill="#1f3354"/>${M.ballon(X, Y, .34, M.COULEURS[1])}`;
          c.innerHTML = s;
        };
        trace(false);
        const tete = h('div', { class: 'mtg-ligne' }, h('img', { class: 'mtg-perso', src: art.img.jumelles, alt: '' }), h('p', { class: 'mtg-histoire', html: E.consigne }));
        if (E.genre !== 'place') {
          const reps = shuffle([{ html: `${E.bon} ${E.u}`, bon: true }, ...shuffle([...new Set(E.faux)]).slice(0, 3).map(z => ({ html: `${z} ${E.u}`, bon: false }))]);
          const X = MJ.Explo.essais(api, reps, { classe: 'mtg-quatre', pourquoi: E.why, fin: () => trace(true),
            indice: E.genre === 'altitude' ? 'Pars du temps sur l’axe horizontal, monte jusqu’à la courbe, puis va lire sur l’axe vertical.' : E.genre === 'max' ? 'Cherche le point le plus haut de la courbe, puis lis sur l’axe vertical. Un carreau vaut 10 m.' : 'Pendant une pause, la courbe est horizontale. Compte les minutes entre le début et la fin.' });
          return api.stage.replaceChildren(tete, vue, X.el, M.echo(api));
        }
        const aller = i => { if (fait || api.fini()) return; pos = Math.max(0, Math.min(10, i)); trace(false); };
        vue.classList.add('mtg-actif');
        vue.addEventListener('pointerdown', e => { const b = vue.querySelector('svg').getBoundingClientRect(), k = M.mesures(o).W / b.width; aller(M.inverse(o, (e.clientX - b.left) * k, 0)[0]); });
        const fl = (t, d, dit) => h('button', { class: 'mtg-rond', type: 'button', 'aria-label': dit, onclick: () => { aller(pos + d); sound('flip'); } }, t);
        const boutons = h('div', { class: 'mtg-boutons' }, fl('◀', -1, 'Une minute avant'), h('button', { class: 'btn', type: 'button', onclick: valider }, 'C’est ici'), fl('▶', 1, 'Une minute après'));
        function valider() {
          if (fait || api.fini()) return;
          const juste = pos === E.place;
          if (!juste && !essais++) return api.essai(`Ici, le ballon est à ${E.V[pos]} m. Pars de l’axe vertical et cherche où la courbe atteint la bonne altitude.`);
          fait = true; boutons.remove(); if (!juste) pos = E.place; trace(true); vue.classList.remove('mtg-actif');
          juste ? api.bon(E.why) : api.faux(E.why);
          api.continuer();
        }
        api.stage.replaceChildren(tete, vue, boutons, M.echo(api));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mtg-profil'] = mount;
  mount.tirer = tirer;   // pour les vérifications
})(window.MJ);
