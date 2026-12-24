/* Mini-jeu « Le tapis d'emballage » (4e · arithmétique, partie I : critères de divisibilité).
   Un lot de bonbons avance sur le tapis. Trois tailles de boîtes : une seule permet de tout emballer sans reste.
   On la touche avant que le lot n'arrive au bout. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, rand, pick, shuffle } = MJ.U;
  const TAILLES = [2, 3, 5, 9, 10];

  /* { n, boites, bon } : une seule boîte divise n. Les pièges 3 / 9 et 5 / 10 reviennent souvent. */
  function tirer() {
    for (;;) {
      const bon = pick(TAILLES), piege = { 3: 9, 5: 10 }[bon], reste = shuffle(TAILLES.filter(x => x !== bon && x !== piege));
      const boites = piege && Math.random() < .6 ? [bon, piege, reste[0]] : [bon, reste[0], reste[1] || piege];
      const n = bon * rand(Math.ceil(101 / bon), Math.floor(999 / bon));
      if (MJ.Enq.somme(n) > 18 || boites.filter(b => n % b === 0).length !== 1) continue;
      return { n, bon, boites: boites.sort((a, b) => a - b) };
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    let faits = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'bb-stage', titre: 'Le tapis d’emballage', bouton: '📦 Démarrer le tapis', titreTemps: 'Fin de la journée !', seuils: [6, 11], unite: ['lot emballé', 'lots emballés'],
      consigne: 'Choisis les boîtes qui se remplissent sans reste.',
      regles: ['Un lot de bonbons avance sur le tapis. Touche la taille de boîte qui permet de <strong>tout emballer sans reste</strong>, avant qu’il n’arrive au bout.', 'Pas de division posée : regarde le <strong>chiffre des unités</strong>, ou fais la <strong>somme des chiffres</strong> pour 3 et 9.'],
      tour(api) {
        const { critere } = MJ.Enq, E = tirer(), T = Math.max(7000, 11000 - faits * 300);
        let fait = false;
        const lot = h('div', { class: 'bb-lot', style: `animation-duration:${T}ms` }, h('img', { src: art.img.dragees, alt: '' }), h('b', {}, String(E.n)));
        const bts = E.boites.map(b => h('button', { class: 'bb-boite', type: 'button', onclick: () => juger(b) }, h('span', {}, 'boîtes de'), h('b', {}, String(b))));
        const juger = b => {
          if (fait || api.fini()) return;
          fait = true;
          lot.style.animationPlayState = 'paused';
          bts.forEach((x, i) => { x.disabled = true; if (E.boites[i] === E.bon) x.classList.add('bb-ok'); else if (E.boites[i] === b) x.classList.add('bb-ko'); });
          const why = `${critere(E.n, E.bon)} Donc ${E.n} est divisible par ${E.bon}.`;
          if (b === E.bon) { faits++; lot.classList.add('bb-emballe'); api.bon(why); } else api.faux(b ? `${critere(E.n, b)} Il fallait les boîtes de ${E.bon}.` : `Le lot est arrivé au bout. ${why}`);
          api.suivant(b === E.bon ? 900 : 2800);
        };
        api.plus(T, () => juger(0));
        api.stage.replaceChildren(h('div', { class: 'bb-question' }, 'Quelles boîtes, sans reste ?'), h('div', { class: 'bb-tapis' }, h('img', { class: 'bb-portique', src: art.img.machine, alt: '' }), lot), h('div', { class: 'bb-boites' }, bts), MJ.Bonb.echo(api));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['bb-tapis'] = mount;
  Object.assign(MJ.GAMES['bb-tapis'], { tirer });   // pour les vérifications
})(window.MJ);
