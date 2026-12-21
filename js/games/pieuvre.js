/* Mini-jeu « Les bras de la pieuvre » (3e · distributivité, partie III : simple distributivité).
   La pieuvre Octavie tient le facteur k et doit le distribuer avec ses bras sur chaque terme de la parenthèse :
   pour chaque terme, choisis le produit k × terme (attention aux signes et à x × x = x²).
   La pieuvre assemble ensuite la forme développée. Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { corps, somme, fac } = MJ.Dist;

  /* Produit de deux monômes [c, p] (p : '', 'x', 'x²') */
  const deg = p => (p === 'x²' ? 2 : p === 'x' ? 1 : 0);
  const part = d => ['', 'x', 'x²', 'x³'][d];
  const mul = ([c1, p1], [c2, p2]) => [c1 * c2, part(deg(p1) + deg(p2))];
  const terme = ([c, p]) => (c < 0 ? '−' : '') + corps(c, p);

  function epreuve(n) {
    const sg = () => (Math.random() < .5 ? -1 : 1);
    const type = n < 3 ? pick(['k', 'k']) : pick(['k', 'kneg', 'kx', 'k3']);
    let k, dedans;
    if (type === 'k') { k = [rand(2, 9), '']; dedans = [[rand(1, 3), 'x'], [sg() * rand(1, 9), '']]; }
    else if (type === 'kneg') { k = [-rand(2, 6), '']; dedans = [[1, 'x'], [sg() * rand(1, 9), '']]; }
    else if (type === 'kx') { k = [sg() * rand(1, 4), 'x']; dedans = [[rand(1, 4), 'x'], [sg() * rand(1, 7), '']]; }
    else { k = [rand(2, 5), '']; dedans = [[1, 'x²'], [sg() * rand(1, 5), 'x'], [sg() * rand(1, 9), '']]; }
    return { k, dedans };
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Ocean.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 questions sans chrono
      scoreId, backHref, classe: 'oc-pieuvre', titre: 'Les bras de la pieuvre', bouton: '🐙 Réveiller Octavie',
      consigne: 'Choisis le produit du facteur par chaque terme de la parenthèse.', unite: ['produit développé', 'produits développés'],
      regles: ['Octavie la pieuvre tient le facteur placé devant la parenthèse. Il doit le <strong>distribuer</strong> sur chaque terme : k(a + b) = ka + kb.',
        'Pour chaque terme, choisis le bon produit. Attention aux signes (−4 × (−3) = +12) et à x × x = x².'],
      tour(api) {
        const E = epreuve(n++);
        const produits = E.dedans.map(t => mul(E.k, t));
        const texte = `${fac(E.k[0], E.k[1])}(${somme(E.dedans)})`;
        const resultat = somme(produits);
        let i = 0;

        const kEl = h('span', { class: 'oc-k' }, fac(E.k[0], E.k[1]));
        const termes = E.dedans.map((t, j) => h('span', { class: 'oc-t' }, j === 0 ? terme(t) : (t[0] < 0 ? '− ' : '+ ') + corps(t[0], t[1])));
        const ligne = h('div', { class: 'oc-ligne' }, kEl, h('span', { class: 'oc-par' }, '('), ...termes.flatMap((t, j) => (j ? [' ', t] : [t])), h('span', { class: 'oc-par' }, ')'));
        const assemble = h('div', { class: 'oc-assemble', 'aria-live': 'polite' }, '= …');
        const zone = h('div', { class: 'oc-suite' });
        const bras = h('img', { class: 'oc-bras', src: art.img.pieuvre, alt: '' });

        const etape = () => {
          termes.forEach((t, j) => t.classList.toggle('oc-vise', j === i));
          const bon = produits[i], [c, p] = E.dedans[i];
          const faux = [
            [-bon[0], bon[1]],                                   // erreur de signe
            [E.k[0] + c, bon[1]],                                // addition au lieu de multiplication
            [bon[0], part(Math.max(0, deg(bon[1]) - 1))],        // oubli de x × x = x² (ou du x)
            [c, p],                                              // le terme n'a pas été multiplié
            [bon[0], part(deg(bon[1]) + 1)]
          ].map(terme).filter(t => t !== terme(bon));
          zone.innerHTML = '';
          zone.append(h('p', { class: 'oc-q' }, `${fac(E.k[0], E.k[1])} × ${E.dedans[i][0] < 0 ? `(${terme(E.dedans[i])})` : terme(E.dedans[i])} = ?`),
            MJ.Ocean.choix([{ html: terme(bon), bon: true }, ...shuffle([...new Set(faux)]).slice(0, 2).map(t => ({ html: t, bon: false }))], ok => {
              if (api.fini()) return;
              if (!ok) {
                termes[i].classList.add('oc-rate');
                api.faux(`${fac(E.k[0], E.k[1])} × ${E.dedans[i][0] < 0 ? `(${terme(E.dedans[i])})` : terme(E.dedans[i])} = ${terme(bon)}. Finalement ${texte} = ${resultat}.`);
                assemble.textContent = `= ${resultat}`;
                api.plus(3400, () => this.tour(api));
                return;
              }
              sound('pop');
              termes[i].classList.add('oc-fait');
              i++;
              assemble.textContent = `= ${somme(produits.slice(0, i))}${i < produits.length ? ' …' : ''}`;
              if (i < produits.length) { bras.classList.toggle('oc-bras-2'); setTimeout(etape, 400); return; }
              bras.classList.add('oc-saute');
              api.bon(`${texte} = ${resultat}.`);
              api.plus(1600, () => this.tour(api));
            }));
        };

        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'oc-panneau-q' }, h('small', {}, 'Développe'), h('strong', {}, texte)),
          h('div', { class: 'oc-atelier' }, bras, h('div', {}, ligne, assemble)), zone);
        etape();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.pieuvre = mount;
})(window.MJ);
