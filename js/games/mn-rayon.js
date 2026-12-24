/* Mini-jeu « Le rayon à grandir » (4e · puissances, parties II et III).
   Un nombre est écrit dans le tableau de numération. On fait glisser ses chiffres de n rangs :
   - multiplier par 10^n (n positif ou négatif) : chaque chiffre prend une valeur 10^n fois plus grande ou plus petite ;
   - notation scientifique : on amène le premier chiffre non nul aux unités, puis on choisit l'exposant.
   Jeu de réflexion : 8 tirs sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { H, P, ent, deci, scient, expo } = MJ.Puis;
  const HAUT = 5, BAS = -4;                                  // colonnes de 10^5 à 10^−4

  /* Nombre m × 10^e (m sans zéro final) ; k : puissance de 10 du rayon ; sci : on cherche la notation scientifique */
  const M = () => pick([12, 25, 34, 45, 52, 67, 78, 384, 206]);
  const GENS = [
    () => { const m = M(); return { m, e: -(String(m).length - 1), k: rand(2, 4) }; },
    () => ({ m: rand(2, 9), e: 0, k: pick([3, 4, 5]) }),
    () => ({ m: rand(2, 9), e: -rand(2, 3), k: rand(2, 4) }),
    () => ({ m: pick([27, 38, 54, 91]), e: 0, k: -rand(1, 3) }),
    () => ({ m: rand(2, 9), e: rand(0, 2), k: -rand(2, 4) }),
    () => ({ m: M(), e: rand(1, 2), sci: true }),
    () => ({ m: rand(2, 9), e: -rand(2, 4), sci: true }),
    () => ({ m: pick([12, 34, 56, 72]), e: -rand(3, 4), sci: true })
  ];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'mn-stage', titre: 'Le rayon à grandir', bouton: '🔫 Charger le rayon', titreFin: 'Le rayon est déchargé !', unite: ['tir parfait', 'tirs parfaits'],
      consigne: 'Fais glisser les chiffres dans le tableau avec les flèches.',
      regles: ['Le rayon <strong>multiplie</strong> la taille des monstres par une puissance de 10 : chaque chiffre change de colonne. Fais-les glisser du bon nombre de rangs.', `Exposant positif : la valeur grandit. Exposant négatif : elle rétrécit, car multiplier par ${H('10^−2')}, c’est diviser par 100.`],
      tour(api) {
        if (!sac.length) sac = shuffle(GENS);
        const { m, e, k, sci } = sac.pop()(), ch = String(m), haut0 = expo(m, e), but = sci ? -haut0 : k, nombre = deci(m, e);
        let d = 0, rates = 0, fait = false;
        const monstre = h('img', { class: 'mn-cobaye', src: art.img.doublon, alt: '' }), table = h('div', { class: 'mn-table' }), lu = h('p', { class: 'mn-lu', 'aria-live': 'polite' });
        const gauche = h('button', { class: 'mn-fleche', type: 'button', 'aria-label': 'Glisser les chiffres d’un rang vers la gauche', onclick: () => bouge(1) }, '◀'), droite = h('button', { class: 'mn-fleche', type: 'button', 'aria-label': 'Glisser les chiffres d’un rang vers la droite', onclick: () => bouge(-1) }, '▶');
        const tir = h('button', { class: 'btn', type: 'button', onclick: valider }, sci ? '✔ Le nombre devant est prêt' : '✔ Valider');
        const bas = h('div', { class: 'mn-bas' }, h('div', { class: 'mn-boutons' }, gauche, tir, droite));
        const max = HAUT - haut0, min = BAS - e;
        function dessiner() {
          const h1 = haut0 + d, b1 = e + d;                    // rangs du premier et du dernier chiffre
          table.innerHTML = Array.from({ length: HAUT - BAS + 1 }, (_, i) => HAUT - i).map(r => {
            const dans = r <= h1 && r >= b1, zero = !dans && ((r >= 0 && r < b1) || (r <= 0 && r > h1));
            return `<div class="${r < 0 ? 'mn-dec' : ''}${r === 0 ? ' mn-unite' : ''}"><small>${H(P(10, r))}</small><b class="${dans ? 'mn-chiffre' : 'mn-zero'}">${dans ? ch[h1 - r] : zero ? 0 : ''}</b></div>`;
          }).join('');
          lu.innerHTML = `Tu lis : <strong>${deci(m, e + d)}</strong>`;
          gauche.disabled = fait || d >= max; droite.disabled = fait || d <= min;
        }
        const bouge = x => { if (fait || api.fini()) return; d += x; sound('flip'); dessiner(); };
        const rangs = n => `${Math.abs(n)} rang${Math.abs(n) > 1 ? 's' : ''}`;
        function valider() {
          if (fait || api.fini()) return;
          if (d !== but) {
            const t = sci ? 'Pour la notation scientifique, le premier chiffre non nul doit être dans la colonne des unités.'
              : d * k < 0 ? `Mauvais sens : multiplier par ${P(10, k)}, c’est ${k > 0 ? 'rendre le nombre plus grand' : `diviser par ${deci(1, -k)}, donc le rendre plus petit`}.` : `Chaque chiffre doit bouger de ${rangs(k)}.`;
            if (!rates++) { api.essai(H(t)); return; }
            d = but; fait = true; dessiner(); bas.replaceChildren();
            api.faux(H(sci ? `${nombre} = ${scient(m, e)}.` : `${nombre} × ${P(10, k)} = ${deci(m, e + k)} : les chiffres glissent de ${rangs(k)}.`)); monstre.classList.add(but > 0 && !sci ? 'mn-geant' : 'mn-mini');
            return api.continuer();
          }
          fait = true; dessiner();
          if (!sci) {
            monstre.classList.add(k > 0 ? 'mn-geant' : 'mn-mini'); bas.replaceChildren();
            api.bon(H(`${nombre} × ${P(10, k)} = ${deci(m, e + k)}.`)); return api.continuer();
          }
          sound('pop');
          const a = deci(m, e + d), bon = haut0;
          api.info.innerHTML = '<strong>Oui !</strong> Il reste à choisir la puissance de 10.';
          const faux = [[-bon, 'Vérifie le signe : le nombre de départ est-il plus grand ou plus petit que 1 ?'], [bon + (bon > 0 ? 1 : -1), 'Compte les rangs entre les deux nombres.'], [bon + (bon > 0 ? -1 : 1), 'Compte les rangs entre les deux nombres.']].filter(([x]) => x !== bon && x !== 0);
          const R = MJ.Explo.essais(api, shuffle([{ html: H(P(10, bon)), bon: true }, ...faux.map(([x, indice]) => ({ html: H(P(10, x)), indice }))]), { classe: 'mn-quatre', pourquoi: H(`${nombre} = ${scient(m, e)} : les chiffres ont glissé de ${rangs(bon)}.`) });
          bas.replaceChildren(h('p', { class: 'mn-aide', html: `${nombre} = ${a} × ?` }), R.el);
        }
        api.stage.replaceChildren(
          h('div', { class: 'mn-ligne mn-tir' }, h('img', { class: 'mn-pistolet', src: art.img.rayon, alt: '' }), h('div', { class: 'mn-panneau' }, h('small', {}, sci ? 'Écris en notation scientifique' : 'Quel nombre obtient-on ?'), h('strong', { html: sci ? nombre : H(`${nombre} × ${P(10, k)}`) })), h('div', { class: 'mn-cage' }, monstre)),
          table, lu, bas);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mn-rayon'] = mount;
  MJ.GAMES['mn-rayon'].GENS = GENS;   // pour les vérifications
})(window.MJ);
