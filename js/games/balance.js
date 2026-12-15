/* Mini-jeu « La balance de vérité » (5e · calcul littéral, partie III : tester une égalité).
   Une égalité est posée sur la balance magique : un membre sur chaque plateau. La boule de cristal donne x.
   Calcule les deux membres et prédis : la balance penche à gauche, à droite, ou reste en équilibre
   (l'égalité est alors vraie pour cette valeur de x). Partie de 60 s. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound, endScreen } = MJ.U;
  const { valeurDe } = MJ.Lit;
  const DUREE = 60;

  const MODELES = [
    (a, b) => `${a}x + ${b}`, (a, b) => `${a}x − ${b}`, (a, b) => `${a}(x + ${b})`, (a, b) => `x² + ${b}`,
    (a, b) => `${a}x²`, (a, b) => `${b} + ${a}x`, (a, b) => `${a}x`
  ];
  const ecrireAffine = (c, d) => `${c === 1 ? '' : c}x${d ? ' + ' + d : ''}`;

  function question() {
    const x = rand(1, 6);
    for (;;) {
      const g = pick(MODELES)(rand(2, 5), rand(1, 7));
      const vg = valeurDe(g, { x });
      if (!(vg > 0)) continue;
      let d;
      if (Math.random() < .4) {
        // égalité vraie pour ce x : membre de droite cx + e
        const c = rand(1, Math.max(1, Math.floor((vg - 1) / x))), e = vg - c * x;
        if (e < 1) continue;
        d = ecrireAffine(c, e);
      } else d = pick(MODELES)(rand(2, 5), rand(1, 7));
      const vd = valeurDe(d, { x });
      if (!(vd > 0) || g.replace(/\s/g, '') === d.replace(/\s/g, '') || Math.abs(vg - vd) > 40) continue;
      return Math.random() < .5 ? { x, g, d, vg, vd } : { x, g: d, d: g, vg: vd, vd: vg };
    }
  }
  const calcul = (e, x) => e.replace(/(\d)\(/g, '$1 × (').replace(/(\d)x/g, '$1 × x').replace(/x/g, String(x));

  function mount(root, { art, scoreId, backHref }) {
    let tick = 0;
    function start() {
      clearInterval(tick);
      let temps = DUREE, score = 0, justes = 0, total = 0, serie = 0, fini = false, Q = null, bloque = false;
      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Calcule les deux membres pour la valeur de x donnée.');
      const boule = h('div', { class: 'nen-boule bal-boule' }, h('img', { src: art.img.boule, alt: '' }), h('strong', {}));
      const plateauG = h('div', { class: 'bal-plateau' }), plateauD = h('div', { class: 'bal-plateau' });
      const valG = h('div', { class: 'bal-val' }), valD = h('div', { class: 'bal-val' });
      const fleau = h('div', { class: 'bal-fleau' }, h('div', { class: 'bal-bras g' }, plateauG, valG), h('div', { class: 'bal-bras d' }, plateauD, valD));
      const balance = h('div', { class: 'bal-balance' }, fleau, h('div', { class: 'bal-pied' }));
      const egalite = h('p', { class: 'bal-egalite' });
      const btn = (txt, rep) => { const b = h('button', { class: 'btn bal-choix' }, txt); b.addEventListener('click', () => repondre(rep)); return b; };
      const choix = h('div', { class: 'bal-choix-ligne' }, btn('⬅ La gauche pèse plus', 'g'), btn('⚖ Équilibre : égalité vraie', '='), btn('La droite pèse plus ➡', 'd'));
      const board = h('div', { class: 'stage m-stage bal-board' }, h('div', { class: 'bal-haut' }, boule, egalite), balance, choix);
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudS)), board);

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'La balance de vérité'),
        h('p', {}, 'Chaque plateau porte un membre d’une égalité. Remplace x par la valeur de la boule de cristal et calcule les deux membres.'),
        h('p', {}, 'Si les deux valeurs sont égales, la balance reste en équilibre : l’égalité est vraie pour cette valeur. Sinon, le plateau le plus lourd descend.'),
        h('p', {}, `Tu as ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '⚖ Peser !')));
      board.append(intro);

      function jouer() {
        tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
        suivante();
      }
      function suivante() {
        if (fini) return;
        Q = question(); bloque = false;
        boule.querySelector('strong').textContent = `x = ${Q.x}`;
        plateauG.textContent = Q.g; plateauD.textContent = Q.d;
        valG.textContent = ''; valD.textContent = '';
        egalite.innerHTML = `L’égalité <strong>${Q.g} = ${Q.d}</strong> est-elle vraie pour x = ${Q.x} ?`;
        fleau.style.transform = 'rotate(0deg)'; fleau.classList.add('bal-hesite');
      }
      function repondre(rep) {
        if (fini || bloque || !Q) return;
        bloque = true; total++;
        const vrai = Q.vg === Q.vd ? '=' : Q.vg > Q.vd ? 'g' : 'd';
        fleau.classList.remove('bal-hesite');
        fleau.style.transform = `rotate(${vrai === '=' ? 0 : vrai === 'g' ? -12 : 12}deg)`;
        valG.textContent = `${calcul(Q.g, Q.x)} = ${Q.vg}`; valD.textContent = `${calcul(Q.d, Q.x)} = ${Q.vd}`;
        const bilan = vrai === '=' ? `${Q.vg} = ${Q.vd} : l’égalité est vraie pour x = ${Q.x}.` : `${Q.vg} ≠ ${Q.vd} : l’égalité est fausse pour x = ${Q.x}.`;
        if (rep === vrai) {
          serie++; justes++;
          const gain = 10 + Math.min(serie - 1, 5) * 2;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          info.innerHTML = `<strong>Bien pesé ! +${gain}</strong> ${bilan}`;
          setTimeout(suivante, 1400);
        } else {
          serie = 0; sound('bad');
          info.innerHTML = `<strong>Raté.</strong> ${bilan}`;
          setTimeout(suivante, 2600);
        }
      }
      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick);
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'La pesée est terminée !',
          message: `<strong>${justes} pesée${justes > 1 ? 's' : ''} juste${justes > 1 ? 's' : ''}</strong> sur ${total}.`,
          score, best, stars: justes >= 10 && justes >= total * .75 ? 3 : justes >= 6 && justes >= total * .6 ? 2 : 1, onReplay: start, backHref
        });
      }
    }
    start();
    return () => clearInterval(tick);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.balance = mount;
})(window.MJ);
