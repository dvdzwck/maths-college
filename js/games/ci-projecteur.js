/* Mini-jeu « Le projecteur du studio » (3e · homothéties, partie I). Jeu de réflexion : 6 triangles à construire, sans chrono.
   Sur un quadrillage, l'élève place A′, B′ et C′, images de A, B et C par l'homothétie de centre O (le projecteur) et de rapport k,
   puis allume le projecteur. Rapports positifs, négatifs, agrandissements et réductions ; O n'est pas toujours au centre. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const KS = shuffle([2, 3, -1, -2, .5, -.5, 1.5]);
  const CADRE = { x0: -8, x1: 8, y0: -5, y1: 5 };

  /* Tire un centre et un triangle dont l'image tombe sur les nœuds du quadrillage, sans sortir du cadre */
  function epreuve(k) {
    const pas = Number.isInteger(k) ? 1 : 2, dans = ([x, y]) => x > CADRE.x0 && x < CADRE.x1 && y > CADRE.y0 && y < CADRE.y1;
    for (let essai = 0; essai < 4000; essai++) {
      const O = [rand(-6, 6), rand(-3, 3)], p0 = [rand(-3, 3) * pas, rand(-3, 3) * pas];
      const D = shuffle([[1, 0], [2, 0], [0, 1], [0, 2], [1, 1], [-1, 1], [2, 1]]).slice(0, 2).map(([x, y]) => [x * pas, y * pas]);
      const T = [p0, ...D.map(d => [p0[0] + d[0], p0[1] + d[1]])];
      const aire = Math.abs(D[0][0] * D[1][1] - D[0][1] * D[1][0]);
      if (!aire || T.some(p => !p[0] && !p[1])) continue;
      if (T.some((p, i) => T.some((q, j) => j > i && p[0] * q[1] === p[1] * q[0]))) continue;   // rayons distincts
      const P = T.map(p => [O[0] + p[0], O[1] + p[1]]), I = T.map(p => [O[0] + k * p[0], O[1] + k * p[1]]);
      if (![...P, ...I].every(dans) || I.some(q => P.some(p => p[0] === q[0] && p[1] === q[1]))) continue;
      return { O, P, I, T, k };
    }
    return { O: [0, 0], P: [[2, 2], [4, 2], [2, 4]], I: [[2, 2], [4, 2], [2, 4]].map(p => p.map(c => c * k)), T: [[2, 2], [4, 2], [2, 4]], k };
  }

  function mount(root, { art, scoreId, backHref }) {
    const { grille, fmt, K, BLEU, ROUGE, VERT } = MJ.Hom;
    let sac = [];
    return MJ.Foire.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'ci-stage ci-projo', titre: 'Le projecteur du studio', bouton: '🎬 Moteur !',
      consigne: 'Place A′, B′ et C′ sur le quadrillage, puis allume le projecteur.', unite: ['image juste', 'images justes'], titreFin: 'Coupez, c’est dans la boîte !',
      regles: ['Le projecteur est au point O. Il projette le triangle bleu ABC avec un rapport <strong>k</strong>.',
        'Touche le quadrillage pour placer <strong>A′</strong>, puis <strong>B′</strong>, puis <strong>C′</strong>. Compte les carreaux depuis O. Si k est négatif, on passe <strong>de l’autre côté</strong> de O.'],
      tour(api) {
        if (!sac.length) sac = shuffle(KS);
        const E = epreuve(sac.pop()), noms = ['A′', 'B′', 'C′'], mis = [];
        const o = { ...CADRE, O: E.O, polys: [{ p: E.P, n: ['A', 'B', 'C'] }], rayons: E.P.map(p => [E.O, p]), aria: 'Quadrillage avec le centre O et le triangle ABC' };
        const cadre = h('div', { class: 'ci-ecran', html: grille(o) }), dessin = cadre.querySelector('svg'), calque = cadre.querySelector('.ci-calque');
        const X = x => grille.X(o, x), Y = y => grille.Y(o, y);
        const aide = h('p', { class: 'ci-suite', 'aria-live': 'polite' });
        const effacer = h('button', { class: 'btn ghost small', type: 'button', onclick: () => { if (!fait) { mis.pop(); maj(); } } }, '↩ Effacer le dernier point');
        const ok = h('button', { class: 'btn', type: 'button', onclick: valider }, '💡 Projeter');
        let fait = false;
        const pt = (p, l, c) => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="6" fill="${c}" stroke="#fff" stroke-width="2"/><text x="${X(p[0]) + 12}" y="${Y(p[1]) - 8}" class="ci-pt" font-size="17" fill="${c}">${l}</text>`;
        const tri = (P, c, tirets) => `<path d="M${P.map(p => X(p[0]) + ' ' + Y(p[1])).join(' L')} Z" fill="${c}22" stroke="${c}" stroke-width="3" stroke-linejoin="round"${tirets ? ' stroke-dasharray="7 5"' : ''}/>`;
        function maj() {
          calque.innerHTML = (mis.length === 3 ? tri(mis, ROUGE, true) : '') + mis.map((p, i) => pt(p, noms[i], ROUGE)).join('');
          aide.textContent = mis.length < 3 ? `Place le point ${noms[mis.length]}, image de ${noms[mis.length][0]}.` : 'Les trois points sont placés : allume le projecteur !';
          ok.disabled = mis.length < 3; effacer.disabled = !mis.length;
        }
        dessin.addEventListener('pointerdown', ev => {
          if (fait || mis.length >= 3) return;
          mis.push(grille.noeud(dessin, ev, o)); sound('pop'); maj();
        });
        const tour = () => this.tour(api);
        function valider() {
          if (fait || mis.length < 3 || api.fini()) return;
          fait = true; ok.disabled = effacer.disabled = true;
          const faux = E.I.findIndex((p, i) => p[0] !== mis[i][0] || p[1] !== mis[i][1]);
          const rayons = E.P.map((p, i) => { const loin = Math.abs(E.k) > 1 || E.k < 0 ? E.I[i] : p; return `<path d="M${X(E.O[0])} ${Y(E.O[1])} L${X(loin[0])} ${Y(loin[1])}" stroke="#e09b00" stroke-width="2.5" stroke-dasharray="7 5"/>`; }).join('');
          const c = faux < 0 ? VERT : ROUGE;
          calque.innerHTML = rayons + (faux < 0 ? '' : tri(E.I, VERT, false) + E.I.map((p, i) => pt(p, noms[i], VERT)).join('')) + (faux < 0 ? tri(mis, c, false) + mis.map((p, i) => pt(p, noms[i], c)).join('') : mis.map((p, i) => (p[0] === E.I[i][0] && p[1] === E.I[i][1] ? '' : `<path d="M${X(p[0]) - 6} ${Y(p[1]) - 6} l12 12 m0 -12 l-12 12" stroke="${ROUGE}" stroke-width="4" stroke-linecap="round"/>`)).join(''));
          cadre.classList.add('ci-allume');
          aide.textContent = faux < 0 ? 'Projection parfaite !' : 'En vert, la bonne image.';
          const car = Math.abs(E.k) === 1 ? 'la même distance' : `${fmt(Math.abs(E.k))} fois la distance`;
          if (faux < 0) { api.bon(`Chaque point est à ${car} de O, ${E.k > 0 ? 'du même côté' : 'de l’autre côté'}.`); api.plus(1900, tour); }
          else { api.faux(`${noms[faux]} doit être à ${car} de O à ${noms[faux][0]}, ${E.k > 0 ? 'du même côté' : 'de l’autre côté'} de O.`); api.plus(4200, tour); }
        }
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'ci-tete' }, h('img', { src: art.img.projecteur, alt: '', class: 'ci-deco' }), h('div', { class: 'ci-cartel', html: `<strong>Rapport ${K} = ${fmt(E.k)}</strong><small>Image de ABC par l’homothétie de centre O</small>` })),
          cadre, aide, h('div', { class: 'row ci-boutons' }, effacer, ok));
        maj();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.ciprojecteur = mount;
  mount.epreuve = epreuve;
})(window.MJ);
