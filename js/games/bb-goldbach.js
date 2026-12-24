/* Mini-jeu « Le distributeur de Goldbach » (4e · arithmétique, partie II : nombres premiers).
   La machine ne s'ouvre qu'avec deux nombres premiers dont la somme est le nombre affiché (exercice 12 de la leçon).
   Des paires de nombres non premiers donnent aussi la bonne somme : gare aux pièges. Jeu de réflexion : 8 sachets sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;

  /* { n, boules (8 nombres), sols : paires de nombres premiers présentes, de somme n } */
  function tirer(niveau) {
    const { estPremier } = MJ.Arith;
    for (;;) {
      const n = 2 * (niveau < 3 ? rand(5, 10) : niveau < 6 ? rand(11, 20) : rand(20, 30)), P = [], F = [];
      for (let i = 1; i < n / 2; i++) { const j = n - i; if (i === 49 || j === 49) continue; if (estPremier(i) && estPremier(j)) P.push([i, j]); else if (i % 2 && (estPremier(i) || estPremier(j) || i > 1)) F.push([i, j]); }
      if (!P.length || F.length < 2) continue;
      const bonne = pick(P), pieges = shuffle(F).slice(0, 2), S = new Set([...bonne, ...pieges.flat()]);
      const divers = shuffle([2, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 27, 4, 6, 10].filter(x => x < n)); while (S.size < 8 && divers.length) S.add(divers.pop());
      if (S.size !== 8) continue;
      const boules = shuffle([...S]), sols = P.filter(([a, b]) => S.has(a) && S.has(b));
      if (sols.length <= 2) return { n, boules, sols };
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'bb-stage', titre: 'Le distributeur de Goldbach', bouton: '🪙 Mettre une pièce', titreFin: 'Le distributeur est vide !', unite: ['paire trouvée', 'paires trouvées'],
      consigne: 'Touche deux nombres premiers qui donnent la somme affichée.',
      regles: ['En 1742, Christian Goldbach affirme que tout nombre pair supérieur à 2 est la <strong>somme de deux nombres premiers</strong>. Personne n’a encore réussi à le démontrer !', 'Touche deux boules : leur somme doit être le nombre affiché, et les deux doivent être des <strong>nombres premiers</strong>.'],
      tour(api) {
        const { estPremier } = MJ.Arith, { pourquoiPremier } = MJ.Enq, E = tirer(num++ % 8), choix = [];
        let rates = 0, fait = false;
        const calcul = h('p', { class: 'bb-calcul', 'aria-live': 'polite' });
        const ecrire = () => { calcul.innerHTML = `${choix[0] || '…'} + ${choix[1] || '…'} = ${E.n}`; };
        const bts = E.boules.map((x, i) => h('button', { class: 'bb-boule', type: 'button', style: `--c:${['#ff8fb7', '#ffd45c', '#8fd3f5', '#9fe0a8', '#cdb2f7', '#ffb27a'][i % 6]}`, 'aria-pressed': 'false', onclick: () => toucher(x) }, String(x)));
        const marque = () => bts.forEach((b, i) => { const on = choix.includes(E.boules[i]); b.classList.toggle('bb-choisi', on); b.setAttribute('aria-pressed', on); });
        const toucher = x => {
          if (fait || api.fini()) return;
          const i = choix.indexOf(x); i >= 0 ? choix.splice(i, 1) : choix.push(x);
          sound('pop'); marque(); ecrire();
          if (choix.length === 2) juger();
        };
        const juger = () => {
          const [a, b] = choix, s = a + b, pas = choix.find(x => !estPremier(x)), ok = s === E.n && !pas;
          const msg = s !== E.n ? `${a} + ${b} = ${s}, et pas ${E.n}.` : `La somme est juste, mais ${pourquoiPremier(pas)}`;
          if (!ok && !rates++) { choix.length = 0; marque(); ecrire(); return api.essai(msg); }
          fait = true;
          const sol = ok ? [a, b] : E.sols[0], fin = `${E.n} = ${sol[0]} + ${sol[1]}, et ces deux nombres sont premiers.`;
          bts.forEach((x, i) => { x.disabled = true; x.classList.remove('bb-choisi'); if (sol.includes(E.boules[i])) x.classList.add('bb-ok'); else if (choix.includes(E.boules[i])) x.classList.add('bb-ko'); });
          calcul.innerHTML = `${sol[0]} + ${sol[1]} = ${E.n}`;
          ok ? api.bon(fin) : api.faux(`${msg} ${fin}`); api.continuer();
        };
        api.stage.replaceChildren(h('div', { class: 'bb-question', html: `Somme à obtenir : <b>${E.n}</b>` }), h('div', { class: 'bb-ligne' }, h('img', { class: 'bb-distrib', src: art.img.distributeur, alt: '' }), h('div', { class: 'bb-globe' }, bts)), calcul, MJ.Bonb.echo(api));
        ecrire();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['bb-goldbach'] = mount;
  Object.assign(MJ.GAMES['bb-goldbach'], { tirer });   // pour les vérifications
})(window.MJ);
