/* Mini-jeu « Les lanternes des lucioles » (4e · racine carrée, partie II : approcher √n au dixième sans la touche racine).
   Entre deux entiers, une lanterne par dixième. Allumer une lanterne montre le carré de son nombre : trop petit ou trop grand ?
   Avec 4 allumettes au plus, on trouve entre quels dixièmes se cache √n. Jeu de réflexion : 6 questions, deux essais. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  const NOMBRES = [2, 3, 5, 6, 7, 8, 10, 12, 13, 15, 18, 20, 23, 27, 30, 40, 45, 50, 60, 70], ALLUMETTES = 4;

  function tirer(N) {
    const k = Math.floor(Math.sqrt(N)), d = Math.floor(Math.sqrt(N) * 10), f = a => [a, a + 1];
    const faux = shuffle([d - 1, d + 1, d - 3, d + 3, d - 2, d + 2].filter(a => a >= 10 * k && a < 10 * k + 10)), proches = faux.filter(a => Math.abs(a - d) === 1);
    return { N, k, d, choix: shuffle([d, ...[...proches, ...faux.filter(a => !proches.includes(a))].slice(0, 3)]).map(a => ({ a, t: f(a), bon: a === d })) };
  }

  function mount(root, { scoreId, backHref }) {
    let L = [], n = 0;
    const { R, nb, IMG } = MJ.Rac;
    const lampe = '<svg viewBox="0 0 60 76" aria-hidden="true"><path d="M30 2 V14 M18 14 H42" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path class="rm-verre" d="M16 16 H44 L50 64 H10 Z" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M8 68 H52" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>';
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'rm-stage rm-nuit', titre: 'Les lanternes des lucioles', bouton: '🏮 Allumer les lanternes', titreFin: 'La forêt est tout illuminée !', unite: ['cachette trouvée', 'cachettes trouvées'],
      consigne: `Touche des lanternes (${ALLUMETTES} au plus), puis choisis le bon encadrement.`,
      regles: [`Entre quels dixièmes se cache ${R(2)} ? Allume une lanterne : le jeu calcule le <strong>carré</strong> de son nombre. 1,4² = 1,96, c’est trop petit ; 1,5² = 2,25, c’est trop grand. Donc 1,4 < ${R(2)} < 1,5.`, `Tu peux allumer <strong>${ALLUMETTES} lanternes</strong> au plus : commence par le milieu !`],
      tour(api) {
        if (n % 6 === 0) L = shuffle(NOMBRES).slice(0, 6).sort((a, b) => a - b);
        const E = tirer(L[n++ % 6]); let reste = ALLUMETTES;
        const sortie = h('p', { class: 'rm-sortie' }), compte = () => { sortie.textContent = reste ? `Encore ${reste} lanterne${reste > 1 ? 's' : ''} à allumer.` : 'Plus d’allumettes : choisis l’encadrement.'; };
        const boutons = Array.from({ length: 11 }, (_, i) => {
          const a = 10 * E.k + i, x = a / 10, c = a * a / 100, carre = h('small');
          const b = h('button', { class: 'rm-lampe', type: 'button', html: lampe, 'aria-label': `Lanterne ${nb(x)}` }); b.append(h('span', {}, nb(x)), carre);
          b.allumer = () => { b.disabled = true; b.classList.add(c < E.N ? 'rm-bas' : 'rm-haut'); carre.textContent = nb(c); b.setAttribute('aria-label', `${nb(x)} au carré : ${nb(c)}, trop ${c < E.N ? 'petit' : 'grand'}`); };
          b.addEventListener('click', () => { if (!reste || api.fini()) return; reste--; sound('flip'); b.allumer(); compte(); if (!reste) boutons.forEach(z => { z.disabled = true; }); });
          return b;
        });
        boutons[0].allumer(); boutons[10].allumer(); compte();
        const [p, g] = [E.d, E.d + 1], rep = E.choix.map(c => ({ bon: c.bon, html: `${nb(c.t[0] / 10)} < ${R(E.N)} < ${nb(c.t[1] / 10)}` }));
        const S = MJ.Explo.essais(api, rep, {
          classe: 'rm-choix4', indice: `Il faut un carré plus petit que ${E.N} d’un côté, et plus grand que ${E.N} de l’autre.`,
          pourquoi: `${nb(p / 10)}² = ${nb(p * p / 100)} < ${E.N} < ${nb(g * g / 100)} = ${nb(g / 10)}².`,
          fin: () => { reste = 0; boutons.forEach((b, i) => { if (10 * E.k + i === p || 10 * E.k + i === g) b.allumer(); b.disabled = true; }); sortie.textContent = ''; }
        });
        api.stage.replaceChildren(
          h('div', { class: 'rm-ligne' }, h('img', { class: 'rm-perso', src: `${IMG}luciole.png`, alt: '' }), h('div', { class: 'rm-question', html: `Entre quels dixièmes se cache <b>${R(E.N)}</b> ?<small>On cherche un carré le plus proche possible de ${E.N}.</small>` })),
          h('div', { class: 'rm-guirlande' }, boutons), h('p', { class: 'rm-legende', html: `<span><i style="background:#9fe3ff"></i>carré plus petit que ${E.N}</span><span><i style="background:#ffb27a"></i>carré plus grand que ${E.N}</span>` }), sortie, S.el);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['rm-lanternes'] = mount;
  Object.assign(MJ.GAMES['rm-lanternes'], { tirer, NOMBRES });   // pour les vérifications
})(window.MJ);
