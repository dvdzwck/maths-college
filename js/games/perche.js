/* Mini-jeu « Le saut à la perche » (6e · nombres décimaux, partie IV : encadrer et intercaler).
   La barre est posée entre deux hauteurs : tape un nombre compris entre les deux pour la franchir (intercaler),
   ou trouve l'encadrement demandé (à l'unité, au dixième, au centième). Toutes les réponses justes sont acceptées. Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand } = MJ.U;

  function mount(root, { scoreId, backHref }) {
    const { ecr, valeur, tirer } = MJ.Dec;
    return MJ.Stade.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 questions sans chrono
      scoreId, backHref, classe: 'st-perche', titre: 'Le saut à la perche', bouton: '🤸 Prendre son élan',
      consigne: 'Tape ta réponse puis appuie sur Entrée.', seuils: [5, 9], unite: ['barre franchie', 'barres franchies'],
      regles: ['Pour franchir la barre, tape un nombre <strong>compris entre</strong> les deux hauteurs (n’importe lequel qui convient), ou complète l’encadrement demandé.',
        'Astuce : ajoute un zéro ! Entre 4,3 et 4,4, pense à 4,30 et 4,40 : 4,35 convient.'],
      tour(api) {
        const inter = Math.random() < .55;
        let a, b, m = null, niv = null;
        if (inter) {
          [a, b] = pick([() => { const x = tirer(8, 1); return [x, x + 100]; }, () => { const x = tirer(8, 2); return [x, x + 10]; }, () => { const e = rand(1, 8); return [e * 1000, e * 1000 + pick([100, 1000])]; }, () => { const x = rand(1, 8) * 1000 - 10; return [x, x + 10]; }])();
        } else {
          niv = pick([[1000, 'à l’unité'], [100, 'au dixième'], [10, 'au centième']]);
          m = tirer(8, niv[0] === 10 ? 3 : rand(2, 3));
          if (m % niv[0] === 0) m += 1;
          a = Math.floor(m / niv[0]) * niv[0]; b = a + niv[0];
        }
        const ch1 = h('input', { class: 'st-saisie', inputmode: 'decimal', autocomplete: 'off', 'aria-label': inter ? 'Un nombre entre les deux' : 'Nombre de gauche' });
        const ch2 = inter ? null : h('input', { class: 'st-saisie', inputmode: 'decimal', autocomplete: 'off', 'aria-label': 'Nombre de droite' });
        const btn = h('button', { class: 'btn' }, 'Sauter !');
        const ligne = inter
          ? h('div', { class: 'st-ligne' }, h('span', {}, `${ecr(a)} <`), ch1, h('span', {}, `< ${ecr(b)}`))
          : h('div', { class: 'st-ligne' }, ch1, h('span', {}, `< ${ecr(m)} <`), ch2);
        const panneau = h('div', { class: 'st-panneau' }, h('small', {}, inter ? 'Intercaler' : `Encadrer ${niv[1]}`),
          h('strong', {}, inter ? `Barre entre ${ecr(a)} m et ${ecr(b)} m` : `Encadre ${ecr(m)} ${niv[1]}`));
        const decor = h('div', { class: 'st-sautoir' }, h('div', { class: 'st-poteau' }), h('div', { class: 'st-barre' }), h('div', { class: 'st-poteau' }));
        let joue = false;
        const valider = () => {
          if (joue || api.fini()) return;
          const x = valeur(ch1.value), y = ch2 ? valeur(ch2.value) : null;
          if (x == null || (ch2 && y == null)) { api.info.textContent = 'Écris un nombre dans chaque case.'; return; }
          joue = true;
          let ok, msg;
          if (inter) {
            ok = x > a && x < b;
            msg = ok ? `${ecr(a)} < ${ecr(x)} < ${ecr(b)}.` : `${ecr(x)} n’est pas strictement entre ${ecr(a)} et ${ecr(b)}. Par exemple : ${ecr(a + (b - a) / 2 === Math.round(a + (b - a) / 2) ? a + (b - a) / 2 : a + 1)}.`;
          } else {
            ok = x === a && y === b;
            msg = `${ecr(a)} < ${ecr(m)} < ${ecr(b)} : deux nombres consécutifs ${niv[0] === 1000 ? 'entiers' : niv[0] === 100 ? 'à un chiffre après la virgule' : 'à deux chiffres après la virgule'}.`;
          }
          decor.classList.add(ok ? 'st-ok' : 'st-ko');
          ok ? api.bon(msg) : api.faux(msg);
          api.plus(ok ? 1000 : 2400, () => this.tour(api));
        };
        [ch1, ch2].filter(Boolean).forEach(c => c.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (c === ch1 && ch2 && !ch2.value) ch2.focus(); else valider(); } }));
        btn.addEventListener('click', valider);
        api.stage.innerHTML = '';
        api.stage.append(panneau, decor, ligne, h('div', { class: 'row' }, btn));
        ch1.focus({ preventScroll: true });
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.perche = mount;
})(window.MJ);
