/* Mini-jeu « Les gradins de l'orchestre » (5e · calculer avec des fractions ; exercice « La pyramide des fractions » de la fiche).
   Chaque case est la somme des deux cases juste en dessous. Trois cases sont données, on place les trois autres
   avec des étiquettes (glisser ou toucher), dont deux intruses : il faut additionner, et parfois soustraire. Série de 6 pyramides. */
(function (MJ) {
  const { h, pick, rand, shuffle, reduce, glisser } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { simple } = MJ.Mus;
    /* Cases : 0 1 2 = rang du bas, 3 = 0 + 1, 4 = 1 + 2, 5 = 3 + 4 (sommet). Cases données selon la difficulté. */
    const DONNEES = [[0, 1, 2], [0, 1, 2], [0, 1, 4], [1, 2, 3], [1, 3, 4], [1, 3, 5]];
    const SOMMES = { 3: [0, 1], 4: [1, 2], 5: [3, 4] };
    const POS = [[1, 3], [3, 3], [5, 3], [2, 2], [4, 2], [3, 1]];      // colonne, rangée
    const IMG = ['tambour', 'trompette', 'violon', 'violoncelle', 'piano', 'chef3'];
    let num = 0;
    return MJ.Orch.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'or-pyramide', titre: 'Les gradins de l’orchestre', bouton: '🥁 En place !',
      consigne: 'Chaque case est la somme des deux cases juste en dessous : place les trois étiquettes manquantes.',
      unite: ['pyramide complète', 'pyramides complètes'],
      regles: ['Sur les gradins, chaque case est la <strong>somme des deux cases juste en dessous</strong>.',
        'Glisse les étiquettes sur les « ? », ou touche une étiquette puis une case. Deux étiquettes sont des intruses. Pour une case du bas, il faut soustraire !'],
      tour(api) {
        const donnees = DONNEES[num++ % 6], D = pick([4, 6, 8, 10, 12]);
        let val;
        do {
          const b = [0, 1, 2].map(() => rand(1, Math.max(3, D / 2)));
          val = [...b, b[0] + b[1], b[1] + b[2], b[0] + 2 * b[1] + b[2]];
        } while (new Set(val).size < 5 || val.slice(0, 3).filter(x => reduce(x, D)[1] !== D).length < 1 || val[5] > 2 * D);
        const vides = [0, 1, 2, 3, 4, 5].filter(i => !donnees.includes(i));
        /* Intrus : des valeurs voisines des réponses (liste finie, pour ne jamais tourner en boucle) */
        const voisins = [1, 2, 3, 4].map(e => shuffle([...new Set(vides.flatMap(i => [val[i] - e, val[i] + e]))])).flat();
        const intrus = [...new Set(voisins)].filter(x => x > 0 && !val.includes(x)).slice(0, 2);
        const pose = {};                                                // case -> étiquette posée
        let choisie = null, essais = 0, fini = false;

        const cases = POS.map(([col, lig], i) => {
          const vide = vides.includes(i);
          const el = h(vide ? 'button' : 'div', { class: 'or-case' + (vide ? ' or-vide' : ''), type: vide ? 'button' : null, style: `grid-column:${col} / span 2;grid-row:${lig}` },
            h('img', { src: art.img[IMG[i]], alt: '' }), h('span', { class: 'or-val', html: vide ? '?' : simple(val[i], D) }));
          if (vide) el.addEventListener('click', () => { if (fini) return; if (choisie) placer(choisie, el); else if (pose[i]) retirer(i); });
          el._i = i; return el;
        });
        const libres = cases.filter(c => vides.includes(c._i));
        const banque = h('div', { class: 'q-etiquettes or-banque' }, shuffle([...vides.map(i => val[i]), ...intrus]).map(x => {
          const e = h('span', { class: 'etiquette', tabindex: 0, role: 'button', html: simple(x, D) });
          e._x = x;
          glisser(e, { cibles: () => (fini ? [] : libres), poser: c => placer(e, c), toucher: () => { if (!fini) choisir(choisie === e ? null : e); } });
          return e;
        }));
        const bt = h('button', { class: 'btn', type: 'button', disabled: true, onclick: verifier }, 'Vérifier');
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'or-gradins' }, cases), banque, h('div', { class: 'or-bas' }, bt));

        function choisir(e) { choisie = e; banque.querySelectorAll('.etiquette').forEach(x => x.classList.toggle('or-choisie', x === e)); libres.forEach(c => c.classList.toggle('or-attend', !!e)); }
        function retirer(i) { pose[i].classList.remove('or-prise'); delete pose[i]; const c = cases[i]; c.querySelector('.or-val').textContent = '?'; c.classList.remove('or-remplie', 'or-mal'); bt.disabled = true; }
        function placer(e, c) {
          const i = c._i; if (fini) return;
          if (pose[i]) retirer(i);
          pose[i] = e; e.classList.add('or-prise'); c.classList.add('or-remplie'); c.classList.remove('or-mal');
          c.querySelector('.or-val').innerHTML = e.innerHTML; choisir(null); MJ.U.sound('pop');
          bt.disabled = vides.some(j => !pose[j]);
        }
        const somme = i => { const [a, b] = SOMMES[i]; return `${simple(val[a], D)} + ${simple(val[b], D)} = ${simple(val[i], D)}`; };
        const correction = () => `${[3, 4, 5].map(somme).join(' ; ')}.`;
        function verifier() {
          if (fini || api.fini()) return;
          const mal = vides.filter(i => pose[i]._x !== val[i]);
          if (!mal.length) { fini = true; bt.disabled = true; cases.forEach(c => c.classList.add('or-bonne')); MJ.Orch.jouer([[392, 0, .3], [494, .12, .3], [587, .24, .3], [784, .36, .6]]); api.bon(correction()); api.suivant(3000); }
          else if (++essais === 1) {
            api.essai(`${mal.length > 1 ? `${mal.length} étiquettes sont mal placées` : 'Une étiquette est mal placée'} (en rouge). Écris les fractions avec le même dénominateur, par exemple ${D}.`);
            mal.forEach(i => { cases[i].classList.add('or-mal'); });
          } else {
            fini = true; bt.disabled = true;
            vides.forEach(i => { cases[i].querySelector('.or-val').innerHTML = simple(val[i], D); cases[i].classList.remove('or-mal'); cases[i].classList.add('or-corrigee'); });
            api.faux(correction()); api.continuer();
          }
        }
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['or-pyramide'] = mount;
})(window.MJ);
