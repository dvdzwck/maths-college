/* Mini-jeu « Le tireur de penalty » (4e · statistiques, partie I : fréquences).
   Deux puis trois joueurs présentent leurs statistiques : il faut envoyer au point de penalty celui dont la fréquence de buts est la plus
   grande, et pas celui qui a marqué le plus de buts. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand, shuffle, frac } = MJ.U;
  const { fr, pc } = MJ.Stat, { joueurs } = MJ.Foot;
  /* [buts, tirs] : des fréquences qui se comparent de tête */
  const STATS = [[1, 2], [3, 4], [1, 4], [2, 5], [3, 5], [4, 5], [3, 10], [6, 10], [7, 10], [9, 10], [5, 20], [8, 20], [10, 20], [12, 20], [14, 20], [16, 20], [18, 20], [10, 25], [20, 25], [15, 50], [20, 50], [30, 50], [35, 50], [40, 50]];
  const f = s => 100 * s[0] / s[1];

  /* { L: [{ nom, img, s, html }], i: indice du bon, why } */
  function epreuve(num = 0) {
    const n = num < 3 ? 2 : 3;
    for (;;) {
      const S = shuffle(STATS).slice(0, n), F = S.map(f), max = Math.max(...F), i = F.indexOf(max);
      if (F.some((x, k) => k !== i && max - x < 10) || new Set(F).size < n) continue;
      if (num % 2 === 0 && !S.some((s, k) => k !== i && s[0] > S[i][0])) continue;   // une fois sur deux, un piège : plus de buts, mais moins efficace
      const J = joueurs(n);
      const L = S.map((s, k) => {
        const forme = num > 4 && rand(0, 3) === 0 ? pick([pc(F[k]), fr(F[k] / 100), frac(...MJ.U.reduce(...s))]) : null;
        return { ...J[k], s, html: forme ? `<b>${forme}</b><small>de réussite</small>` : `<b>${s[0]} but${s[0] > 1 ? 's' : ''}</b><small>sur ${s[1]} tirs</small>` };
      });
      return { L, i, why: L.map((j, k) => `${j.nom} : ${pc(F[k])}`).join(' ; ') + `. ${L[i].nom} a la plus grande fréquence.` };
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'fb-stage', titre: 'Le tireur de penalty', bouton: '⚽ Au point de penalty !', titreTemps: 'Coup de sifflet final !', unite: ['penalty marqué', 'penaltys marqués'], seuils: [7, 13],
      consigne: 'Qui a la plus grande fréquence de buts ? Touche ce joueur.',
      regles: ['Penalty pour le FC Médiane ! Envoie le joueur le plus <strong>efficace</strong> : celui dont la <strong>fréquence</strong> de buts est la plus grande.', 'Attention : marquer le plus de buts ne suffit pas, il faut regarder le nombre de tirs.'],
      tour(api) {
        const E = epreuve(num++), sens = pick([-1, 1]); let fait = false;
        const scene = h('div', { class: 'fb-surface', html: `<svg viewBox="0 0 640 210" role="img" aria-label="Le but et le gardien">${art.pelouse(0, 96, 640, 114, 8)}<rect width="640" height="96" fill="#8fd3f8"/>${art.but(170, 14, 300, 118)}<path d="M0 132H640M110 132V178H530V132" stroke="#fff" stroke-width="4" fill="none"/><g class="fb-gardien"><image href="${art.img.gants}" x="276" y="60" width="88" height="48"/></g><g class="fb-tir"><image href="${art.img.ballon}" x="299" y="160" width="42" height="42"/></g></svg>` });
        const bts = E.L.map((j, k) => h('button', { class: 'fb-joueur', type: 'button', onclick: () => {
          if (fait || api.fini()) return;
          fait = true; const ok = k === E.i;
          scene.style.setProperty('--fb-x', `${sens * 118}px`); scene.style.setProperty('--fb-g', `${(ok ? -1 : 1) * sens * 104}px`);
          scene.classList.add('fb-frappe'); bts[E.i].classList.add('fb-ok'); if (!ok) bts[k].classList.add('fb-ko');
          if (ok) api.bon(`But ! ${E.why}`); else api.faux(`Arrêt du gardien ! ${E.why}`);
          api.suivant(ok ? 950 : 3000);
        } }, h('img', { src: j.img, alt: '' }), h('span', { class: 'fb-nom' }, j.nom), h('span', { class: 'fb-stat', html: j.html })));
        api.stage.replaceChildren(scene, h('div', { class: 'fb-joueurs' }, bts), MJ.Foot.echo(api));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['fb-penalty'] = mount;
  MJ.GAMES['fb-penalty'].epreuve = epreuve;   // pour les vérifications
})(window.MJ);
