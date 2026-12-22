/* Mini-jeux du chapitre 10 de CE1 « Fractions : partager en parts égales » :
   nl-gateau (reconnaître), nl-ruban (partager en parts égales), nl-vitrail (colorier une fraction), nl-etiquette (écrire la fraction). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle, sound } = MJ.U;
  const { disque, bande, grille, fr, NOMS } = J, G = MJ.GAMES;
  const TOUS = [2, 3, 4, 5, 6, 8, 10];

  /* La part de gâteau : quel dessin montre la fraction demandée ? */
  G['nl-gateau'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 8, classe: 'nl-gateau',
    regles: ['Nino a colorié une part de chaque gâteau.', 'Touche le gâteau qui montre la bonne fraction. Attention, les parts doivent être égales !'],
    tour(api) {
      const n = api.n, d = [2, 4, 3, 4, 3, pick([5, 6]), pick([5, 6]), 8][n - 1], rond = n % 2 === 1, dessin = rond ? disque : bande, autres = shuffle(TOUS.filter(x => x !== d && Math.abs(x - d) <= 2)).slice(0, J.INEGAL[d] ? 2 : 3);
      const l = shuffle([{ html: dessin(d, [rand(0, d - 1)]), ok: true }, ...(J.INEGAL[d] ? [{ html: dessin(d, [d === 2 ? 0 : 1], J.INEGAL[d]), piege: true }] : []), ...autres.map(x => ({ html: dessin(x) }))]);
      const aide = 'Vérifie que les parts sont égales, puis compte-les toutes.', explique = `Le gâteau est partagé en ${d} parts égales. Une part, c’est ${NOMS[d]}.`;
      J.prevoir(aide, explique);
      api.consigne(n < 4 || n === 6 ? `Trouve <span class="nl-cible">${NOMS[d]}</span>.` : `Trouve ${fr(d)}.`);
      api.stage.append(J.choix(l, op => api.essai(op.ok, { indice: aide, explique }), 'nl-gateaux'));
    }
  });

  /* Couper le ruban : placer les coups de ciseaux sur un ruban gradué. */
  G['nl-ruban'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 6, classe: 'nl-ruban',
    regles: ['Aide Zoé à couper le ruban en parts égales.', 'Touche les traits où il faut couper, puis touche « Couper ».'],
    tour(api) {
      const [d, T] = [[2, 8], [4, 8], [3, 9], [5, 10], [4, 12], [6, 12]][api.n - 1], p = T / d;
      const aide = `Le ruban a ${T} carreaux. Il faut ${d} parts pareilles.`, explique = `${T} carreaux en ${d} parts égales : ${p} carreaux dans chaque part. Une part, c’est ${NOMS[d]} du ruban.`;
      J.prevoir(aide, explique);
      api.consigne(`Coupe le ruban en ${d} parts égales.`);
      const coupes = new Set(); let fini = false;
      const ruban = h('div', { class: 'nl-tissu', style: `--t:${T}` });
      const traits = Array.from({ length: T - 1 }, (_, i) => h('button', { type: 'button', class: 'nl-trait', style: `left:${(i + 1) * 100 / T}%`, 'aria-label': `Couper après ${i + 1} carreaux`, onclick: () => { if (fini) return; const k = i + 1; if (coupes.has(k)) coupes.delete(k); else coupes.add(k); sound('pop'); maj(); } }));
      const compte = h('div', { class: 'jg-etiquettes' });
      const maj = () => { traits.forEach((t, i) => t.classList.toggle('coupe', coupes.has(i + 1))); compte.textContent = `Pour l’instant : ${coupes.size + 1} part${J.s(coupes.size + 1)}`; };
      ruban.append(...traits); maj();
      const btn = h('button', { class: 'btn', onclick: () => {
        if (fini) return;
        const ok = coupes.size === d - 1 && [...coupes].every(k => k % p === 0);
        fini = api.essai(ok, { indice: aide, explique, corrige: () => { coupes.clear(); for (let k = p; k < T; k += p) coupes.add(k); maj(); } }) !== 'encore';
        if (fini) { btn.disabled = true; ruban.classList.add('fini'); }
      } }, 'Couper');
      api.stage.append(ruban, h('div', { class: 'nl-centre' }, compte, btn));
    }
  });

  /* Les vitraux : colorier la fraction demandée, comme on veut. */
  G['nl-vitrail'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 6, classe: 'nl-vitrail',
    regles: ['Décore les vitraux du marché.', 'Touche les carreaux pour colorier la fraction demandée. Il y a plusieurs réponses justes.'],
    tour(api) {
      const n = api.n, [l, c, d] = pick([[[2, 2, 2], [2, 3, 2]], [[2, 4, 4], [2, 2, 4]], [[2, 3, 3], [3, 3, 3]], [[2, 4, 2], [3, 4, 2]], [[3, 4, 4], [2, 5, 5]], [[3, 4, 3], [3, 4, 6], [2, 8, 8]]][n - 1]), T = l * c, q = T / d;
      const aide = `Il y a ${T} carreaux. Partage-les en ${d} groupes pareils et colorie un seul groupe.`, explique = `${T} carreaux en ${d} parts égales : chaque part a ${q} carreau${q > 1 ? 'x' : ''}.`;
      J.prevoir(aide, explique);
      api.consigne(n % 2 ? `Colorie <span class="nl-cible">${d === 2 ? 'la moitié' : NOMS[d]}</span> du vitrail.` : `Colorie ${fr(d)} du vitrail.`);
      let fini = false;
      const v = h('div', { class: 'nl-verriere', style: `--c:${c}` });
      const carreaux = Array.from({ length: T }, (_, i) => h('button', { type: 'button', class: 'nl-carreau', 'aria-label': `Carreau ${i + 1}`, 'aria-pressed': 'false', onclick: e => { if (fini) return; const b = e.currentTarget, on = b.classList.toggle('plein'); b.setAttribute('aria-pressed', on); sound('pop'); } }));
      v.append(...carreaux);
      const btn = h('button', { class: 'btn', onclick: () => {
        if (fini) return;
        const k = carreaux.filter(b => b.classList.contains('plein')).length, ok = k === q;
        if (!k) return;
        fini = api.essai(ok, { indice: aide, explique, corrige: () => carreaux.forEach((b, i) => b.classList.toggle('plein', i < q)) }) !== 'encore';
        if (fini) { btn.disabled = true; v.classList.add('fini'); }
      } }, 'Vérifier');
      api.stage.append(h('div', { class: 'nl-centre' }, v, btn));
    }
  });

  /* L'étiquette du gâteau : écrire la fraction avec les deux nombres. */
  G['nl-etiquette'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 8, classe: 'nl-etiquette',
    regles: ['Écris l’étiquette de chaque gâteau.', 'En haut, la part coloriée. En bas, toutes les parts égales.'],
    tour(api) {
      const n = api.n, d = n <= 2 ? pick([2, 3, 4]) : n <= 5 ? pick([5, 6, 8]) : pick(TOUS), mots = [4, 7].includes(n);
      const fig = mots ? `<span class="nl-gros">${NOMS[d]}</span>` : n % 3 === 0 && d % 2 === 0 && d > 2 ? grille(2, d / 2, [rand(0, d - 1)], 48) : n % 2 ? disque(d, [rand(0, d - 1)]) : bande(d, [rand(0, d - 1)], null, 260);
      const aide = mots ? 'Le nom te dit combien il y a de parts égales.' : 'Compte toutes les parts, même celle qui est coloriée.', explique = `1 part sur ${d} parts égales, c’est ${NOMS[d]}.`;
      J.prevoir(aide, explique);
      api.consigne(mots ? `Écris la fraction « ${NOMS[d]} ».` : 'Quelle fraction est coloriée ?');
      const q = h('div', { class: 'nl-vitrine', html: `<div class="jg-fig">${fig}</div><div class="nl-etiq-papier">${J.trous(J.trouFr())}</div>` });
      api.stage.append(h('div', { class: 'jg-duo' }, q, J.reponse(api, q, [1, d], { max: 2, retour: { indice: aide, explique } })));
    }
  });
})(window.MJ);
