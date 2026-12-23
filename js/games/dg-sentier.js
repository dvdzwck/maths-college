/* Mini-jeu « Le sentier des multiples » (6e · chapitre 3, partie II) : la grenouille traverse la rivière de pierre en pierre.
   Seules les pierres qui portent un multiple du nombre annoncé tiennent bon, et elles forment un seul chemin.
   Jeu de réflexes : 60 s et 3 vies, un point par rivière traversée. */
(function (MJ) {
  const { h, pick, sound } = MJ.U;
  const TABLES = [[2, 5, 10], [3, 4], [3, 4, 6], [6, 7, 8, 9]];

  function mount(root, { art, scoreId, backHref }) {
    let num = 0, avant = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'dg-stage', titre: 'Le sentier des multiples', bouton: '🐸 Sauter !', seuils: [3, 5], unite: ['rivière traversée', 'rivières traversées'], titreTemps: 'La nuit tombe sur la rivière !',
      regles: ['La grenouille veut traverser la rivière, de la gauche vers la droite. Seules les pierres qui portent un <strong>multiple</strong> du nombre annoncé sont solides.',
        'Saute d’une pierre à sa voisine : à droite, en haut ou en bas. Toutes les autres pierres coulent !'],
      tour(api) {
        if (!api.stage.querySelector('.dg-riviere')) num = 0;
        let k; do { k = pick(TABLES[Math.min(num, TABLES.length - 1)]); } while (k === avant);
        avant = k; num++;
        const { grille, chemin } = MJ.Mult.sentier(k), { LIG, COL } = MJ.Mult;
        let pos = null, bloque = false;
        const grenouille = h('img', { src: art.img.grenouille, alt: '', class: 'dg-grenouille' });
        const depart = h('div', { class: 'dg-rive' }, grenouille), arrivee = h('div', { class: 'dg-rive dg-droite' }, h('span', {}, '🏰'));
        const pierres = h('div', { class: 'dg-pierres' });
        for (let l = 0; l < LIG; l++) for (let c = 0; c < COL; c++) {
          const n = grille[l][c], p = h('button', { class: 'dg-pierre', type: 'button' }, h('b', {}, String(n)));
          p.addEventListener('click', () => sauter(l, c, n, p));
          pierres.append(p);
        }
        function sauter(l, c, n, p) {
          if (api.fini() || bloque || p.classList.contains('dg-solide') || p.classList.contains('dg-coule')) return;
          const voisin = pos ? Math.abs(pos[0] - l) + Math.abs(pos[1] - c) === 1 : c === 0;
          if (!voisin) { api.info.textContent = pos ? 'Trop loin ! Saute sur une pierre voisine : à droite, en haut ou en bas.' : 'Pars d’une pierre de la première colonne, à gauche.'; return; }
          if (n % k) { p.classList.add('dg-coule'); return api.faux(`${MJ.Mult.egalite(n, k)} : ${n} n’est pas un multiple de ${k}.`); }
          p.classList.add('dg-solide'); p.append(grenouille); pos = [l, c];
          if (c === COL - 1) {
            bloque = true; arrivee.append(grenouille);
            api.bon(`Traversé ! Tous ces nombres sont dans la table de ${k}.`);
            return api.suivant(900);
          }
          sound('pop'); api.info.textContent = `${n} = ${k} × ${n / k}`;
        }
        api.stage._chemin = chemin.map(([l, c]) => l * COL + c);   // pour les vérifications automatiques
        api.stage.replaceChildren(
          h('div', { class: 'dg-ordre', html: `Saute sur les <strong>multiples de ${k}</strong>` }),
          h('div', { class: 'dg-riviere' }, depart, pierres, arrivee));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['dg-sentier'] = mount;
})(window.MJ);
