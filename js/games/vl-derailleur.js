/* Mini-jeu « Le dérailleur » (4e · vitesses, partie I : attention aux durées).
   Le plateau porte une durée (1,4 h ou 1 h 24 min). L'élève touche le pignon qui porte la même durée : la chaîne saute dessus.
   Le piège classique de la leçon (1,4 h n'est pas 1 h 40 min) est toujours parmi les pignons. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, shuffle } = MJ.U;
  const POS = [[282, 78], [408, 78], [282, 214], [408, 214]], P = [106, 146], R = 84, r = 50, TEINTES = ['#ffd447', '#8fd0f0', '#f7a978', '#a8dd8a'];

  /* Brins de chaîne entre le plateau et le pignon : les deux tangentes extérieures */
  function chaine([x, y]) {
    const dx = x - P[0], dy = y - P[1], D = Math.hypot(dx, dy), a = Math.atan2(dy, dx), b = Math.acos((R - r) / D);
    return [a + b, a - b].map(t => `M${(P[0] + R * Math.cos(t)).toFixed(1)} ${(P[1] + R * Math.sin(t)).toFixed(1)}L${(x + r * Math.cos(t)).toFixed(1)} ${(y + r * Math.sin(t)).toFixed(1)}`).join('');
  }
  const texte = (x, y, t, taille) => { const L = t.split(/(?<=\u00a0h)\u00a0/); return L.map((l, i) => `<text x="${x}" y="${y + taille * .34 + (i - (L.length - 1) / 2) * taille}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="#22304a">${l}</text>`).join(''); };

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'vl-stage', titre: 'Le dérailleur', bouton: '🚴 En selle !', seuils: [7, 13], unite: ['vitesse passée', 'vitesses passées'], titreTemps: 'Fin de l’étape !',
      consigne: 'Touche le pignon qui porte la même durée que le plateau.',
      regles: ['Le grand plateau porte une <strong>durée</strong>. Touche le pignon qui porte la <strong>même durée</strong>, écrite autrement : la chaîne saute dessus.', 'Attention au piège : <strong>1,5 h</strong>, c’est 1 h <strong>30</strong> min. On multiplie la partie décimale par 60.'],
      tour(api) {
        const Q = MJ.Velo.chrono(n++), L = shuffle([Q.bon, ...Q.faux]);
        let fait = false;
        const vue = h('div', { class: 'vl-derailleur', html: `<svg viewBox="0 0 470 292"><path class="vl-chaine" d=""/>${art.pignon(P[0], P[1], R, 24, '#fffdf5', 'vl-roue')}${texte(P[0], P[1], Q.q, 40)}
          ${L.map((t, i) => `<g class="vl-pignon" data-i="${i}" role="button" tabindex="0" aria-label="${t}">${art.pignon(POS[i][0], POS[i][1], r, 14, TEINTES[i], 'vl-roue')}${texte(POS[i][0], POS[i][1], t, 25)}</g>`).join('')}</svg>` });
        const G = [...vue.querySelectorAll('.vl-pignon')], ch = vue.querySelector('.vl-chaine');
        const jouer = i => {
          if (fait || api.fini()) return;
          fait = true;
          const bon = L.indexOf(Q.bon);
          ch.setAttribute('d', chaine(POS[bon])); G[bon].classList.add('vl-ok');
          if (i === bon) { vue.classList.add('vl-tourne'); api.bon(Q.why); api.suivant(1000); }
          else { G[i].classList.add('vl-ko'); api.faux(Q.why); api.suivant(3000); }
        };
        G.forEach((g, i) => { g.addEventListener('click', () => jouer(i)); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); jouer(i); } }); });
        api.stage.innerHTML = '';
        api.stage.append(vue, MJ.Velo.echo(api));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vl-derailleur'] = mount;
})(window.MJ);
