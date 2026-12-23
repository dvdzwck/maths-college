/* Mini-jeu « La presse à prismes » (5e · chapitre 15, partie III) : la presse pousse de la pâte à travers une plaque trouée ; il en sort un prisme droit
   dont la base est le trou. Étape 1 : aire de la base. Étape 2 : volume du prisme pour la longueur sortie. Le prisme sort après la bonne aire.
   Série de 8 questions sans chrono, deux essais par étape. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const NOMS = { trirect: 'un triangle rectangle', tri: 'un triangle', para: 'un parallélogramme', rect: 'un rectangle' };

  function mount(root, { art, scoreId, backHref }) {
    let sac = [], anim = 0;
    const jeu = MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'lv-stage', serie: 8, titre: 'La presse à prismes', bouton: '⚙️ Lancer la presse', titreFin: 'La presse s’arrête !', unite: ['prisme réussi', 'prismes réussis'],
      regles: ['La presse pousse de la pâte à travers une plaque trouée : il en sort un <strong>prisme droit</strong> dont la base a la forme du trou.', 'Calcule l’<strong>aire de la base</strong>, puis le <strong>volume</strong> du prisme : aire de la base × hauteur.'],
      tour(api) {
        cancelAnimationFrame(anim);
        const { PRISMES, figPrisme, vol, aire, m, fmt } = MJ.Vol;
        if (!sac.length) {
          const de = (b, n) => shuffle(PRISMES.filter(q => q.base === b)).slice(0, n);
          const rects = shuffle([[6, 5, 4], [7, 3, 10], [8, 4, 5], [9, 2, 5]]).slice(0, 1).map(([a, b, H]) => ({ base: 'rect', d: { a, b, ta: a + ' cm', tb: b + ' cm' }, H, A: a * b, V: a * b * H, calc: `${a} × ${b}` }));
          sac = shuffle([...de('trirect', 3), ...de('tri', 2), ...de('para', 2), ...rects]);
        }
        const q = sac.pop();
        const vue = h('div', { class: 'lv-presse' }), dessin = prof => { vue.innerHTML = figPrisme(q, { prof, px: 160, py: 120 }); };
        const zone = h('div', { class: 'lv-zone' });
        dessin(0);

        /* Une étape : un champ, deux essais ; ok(vrai si juste) */
        function etape(texte, trou, unite, valeur, aide, suite) {
          let essais = 0, rate = false;
          const champ = h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', 'aria-label': texte });
          const form = h('form', { class: 'lv-form' }, h('label', { class: 'lv-champ' }, `${texte} = `, champ, ` ${unite}`), h('button', { class: 'btn', type: 'submit' }, 'Valider'));
          form.addEventListener('submit', e => {
            e.preventDefault();
            if (api.fini() || champ.readOnly) return;
            if (!champ.value.trim()) { api.info.textContent = 'Écris un nombre dans la case.'; return; }
            const r = trou.check(champ.value);
            if (!r.ok && !essais++) return api.essai(r.msg || aide);
            if (!r.ok) { rate = true; champ.value = fmt(valeur); }
            champ.readOnly = true; champ.classList.add(rate ? 'lv-corr' : 'lv-ok'); form.querySelector('button').remove();
            suite(!rate);
          });
          zone.append(form); champ.focus({ preventScroll: true });
        }
        const deux = q.deux ? { [q.deux]: 'La base est un triangle : pense à diviser par 2.' } : { [q.A / 2]: 'Ce n’est pas un triangle : on ne divise pas par 2.' };
        etape('Aire de la base', aire(q.A, 'cm²', deux), 'cm²', q.A, `La base est ${NOMS[q.base]}. ${q.deux ? 'Aire : base × hauteur ÷ 2.' : 'Aire : base × hauteur.'}`, ok => {
          api.info.textContent = `${ok ? 'Oui !' : 'Voici la bonne aire :'} ${q.calc} = ${q.A} cm². Regarde, le prisme sort de la presse…`;
          const t0 = performance.now(), D = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 900;
          (function sortir(t) { const k = Math.min(1, Math.max(0, t - t0) / D); dessin(k); if (k < 1 && vue.isConnected) anim = requestAnimationFrame(sortir); })(t0);
          etape('Volume du prisme', vol(q.V, 'cm³', { [q.A + q.H]: 'On multiplie l’aire de la base par la hauteur.', ...(q.deux ? { [q.V / 2]: 'Tu as déjà divisé par 2 dans l’aire du triangle.' } : {}) }), 'cm³', q.V, 'Multiplie l’aire de la base par la hauteur du prisme.', ok2 => {
            const c = `${q.A} × ${q.H} = ${m(q.V, 'cm³')}.`;
            if (ok2 && ok) api.bon(c); else api.faux(ok2 ? `Le volume est juste (${c}), mais l’aire de la base était fausse : ${q.calc} = ${q.A} cm².` : c);
            api.continuer();
          });
        });
        api.stage.replaceChildren(
          h('div', { class: 'lv-ordre' }, h('img', { src: art.img.professeur, alt: '' }), h('span', {}, 'Le trou de la plaque est ', h('strong', {}, NOMS[q.base]), '. On fait sortir ', h('strong', {}, `${q.H} cm`), ' de pâte.')),
          vue, zone);
        zone.querySelector('input').focus({ preventScroll: true });
      }
    });
    return () => { cancelAnimationFrame(anim); jeu(); };
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['lv-presse'] = mount;
})(window.MJ);
