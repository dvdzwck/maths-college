/* Mini-jeu « Accorder les violons » (5e · calculer avec des fractions, partie II).
   Deux cordes portent deux fractions. En tournant les chevilles, on choisit par combien multiplier le numérateur et le dénominateur
   de chacune : les cordes sonnent juste quand les deux dénominateurs sont égaux (n'importe quel dénominateur commun convient).
   Ensuite on calcule la somme ou la différence. Jeu de réflexion : 8 questions. */
(function (MJ) {
  const { h, frac: f, pick, shuffle } = MJ.U;
  const MAX = 8;

  function mount(root, { art, scoreId, backHref }) {
    const { tirer, resultat, calcul, ecr, suite } = MJ.Mus;
    let num = 0;
    return MJ.Orch.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'or-accord', titre: 'Accorder les violons', bouton: '🎻 J’accorde !',
      consigne: 'Tourne les chevilles pour que les deux fractions aient le même dénominateur, puis pince les cordes.',
      unite: ['accord trouvé', 'accords trouvés'],
      regles: ['Chaque corde porte une fraction. Les chevilles − et + changent le nombre qui multiplie <strong>en haut et en bas</strong>.',
        'Les cordes sonnent juste quand les deux <strong>dénominateurs sont égaux</strong>. Il ne reste plus qu’à calculer !'],
      tour(api) {
        const c = tirer(num++ % 8 < 3 ? 'multiple' : 'quelconque', pick([1, 1, -1]));
        const k = [1, 1], parts = [[c.n, c.d], [c.m, c.e]];
        let essais = 0, bloque = false;
        const cordes = parts.map(([n, d], i) => {
          const vue = h('div', { class: 'or-corde-calc' }), nombre = h('strong', {}, '× 1');
          const maj = () => { nombre.textContent = `× ${k[i]}`; vue.innerHTML = `${f(n, d)} = ${f(`${n} × ${k[i]}`, `${d} × ${k[i]}`)}`; };
          const tourner = p => { if (bloque) return; k[i] = Math.max(1, Math.min(MAX, k[i] + p)); maj(); MJ.U.sound('flip'); };
          maj();
          return h('div', { class: 'or-corde' }, vue, h('div', { class: 'or-fil' }),
            h('div', { class: 'or-cheville' },
              h('button', { type: 'button', 'aria-label': `Corde ${i + 1} : multiplier par un nombre plus petit`, onclick: () => tourner(-1) }, '−'),
              nombre,
              h('button', { type: 'button', 'aria-label': `Corde ${i + 1} : multiplier par un nombre plus grand`, onclick: () => tourner(1) }, '+')));
        });
        const table = h('div', { class: 'or-cordes' }, cordes), bas = h('div', { class: 'or-bas' });
        const pincer = h('button', { class: 'btn', type: 'button', onclick: verifier }, '🎻 Pincer les cordes');
        bas.append(pincer);
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'or-lutrin' }, h('small', {}, 'À calculer'), h('strong', { html: calcul(c) })),
          h('div', { class: 'or-violon' }, h('img', { src: art.img.violon, alt: '' }), table), bas);

        function montrer(kk) {                                        // affiche les fractions calculées
          bloque = true;
          cordes.forEach((el, i) => { const [n, d] = parts[i]; el.querySelector('.or-corde-calc').innerHTML = `${f(n, d)} = ${f(n * kk[i], d * kk[i])}`; el.querySelector('strong').textContent = `× ${kk[i]}`; });
          table.classList.add('or-juste');
        }
        function verifier() {
          if (bloque || api.fini()) return;
          const [d1, d2] = [c.d * k[0], c.e * k[1]];
          table.classList.remove('or-vibre'); void table.offsetWidth; table.classList.add('or-vibre');
          if (d1 === d2) {
            MJ.Orch.jouer([[330, 0, .7], [440, 0, .9], [660, .12, .9]]);
            montrer(k); api.info.innerHTML = '<strong>Les cordes sont accordées !</strong> Maintenant, calcule.';
            calculer(d1);
          } else {
            MJ.Orch.jouer([[330, 0, .6], [349, 0, .6]], 'sawtooth');
            const [, D] = resultat(c);
            if (++essais === 1) api.essai(`Les dénominateurs sont ${c.d} × ${k[0]} = ${d1} et ${c.e} × ${k[1]} = ${d2} : ils ne sont pas égaux.`);
            else { api.essai(`Voici un accord possible : ${D} est un multiple de ${c.d} et de ${c.e}.`); api.info.innerHTML = `Voici un accord possible : <strong>${D}</strong> est un multiple de ${c.d} et de ${c.e}. À toi de calculer !`; k[0] = D / c.d; k[1] = D / c.e; montrer(k); calculer(D); }
          }
        }
        function calculer(D) {
          const x = c.n * D / c.d, y = c.m * D / c.e, N = x + c.s * y;
          const cand = [[N, 2 * D], [Math.abs(c.n + c.s * c.m), D], [x - c.s * y, D], [N + 1, D], [N + 2, D], [N - 1, D]].filter(([n, d], i, T) => n > 0 && n * D !== N * d && T.findIndex(t => t[0] * d === n * t[1]) === i);
          const faux = [...cand.slice(0, 1), ...shuffle(cand.slice(1)).slice(0, 2)];
          bas.innerHTML = '';
          bas.append(h('p', { class: 'or-question', html: `${f(x, D)} ${c.s > 0 ? '+' : '−'} ${f(y, D)} = ?` }),
            MJ.Orch.choix([{ html: f(N, D), bon: true }, ...faux.map(([n, d]) => ({ html: ecr(n, d), bon: false }))], ok => {
              const why = `${calcul(c)} = ${f(x, D)} ${c.s > 0 ? '+' : '−'} ${f(y, D)} = ${suite(N, D)}.`;
              if (ok) { api.bon(why); api.suivant(2200); } else { api.faux(`${why} On garde le dénominateur commun.`); api.continuer(); }
            }));
        }
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['or-accord'] = mount;
})(window.MJ);
