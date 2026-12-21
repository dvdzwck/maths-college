/* Mini-jeu « Le pisteur » (3e · trigonométrie, partie I : vocabulaire du triangle rectangle).
   Le pisteur balise les pistes : sur le triangle rectangle, touche l'hypoténuse, le côté adjacent ou le côté opposé
   à l'angle marqué en rouge. Le triangle tourne et change de lettres à chaque fois. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { triangle, fig, pose, ang, v } = MJ.Trigo;
    const NOM = { h: 'l’hypoténuse', adj: 'le côté adjacent', opp: 'le côté opposé' };

    return MJ.Mont.jeu(root, {
      scoreId, backHref, classe: 'tr-pisteur', titre: 'Le pisteur', bouton: '🚩 Au balisage !',
      consigne: 'Plante le fanion sur le bon côté du triangle.', seuils: [10, 18], unite: ['fanion bien planté', 'fanions bien plantés'],
      regles: ['Un triangle rectangle s’affiche, avec un angle aigu marqué en rouge. Touche le côté demandé : l’<strong>hypoténuse</strong>, le <strong>côté adjacent</strong> ou le <strong>côté opposé</strong> à cet angle.',
        'L’hypoténuse est en face de l’angle droit. Le côté adjacent touche l’angle marqué. Le côté opposé est en face de lui.'],
      tour(api) {
        const t = triangle(), X = pick([t.E, t.F]), A = t.angle(X);
        const role = pick(['h', 'adj', 'adj', 'opp', 'opp']);
        const bonne = role === 'h' ? 'h' : A.cle[role];
        const nomCote = { h: A.hyp, [A.cle.adj]: A.adj, [A.cle.opp]: A.opp };
        const carte = h('div', { class: 'tr-piste-fig', html: fig({ t, ...pose(), a: rand(3, 6), b: rand(2, 6), angle: X, clic: true, fs: 20 }) });
        const panneau = h('div', { class: 'tr-panneau-q' },
          h('small', { html: `${v(t.D + t.E + t.F)} est rectangle en ${v(t.D)}` }),
          h('strong', { html: `Touche ${NOM[role]}${role === 'h' ? '' : ` à l’angle ${ang(A.nom)}`}` }));
        let fait = false;
        carte.querySelectorAll('.tr-cote').forEach(g => {
          g.addEventListener('click', () => {
            if (fait || api.fini()) return;
            fait = true;
            const k = g.dataset.cote, why = `${NOM[role][0].toUpperCase() + NOM[role].slice(1)}${role === 'h' ? '' : ` à ${ang(A.nom)}`} est [${nomCote[bonne]}].`;
            g.classList.add(k === bonne ? 'tr-bon' : 'tr-mauvais');
            carte.querySelector(`.tr-cote[data-cote="${bonne}"]`).classList.add('tr-bon');
            if (k === bonne) { api.bon(why); api.plus(650, () => this.tour(api)); }
            else { api.faux(why); api.plus(1700, () => this.tour(api)); }
          });
        });
        api.stage.innerHTML = '';
        api.stage.append(panneau, h('div', { class: 'tr-piste-zone' }, carte, h('img', { class: 'tr-chien', src: art.img.saintBernard, alt: '' })));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.pisteur = mount;
})(window.MJ);
