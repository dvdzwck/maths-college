/* Mini-jeu « La clairière des gnomes » (4e · racine carrée, partie III : géométrie).
   Côté exact, clôture, agrandissement, ronde de champignons, carré de même aire qu'un rectangle.
   Chaque commande montre sa figure et ses mesures. Jeu de réflexion : 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  /* Une commande : { fig, fin (figure corrigée), q, rep: [{ html, bon, indice }], why } */
  const TYPES = {
    cote() {
      const { carre, R } = MJ.Rac, c = pick([5, 6, 7, 8, 9, 11, 12]), a = c * c;
      return { fig: carre({ aire: `${a} m²`, cote: '? m' }), fin: carre({ aire: `${a} m²`, cote: `${c} m` }), q: `La clairière carrée a une aire de <b>${a} m²</b>.<br>Combien mesure son côté ?`,
        rep: [[`${c} m`, 1], [`${MJ.Rac.nb(a / 4)} m`, 0, 'Diviser par 4, c’est pour un périmètre. Ici, on connaît l’aire.'], [`${MJ.Rac.nb(a / 2)} m`, 0, `Cherche le nombre positif dont le carré est ${a}.`], [`${c + 2} m`, 0, `Vérifie : ${c + 2} × ${c + 2} = ${(c + 2) ** 2}.`]], why: `${R(a)} = ${c}, donc le côté mesure ${c} m.` };
    },
    barriere() {
      const { carre, R, nb } = MJ.Rac, c = pick([3, 5, 6, 7, 8, 9, 10, 20, 30]), a = c * c;
      return { fig: carre({ aire: `${nb(a)} m²`, cote: '? m' }), fin: carre({ aire: `${nb(a)} m²`, cote: `${c} m`, barriere: true }), q: `Aire de la clairière carrée : <b>${nb(a)} m²</b>.<br>Quelle longueur de barrière pour en faire le tour ?`,
        rep: [[`${4 * c} m`, 1], [`${c} m`, 0, 'C’est la longueur d’un seul côté.'], [`${2 * c} m`, 0, 'Un carré a 4 côtés.'], [`${nb(4 * a)} m`, 0, 'Trouve d’abord le côté : c’est la racine carrée de l’aire.']], why: `Côté : ${R(nb(a))} = ${c} m. Tour : 4 × ${c} = ${4 * c} m.` };
    },
    exact() {
      const { carre, R, nb } = MJ.Rac, a = pick([6, 10, 14, 20, 30]);
      return { fig: carre({ aire: `${a} m²`, cote: '? m' }), fin: carre({ aire: `${a} m²`, rac: String(a) }), q: `La mare carrée a une aire de <b>${a} m²</b>.<br>Quelle est la valeur <b>exacte</b> de son côté ?`,
        rep: [[`${R(a)} m`, 1], [`${nb(a / 2)} m`, 0, `${nb(a / 2)}² ne vaut pas ${a}.`], [`${nb(Math.round(Math.sqrt(a) * 10) / 10)} m`, 0, 'C’est une valeur approchée. On veut la valeur exacte.'], [`${a * a} m`, 0, `${a * a} est le carré de ${a}. On cherche dans l’autre sens.`]], why: `${a} n’est pas un carré parfait : le côté exact est ${R(a)} m.` };
    },
    agrandir() {
      const { carre, R, nb } = MJ.Rac, k = pick([4, 9, 25]), r = Math.sqrt(k), c = pick([2, 3, 4]);
      return { fig: carre({ aire: `${c * c} m²`, cote: `${c} m` }), fin: carre({ aire: `${nb(c * c * k)} m²`, cote: `${c * r} m` }), q: `Radix veut une clairière carrée d’aire <b>${k} fois plus grande</b>.<br>Par combien multiplier le côté ?`,
        rep: [[r, 1], [k, 0, `Si le côté est multiplié par ${k}, l’aire est multipliée par ${k} × ${k}.`], [k * k, 0, 'C’est beaucoup trop grand !'], [r + 1, 0, `${r + 1} × ${r + 1} = ${(r + 1) ** 2}.`]], why: `${R(k)} = ${r}. Le côté passe de ${c} m à ${c * r} m, et l’aire de ${c * c} m² à ${nb(c * c * k)} m².` };
    },
    affiche() {
      const { carre, R, nb } = MJ.Rac, k = pick([2, 3, 5]);
      return { fig: carre({ aire: '1 m²', cote: '1 m' }), fin: carre({ aire: `${k} m²`, rac: String(k) }), q: `Le tapis carré doit avoir une aire <b>${k} fois plus grande</b>.<br>Par combien multiplier le côté ?`,
        rep: [[R(k), 1], [k, 0, `Si le côté est multiplié par ${k}, l’aire est multipliée par ${k} × ${k} = ${k * k}.`], [nb(k / 2), 0, `${nb(k / 2)} × ${nb(k / 2)} = ${nb(k * k / 4)}, pas ${k}.`], [k * k, 0, 'C’est beaucoup trop grand !']], why: `${R(k)} × ${R(k)} = ${k}, donc on multiplie le côté par ${R(k)}.` };
    },
    ronde() {
      const { disque, R } = MJ.Rac, r = pick([2, 3, 4, 5, 10]), a = 3 * r * r;
      return { fig: disque({ aire: `${a} m²`, r: '? m' }), fin: disque({ aire: `${a} m²`, r: `${r} m` }), q: `Une ronde de champignons d’aire <b>${a} m²</b>.<br>Avec π ≈ 3, quel est son rayon ?`,
        rep: [[`${r} m`, 1], [`${r * r} m`, 0, `${r * r}, c’est le carré du rayon.`], [`${r === 2 ? 6 : MJ.Rac.nb(a / 6)} m`, 0, 'Divise l’aire par 3, puis prends la racine carrée.'], [`${r + 1} m`, 0, `3 × ${r + 1} × ${r + 1} = ${3 * (r + 1) ** 2}, c’est trop grand.`]], why: `r² ≈ ${a} ÷ 3 = ${r * r}, donc r ≈ ${R(r * r)} = ${r} m.` };
    },
    rectangle() {
      const { rectangle, carre, R } = MJ.Rac, [L, l, c] = pick([[8, 2, 4], [9, 4, 6], [12, 3, 6], [18, 2, 6], [16, 4, 8], [20, 5, 10], [9, 1, 3]]);
      return { fig: rectangle(L, l), fin: carre({ aire: `${L * l} m²`, cote: `${c} m` }), q: `Un potager carré doit avoir la <b>même aire</b> que ce rectangle.<br>Combien mesurera son côté ?`,
        rep: [[`${c} m`, 1], [`${MJ.Rac.nb((L + l) / 2)} m`, 0, 'Avec ce côté, c’est le périmètre qui serait le même.'], [`${L * l} m`, 0, 'C’est l’aire du rectangle, pas le côté du carré.'], [`${c + 3} m`, 0, `${c + 3} × ${c + 3} = ${(c + 3) ** 2}, pas ${L * l}.`]], why: `Aire : ${L} × ${l} = ${L * l} m². Côté : ${R(L * l)} = ${c} m.` };
    }
  };
  const tirer = t => { const E = TYPES[t](), vus = new Set(); return { ...E, t, rep: shuffle(E.rep.map(([html, bon, indice]) => ({ html: String(html), bon: !!bon, indice })).filter(r => !vus.has(r.html) && vus.add(r.html))) }; };

  function mount(root, { scoreId, backHref }) {
    let L = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'rm-stage', titre: 'La clairière des gnomes', bouton: '🪵 Au travail !', titreFin: 'La clairière est prête !', unite: ['chantier réussi', 'chantiers réussis'],
      consigne: 'Observe la figure, puis choisis la bonne réponse.',
      regles: [`Le côté d’un carré est la <strong>racine carrée de son aire</strong>. Aide Radix à clôturer, agrandir et dessiner ses clairières.`],
      tour(api) {
        if (!L.length) L = [...shuffle(Object.keys(TYPES)), 'barriere'];
        const E = tirer(L.shift()), fig = h('div', { class: 'rm-scene-fig', html: E.fig });
        const S = MJ.Explo.essais(api, E.rep, { classe: 'rm-choix4', pourquoi: E.why, fin: () => { fig.innerHTML = E.fin; } });
        api.stage.replaceChildren(h('div', { class: 'rm-ligne' }, h('img', { class: 'rm-perso', src: `${MJ.Rac.IMG}radix.png`, alt: '' }), h('div', { class: 'rm-question', html: E.q })), fig, S.el);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['rm-clairiere'] = mount;
  Object.assign(MJ.GAMES['rm-clairiere'], { tirer, TYPES });   // pour les vérifications
})(window.MJ);
