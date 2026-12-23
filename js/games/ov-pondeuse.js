/* Mini-jeu « Le nid mystère » (5e · probabilités, partie IV : fréquence et probabilité).
   Trois nids sont visibles, un robot pioche en secret dans l'un d'eux (l'œuf est remis à chaque fois). On observe 10, 100 ou 1 000 œufs :
   la fréquence se rapproche de la probabilité, et on retrouve le nid. Ce sont de vrais tirages au hasard.
   Jeu de réflexion : 6 enquêtes sans chrono. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;
  const LOTS = [10, 100, 1000], MAX = 5000, NOMS = ['A', 'B', 'C'], TEINTES = ['#1f7d4c', '#b93524', '#2f55ad'];
  /* [œufs de la couleur observée, œufs en tout] pour chaque nid ; des probabilités bien séparées */
  const TRIOS = [[[2, 10], [5, 10], [8, 10]], [[1, 4], [2, 4], [3, 4]], [[3, 10], [6, 10], [9, 10]], [[1, 5], [3, 5], [5, 5]], [[2, 10], [2, 5], [2, 3]], [[1, 10], [4, 10], [7, 10]], [[3, 4], [3, 6], [3, 10]], [[1, 2], [1, 4], [4, 5]]];
  let sac = [];
  const tirer = () => { if (!sac.length) sac = shuffle(TRIOS); const T = shuffle(sac.pop()); return { T, bon: pick([0, 1, 2]) }; };

  function mount(root, { scoreId, backHref }) {
    const { COUL, nid, courbe } = MJ.Oeufs, { nb, egal } = MJ.Proba, arr = x => nb(Math.round(x * 1000) / 1000);
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'ov-stage', titre: 'Le nid mystère', bouton: '🔍 Mener l’enquête', titreFin: 'Tous les nids sont identifiés !', unite: ['nid retrouvé', 'nids retrouvés'],
      consigne: 'Observe beaucoup d’œufs, regarde la fréquence, puis touche le bon nid.',
      regles: ['Un robot a choisi en secret un nid. Il y prend un œuf au hasard, note sa couleur, le remet, et recommence.', 'Demande-lui 10, 100 ou 1 000 œufs : sur un grand nombre d’essais, la <strong>fréquence</strong> se rapproche de la <strong>probabilité</strong>. De quel nid viennent les œufs ?'],
      tour(api) {
        const { T, bon } = tirer(), [c, d] = shuffle(Object.keys(COUL)), points = []; let N = 0, S = 0, essais = 0, fait = false;
        const [k, n] = T[bon], graphe = h('div', { class: 'ov-graphe', html: courbe([]) }), etat = h('p', { class: 'ov-sortie', 'aria-live': 'polite' }, 'Demande des œufs au robot pour commencer.');
        const observer = lot => {
          if (fait || api.fini()) return;
          if (N + lot > MAX) { api.info.textContent = 'Le robot est fatigué : à toi de trouver le nid maintenant.'; return; }
          const pas = Math.max(1, lot / 25);
          for (let i = 1; i <= lot; i++) { N++; if (Math.random() < k / n) S++; if (i % pas === 0 || i === lot) points.push([N, S / N]); }
          sound('pop'); graphe.innerHTML = courbe(points);
          etat.innerHTML = `${nb(S)} œuf${S > 1 ? 's' : ''} ${S > 1 ? COUL[c].des : COUL[c].un} sur ${nb(N)} : fréquence ${Number.isInteger(Math.round(S / N * 1e9) / 1e6) ? '=' : '≈'} <b>${arr(S / N)}</b>`;
        };
        const nids = T.map(([a, b], i) => h('button', { class: 'ov-nid-choix', type: 'button', onclick: () => repondre(i) }, h('b', {}, `Nid ${NOMS[i]}`), h('span', { html: nid({ [c]: a, [d]: b - a }) })));
        function repondre(i) {
          if (fait || api.fini() || nids[i].disabled) return;
          if (!N) { api.info.textContent = 'Demande d’abord des œufs au robot !'; return; }
          const P = `P(${COUL[c].un})`;
          if (i !== bon && !essais++) { nids[i].disabled = true; nids[i].classList.add('fo-mauvais'); return api.essai(`Dans le nid ${NOMS[i]}, ${P} = ${egal(...T[i])}, et la fréquence observée est ${arr(S / N)}.${N < 200 ? ' Observe plus d’œufs !' : ''}`); }
          fait = true;
          nids.forEach((b, j) => { b.disabled = true; b.append(h('small', { style: `color:${TEINTES[j]}`, html: `${P} = ${egal(...T[j])}` })); if (j === bon) b.classList.add('fo-bon'); });
          if (i !== bon) nids[i].classList.add('fo-mauvais');
          graphe.innerHTML = courbe(points, { droites: T.map(([a, b], j) => [a / b, NOMS[j], TEINTES[j]]) });
          const why = `Nid ${NOMS[bon]} : ${P} = ${egal(k, n)}, et la fréquence sur ${nb(N)} œufs est ${arr(S / N)}.`;
          i === bon ? api.bon(why) : api.faux(why);
          api.continuer();
        }
        api.stage.replaceChildren(
          h('div', { class: 'ov-ligne' }, h('img', { class: 'ov-perso ov-large', src: 'img/oeufs/ankylo-marche.png', alt: '' }), h('div', { class: 'ov-question' }, h('small', {}, `Couleur observée : ${COUL[c].un}`), 'De quel nid viennent ces œufs ?')),
          h('div', { class: 'ov-trois-nids' }, nids), h('div', { class: 'ov-lots' }, h('span', {}, 'Observer :'), LOTS.map(l => h('button', { class: 'ov-lot', type: 'button', onclick: () => observer(l) }, `${nb(l)} œufs`))), etat, graphe);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ov-pondeuse'] = mount;
  Object.assign(MJ.GAMES['ov-pondeuse'], { tirer, TRIOS });   // pour les vérifications
})(window.MJ);
