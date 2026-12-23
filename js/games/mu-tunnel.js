/* Mini-jeu « Le tunnel de Talpa » (6e · nombres entiers, partie IV : comparer). Jeu de réflexes, 60 s et 3 vies.
   Talpa creuse : à chaque croisement, l'élève choisit la galerie qui porte le plus grand (ou le plus petit) nombre.
   Chaque bonne réponse la fait descendre d'un mètre vers le trésor. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const { ecr, paire, pourquoiCompare } = MJ.Ent;
  const TRESORS = ['piece', 'amphore', 'casque', 'masque', 'collier', 'couronne', 'vase', 'cruche', 'buste'];
  /* Deux nombres, puis trois à partir de la 6e galerie */
  function tirer(k) {
    const P = paire();
    if (k < 6) return P;
    const [a, b] = P, z = Math.max(a, b), t = pick([z + 10, z + 100, z - 1, Math.min(a, b) - 1]);
    return t > 0 && !P.includes(t) ? shuffle([...P, t]) : P;
  }

  function mount(root, { art, scoreId, backHref }) {
    let k = 0, fond = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'mu-stage mu-terre', titre: 'Le tunnel de Talpa', bouton: '⛏️ Creuser !', seuils: [8, 14], unite: ['mètre creusé', 'mètres creusés'], titreTemps: 'Talpa remonte se reposer !',
      consigne: 'Compte les chiffres, puis compare en partant de la gauche.',
      regles: ['Talpa creuse vers un trésor. À chaque croisement, touche la galerie qui porte le <strong>plus grand</strong> nombre… ou le <strong>plus petit</strong> : lis bien le panneau !',
        'Chaque bonne réponse creuse un mètre de plus.'],
      tour(api) {
        if (!api.stage.querySelector('.mu-tunnel')) { k = 0; fond = 0; }
        const L = tirer(k), max = k % 6 < 3, bon = max ? Math.max(...L) : Math.min(...L);
        const autre = L.filter(x => x !== bon).sort((a, b) => (max ? b - a : a - b))[0];
        k++;
        const zone = h('div', { class: 'mu-tunnel' }), prof = h('b', {}, `${fond} m`);
        const objets = shuffle(TRESORS), taupe = h('img', { class: 'mu-talpa', src: art.img.taupe, alt: '' });
        const bts = L.map((x, j) => h('button', { class: 'mu-galerie', type: 'button', onclick: e => {
          if (api.fini() || zone.classList.contains('mu-fait')) return;
          zone.classList.add('mu-fait');
          bts.forEach((b, j) => { if (L[j] === bon) b.classList.add('mu-ok'); });
          const why = pourquoiCompare(bon, autre);
          if (x === bon) { fond++; prof.textContent = `${fond} m`; zone.classList.add('mu-descend'); api.stage.style.setProperty('--fond', `${-fond * 60}px`); api.bon(why); api.suivant(650); }
          else { e.currentTarget.classList.add('mu-ko'); api.faux(why); api.suivant(2200); }
        } }, h('img', { src: art.img[objets[j]], alt: '' }), h('span', {}, ecr(x))));
        zone.append(h('div', { class: 'mu-ligne' }, taupe, h('p', { class: `mu-cartel ${max ? 'mu-max' : 'mu-min'}` }, h('strong', {}, max ? '⬆ Le plus grand' : '⬇ Le plus petit')), h('p', { class: 'mu-prof' }, h('small', {}, 'Profondeur'), prof)), h('div', { class: `mu-galeries mu-g${L.length}` }, bts));
        api.stage.innerHTML = ''; api.stage.append(zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mu-tunnel'] = mount;
  MJ.GAMES['mu-tunnel'].tirer = tirer;   // pour les vérifications
})(window.MJ);
