/* Mini-jeux du chapitre 11 de CE1 « Les euros et les centimes » :
   nl-tirelire (compter une somme), nl-comptoir (préparer une somme), nl-euro (compléter à 1 €), nl-bourses (comparer deux sommes). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle, sound } = MJ.U;
  const { bourse, sou, prix, total, compter, rendre } = J, G = MJ.GAMES;
  const trie = l => l.sort((a, b) => b - a);

  /* La tirelire de Nino : compter les euros, puis les centimes. */
  G['nl-tirelire'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 8, classe: 'nl-tirelire',
    regles: ['Nino a vidé sa tirelire.', 'Compte l’argent, puis écris le total.'],
    tour(api) {
      const n = api.n, l = trie([
        () => [500, 200, 100], () => [pick([1000, 2000]), pick([500, 1000]), 200, 200], () => [50, 20, pick([10, 20]), 5], () => [5000, pick([2000, 1000]), 500, pick([200, 100])],
        () => [20, 20, 10, pick([10, 5]), 5, 2], () => [200, pick([200, 100]), 50, pick([20, 10])], () => [pick([1000, 500]), 200, 100, 20, 20, pick([10, 5])], () => [500, 200, 50, 50, pick([20, 10]), 5]
      ][n - 1]());
      const T = total(l), e = Math.floor(T / 100), c = T % 100, mixte = n > 5;
      const aide = n === 8 ? 'Tu as plus de 100 centimes. Échange 100 centimes contre 1 €.' : mixte ? 'Compte d’abord les euros, puis les centimes.' : n === 3 || n === 5 ? 'Commence par la plus grande pièce.' : 'Commence par le plus grand billet.';
      const explique = mixte ? `Il y a ${prix(T)}.` : compter(l);
      J.prevoir(aide, explique);
      api.consigne('Combien d’argent y a-t-il ?');
      const q = h('div', { class: 'nl-centre' }, h('div', { html: bourse(l) }), h('div', { class: 'jg-question', html: J.trous(mixte ? '{0} € et {1} centimes' : T < 100 ? '{0} centimes' : '{0} €') }));
      api.stage.append(h('div', { class: 'jg-duo' }, q, J.reponse(api, q, mixte ? [e, c] : [T < 100 ? c : e], { retour: { indice: aide, explique } })));
    }
  });

  /* Au comptoir du marché : poser les billets et les pièces qui font exactement le prix. */
  G['nl-comptoir'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'nl-comptoir',
    regles: ['Tu achètes des cadeaux au marché de Noël.', 'Touche les billets et les pièces pour donner juste le bon prix, puis touche « Payer ».', 'Pour enlever une pièce, touche-la sur le comptoir.'],
    tour(api) {
      const n = api.n, [nom, P] = [['bonbon', 100 * rand(3, 9)], ['bougie', 100 * rand(11, 19)], ['nounours', 100 * rand(21, 48)], ['sucette', 5 * rand(9, 18)], ['cloche', 100 * rand(2, 6) + 10 * rand(2, 9)], ['gants', 100 * rand(11, 17) + pick([20, 50, 70])], ['traineau', 100 * rand(61, 98)]][n - 1];
      const mieux = rendre(P), dispo = P < 100 ? [50, 20, 10, 5, 2, 1] : P % 100 ? [1000, 500, 200, 100, 50, 20, 10] : P > 2000 ? [5000, 2000, 1000, 500, 200, 100] : [1000, 500, 200, 100];
      const peu = 'Il manque de l’argent. Ajoute un billet ou une pièce.', trop = 'Il y a trop d’argent. Enlève un billet ou une pièce.', explique = mieux.length > 1 ? `Avec le moins de pièces possible : ${compter(mieux) || prix(P)}` : `${prix(P)}, c’est le bon prix.`;
      J.prevoir(peu, trop, explique);
      api.consigne(`Tu dois payer <span class="nl-cible">${prix(P)}</span>.`);
      let poses = [], fini = false, voir = false;
      const zone = h('div', { class: 'nl-dessus' }), compte = h('div', { class: 'nl-compte', hidden: true });
      const maj = () => {
        zone.innerHTML = '';
        poses.forEach((v, i) => zone.append(h('button', { type: 'button', class: 'nl-jeton', 'aria-label': `Enlever ${prix(v)}`, html: sou(v), onclick: () => { if (fini) return; poses.splice(i, 1); sound('pop'); maj(); } })));
        compte.hidden = !voir; compte.textContent = `Sur le comptoir : ${poses.length ? prix(total(poses)) : 'rien'}`;
      };
      const caisse = h('div', { class: 'nl-caisse' }, dispo.map(v => h('button', { type: 'button', class: 'nl-jeton', 'aria-label': `Donner ${prix(v)}`, html: sou(v), onclick: () => { if (fini || poses.length > 15) return; poses.push(v); trie(poses); sound('pop'); maj(); } })));
      const payer = h('button', { class: 'btn', onclick: () => {
        if (fini || !poses.length) return;
        const T = total(poses); voir = true;
        fini = api.essai(T === P, { indice: T < P ? peu : trop, explique: T === P ? `${prix(P)}, c’est le bon prix.` : explique, corrige: () => { poses = mieux.slice(); } }) !== 'encore';
        maj(); if (fini) { payer.disabled = true; caisse.classList.add('off'); }
      } }, 'Payer');
      J.prevoir(`${prix(P)}, c’est le bon prix.`);
      maj();
      api.stage.append(h('div', { class: 'nl-etal' }, h('div', { class: 'nl-article' }, J.img(nom), h('b', {}, prix(P))), zone), compte, caisse, h('div', { class: 'jg-choix' }, payer));
    }
  });

  /* Un euro tout rond : quelle bourse complète la tirelire pour faire 1 € ? */
  G['nl-euro'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 8, classe: 'nl-euro',
    regles: ['Avec 100 centimes, Nino peut fabriquer 1 €.', 'Touche les pièces qui manquent pour faire 1 € tout rond.'],
    tour(api) {
      const n = api.n, a = [50, 80, 10 * rand(3, 4), 60, 90, pick([25, 35, 45]), pick([65, 75, 85]), pick([15, 55, 95])][n - 1], m = 100 - a;
      const aide = `Il y a déjà ${a} centimes. Combien manque-t-il pour aller à 100 ?`, explique = `${a} + ${m} = 100. C’est 1 €.`;
      J.prevoir(aide, explique);
      api.consigne('Quelles pièces manquent pour faire 1 € ?');
      const faux = shuffle([m + 10, m - 10, m + 5, m - 5, a, m + 20].filter((x, i, l) => x > 0 && x < 100 && x !== m && l.indexOf(x) === i)).slice(0, 3);
      const eclate = c => { const l = rendre(c), i = l.findIndex(v => [50, 20, 10].includes(v)); if (l.length < 3 && i >= 0 && rand(0, 1)) l.splice(i, 1, ...{ 50: [20, 20, 10], 20: [10, 10], 10: [5, 5] }[l[i]]); return trie(l); };
      const pot = h('div', { class: 'nl-pot', html: `${bourse(eclate(a))}<b class="nl-jauge"><i style="width:${a}%"></i><u style="width:${m}%"></u></b>` });
      api.stage.append(pot, J.choix(shuffle([m, ...faux]).map(x => ({ html: eclate(x).map(sou).join(''), ok: x === m })), op => {
        const st = api.essai(op.ok, { indice: aide, explique });
        if (st !== 'encore') pot.classList.add('plein');
        return st;
      }, 'nl-manque'));
    }
  });

  /* La bourse la plus riche : la valeur compte, pas le nombre de pièces. */
  G['nl-bourses'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 8, classe: 'nl-bourses',
    regles: ['Zoé et Malo comptent leur argent.', 'Touche celui qui en a le plus. S’ils ont autant d’argent, touche « Pareil ».'],
    tour(api) {
      const n = api.n, c = rand(2, 7), k = pick([15, 25, 35, 45]);
      let [a, b, ga, gb] = [
        () => [[200, 200, 200], [50, 50, 20, 20, 20, 10]], () => [[2000], [500, 200, 200, 100]], () => [[50, 50], [100]], () => [[100, 50, 20], [100, 20, 20, 10, 10]],
        () => [c * 100, c * 10, `${c} €`, `${c * 10} centimes`], () => [c * 100 + k + 20, c * 100 + k], () => [c * 100 + 50, c * 100, `${c * 100 + 50} centimes`, `${c} €`], () => pick([[c * 100, c * 100, `${c * 100} centimes`, `${c} €`], [c * 100 + 5, c * 100 + 50]])
      ][n - 1]();
      if (rand(0, 1)) [a, b, ga, gb] = [b, a, gb, ga];
      const val = x => (Array.isArray(x) ? total(x) : x), A = val(a), B = val(b), vue = (x, g) => (Array.isArray(x) ? bourse(x) : `<span class="nl-papier">${g || prix(x)}</span>`);
      const aide = n < 5 ? 'Regarde la valeur des pièces, pas leur nombre.' : [6, 8].includes(n) ? 'Compare d’abord les euros, puis les centimes.' : '1 €, c’est 100 centimes.', explique = A === B ? `Ils ont tous les deux ${prix(A)}.` : `${A > B ? 'Zoé' : 'Malo'} a ${prix(Math.max(A, B))}. C’est plus que ${prix(Math.min(A, B))}.`;
      J.prevoir(aide, explique);
      api.consigne('Qui a le plus d’argent ?');
      const carte = (nom, x, g) => `<img src="${J.src(nom)}" alt="${nom === 'zoe' ? 'Zoé' : 'Malo'}">${vue(x, g)}`;
      api.stage.append(J.choix([{ html: carte('zoe', a, ga), ok: A > B }, { html: 'Pareil', ok: A === B }, { html: carte('malo', b, gb), ok: B > A }], op => api.essai(op.ok, { indice: aide, explique }), 'nl-duel'));
    }
  });
})(window.MJ);
