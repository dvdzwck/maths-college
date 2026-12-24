/* Mini-jeu « La nurserie » (4e · puissances, partie I : comprendre b^n).
   Chaque nuit, un monstre laisse la place à b petits. On règle b et le nombre de nuits n pour obtenir exactement le nombre de monstres
   demandé, puis les nuits défilent et l'enclos se remplit. Jeu de réflexion : 8 enclos sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  const { H, deci } = MJ.Puis;
  let sac = [];

  function mount(root, { art, scoreId, backHref }) {
    let minuteurs = [];
    const oublier = () => { minuteurs.forEach(clearTimeout); minuteurs = []; };
    const arret = MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'mn-stage', titre: 'La nurserie', bouton: '🍼 Bonne nuit les petits !', titreFin: 'Tous les enclos sont remplis !', unite: ['enclos parfait', 'enclos parfaits'],
      consigne: 'Choisis combien de petits naissent d’un monstre, et combien de nuits passent.',
      regles: ['Chaque nuit, un monstre se divise : s’il se divise en <strong>3</strong>, il y a 3 monstres, puis 9, puis 27… Après 4 nuits : ' + H('3^4 = 3 × 3 × 3 × 3 = 81') + ' monstres.', 'Règle les deux nombres pour remplir l’enclos avec <strong>exactement</strong> le nombre demandé.'],
      tour(api) {
        oublier();
        if (!sac.length) sac = shuffle(MJ.Monst.NURSERIE);
        const Q = sac.pop(), [B0, N0] = Q.s[0];
        let b = Q.fixe || 2, n = 1, rates = 0, occupe = false;
        const enclos = h('div', { class: 'mn-scene', html: MJ.Monst.essaim(1) }), nuit = h('p', { class: 'mn-nuit', 'aria-live': 'polite' }, 'Au départ : 1 monstre'), formule = h('div', { class: 'mn-formule' });
        const montrer = () => { nbB.textContent = b; nbN.textContent = n; formule.innerHTML = H(`${b}^${n} = ${Array(n).fill(b).join(' × ')}`); bts.forEach(x => { x.disabled = occupe || (x._k === 'b' && !!Q.fixe); }); };
        const bouge = (k, d) => () => {
          if (occupe || api.fini()) return;
          if (k === 'b') b = Math.min(10, Math.max(2, b + d)); else n = Math.min(8, Math.max(1, n + d));
          sound('flip'); montrer();
        };
        const rond = (k, d, label) => { const x = h('button', { class: 'mn-rond', type: 'button', 'aria-label': label, onclick: bouge(k, d) }, d > 0 ? '+' : '−'); x._k = k; return x; };
        const nbB = h('b', { class: 'mn-nb' }), nbN = h('b', { class: 'mn-nb' });
        const bts = [rond('b', -1, 'Un petit de moins'), rond('b', 1, 'Un petit de plus'), rond('n', -1, 'Une nuit de moins'), rond('n', 1, 'Une nuit de plus')];
        const go = h('button', { class: 'btn', type: 'button', onclick: valider }, '🌙 Laisser passer les nuits');
        const reglages = h('div', { class: 'mn-reglages' },
          h('div', { class: 'mn-reglage' }, h('span', {}, 'Un monstre se divise en'), h('div', {}, bts[0], nbB, bts[1]), Q.fixe ? h('small', {}, '🔒 imposé pour cet enclos') : null),
          h('div', { class: 'mn-reglage' }, h('span', {}, 'Nombre de nuits'), h('div', {}, bts[2], nbN, bts[3])));

        /* Les nuits défilent, puis fin() */
        function dormir(b, n, fin) {
          const pas = Math.min(650, 2600 / n);
          for (let j = 0; j <= n; j++) minuteurs.push(setTimeout(() => {
            if (!enclos.isConnected) return;
            const k = b ** j;
            enclos.innerHTML = MJ.Monst.essaim(k); if (j) sound('pop');
            nuit.innerHTML = `${j ? `Nuit ${j}` : 'Au départ'} : <strong>${deci(k)} monstre${k > 1 ? 's' : ''}</strong>${k > 1000 ? ' (dessin simplifié)' : ''}`;
            if (j === n) minuteurs.push(setTimeout(() => { if (enclos.isConnected) fin(); }, 500));
          }, j * pas));
        }
        function valider() {
          if (occupe || api.fini()) return;
          occupe = true; go.disabled = true; montrer();
          const r = b ** n, ok = r === Q.n;
          dormir(b, n, () => {
            const calcul = `${b}^${n} = ${deci(r)}`;
            if (ok) {
              const autres = Q.fixe ? [] : Q.s.filter(([x, y]) => x !== b || y !== n).map(([x, y]) => `${x}^${y}`);
              api.bon(H(`${calcul}, l’enclos est plein.${autres.length ? ` Autre solution : ${autres.join(' ou ')}.` : ''}`)); return api.continuer();
            }
            if (!rates++) {
              api.essai(H(`${calcul}, ${r > Q.n ? 'c’est trop' : 'ce n’est pas assez'} : il en faut ${deci(Q.n)}.${b * n === Q.n ? ` Attention, ${b}^${n} n’est pas ${b} × ${n}.` : ''}`));
              occupe = false; go.disabled = false; return montrer();
            }
            api.faux(H(`${calcul}. Il fallait ${B0}^${N0} = ${Array(N0).fill(B0).join(' × ')} = ${deci(Q.n)}.`));
            b = B0; n = N0; montrer(); dormir(b, n, () => {}); api.continuer();
          });
        }
        api.stage.replaceChildren(h('div', { class: 'mn-panneau' }, h('small', {}, 'Nombre de monstres à obtenir'), h('strong', {}, deci(Q.n))),
          h('div', { class: 'mn-duo' }, h('div', {}, enclos, nuit), h('div', { class: 'mn-droite' }, reglages, formule, go)));
        montrer();
      }
    });
    return () => { oublier(); arret(); };
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mn-clones'] = mount;
})(window.MJ);
