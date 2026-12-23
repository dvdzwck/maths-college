/* Mini-jeux du chapitre 18 de CE1 « Les tables de multiplication » :
   ab-fleurs (par cœur), ab-rayon (table de Pythagore), ab-etageres (nombre caché), ab-mystere (énigme sur les multiples). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle } = MJ.U, G = MJ.GAMES;
  const { astuce, alveole, rayons } = J;

  /* Lili et les fleurs : toucher la fleur du bon résultat. */
  G['ab-fleurs'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 10, classe: 'ab-fleurs',
    regles: ['Lili cherche du pollen.', 'Calcule, puis touche la fleur qui porte le bon résultat.'],
    tour(api) {
      const n = api.n, t = [3, 4, 3, 6, 4, 6, 7, 9, 8, pick([7, 8, 9])][n - 1], a = n < 4 ? rand(3, 6) : rand(4, 9), inv = n % 3 === 0, S = a * t, ecrit = inv ? `${t} × ${a}` : `${a} × ${t}`;
      const aide = astuce(a, t), explique = `${ecrit} = ${S}.`;
      J.prevoir(aide, explique);
      api.consigne('Touche le bon résultat.');
      const faux = shuffle([S + t, S - t, S + a, S - a, a + t, S + 1].filter((x, i, l) => x > 0 && x !== S && l.indexOf(x) === i)).slice(0, 3), fl = shuffle(['tournesol', 'marguerite', 'rose', 'hibiscus', 'tulipe']);
      const lili = h('img', { src: J.src('abeille'), alt: '', class: 'ab-lili' });
      const zone = J.choix(shuffle([S, ...faux]).map((x, i) => ({ html: `<img src="${J.src(fl[i])}" alt=""><b>${x}</b>`, ok: x === S })), (op, b) => {
        const st = api.essai(op.ok, { indice: aide, explique });
        if (op.ok) { const p = lili.getBoundingClientRect(), q = b.getBoundingClientRect(); lili.style.transform = `translate(${q.left + q.width / 2 - p.left - p.width / 2}px, ${q.top - p.top + 6}px)`; }
        return st;
      }, 'ab-massif');
      api.stage.append(h('div', { class: 'ab-ciel' }, lili, h('div', { class: 'nl-cible-gros' }, ecrit)), zone);
    }
  });

  /* Le rayon de miel : compléter un morceau de la table de Pythagore. */
  G['ab-rayon'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 5, classe: 'ab-rayon',
    regles: ['Voici un morceau de la table de Pythagore.', 'Pour chaque case vide, multiplie le nombre de la ligne par le nombre de la colonne.'],
    tour(api) {
      const n = api.n, L0 = [rand(2, 4), 3, 4, rand(5, 6), 6][n - 1], C0 = [2, rand(3, 5), rand(5, 6), 5, 6][n - 1], lig = [0, 1, 2, 3].map(i => L0 + i).filter(x => x < 10).slice(0, 4), col = [0, 1, 2, 3].map(i => C0 + i).filter(x => x < 10).slice(0, 4);
      const vides = shuffle(lig.flatMap((l, i) => col.map((c, j) => [i, j]))).reduce((r, x) => (r.length < 3 && r.every(y => y[0] !== x[0] && y[1] !== x[1]) ? [...r, x] : r), []).sort((x, y) => x[0] - y[0]);
      const aide = 'Croise la ligne et la colonne. Aide-toi des nombres voisins.', explique = vides.map(([i, j]) => `${lig[i]} × ${col[j]} = ${lig[i] * col[j]}.`).join(' ');
      J.prevoir(aide, explique);
      api.consigne('Complète les trois cases vides.');
      const vue = h('div', { class: 'ab-pyth', html: J.trous(`<table data-dire=""><tr><th>×</th>${col.map(c => `<th>${c}</th>`).join('')}</tr>${lig.map((l, i) => `<tr><th>${l}</th>${col.map((c, j) => { const k = vides.findIndex(v => v[0] === i && v[1] === j); return `<td data-l="${i}" data-c="${j}">${k < 0 ? l * c : `{${k}}`}</td>`; }).join('')}</tr>`).join('')}</table>`) });
      const viser = () => { // éclaire le nombre de la ligne et celui de la colonne ; toggle ne touche à rien si l'état est déjà bon, sinon l'observateur tournerait sans fin
        const a = vue.querySelector('.jg-trou.actif'), td = a && a.closest('td'), tr = [...vue.querySelectorAll('tr')];
        tr.forEach((r, i) => r.querySelectorAll('th').forEach((e, j) => e.classList.toggle('vise', !!td && (i ? i === +td.dataset.l + 1 : j === +td.dataset.c + 1))));
      };
      const pave = J.reponse(api, vue, vides.map(([i, j]) => lig[i] * col[j]), { max: 2, avance: true, retour: { indice: aide, explique } });
      const obs = new MutationObserver(viser); obs.observe(vue, { subtree: true, attributes: true, attributeFilter: ['class'] }); api.quandFini(() => obs.disconnect()); viser();
      api.stage.append(h('div', { class: 'jg-duo' }, vue, pave));
    }
  });

  /* Les étagères de miel : trouver le nombre caché. */
  G['ab-etageres'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 8, classe: 'ab-etageres',
    regles: ['Malo range les pots de miel sur des étagères.', 'Trouve le nombre caché dans la multiplication.'],
    tour(api) {
      const n = api.n, gouttes = n === 4 || n === 8, b = gouttes ? 25 : [3, 4, 6, 0, 7, 8, 9][n - 1], a = gouttes ? (n === 4 ? rand(2, 3) : pick([3, 4])) : n < 4 ? rand(3, 6) : rand(4, 8), T = a * b;
      const quoi = gouttes ? 'boîtes' : 'étagères', aide = gouttes ? 'Récite : 25, 50, 75, 100.' : `Récite la table de ${b} jusqu’à ${T}.`, explique = `${a} × ${b} = ${T}. Il faut ${a} ${quoi}.`;
      J.prevoir(aide, explique);
      api.consigne(gouttes ? `Lili a ${T} gouttes de miel. Elle en met 25 dans chaque boîte. Combien de boîtes faut-il ?` : `Il y a ${T} pots. On en met ${b} sur chaque étagère. Combien d’étagères faut-il ?`);
      const fig = h('div', { class: 'jg-fig', html: gouttes ? `<div class="ab-ligne"><span class="ab-boite">25</span></div>` : rayons(1, b) });
      const q = h('div', { class: 'nl-centre' }, fig, h('div', { class: 'jg-question', html: J.trous(`{0} × ${b} = ${T}`) }));
      const remplir = () => { fig.innerHTML = gouttes ? `<div class="ab-ligne">${'<span class="ab-boite">25</span>'.repeat(a)}</div>` : rayons(a, b); };
      api.stage.append(h('div', { class: 'jg-duo' }, q, J.reponse(api, q, a, { max: 2, retour: v => { if (v[0] === a) remplir(); return { indice: aide, explique, corrige: () => { J.corriger(J.cases(q), [a]); remplir(); } }; } })));
    }
  });

  /* Le nombre mystère : dans deux tables à la fois. */
  G['ab-mystere'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 6, classe: 'ab-mystere',
    regles: ['Un nombre se cache dans la ruche.', 'Lis les indices, puis touche la bonne alvéole.'],
    tour(api) {
      const [a, b, max] = pick([[[3, 4, 15], [3, 5, 20]], [[4, 6, 20], [4, 5, 30]], [[6, 8, 40], [3, 7, 30]], [[6, 9, 30], [4, 9, 40]], [[7, 8, 80], [6, 7, 50]], [[8, 9, 80], [5, 9, 50]]][api.n - 1]);
      const table = t => J.premiers(10).map(i => (i + 1) * t).filter(x => x < max), dans = (x, t) => x % t === 0, N = table(a).find(x => dans(x, b));
      const faux = [...shuffle(table(a).filter(x => !dans(x, b))).slice(0, 3), ...shuffle(table(b).filter(x => !dans(x, a))).slice(0, 2)], pris = [N, ...faux];
      while (pris.length < 6) { const x = rand(5, max - 1); if (!pris.includes(x) && !(dans(x, a) && dans(x, b))) pris.push(x); }
      const aide = `Cherche les nombres de la table de ${b}. Lequel est aussi dans la table de ${a} ?`, explique = `${N / a} × ${a} = ${N} et ${N / b} × ${b} = ${N}.`;
      J.prevoir(aide, explique);
      api.consigne(`Je suis dans la table de ${a} et dans la table de ${b}. Je suis plus petit que ${max}. Qui suis-je ?`);
      api.stage.append(J.choix(shuffle(pris).map(x => ({ html: alveole(x), ok: x === N })), op => api.essai(op.ok, { indice: aide, explique }), 'ab-ruche'));
    }
  });
})(window.MJ);
