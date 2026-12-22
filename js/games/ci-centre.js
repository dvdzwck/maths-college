/* Mini-jeu « Le projecteur caché » (3e · homothéties, parties I et II). Jeu de réflexion : 8 questions sans chrono.
   Le triangle rouge est l'image du bleu : l'élève touche le centre de l'homothétie (là où se coupent (AA′), (BB′) et (CC′)),
   puis choisit le rapport k. */
(function (MJ) {
  const { h, shuffle } = MJ.U;
  const CADRE = { x0: -8, x1: 8, y0: -5, y1: 5 };

  function mount(root, { art, scoreId, backHref }) {
    const { grille, fmt, fr, K, ROUGE } = MJ.Hom;
    const KS = [2, 3, -1, -2, .5, -.5, 1.5, -3];
    let sac = [];
    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ci-stage ci-cache', titre: 'Le projecteur caché', bouton: '🔦 Chercher',
      consigne: 'Touche le point du quadrillage où se cache le projecteur.', unite: ['projecteur trouvé', 'projecteurs trouvés'], titreFin: 'Tout le studio est éclairé !',
      regles: ['Le triangle rouge A′B′C′ est l’image du triangle bleu ABC par une homothétie. Où est son <strong>centre</strong> ?',
        'Suis dans ta tête les droites <strong>(AA′)</strong>, <strong>(BB′)</strong> et <strong>(CC′)</strong> : touche le point où elles se coupent, puis choisis le rapport <strong>k</strong>.'],
      tour(api) {
        if (!sac.length) sac = shuffle(KS);
        const E = MJ.GAMES.ciprojecteur.epreuve(sac.pop()), tour = () => this.tour(api);
        const o = { ...CADRE, polys: [{ p: E.P, n: ['A', 'B', 'C'] }, { p: E.I, n: ['A′', 'B′', 'C′'], c: ROUGE }], aria: 'Quadrillage avec le triangle ABC et son image A′B′C′' };
        const cadre = h('div', { class: 'ci-ecran', html: grille(o) }), dessin = cadre.querySelector('svg'), calque = cadre.querySelector('.ci-calque');
        const X = x => grille.X(o, x), Y = y => grille.Y(o, y);
        const question = h('div', { class: 'ci-cartel', html: '<strong>Où est le centre O ?</strong><small>Touche un point du quadrillage</small>' });
        const bas = h('div', { class: 'ci-bas' });
        let trouve = false;
        const montrer = () => {
          calque.innerHTML = E.P.map((p, i) => { const q = E.I[i], bouts = [E.O, p, q].sort((a, b) => a[0] - b[0] || a[1] - b[1]); return `<path d="M${X(bouts[0][0])} ${Y(bouts[0][1])} L${X(bouts[2][0])} ${Y(bouts[2][1])}" stroke="#e09b00" stroke-width="2.5" stroke-dasharray="7 5"/>`; }).join('')
            + `<circle cx="${X(E.O[0])}" cy="${Y(E.O[1])}" r="9" fill="#ffc83d" stroke="#1f1b3a" stroke-width="3"/><text x="${X(E.O[0]) - 14}" y="${Y(E.O[1]) + 22}" text-anchor="middle" class="ci-pt" font-size="18" fill="#1f1b3a">O</text>`;
          cadre.classList.add('ci-allume');
        };
        dessin.addEventListener('pointerdown', ev => {
          if (trouve || api.fini()) return;
          trouve = true;
          const p = grille.noeud(dessin, ev, o); montrer();
          if (p[0] !== E.O[0] || p[1] !== E.O[1]) {
            calque.innerHTML += `<path d="M${X(p[0]) - 7} ${Y(p[1]) - 7} l14 14 m0 -14 l-14 14" stroke="${ROUGE}" stroke-width="4.5" stroke-linecap="round"/>`;
            api.faux(`Les droites (AA′), (BB′) et (CC′) se coupent en O. Ici, k = ${fmt(E.k)}.`); api.plus(4000, tour); return;
          }
          MJ.U.sound('pop');
          question.innerHTML = `<strong>Trouvé ! Quel est le rapport ${K} ?</strong><small>Compare OA′ et OA, et regarde de quel côté de O est A′</small>`;
          const k = E.k, inv = Math.abs(k) === 1 ? 2 : 1 / k;
          const ecrit = x => (Math.abs(x) === 1 / 3 ? fr(Math.sign(x), 3) : Math.abs(Math.abs(x) - 2 / 3) < 1e-9 ? fr(2 * Math.sign(x), 3) : fmt(x));
          const faux = shuffle([-k, inv, -inv, Math.sign(k) * (Math.abs(k) + 1)]).slice(0, 3);
          if (!faux.includes(-k)) faux[0] = -k;
          bas.append(MJ.Foire.choix([{ html: ecrit(k), bon: true }, ...faux.map(x => ({ html: ecrit(x), bon: false }))], ok => {
            if (api.fini()) return;
            const pourquoi = `OA′ = ${fmt(Math.abs(k))} × OA, ${k > 0 ? 'du même côté' : 'de l’autre côté'} de O : k = ${fmt(k)}.`;
            if (ok) { api.bon(pourquoi); api.plus(1700, tour); } else { api.faux(pourquoi); api.plus(3600, tour); }
          }));
        });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'ci-tete' }, h('img', { src: art.img.spot, alt: '', class: 'ci-deco' }), question), cadre, bas);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.cicentre = mount;
})(window.MJ);
