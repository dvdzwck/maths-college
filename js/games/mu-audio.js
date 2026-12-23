/* Mini-jeu « L'audioguide » (6e · nombres entiers, partie II : lire et écrire les grands nombres).
   L'audioguide dit un nombre : l'élève écrit chaque classe (milliards, millions, mille, unités) dans sa case,
   sans oublier les zéros d'une classe vide ou incomplète. Série de 8 questions, deux essais.
   Si le navigateur a une voix française, un bouton lit le nombre à voix haute. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const { ecr, lettres, facile } = MJ.Ent;
  const NOMS = ['unités', 'mille', 'millions', 'milliards'];
  const OBJETS = [['Ce sac contient', 'pièces', 'piece'], ['Ce vase a coûté', 'euros', 'vase'], ['Ce collier a été vendu', 'euros', 'collier'], ['Le musée a accueilli', 'visiteurs', 'buste'], ['La réserve contient', 'objets', 'amphore'], ['Cette couronne a coûté', 'euros', 'couronne']];
  /* Difficulté croissante : 2 classes, 3 classes, classe vide, 4 classes */
  const GENS = [
    () => rand(2, 99) * 1000 + pick([200, 340, 501, 718, 625]),
    () => rand(2, 99) * 1000 + pick([4, 7, 15, 20, 80, 50]),
    () => rand(2, 9) * 1e6 + facile() * 1000 + 300,
    () => rand(2, 99) * 1e6 + pick([300, 200, 150]) * 1000 + pick([15, 8, 40]),
    () => rand(2, 99) * 1e6 + pick([5, 40, 80, 60]) * 1000,
    () => rand(2, 9) * 1e6 + facile(),
    () => rand(1, 9) * 1e9 + pick([3, 20, 500]) * 1e6 + pick([0, 40000, 7]),
    () => rand(2, 9) * 1e9 + pick([400000, 80000, 6000])
  ];
  const voix = () => (window.speechSynthesis ? speechSynthesis.getVoices().find(v => /^fr/i.test(v.lang)) : null);

  function mount(root, { art, scoreId, backHref }) {
    let i = 0;
    const stop = MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'mu-stage', titre: 'L’audioguide', bouton: '🎧 Commencer la visite', unite: ['étiquette juste', 'étiquettes justes'], titreFin: 'La visite est terminée !',
      consigne: 'Écris le nombre en chiffres, une classe dans chaque case.',
      regles: ['L’audioguide annonce un nombre. Écris-le sur l’étiquette du musée, <strong>une classe par case</strong>.',
        'Attention : à part la première, chaque case a <strong>trois chiffres</strong>. Quinze s’écrit 015, et une classe vide s’écrit 000 ! Tu as deux essais.'],
      tour(api) {
        const n = GENS[i++ % GENS.length](), [d, u, im] = pick(OBJETS), cl = ecr(n).split('\u00a0'), K = cl.length;
        let essais = 0, fini = false;
        const cases = cl.map((_, k) => h('input', { class: 'mu-case', inputmode: 'numeric', maxlength: 3, autocomplete: 'off', 'aria-label': `Classe des ${NOMS[K - 1 - k]}` }));
        cases.forEach((c, k) => {
          c.addEventListener('input', () => { c.value = c.value.replace(/\D/g, ''); c.classList.remove('ko'); if (c.value.length === 3 && cases[k + 1]) cases[k + 1].focus({ preventScroll: true }); });
          c.addEventListener('keydown', e => {
            if (e.key === 'Enter' && !fini) { e.preventDefault(); valider(); }
            if (e.key === 'Backspace' && !c.value && cases[k - 1]) cases[k - 1].focus({ preventScroll: true });
          });
        });
        const go = h('button', { class: 'btn', type: 'button', onclick: () => valider() }, '✔ Poser l’étiquette');
        function valider() {
          if (fini || api.fini()) return;
          const v = cases.map(c => c.value);
          if (v.every(x => !x)) { api.info.textContent = 'Écris le nombre dans les cases.'; return; }
          const juste = v.map((x, k) => (k ? x === cl[k] : Number(x) === Number(cl[0]) && x !== '')), ok = juste.every(Boolean), why = `On écrit <strong>${ecr(n)}</strong>.`;
          cases.forEach((c, k) => c.classList.toggle('ko', !juste[k]));
          if (!ok && !essais++) {
            const court = v.findIndex((x, k) => k && x.length < 3), k = juste.indexOf(false);
            return api.essai(court > 0 ? `La classe « ${NOMS[K - 1 - court]} » doit avoir trois chiffres : complète avec des zéros devant.` : `Relis la classe « ${NOMS[K - 1 - k]} ».`);
          }
          fini = true; go.remove();
          cases.forEach((c, k) => { c.value = cl[k]; c.readOnly = true; c.classList.remove('ko'); c.classList.add(juste[k] ? 'ok' : 'corrige'); });
          if (ok) api.bon(why); else api.faux(why);
          api.continuer();
        }
        const texte = lettres(n);
        const parler = voix() ? h('button', { class: 'btn ghost small', type: 'button', onclick: () => { speechSynthesis.cancel(); const m = new SpeechSynthesisUtterance(texte.replace(/-/g, ' ')); m.lang = 'fr-FR'; m.voice = voix(); m.rate = .85; speechSynthesis.speak(m); } }, '🔊 Écouter') : null;
        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'mu-ligne' }, h('div', { class: 'mu-socle' }, h('img', { src: art.img[im], alt: '' })), h('div', { class: 'mu-cartel' }, h('small', {}, `🎧 ${d}`), h('strong', {}, texte), h('small', {}, `${/illions?$|illiards?$/.test(texte) ? (/^[aeiouh]/.test(u) ? 'd’' : 'de ') : ''}${u}.`), parler)),
          h('div', { class: 'mu-classes' }, cases.map((c, k) => h('label', { class: `mu-classe mu-c${k % 2}` }, h('small', {}, NOMS[K - 1 - k]), c))), go);
        cases[0].focus({ preventScroll: true });
      }
    });
    return () => { if (window.speechSynthesis) speechSynthesis.cancel(); stop(); };
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mu-audio'] = mount;
  MJ.GAMES['mu-audio'].GENS = GENS;   // pour les vérifications
})(window.MJ);
