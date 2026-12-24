/* Mini-jeu « Le sous-marin volant » (4e · relatifs, partie II : multiplier).
   Situation de la leçon : l'engin est à l'altitude 0 et descend (ou monte) toujours à la même vitesse.
   Où sera-t-il dans 4 minutes ? Où était-il il y a 4 minutes ? L'élève touche l'altitude temps × vitesse,
   puis le film se déroule (en avant ou à l'envers). Au-dessus de l'eau, le sous-marin devient un avion.
   Jeu de réflexion : 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const K = 1000;

  /* Les quatre combinaisons de signes reviennent deux fois par partie ; les vitesses changent */
  let sac = [];
  function partie() {
    if (!sac.length) sac = [...shuffle([[1, -1], [-1, -1], [-1, 1], [1, 1]]), ...shuffle([[1, -1], [-1, -1], [-1, 1], [-1, -1]])];
    const [st, sv] = sac.shift();
    return { t: st * rand(2, 4), v: sv * pick([5, 10, 15, 20, 25]) };
  }

  const W = 400, PAS = 46, H = 9 * PAS + 8, Y = n => H / 2 - n * PAS;           // n : nombre de graduations (−4 à 4)
  function scene(v, art) {
    const { ecr } = MJ.Som, pas = Math.abs(v);
    let s = `<svg class="aby-mer" viewBox="0 0 ${W} ${H}" role="group" aria-label="Échelle des altitudes, de ${-4 * pas} à ${4 * pas} mètres"><rect width="${W}" height="${H / 2}" fill="#cdeffa"/><rect y="${H / 2}" width="${W}" height="${H / 2}" fill="#1583a8"/><rect y="${H * .76}" width="${W}" height="${H * .24}" fill="#0b4d6c"/><path d="M0 ${H / 2}${'q10 -8 20 0t20 0'.repeat(10)}" fill="none" stroke="#fff" stroke-width="4"/><path d="M96 10V${H - 10}" stroke="#06283d" stroke-width="4"/>`;
    for (let n = 4; n >= -4; n--) s += `<path d="M86 ${Y(n)}h20" stroke="#06283d" stroke-width="${n ? 3 : 5}"/><rect x="6" y="${Y(n) - 15}" width="74" height="30" rx="8" fill="${n ? '#fbfeff' : '#ffd23f'}" stroke="#06283d" stroke-width="2.5"/><text class="aby-num" x="43" y="${Y(n) + 6}" text-anchor="middle">${ecr(n * pas * K)} m</text>`;
    s += `<g class="aby-engin" transform="translate(250 ${Y(0)})" pointer-events="none"><image class="aby-sub" href="${art.img.sousmarin}" x="-46" y="-32" width="92" height="62"/><image class="aby-avi" href="${art.img.avion}" x="-50" y="-28" width="100" height="54" visibility="hidden"/></g>`;
    for (let n = 4; n >= -4; n--) s += `<g class="aby-niveau" data-n="${n}" role="button" tabindex="0" aria-label="${ecr(n * pas * K)} mètres"><rect x="2" y="${Y(n) - PAS / 2 + 1}" width="${W - 4}" height="${PAS - 2}" rx="8"/></g>`;
    return s + '</svg>';
  }

  function mount(root, { art, scoreId, backHref }) {
    sac = [];
    const S = MJ.Som, A = MJ.Abys;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'aby-stage', titre: 'Le sous-marin volant', bouton: '🤿 Plonger', unite: ['altitude trouvée', 'altitudes trouvées'], titreFin: 'Voyage terminé !',
      consigne: 'Calcule le produit, puis touche la bonne altitude.',
      regles: ['À l’instant 0, l’engin est à l’altitude <strong>0 m</strong>. Il descend (vitesse négative) ou il monte (vitesse positive).', '« Dans 3 minutes » s’écrit 3, « il y a 3 minutes » s’écrit −3. Multiplie le temps par la vitesse et touche l’altitude. Tu as deux essais.'],
      tour(api) {
        const { t, v } = partie(), r = t * v, d = Math.abs(t), pas = Math.abs(v);
        let essais = 0, fini = false;
        const vue = h('div', { class: 'aby-vue', html: scene(v, art) }), engin = vue.querySelector('.aby-engin'), sub = vue.querySelector('.aby-sub'), avi = vue.querySelector('.aby-avi');
        const niv = [...vue.querySelectorAll('.aby-niveau')], niveau = n => niv.find(x => +x.dataset.n === n);
        const montre = h('p', { class: 'aby-montre' }, 'Instant 0');
        const calcul = h('p', { class: 'aby-calcul', html: `${A.fois([t * K, v * K])} = ?` });
        const placer = alt => { engin.setAttribute('transform', `translate(250 ${Y(alt / pas)})`); const haut = alt > pas * .25; sub.setAttribute('visibility', haut ? 'hidden' : 'visible'); avi.setAttribute('visibility', haut ? 'visible' : 'hidden'); };
        function choisir(n) {
          if (fini || api.fini()) return;
          const x = n * pas, ok = x === r;
          if (!ok && !essais++) {
            niveau(n).classList.add('aby-non');
            return api.essai(x === -r ? (t < 0 ? (v < 0 ? 'Il descend jusqu’à 0 : avant, il était plus haut ou plus bas ?' : 'Il monte jusqu’à 0 : avant, il était plus haut ou plus bas ?') : 'Regarde bien dans quel sens il se déplace.') : `Il parcourt ${pas} m par minute, pendant ${d} minutes.`);
          }
          fini = true; niv.forEach(g => g.classList.remove('aby-non')); if (!ok) niveau(n).classList.add('aby-non');
          MJ.Arcade.animer(500 * d, k => { if (!api.fini()) { placer(r * k); const m = Math.round(d * k); montre.textContent = m ? (t < 0 ? `Il y a ${m} min` : `Dans ${m} min`) : 'Instant 0'; } }, () => {
            if (api.fini()) return;
            placer(r); niveau(r / pas).classList.add('aby-oui');
            calcul.innerHTML = `${A.fois([t * K, v * K])} = <strong>${S.ecr(r * K)}</strong>`;
            const msg = `${A.pourquoiMul(t * K, v * K)} ${r > 0 ? 'Au-dessus de l’eau, c’est un avion !' : ''}`;
            if (ok) api.bon(msg); else api.faux(msg);
            api.continuer();
          });
        }
        niv.forEach(g => { const n = +g.dataset.n; g.addEventListener('click', () => choisir(n)); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choisir(n); } }); });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'aby-duo' },
          h('div', { class: 'aby-cote' }, h('p', { class: 'aby-texte', html: `L’engin <strong>${v < 0 ? 'descend' : 'monte'} de ${pas} m</strong> par minute.<br>${t < 0 ? `Où était-il <strong>il y a ${d} minutes</strong> ?` : `Où sera-t-il <strong>dans ${d} minutes</strong> ?`}` }), calcul, montre), vue));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['aby-plongee'] = mount;
  mount.partie = partie;
})(window.MJ);
