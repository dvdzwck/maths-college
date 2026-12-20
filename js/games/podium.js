/* Mini-jeu « Le podium » (6e · nombres décimaux, partie IV : ranger).
   Quatre athlètes et leurs résultats : touche-les dans l'ordre du classement (1er, 2e, 3e, 4e).
   Course : ordre croissant des temps. Saut ou lancer : ordre décroissant des distances. Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const NOMS = ['Lina', 'Tom', 'Inès', 'Sami', 'Jade', 'Rayan', 'Zoé', 'Léon', 'Maëlys', 'Ilyes'];

  function mount(root, { art, scoreId, backHref }) {
    const { ecr } = MJ.Dec;
    return MJ.Stade.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 questions sans chrono
      scoreId, backHref, classe: 'st-podium', titre: 'Le podium', bouton: '🥇 Place au classement',
      consigne: 'Touche les athlètes dans l’ordre du classement.', seuils: [3, 6], unite: ['classement juste', 'classements justes'],
      regles: ['Touche les athlètes du 1<sup>er</sup> au 4<sup>e</sup>.',
        'Course : le plus petit temps est 1<sup>er</sup> (ordre <strong>croissant</strong>). Saut ou lancer : la plus grande distance est 1<sup>re</sup> (ordre <strong>décroissant</strong>).'],
      tour(api) {
        const course = Math.random() < .55, e = course ? rand(30, 33) : rand(4, 6);
        let vals;
        do {
          vals = [...new Set(shuffle([e * 1000 + rand(1, 9) * 100, e * 1000 + rand(1, 99) * 10, e * 1000 + rand(1, 999), (e + pick([0, 1])) * 1000 + rand(0, 9) * 100, e * 1000]))].slice(0, 4);
        } while (vals.length < 4);
        const ordre = vals.slice().sort((a, b) => (course ? a - b : b - a)), noms = shuffle(NOMS).slice(0, 4), imgs = shuffle(art.athletes);
        const u = course ? 's' : 'm';
        const panneau = h('div', { class: 'st-panneau' }, h('small', {}, course ? '50 m nage libre · ordre croissant' : 'Saut en longueur · ordre décroissant'), h('strong', {}, course ? 'Du plus rapide au plus lent' : 'Du plus long au plus court'));
        const marches = h('div', { class: 'st-marches' }, [1, 2, 3, 4].map(r => h('div', { class: 'st-marche st-m' + r }, h('b', {}, r === 1 ? '1er' : r + 'e'))));
        const ligne = h('div', { class: 'st-athletes' });
        let rang = 0, fini = false;
        vals.forEach((v, i) => {
          const a = h('button', { class: 'st-athlete', type: 'button' }, h('img', { src: imgs[i], alt: '' }), h('span', { class: 'st-nom' }, noms[i]), h('span', { class: 'st-val' }, `${ecr(v)} ${u}`));
          a.addEventListener('pointerdown', ev => {
            ev.preventDefault();
            if (fini || api.fini() || a.disabled) return;
            const tri = ordre.map(x => ecr(x, 3)).join(course ? ' < ' : ' > ');
            if (v === ordre[rang]) {
              a.disabled = true; a.classList.add('st-bon');
              marches.children[rang].append(h('span', { class: 'st-sur' }, h('img', { src: imgs[i], alt: '' }), noms[i]));
              rang++;
              MJ.U.sound('pop');
              if (rang === 4) { fini = true; api.bon(`${tri}.`); api.plus(1100, () => this.tour(api)); }
            } else {
              fini = true; a.classList.add('st-mauvais');
              api.faux(`Le ${rang ? rang + 1 + '<sup>e</sup>' : '1<sup>er</sup>'} est ${ecr(ordre[rang])} ${u}. Avec 3 chiffres après la virgule : ${tri}.`);
              api.plus(2400, () => this.tour(api));
            }
          });
          ligne.append(a);
        });
        api.stage.innerHTML = '';
        api.stage.append(panneau, marches, ligne);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.podium = mount;
})(window.MJ);
