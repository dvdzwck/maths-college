/* Mini-jeu « Règle l’écran » (3e · homothéties, parties I et II). Jeu de réflexion : 8 scènes sans chrono.
   Une lampe L éclaire la silhouette du dinosaure ; l'élève fait glisser l'écran pour que l'ombre ait la taille demandée
   (une hauteur, un rapport ou une aire), puis allume la lampe. Distance de l'écran = rapport × distance de la silhouette. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { lampe, fmt, K } = MJ.Hom;
    /* d : distance de la silhouette (m) ; k : rapport cherché ; t : type de demande */
    const cas = t => {
      const k = t === 'aire' ? pick([2, 3, 4, 5]) : pick([1.5, 2, 2.5, 3, 4, 5]), d = pick([1, 2, 2, 4]);
      const hs = pick([10, 20, 30, 40]);
      return { t, k, d, hs, D: k * d };
    };
    const TYPES = { hauteur: 3, metres: 1, rapport: 2, aire: 2 };
    const suite = shuffle(Object.entries(TYPES).flatMap(([t, n]) => Array(n).fill(t)));
    let i = 0;
    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ci-stage ci-reglage', titre: 'Règle l’écran', bouton: '🎬 En place !',
      consigne: 'Déplace l’écran pour obtenir l’ombre demandée, puis allume la lampe.', unite: ['ombre réussie', 'ombres réussies'], titreFin: 'Quelle ombre magnifique !',
      regles: ['La lampe L projette l’ombre du dinosaure sur l’écran : c’est une <strong>homothétie de centre L</strong>.',
        'Le rapport est <strong>distance de l’écran ÷ distance de la silhouette</strong>. Fais glisser l’écran à la bonne distance, puis appuie sur « Lumière ! ».'],
      tour(api) {
        const E = cas(suite[i++ % suite.length]), max = E.d * 6, pas = E.d / 2, tour = () => this.tour(api);
        const H = E.hs * E.k;
        const demande = E.t === 'hauteur' ? `L’ombre doit mesurer ${fmt(H)} cm de haut`
          : E.t === 'metres' ? `L’ombre doit mesurer ${fmt(H / 100)} m de haut`
            : E.t === 'rapport' ? `Rapport demandé : ${K} = ${fmt(E.k)}`
              : `L’aire de l’ombre doit être ${fmt(E.k * E.k)} fois celle de la silhouette`;
        const avecH = E.t === 'hauteur' || E.t === 'metres';
        let D = pas * 3 === E.D ? pas * 9 : pas * 3, fait = false;
        const zone = h('div', { class: 'ci-ecran ci-sombre' });
        const lect = h('output', { class: 'ci-lecture' });
        const cur = h('input', { type: 'range', min: pas * 3, max, step: pas, value: D, class: 'ci-curseur', 'aria-label': 'Distance entre la lampe et l’écran, en mètres' });
        const moins = h('button', { class: 'btn ghost small', type: 'button', 'aria-label': 'Rapprocher l’écran', onclick: () => bouger(D - pas) }, '◀');
        const plus = h('button', { class: 'btn ghost small', type: 'button', 'aria-label': 'Éloigner l’écran', onclick: () => bouger(D + pas) }, '▶');
        const feu = h('button', { class: 'btn', type: 'button', onclick: valider }, '💡 Lumière !');
        const dessine = ombre => { zone.innerHTML = lampe({ d: E.d, D, max, hmax: 190, ombre, sil: art.img.dino, labels: { d: `${fmt(E.d)} m`, D: `${fmt(D)} m`, h: avecH ? `${E.hs} cm` : '' } }); };
        function bouger(x) { if (fait) return; D = Math.max(pas * 3, Math.min(max, x)); cur.value = D; lect.textContent = `Écran à ${fmt(D)} m de la lampe`; dessine(false); }
        cur.addEventListener('input', () => bouger(Number(cur.value)));
        function valider() {
          if (fait || api.fini()) return;
          fait = true; cur.disabled = moins.disabled = plus.disabled = feu.disabled = true;
          zone.classList.remove('ci-sombre'); zone.classList.add('ci-allume'); dessine(true);
          const r = D / E.d, calcul = E.t === 'aire' ? `k² = ${fmt(E.k * E.k)} donc k = ${fmt(E.k)}` : E.t === 'rapport' ? `k = ${fmt(E.k)}` : `k = ${fmt(H)} ÷ ${E.hs} = ${fmt(E.k)}`;
          const fin = `${calcul} ; l’écran doit être à ${fmt(E.k)} × ${fmt(E.d)} = ${fmt(E.D)} m.`;
          if (Math.abs(D - E.D) < 1e-9) { api.bon(fin); api.plus(2200, tour); }
          else { api.faux(`À ${fmt(D)} m, le rapport est ${fmt(D)} ÷ ${fmt(E.d)} = ${fmt(r)}. ${fin}`); api.plus(5000, tour); }
        }
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'ci-tete' }, h('img', { src: art.img.megaphone, alt: '', class: 'ci-deco' }),
          h('div', { class: 'ci-cartel', html: `<strong>${demande}</strong><small>Silhouette à ${fmt(E.d)} m de la lampe${avecH ? `, haute de ${E.hs} cm` : ''}</small>` })),
          zone, h('div', { class: 'ci-regle' }, moins, cur, plus), lect, h('div', { class: 'row ci-boutons' }, feu));
        bouger(D);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.ciecran = mount;
})(window.MJ);
