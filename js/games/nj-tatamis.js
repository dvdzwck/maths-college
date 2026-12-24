/* Mini-jeu « Les tatamis du dojo » (4e · calcul littéral, partie III : factoriser).
   On reçoit des grands tatamis (aire x) et des petits (aire 1). On choisit le nombre de rangées pour former un rectangle plein, avec le
   plus de rangées possible : le nombre de rangées est le facteur commun. Puis on lit l'aire comme un produit.
   Jeu de réflexion : 6 salles sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  const SALLES = [[2, 1, 3], [3, 1, 2], [2, 2, 3], [4, 1, 2], [3, 2, 1], [5, 1, 2], [3, 1, 4], [2, 3, 1], [4, 2, 1], [2, 1, 5], [5, 1, 1], [4, 1, 3], [3, 2, 3], [6, 1, 2]];   // [rangées, x par rangée, 1 par rangée]
  let sac = [];

  function mount(root, { scoreId, backHref }) {
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'nj-stage', titre: 'Les tatamis du dojo', bouton: '🎋 Au travail !', titreFin: 'Le sol est impeccable !', unite: ['salle parfaite', 'salles parfaites'],
      consigne: 'Change le nombre de rangées pour former un rectangle sans trou, avec le plus de rangées possible.',
      regles: ['Un grand tatami a pour aire <strong>x</strong>, un petit a pour aire <strong>1</strong>. L’aire totale est une <strong>somme</strong>.', 'Range-les dans un rectangle <strong>sans trou</strong>, avec <strong>le plus de rangées possible</strong> : tu liras l’aire comme un <strong>produit</strong>. C’est ça, factoriser !'],
      tour(api) {
        if (!sac.length) sac = shuffle(SALLES);
        const { bin } = MJ.Dist, [k, a, b] = sac.pop(), X = k * a, U = k * b, somme = bin(X, U), fact = `${k}(${bin(a, b)})`;
        let r = 1, rates = 0, fait = false;
        const sol = h('div', { class: 'nj-sol' }), nb = h('b', { class: 'nj-nb', 'aria-live': 'polite' });
        const montrer = complet => { sol.innerHTML = MJ.Dojo.tatamis(X, U, r, { complet }).svg; nb.textContent = `${r} rangée${r > 1 ? 's' : ''}`; moins.disabled = fait || r <= 1; plus.disabled = fait || r >= 8; };
        const bouge = d => () => { if (fait || api.fini()) return; r += d; sound('flip'); montrer(); };
        const moins = h('button', { class: 'nj-rond', type: 'button', 'aria-label': 'Une rangée de moins', onclick: bouge(-1) }, '−'), plus = h('button', { class: 'nj-rond', type: 'button', 'aria-label': 'Une rangée de plus', onclick: bouge(1) }, '+');
        const bas = h('div', { class: 'nj-boutons' }, moins, nb, plus, h('button', { class: 'btn', type: 'button', onclick: valider }, 'C’est rangé !'));
        function valider() {
          if (fait || api.fini()) return;
          const T = MJ.Dojo.tatamis(X, U, r);
          if (!T.plein || r !== k) {
            const t = !T.plein ? 'Il reste des trous : le nombre de rangées doit diviser les deux nombres de tatamis.' : r === 1 ? 'Une seule rangée, c’est un peu long ! Cherche un rectangle avec plus de rangées.' : 'Pas de trou, mais on peut faire plus de rangées.';
            if (!rates++) api.essai(t); else { sound('bad'); api.info.innerHTML = t; }
            return;
          }
          fait = true; sound('pop'); montrer(true);
          api.info.innerHTML = `<strong>Parfait !</strong> ${k} est le facteur commun de ${X}x et de ${U}.`;
          const faux = [[`${k}(${bin(a, U)})`, `Une rangée ne contient que ${b} petit${b > 1 ? 's' : ''} tatami${b > 1 ? 's' : ''}.`], [`${k}(${bin(X, b)})`, `Une rangée ne contient que ${a} grand${a > 1 ? 's' : ''} tatami${a > 1 ? 's' : ''}.`], [`${k + a}(x + ${b})`, 'Aire d’un rectangle : nombre de rangées × longueur d’une rangée.'], [`${k}(${bin(b, a)})`, 'Regarde combien de grands et de petits tatamis il y a dans une rangée.']];
          const L = faux.filter(([t], i, F) => !MJ.Dist.egal(t, fact) && F.findIndex(m => MJ.Dist.egal(m[0], t)) === i).slice(0, 3);
          const R = MJ.Explo.essais(api, shuffle([{ html: fact, bon: true }, ...L.map(([t, indice]) => ({ html: t, indice }))]), { classe: 'nj-deux', pourquoi: `${somme} = ${k} × ${MJ.Dist.corps(a, 'x')} + ${k} × ${b} = ${fact}.` });
          bas.replaceWith(h('p', { class: 'nj-aide' }, 'Lis l’aire : nombre de rangées × longueur d’une rangée.'), R.el);
        }
        montrer();
        api.stage.replaceChildren(h('div', { class: 'nj-expr' }, h('small', {}, 'Aire à factoriser'), h('span', {}, somme)), sol, bas);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['nj-tatamis'] = mount;
  MJ.GAMES['nj-tatamis'].SALLES = SALLES;   // pour les vérifications
})(window.MJ);
