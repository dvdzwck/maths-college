/* Mini-jeu « Le miroir menteur » (5e · calcul littéral, partie III : contre-exemple et démonstration).
   Le miroir magique affirme qu'une égalité est vraie pour tous les nombres. Parfois il dit vrai, parfois il ment.
   Si tu penses qu'il ment, prouve-le avec un contre-exemple : une valeur pour laquelle les deux membres sont différents.
   Attention, certaines valeurs donnent l'égalité par hasard (x + x = x² pour x = 2) ! 8 affirmations par partie. */
(function (MJ) {
  const { h, shuffle, sound, endScreen } = MJ.U;
  const { valeurDe } = MJ.Lit;
  const NB = 8;

  /* [gauche, droite, toujours vraie ?, explication] */
  const VRAIES = [
    ['x + x', '2x', 'x + x = 2 × x : on ajoute deux fois le même nombre.'],
    ['2x + 3x', '5x', '2x + 3x = (2 + 3)x = 5x.'],
    ['x × x', 'x²', 'C’est la définition de x² : x × x.'],
    ['n + (n + 1) + (n + 2)', '3n + 3', 'n + n + n = 3n et 1 + 2 = 3.'],
    ['4a − a', '3a', '4a − 1a = (4 − 1)a = 3a.'],
    ['a × 5', '5a', 'On supprime le × et on écrit le nombre devant la lettre.'],
    ['2 × x × 3', '6x', '2 × 3 = 6, donc 2 × x × 3 = 6x.'],
    ['7x + 2 − 3x', '4x + 2', '7x − 3x = 4x, et le 2 reste seul.'],
    ['3x × 2x', '6x²', '3 × 2 = 6 et x × x = x².'],
    ['x + x + x', '3x', 'Trois fois x : 3x.']
  ].map(([g, d, why]) => ({ g, d, vraie: true, why }));
  const FAUSSES = [
    ['x + x', 'x²', 'x + x = 2x, et 2x n’est pas x². Ça marche par hasard pour x = 0 et x = 2 seulement.'],
    ['4 + 3x', '7x', 'On ne peut pas additionner 4 et 3x. Égalité seulement pour x = 1.'],
    ['x²', '2x', 'x² = x × x, alors que 2x = x + x. Égales seulement pour x = 0 et x = 2.'],
    ['a + 3', '3a', 'a + 3 n’est pas 3a. Égalité seulement pour a = 1,5.'],
    ['x³', '3x', 'x³ = x × x × x, alors que 3x = x + x + x.'],
    ['5x − 2x', '3', '5x − 2x = 3x, pas 3. Égalité seulement pour x = 1.'],
    ['2 × x × x', '4x', '2 × x × x = 2x². Égalité seulement pour x = 0 et x = 2.'],
    ['2x + 3', '5x', '2x et 3 ne sont pas de la même famille. Égalité seulement pour x = 1.'],
    ['x + 5', '5x', 'x + 5 n’est pas 5x. Égalité seulement pour x = 1,25.'],
    ['3(x + 1)', '3x + 1', '3(x + 1) = 3x + 3 : le 1 aussi est multiplié par 3.']
  ].map(([g, d, why]) => ({ g, d, vraie: false, why }));

  const lettreDe = A => (A.g + A.d).match(/[a-z]/)[0];

  function mount(root, { art, scoreId, backHref }) {
    function start() {
      const liste = shuffle([...shuffle(VRAIES).slice(0, 3), ...shuffle(FAUSSES).slice(0, NB - 3)]);
      let i = 0, score = 0, bons = 0;
      const hudQ = h('span', { class: 'pill' }), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Le miroir dit-il vrai ?');
      const zone = h('div', { class: 'stage m-stage mir-board' });
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudQ, hudS)), zone);

      function poser() {
        const A = liste[i], l = lettreDe(A);
        let essais = 0, fini = false;
        hudQ.textContent = `Affirmation ${i + 1} / ${NB}`;
        const retour = h('div', { class: 'q-retour', 'aria-live': 'polite' });
        const suite = h('button', { class: 'btn', hidden: true, onclick: suivant }, i + 1 < NB ? 'Affirmation suivante' : 'Voir mon score');
        const champ = h('input', { class: 'q-trou', size: 5, inputmode: 'decimal', autocomplete: 'off', 'aria-label': `Valeur de ${l}` });
        const tester = h('button', { class: 'btn small' }, 'Tester');
        const contre = h('div', { class: 'mir-contre', hidden: true },
          h('p', {}, `Donne une valeur de ${l} pour laquelle les deux membres sont différents : ${l} = `, champ, ' ', tester));
        const bVrai = h('button', { class: 'btn ghost' }, '✅ Il dit vrai : toujours égales');
        const bFaux = h('button', { class: 'btn' }, '🪞 Il ment ! Je donne un contre-exemple');
        const conclure = (gain, html, ton) => {
          fini = true; score += gain; hudS.textContent = `Score : ${score}`;
          if (gain >= 10) bons++;
          retour.className = 'q-retour ' + ton; retour.innerHTML = html;
          bVrai.disabled = bFaux.disabled = tester.disabled = true; champ.readOnly = true;
          suite.hidden = false; suite.focus();
        };
        bVrai.addEventListener('click', () => {
          if (fini) return;
          if (A.vraie) { sound('good'); conclure(10, `<strong>Exact, +10 !</strong> ${A.why}`, 'bien'); }
          else { sound('bad'); conclure(0, `<strong>Le miroir t’a eu…</strong> ${A.why}`, 'mal'); }
        });
        bFaux.addEventListener('click', () => {
          if (fini) return;
          if (A.vraie) { sound('bad'); conclure(0, `<strong>Non, cette fois le miroir dit vrai.</strong> ${A.why} Aucun contre-exemple n’existe.`, 'mal'); return; }
          bVrai.disabled = bFaux.disabled = true;
          contre.hidden = false; champ.focus();
        });
        const essayer = () => {
          if (fini) return;
          const v = MJ.Aff.valeur(champ.value);
          if (v == null) { retour.className = 'q-retour info'; retour.textContent = 'Tape un nombre.'; return; }
          const env = { [l]: v }, vg = valeurDe(A.g, env), vd = valeurDe(A.d, env);
          const calc = `Pour ${l} = ${MJ.Aff.nb(v)} : ${A.g} = ${MJ.Aff.nb(vg)} et ${A.d} = ${MJ.Aff.nb(vd)}`;
          if (Math.abs(vg - vd) > 1e-9) { sound('good'); conclure(essais ? 10 : 15, `<strong>Contre-exemple trouvé, +${essais ? 10 : 15} !</strong> ${calc} : ${MJ.Aff.nb(vg)} ≠ ${MJ.Aff.nb(vd)}. ${A.why}`, 'bien'); return; }
          essais++; sound('bad');
          if (essais >= 3) { conclure(5, `${calc}. Ce n’est pas un contre-exemple. Essaie par exemple ${l} = 3 : ${A.g} = ${MJ.Aff.nb(valeurDe(A.g, { [l]: 3 }))} et ${A.d} = ${MJ.Aff.nb(valeurDe(A.d, { [l]: 3 }))}. ${A.why}`, 'mal'); return; }
          retour.className = 'q-retour info';
          retour.innerHTML = `${calc} : c’est égal ! Pour cette valeur, l’égalité est vraie par hasard. Essaie une autre valeur.`;
          champ.select();
        };
        tester.addEventListener('click', essayer);
        champ.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); essayer(); } });

        zone.innerHTML = '';
        zone.append(h('div', { class: 'mir-carte' },
          h('div', { class: 'mir-miroir' }, h('img', { class: 'mir-sorcier', src: art.img.sorcierTete, alt: '' }),
            h('p', { class: 'mir-dit' }, `« Pour tout nombre ${l} :`, h('br'), h('strong', {}, `${A.g} = ${A.d}`), ' »')),
          h('div', { class: 'row mir-boutons' }, bVrai, bFaux), contre, retour, h('div', { class: 'row' }, suite)));
      }
      function suivant() {
        i++;
        if (i < NB) return poser();
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: bons >= 7 ? 'Plus personne ne te ment !' : 'Le miroir se tait',
          message: `<strong>${bons} affirmation${bons > 1 ? 's' : ''} sur ${NB}</strong> démasquée${bons > 1 ? 's' : ''} ou confirmée${bons > 1 ? 's' : ''}.`,
          score, best, stars: bons >= 7 ? 3 : bons >= 5 ? 2 : 1, onReplay: start, backHref
        });
      }
      poser();
    }
    start();
    return () => {};
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.miroir = mount;
})(window.MJ);
