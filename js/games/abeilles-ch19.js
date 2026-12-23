/* Mini-jeux du chapitre 19 de CE1 « Comparer et additionner des fractions » :
   ab-tartines (comparer), ab-pots (ranger), ab-miel (additionner, soustraire), ab-gateaux (compléter à 1). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle } = MJ.U, G = MJ.GAMES;
  const { frac, nomFr, bande, disque, premiers, trouFr } = J, maj1 = t => t[0].toUpperCase() + t.slice(1);
  const MEME = 'Les parts ont la même taille. Compare les nombres du haut.', UN = 'Plus on coupe en beaucoup de parts, plus chaque part est petite.';

  /* Les tartines de miel : qui mange le plus ? */
  G['ab-tartines'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 8, classe: 'ab-tartines',
    regles: ['Zoé et Malo ont la même tartine de miel.', 'Touche celui qui mange la plus grande fraction.'],
    tour(api) {
      const n = api.n, un = [4, 5, 7].includes(n), d = [4, 8, 6, 0, 0, 10, 0, 5][n - 1], [x, y] = un ? pick([[[1, 3], [1, 6]], [[1, 2], [1, 8]], [[1, 4], [1, 5]], [[1, 10], [1, 4]], [[1, 5], [1, 8]]]) : shuffle(premiers(d - 1).map(i => i + 1)).slice(0, 2).map(k => [k, d]), [z, m] = shuffle([x, y]);
      const v = ([k, e]) => k / e, g = v(z) > v(m) ? z : m, aide = un ? UN : MEME, explique = `${v(z) > v(m) ? 'Zoé' : 'Malo'} mange ${nomFr(...g)} de sa tartine. ${`C’est plus que ${nomFr(...(g === z ? m : z))}.`.replace('que un', 'qu’un')}`;
      J.prevoir(aide, explique);
      api.consigne('Qui mange le plus ?');
      const carte = (nom, f) => `<img src="${J.src(nom)}" alt=""><span class="ab-tartine">${bande(f[1], premiers(f[0]), null, 220)}</span>${frac(...f)}`;
      const zone = J.choix([{ html: carte('zoe', z), ok: g === z }, { html: carte('malo', m), ok: g === m }], op => { const st = api.essai(op.ok, { indice: aide, explique }); zone.classList.add('montre'); return st; }, 'ab-duel');
      if (n < 2) zone.classList.add('montre');
      api.stage.append(zone);
    }
  });

  /* Les pots bien rangés : de la plus petite fraction à la plus grande. */
  G['ab-pots'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 6, classe: 'ab-pots',
    regles: ['Range les pots de miel de Lili.', 'Touche les fractions, de la plus petite à la plus grande.'],
    tour(api) {
      const n = api.n, meme = [1, 3, 5].includes(n), k = n < 4 ? 3 : 4, d = pick([[5, 6], 0, [8, 10], 0, [6, 8, 10], 0][n - 1] || [0]);
      const l = meme ? shuffle(premiers(d - 1).map(i => i + 1)).slice(0, k).map(x => [x, d]) : shuffle([2, 3, 4, 5, 6, 8, 10]).slice(0, k).map(x => [1, x]);
      api.consigne('Touche les fractions, de la plus petite à la plus grande.');
      J.ordre(api, { items: l.map(([a, b]) => ({ val: a / b, html: `${n < 3 ? disque(b, premiers(a)) : `<img src="${J.src('miel')}" alt="">`}${frac(a, b)}` })), aide: meme ? MEME : UN, explique: meme ? 'Le nombre du bas est le même. On range les nombres du haut.' : 'Plus le nombre du bas est grand, plus la part est petite.' });
    }
  });

  /* Le pot de miel de Lili : remplir ou vider, puis écrire la fraction. */
  G['ab-miel'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'ab-miel',
    regles: ['Lili remplit son grand pot de miel. Parfois, un ours en mange un peu.', 'Écris la fraction du pot qui est remplie à la fin.'],
    tour(api) {
      const n = api.n, moins = [3, 5, 7].includes(n), d = [5, 8, 6, 10, 8, pick([4, 6]), 10][n - 1], a = moins ? rand(3, d - 1) : rand(1, d - 2), b = moins ? rand(1, a - 1) : rand(1, d - 1 - a), r = moins ? a - b : a + b;
      const bas = 'Le nombre du bas ne change pas : les parts ont toujours la même taille.', haut = moins ? 'Il y a moins de miel. Enlève les parts mangées.' : 'Ajoute les parts du matin et les parts du soir.', explique = `${maj1(nomFr(a, d))} ${moins ? 'moins' : 'plus'} ${nomFr(b, d)}, c’est ${nomFr(r, d)}.`;
      J.prevoir(bas, haut, explique);
      api.consigne(moins ? `Le pot est rempli aux ${frac(a, d)}. L’ours mange ${frac(b, d)} du pot. Que reste-t-il ?` : `Lili remplit ${frac(a, d)} du pot le matin, et ${frac(b, d)} le soir. Et maintenant ?`);
      const H = 190, e = H / d, pot = fin => `<svg class="cv-geo" viewBox="0 0 190 246" width="190"><rect x="34" y="6" width="122" height="24" rx="6" fill="#c98b4a" stroke="#2b2a33" stroke-width="4"/>${premiers(d).map(i => { const c = fin ? (i < r ? '#f2a516' : '#fff') : moins ? (i < a - b ? '#f2a516' : i < a ? '#ffe3a1' : '#fff') : i < a ? '#f2a516' : i < a + b ? '#cf4a10' : '#fff'; return `<rect x="20" y="${34 + H - (i + 1) * e}" width="150" height="${e}" fill="${c}" stroke="#2b2a33" stroke-width="2"/>`; }).join('')}<rect x="20" y="34" width="150" height="${H}" rx="12" fill="none" stroke="#2b2a33" stroke-width="6"/></svg>`;
      const vue = h('div', { class: 'ab-pot', html: pot(false) }), q = h('div', { class: 'nl-centre' }, vue, h('div', { class: 'jg-question', html: J.trous(`${frac(a, d)} ${moins ? '−' : '+'} ${frac(b, d)} = ${trouFr('combien')}`) }));
      const fin = () => { vue.innerHTML = pot(true); };
      api.stage.append(h('div', { class: 'jg-duo' }, q, J.reponse(api, q, [r, d], { max: 2, retour: v => { if (v[0] === r && v[1] === d) fin(); return { indice: v[1] !== d ? bas : haut, explique, corrige: () => { J.corriger(J.cases(q), [r, d]); fin(); } }; } })));
    }
  });

  /* Les gâteaux entiers : deux fractions qui font 1. */
  G['ab-gateaux'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 3, classe: 'ab-gateaux',
    regles: ['Quand on a toutes les parts, le gâteau est entier. Cela fait 1.', 'Touche deux morceaux qui font un gâteau entier.'],
    tour(api) {
      const n = api.n, pool = shuffle([3, 4, 5, 6, 8, 10]).slice(0, n + 2).map(d => { const k = rand(1, Math.floor((d - 1) / 2)); return [k, d]; });
      const dit = i => { const [k, d] = pool[i]; return `${maj1(nomFr(k, d))} et ${nomFr(d - k, d)}, cela fait 1.`; }, aide = i => { const d = pool[i][1]; return `Il faut ${d} parts en tout, avec le même nombre en bas.`; };
      pool.forEach((_, i) => J.prevoir(dit(i), aide(i)));
      api.consigne('Touche deux morceaux qui font 1.');
      J.paires(api, { paires: pool.map(([k, d], i) => { const a = n === 1 || (n === 2 && i % 2) ? disque(d, premiers(k)) + frac(k, d) : frac(k, d), b = n === 1 ? disque(d, premiers(d - k)) + frac(d - k, d) : frac(d - k, d); return [a, b]; }), dit, aide, fin: 'Tous les gâteaux sont entiers.', conseil: 'Les nombres du bas sont pareils. Les nombres du haut font ce nombre quand on les ajoute.' });
    }
  });
})(window.MJ);
