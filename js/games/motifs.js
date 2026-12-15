/* Mini-jeu « Les motifs magiques » (5e · calcul littéral, partie I : produire une expression).
   Un motif de carreaux magiques (ou de baguettes) grandit d'étape en étape. Pour chaque motif :
   1) combien d'éléments à l'étape 4 ? 2) à une étape lointaine ? 3) à l'étape n (expression littérale) ?
   5 motifs par partie, sans chronomètre. Toutes les écritures correctes de la formule sont acceptées. */
(function (MJ) {
  const { h, rand, shuffle, sound, endScreen } = MJ.U;
  const { MOTIFS, motif, etapes, expr } = MJ.Lit;
  const { num } = MJ.Aff;
  const NB = 5, PTS = [5, 10, 15];

  function mount(root, { art, scoreId, backHref }) {
    function start() {
      const types = shuffle(Object.keys(MOTIFS)).slice(0, NB);
      let i = 0, etape = 0, score = 0, parfaits = 0, k = 0;
      const hudQ = h('span', { class: 'pill' }), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Observe comment le motif grandit.');
      const zone = h('div', { class: 'stage m-stage mot-board' });
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudQ, hudS)), zone);

      function poser() {
        const type = types[i], M = MOTIFS[type];
        if (etape === 0) k = rand(8, 15);
        hudQ.textContent = `Motif ${i + 1} / ${NB}`;
        const questions = [
          { txt: `Combien de ${M.elt} à l’étape 4 ?`, check: num(M.f(4)), aide: 'Imagine l’étape 4 : ajoute ce qui change d’une étape à l’autre.' },
          { txt: `Combien de ${M.elt} à l’étape ${k} ?`, check: num(M.f(k)), aide: 'Trouve ce qui est fixe et ce qui grandit à chaque étape.' },
          { txt: `Combien de ${M.elt} à l’étape n ? Écris une expression avec la lettre n.`, check: expr(M.expr.replace('−', '-')), aide: 'Par exemple 2n + 1, ou 2 × n + 1, ou 1 + 2n.' }
        ];
        const Q = questions[etape];
        const champ = h('input', { class: 'q-trou mot-champ', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Ta réponse', size: etape === 2 ? 10 : 5, inputmode: etape === 2 ? 'text' : 'decimal' });
        const btn = h('button', { class: 'btn' }, 'Lancer le sort');
        const retour = h('div', { class: 'q-retour', 'aria-live': 'polite' });
        let fini = false;
        const valider = () => {
          if (fini) return suivant();
          if (!champ.value.trim()) return;
          const r = Q.check.check(champ.value);
          fini = true; champ.readOnly = true;
          if (r.ok) {
            score += PTS[etape]; parfaits++; hudS.textContent = `Score : ${score}`; sound('good');
            champ.classList.add('ok');
            retour.className = 'q-retour bien'; retour.innerHTML = `<strong>Bravo ! +${PTS[etape]}</strong> ${pourquoi(M)}`;
          } else {
            sound('bad'); champ.classList.add('ko');
            retour.className = 'q-retour mal'; retour.innerHTML = `${r.msg ? r.msg + ' ' : ''}La bonne réponse est <strong>${Q.check.rep}</strong>. ${pourquoi(M)}`;
          }
          btn.textContent = etape < 2 ? 'Question suivante' : i + 1 < NB ? 'Motif suivant' : 'Voir mon score';
          btn.focus();
        };
        btn.addEventListener('click', valider);
        champ.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); valider(); } });
        zone.innerHTML = '';
        zone.append(h('div', { class: 'mot-carte' },
          h('h2', { class: 'mot-nom' }, `✨ ${M.nom[0].toUpperCase() + M.nom.slice(1)}`),
          h('div', { html: etapes(type, { cote: 18 }) }),
          etape >= 1 ? h('div', { class: 'mot-etape4' }, h('div', { html: `<figure>${motif(type, 4, { cote: 12 })}<figcaption>Étape 4</figcaption></figure>` })) : null,
          h('p', { class: 'mot-question' }, Q.txt, ' ', champ),
          h('p', { class: 'q-aide' }, Q.aide),
          retour,
          h('div', { class: 'row' }, btn)));
        setTimeout(() => champ.focus(), 30);
      }
      const pourquoi = M => `Étapes 1, 2, 3 : ${M.f(1)}, ${M.f(2)}, ${M.f(3)} ${M.elt}. À l’étape n : <strong>${M.expr}</strong>.`;

      function suivant() {
        etape++;
        if (etape > 2) { etape = 0; i++; }
        if (i < NB) return poser();
        const best = MJ.Store.record(scoreId, score);
        const max = NB * (PTS[0] + PTS[1] + PTS[2]);
        endScreen({
          title: score >= max * .8 ? 'Maître des motifs !' : 'Motifs terminés',
          message: `<strong>${parfaits} bonne${parfaits > 1 ? 's' : ''} réponse${parfaits > 1 ? 's' : ''}</strong> sur ${NB * 3}.`,
          score, best, stars: score >= max * .8 ? 3 : score >= max * .5 ? 2 : 1, onReplay: start, backHref
        });
      }
      poser();
    }
    start();
    return () => {};
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.motifs = mount;
})(window.MJ);
