/* Mini-jeux du chapitre 8 de CE1 « Le sens de la multiplication » :
   nl-biscuits (construire des rangées), nl-guirlandes (addition répétée et multiplication), nl-chaussettes (tables de 2, 5, 10), nl-plaque (changer l'ordre). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle, sound } = MJ.U;
  const { paquets, plaque, somme } = J, G = MJ.GAMES;

  /* La fournée de Nino : régler le nombre de rangées et de biscuits par rangée. */
  G['nl-biscuits'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'nl-biscuits',
    regles: ['Nino prépare ses plaques de biscuits.', 'Règle le nombre de rangées et le nombre de biscuits dans une rangée. Puis touche « Au four ! ».'],
    tour(api) {
      const n = api.n, [a, b] = shuffle([2, 3, 4, 5, 6]), croix = [3, 6].includes(n), add = [2, 4, 7].includes(n);
      const cible = croix ? `${a} × ${b}` : add ? somme(a, b) : `${a} rangées de ${b} biscuits`;
      const aide = croix ? 'Le premier nombre compte les rangées. Le deuxième compte les biscuits dans une rangée.' : add ? 'Combien de fois ajoute-t-on ce nombre ? C’est le nombre de rangées.' : 'Une rangée est couchée. Compte bien les rangées.';
      const explique = `${a} rangées de ${b}, c’est ${a} × ${b} = ${a * b}.`;
      J.prevoir(aide, explique);
      api.consigne(`Prépare : <span class="nl-cible">${cible}</span>`);
      const v = [1, 1], zone = h('div', { class: 'nl-four' }); let fini = false;
      const dessiner = () => { zone.innerHTML = plaque(v[0], v[1]); };
      const reglage = (i, nom) => { const b = h('b', {}, '1'), f = s => { if (fini) return; const x = v[i] + s; if (x < 1 || x > 7) return; v[i] = x; b.textContent = x; sound('pop'); dessiner(); }; b.maj = () => { b.textContent = v[i]; }; return h('div', { class: 'nl-reglage' }, h('span', {}, nom), h('button', { type: 'button', class: 'jg-touche', 'aria-label': `Moins : ${nom}`, onclick: () => f(-1) }, '−'), b, h('button', { type: 'button', class: 'jg-touche', 'aria-label': `Plus : ${nom}`, onclick: () => f(1) }, '+')); };
      const r = [reglage(0, 'Rangées'), reglage(1, 'Biscuits par rangée')];
      const four = h('button', { class: 'btn', onclick: () => {
        if (fini) return;
        const ok = (v[0] === a && v[1] === b) || (croix && v[0] === b && v[1] === a);
        fini = api.essai(ok, { indice: aide, explique, corrige: () => { v[0] = a; v[1] = b; dessiner(); r.forEach(x => x.querySelector('b').maj()); } }) !== 'encore';
        if (ok) zone.classList.add('cuit');
        if (fini) four.disabled = true;
      } }, 'Au four !');
      dessiner();
      api.stage.append(h('div', { class: 'nl-atelier' }, zone, h('div', { class: 'nl-centre' }, ...r, four)));
    }
  });

  /* Les guirlandes jumelles : associer dessin ou addition répétée et multiplication. */
  G['nl-guirlandes'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 3, classe: 'nl-guirlandes',
    regles: ['Deux étiquettes vont ensemble quand elles disent la même chose.', 'Touche une étiquette, puis sa jumelle.'],
    tour(api) {
      const n = api.n, pool = shuffle([[2, 5], [5, 2], [3, 4], [4, 3], [2, 6], [6, 2], [3, 5], [5, 3], [4, 2], [2, 4]]).slice(0, n + 2);
      api.consigne('Touche deux étiquettes qui vont ensemble.');
      J.paires(api, {
        paires: pool.map(([a, b], i) => [n === 1 || (n === 3 && i % 2) ? paquets(a, b, 'etoile') : somme(a, b), `${a} × ${b}`]),
        dit: i => `<strong>${pool[i][0]} fois ${pool[i][1]}</strong>, c’est ${pool[i][0]} × ${pool[i][1]}.`,
        aide: i => `Cherche ${pool[i][0]} fois le nombre ${pool[i][1]}.`,
        fin: 'Toutes les étiquettes ont retrouvé leur jumelle.', conseil: 'Compte d’abord combien de fois on ajoute, puis regarde le nombre ajouté.'
      });
    }
  });

  /* Les chaussettes de Noël : résultats des tables de 2, 5 et 10. */
  G['nl-chaussettes'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 10, classe: 'nl-chaussettes',
    regles: ['Nino a caché un cadeau dans une chaussette.', 'Calcule, puis touche la chaussette qui porte le bon résultat.'],
    tour(api) {
      const n = api.n, t = [2, 10, 5, 2, 5, 10, 5, 2, 5, pick([2, 5, 10])][n - 1], a = n <= 3 ? rand(2, 6) : rand(3, 10), inverse = n > 6, S = a * t;
      const aide = t === 2 ? `C’est un double : ${a} + ${a}.` : t === 5 ? 'Compte de 5 en 5. Le résultat se termine par 0 ou par 5.' : `C’est ${a} dizaines.`, explique = `${inverse ? `${t} × ${a}` : `${a} × ${t}`} = ${S}.`;
      J.prevoir(aide, explique);
      api.consigne('Touche le bon résultat.');
      const faux = shuffle([S + t, S - t, a + t, t === 5 ? S + 1 : S + 10].filter((x, i, l) => x > 0 && x !== S && l.indexOf(x) === i)).slice(0, 3);
      api.stage.append(h('div', { class: 'nl-centre' }, h('div', { class: 'nl-cible-gros' }, inverse ? `${t} × ${a}` : `${a} × ${t}`)),
        J.choix(shuffle([S, ...faux]).map(x => ({ html: `<img src="${J.src('chaussettes')}" alt=""><b>${x}</b>`, ok: x === S })), (op, b) => {
          const st = api.essai(op.ok, { indice: aide, explique });
          if (op.ok) b.querySelector('img').src = J.src('cadeau');
          return st;
        }, 'nl-fil'));
    }
  });

  /* La plaque grignotée : le renne cache un coin ; écrire la multiplication dans l'ordre qu'on veut. */
  G['nl-plaque'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 6, classe: 'nl-plaque-jeu',
    regles: ['Le renne a mangé un coin de la plaque !', 'Combien y avait-il de biscuits au début ? Écris la multiplication et le résultat.'],
    tour(api) {
      const [a, b] = [[2, rand(5, 8)], [rand(3, 4), 5], [5, rand(6, 8)], [2, rand(7, 9)], [rand(3, 5), 10], [5, rand(7, 9)]][api.n - 1], ml = rand(1, a - 1), mc = rand(2, Math.max(2, Math.floor(b / 2)));
      const aide = 'Compte une rangée entière. Puis compte une colonne entière.', explique = `${a} × ${b} = ${b} × ${a} = ${a * b}.`;
      J.prevoir(aide, explique);
      api.consigne('Combien de biscuits au début ?');
      const dessin = (cache) => plaque(a, b, 'biscuit', cache);
      const fig = h('div', { class: 'nl-four', html: dessin((l, c) => l >= a - ml && c >= b - mc) }); fig.firstChild.append(J.img('renne', { class: 'nl-voleur', style: `grid-area:${a - ml + 1} / ${b - mc + 1} / ${a + 1} / ${b + 1}` }));
      const q = h('div', { class: 'jg-question', html: J.trous('{0} × {1} = {2}') }), cases = J.cases(q);
      const pave = J.clavier(api, cases, { max: 3, valider(v) {
        const [x, y, r] = v.map(Number), ordre = x === b && y === a ? [b, a] : [a, b], bons = [x === ordre[0], y === ordre[1], r === a * b];
        J.marquer(cases, bons);
        const st = api.essai(bons.every(Boolean), { indice: aide, explique, corrige: () => J.corriger(cases, [...ordre, a * b]) });
        if (st !== 'encore') { fig.innerHTML = dessin(); fig.classList.add('jg-pop'); }
        return st;
      } });
      api.stage.append(h('div', { class: 'jg-duo' }, h('div', { class: 'nl-centre' }, fig, q), pave));
    }
  });
})(window.MJ);
