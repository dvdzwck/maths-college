/* Mini-jeu « Le pont suspendu » (6e · arrondi, partie II). Jeu de réflexes, 60 s et 3 vies.
   Siffle traverse un pont : à chaque pas, l'élève choisit la planche qui porte le bon arrondi. Les autres cassent ! */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const { ecr } = MJ.Dec;
  const { A, defaut, exces, arrondi, pourquoi, tirer, retenue } = MJ.Arr;
  const N = 6;   // planches visibles sur le pont

  /* Deux planches (par défaut, par excès), puis trois à partir du 7e pas */
  function tirage(k) {
    const [m, p] = k < 4 ? [tirer(1000, 12, 1), 1000] : pick([
      () => [tirer(1000, 20, 2), 1000], () => [tirer(100, 9, 1), 100], () => [tirer(100, 9, 2), 100], () => [rand(1, 12) * 1000 + 500, 1000],
      () => [(rand(11, 98) * 10 + rand(1, 9)) * 1000, 10000], retenue
    ])();
    const L = [defaut(m, p), exces(m, p)];
    if (k >= 6) L.push(Math.random() < .5 || L[0] < p ? L[1] + p : L[0] - p);
    return { m, p, L: shuffle(L) };
  }

  function mount(root, { art, scoreId, backHref }) {
    let k = 0, pas = 0;
    /* Le pont : Siffle avance de planche en planche ; un nouveau pont commence toutes les N planches */
    const pont = casse => {
      const j = pas % N, x = i => 92 + i * 76, y = i => 84 + 22 * Math.sin(Math.PI * i / N);
      return `<svg class="rn-pont" viewBox="0 0 640 170" role="img" aria-label="Siffle a franchi ${pas} planches"><rect width="640" height="170" fill="#cdebf8"/>${art.mont(330, 170, 230, 120, '#c9d9e1')}<path d="M0 84H84V170H0ZM556 84H640V170H556Z" fill="#8cc968" stroke="#26352b" stroke-width="4"/><path d="M84 88L70 170H0M556 88L570 170H640" fill="#a98a63" stroke="#26352b" stroke-width="3"/>
        <path d="M66 40Q320 104 574 40" fill="none" stroke="#26352b" stroke-width="4"/><path d="M66 90V36M574 90V36" stroke="#6b4320" stroke-width="10"/>
        ${Array.from({ length: N + 1 }, (_, i) => `<path d="M${x(i)} ${y(i)}V${42 + 28 * Math.sin(Math.PI * (x(i) - 66) / 508)}" stroke="#26352b" stroke-width="2.5"/><rect class="${casse && i === j + 1 ? 'rn-tombe' : ''}" x="${x(i) - 32}" y="${y(i)}" width="64" height="14" rx="4" fill="${i <= j ? '#ffcf4a' : '#b87a40'}" stroke="#26352b" stroke-width="3.5"/>`).join('')}
        <image class="rn-saute" href="${art.img.marmotte}" x="${x(j) - 26}" y="${y(j) - 70}" width="52" height="72"/></svg>`;
    };
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'rn-stage', titre: 'Le pont suspendu', bouton: '🌉 Traverser !', seuils: [8, 15], unite: ['planche franchie', 'planches franchies'], titreTemps: 'Siffle fait une pause !',
      consigne: 'Le chiffre suivant décide : de 0 à 4, par défaut ; de 5 à 9, par excès.',
      regles: ['Siffle traverse le ravin. À chaque pas, touche la planche qui porte le <strong>bon arrondi</strong> : les autres sont pourries !',
        'Lis bien le panneau : à l’unité, au dixième, à la dizaine…'],
      tour(api) {
        if (!api.stage.querySelector('.rn-traversee')) { k = 0; pas = 0; }
        const E = tirage(k++), bon = arrondi(E.m, E.p), zone = h('div', { class: 'rn-traversee' }), dessin = h('div', { class: 'rn-zone', html: pont() });
        let fait = false;
        const bts = E.L.map(v => h('button', { class: 'rn-planche rn-grande', type: 'button', onclick: e => {
          if (fait || api.fini()) return;
          fait = true;
          bts.forEach((b, i) => { b.disabled = true; if (E.L[i] === bon) b.classList.add('rn-ok'); });
          if (v === bon) { pas++; dessin.innerHTML = pont(); api.bon(pourquoi(E.m, E.p)); api.suivant(650); }
          else { e.currentTarget.classList.add('rn-ko'); dessin.innerHTML = pont(true); api.faux(pourquoi(E.m, E.p)); api.suivant(2400); }
        } }, ecr(v)));
        zone.append(h('div', { class: 'rn-panneau' }, h('small', {}, `Arrondi ${A[E.p]} de`), h('strong', { class: 'rn-gros' }, ecr(E.m))), dessin, h('div', { class: `rn-choix rn-c${E.L.length}` }, bts));
        api.stage.innerHTML = ''; api.stage.append(zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['rn-pont'] = mount;
  MJ.GAMES['rn-pont'].tirage = tirage;   // pour les vérifications
})(window.MJ);
