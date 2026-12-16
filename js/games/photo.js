/* Mini-jeu « La photo-finish » (6e · nombres décimaux, partie IV : comparer).
   Deux ou trois athlètes, leurs temps ou leurs distances : touche le vainqueur.
   Course : le plus petit temps gagne. Saut ou lancer : la plus grande distance gagne.
   Pièges du cours : 3,9 et 3,15 ; 4,07 et 4,7 ; 0,7 et 0,703. 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const NOMS = ['Lina', 'Tom', 'Inès', 'Sami', 'Jade', 'Rayan', 'Zoé', 'Léon', 'Maëlys', 'Ilyes'];
  const EPREUVES = [
    { nom: '100 m', unite: 's', min: true, e: () => rand(11, 15) },
    { nom: '50 m nage libre', unite: 's', min: true, e: () => rand(28, 35) },
    { nom: 'tour de karting', unite: 's', min: true, e: () => rand(45, 50) },
    { nom: 'saut en longueur', unite: 'm', min: false, e: () => rand(3, 5) },
    { nom: 'lancer de poids', unite: 'm', min: false, e: () => rand(7, 12) }
  ];

  /* Des valeurs proches qui piègent : même partie entière, nombres de chiffres différents */
  function valeurs(n, e) {
    const base = e * 1000;
    const pool = shuffle([
      base + rand(1, 9) * 100, base + rand(11, 99) * 10, base + rand(1, 9) * 10, base + rand(101, 999),
      base + rand(1, 9) * 100 + rand(1, 9), (e - 1) * 1000 + rand(91, 99) * 10, base + rand(1, 9) * 100
    ]);
    return [...new Set(pool)].slice(0, n);
  }

  function mount(root, { art, scoreId, backHref }) {
    const { ecr } = MJ.Dec;
    return MJ.Stade.jeu(root, {
      scoreId, backHref, classe: 'st-photo', titre: 'La photo-finish', bouton: '📸 Développer la photo',
      consigne: 'Touche le vainqueur de l’épreuve.', seuils: [6, 12], unite: ['bon vainqueur', 'bons vainqueurs'],
      regles: ['Pour chaque épreuve, touche l’athlète qui a gagné.',
        'Course : le <strong>plus petit</strong> temps gagne. Saut ou lancer : la <strong>plus grande</strong> distance gagne.',
        'Attention : 3,9 est plus grand que 3,15 ! Compare d’abord les parties entières, puis les dixièmes, puis les centièmes.'],
      tour(api) {
        const E = pick(EPREUVES), n = api.justes >= 5 ? 3 : 2;
        const vals = valeurs(n, E.e()), noms = shuffle(NOMS).slice(0, n), imgs = shuffle(art.athletes);
        const gagnant = E.min ? Math.min(...vals) : Math.max(...vals);
        const panneau = h('div', { class: 'st-panneau' }, h('small', {}, E.nom), h('strong', {}, E.min ? 'Le plus rapide ?' : 'Le plus long ?'));
        const couloirs = h('div', { class: 'st-couloirs' });
        let joue = false;
        vals.forEach((v, i) => {
          const c = h('button', { class: 'st-couloir', type: 'button' },
            h('img', { src: imgs[i % imgs.length], alt: '' }), h('span', { class: 'st-nom' }, noms[i]), h('span', { class: 'st-val' }, `${ecr(v)} ${E.unite}`));
          c.addEventListener('pointerdown', ev => {
            ev.preventDefault();
            if (joue || api.fini()) return;
            joue = true;
            couloirs.children[vals.indexOf(gagnant)].classList.add('st-bon');
            const tri = vals.slice().sort((a, b) => a - b).map(x => `${ecr(x, 3)}`).join(' < ');
            if (v === gagnant) api.bon(`${tri}.`);
            else { c.classList.add('st-mauvais'); api.faux(`Avec 3 chiffres après la virgule : ${tri}. ${E.min ? 'Le plus petit temps' : 'La plus grande distance'} gagne.`); }
            api.plus(v === gagnant ? 900 : 2200, () => this.tour(api));
          });
          couloirs.append(c);
        });
        api.stage.innerHTML = '';
        api.stage.append(panneau, couloirs);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.photo = mount;
})(window.MJ);
