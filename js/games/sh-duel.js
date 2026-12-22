/* Mini-jeu « Le duel des bolides » (3e · vitesses et débits, partie IV : conversions).
   Deux concurrents, deux unités différentes : touche le plus rapide, ou « Égalité ». Parfois, ce sont deux débits à comparer.
   Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const { nb, KMH } = MJ.Vit;
  const COUREURS = [['comete', 'Comète'], ['teckel', 'Le teckel'], ['moto', 'La moto'], ['police', 'La police'], ['helico', 'L’hélicoptère'], ['pompiers', 'Les pompiers']];
  const EAU = [['aqua', 'Aqua'], ['borne', 'La borne'], ['robinet', 'Le robinet'], ['pompiers', 'Les pompiers']];

  /* Chaque épreuve : a et b = { t: texte affiché, v: valeur commune } ; why : la conversion */
  function epreuve(n) {
    if (n > 2 && Math.random() < .3) {
      const l = pick([1, 2, 3, 4, 5]), m = l * 60 + pick([-30, -20, 0, 20, 40]);
      return { eau: true, L: [{ t: `${l} L/s`, v: l * 60 }, { t: `${m} L/min`, v: m }], why: `${l} L/s = ${l} × 60 = ${l * 60} L/min.` };
    }
    const [k, m] = pick(KMH);
    if (n > 3 && Math.random() < .3) {
      const d = Math.max(5, k / 2 + pick([-10, -5, 0, 5, 10]));
      return { L: [{ t: `${nb(d)} km en 30 min`, v: 2 * d }, { t: `${k} km/h`, v: k }], why: `${nb(d)} km en 30 min, c’est ${nb(2 * d)} km en 1 h.` };
    }
    const x = Math.random() < .2 ? k : Math.max(5, Math.round(k / 10) * 10 + pick([-20, -10, 10, 20]));
    return { L: [{ t: `${m} m/s`, v: k }, { t: `${x} km/h`, v: x }], why: `${m} m/s = ${m} × 3,6 = ${k} km/h.` };
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'sh-stage sh-duel', titre: 'Le duel des bolides', bouton: '🏁 Prêts, partez !', seuils: [6, 11], unite: ['duel gagné', 'duels gagnés'], titreTemps: 'Drapeau à damier !',
      consigne: 'Touche le plus rapide… ou « Égalité ».',
      regles: ['Deux concurrents affichent leur vitesse, mais pas dans la même unité. Convertis de tête et touche <strong>le plus rapide</strong>.', 'Astuce : 10 m/s = 36 km/h. Parfois, il faut comparer deux débits !'],
      tour(api) {
        const E = epreuve(n++), L = shuffle(E.L), noms = shuffle(E.eau ? EAU : COUREURS).slice(0, 2), egal = L[0].v === L[1].v;
        let fait = false;
        const juger = (i, bt) => {
          if (fait || api.fini()) return;
          fait = true;
          const bon = egal ? -1 : L[0].v > L[1].v ? 0 : 1;
          (bon < 0 ? eg : cartes[bon]).classList.add('sh-ok');
          if (i === bon) { cartes.forEach((c, j) => c.classList.add(j === bon || bon < 0 ? 'sh-file' : 'sh-traine')); api.bon(E.why); api.suivant(1100); }
          else { bt.classList.add('sh-ko'); api.faux(E.why); api.suivant(2600); }
        };
        const cartes = L.map((x, i) => { const c = h('button', { class: 'sh-carte', type: 'button', onclick: () => juger(i, c) }, h('img', { src: art.img[noms[i][0]], alt: '' }), h('small', {}, noms[i][1]), h('strong', {}, x.t)); return c; });
        const eg = h('button', { class: 'sh-egal', type: 'button', onclick: () => juger(-1, eg) }, 'Égalité');
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'sh-panneau' }, h('strong', {}, E.eau ? 'Quel est le plus grand débit ?' : 'Qui est le plus rapide ?')),
          h('div', { class: 'sh-ring' }, cartes[0], h('b', { class: 'sh-vs', 'aria-hidden': 'true' }, 'VS'), cartes[1]), eg);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sh-duel'] = mount;
})(window.MJ);
