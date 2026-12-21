/* Mini-jeu « Le slalom » (3e · trigonométrie, tout le chapitre).
   Une affirmation s'affiche sur le dossard du skieur : passe par la porte verte « VRAI » ou par la porte rouge « FAUX ».
   Formules (CAH – SOH – TOA), côtés d'un triangle nommé, valeurs remarquables, bornes du cosinus et du sinus.
   Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { triangle, ang, rap, seg, v, FORM } = MJ.Trigo;
    const R = A => ({ cos: [A.adj, A.hyp], sin: [A.opp, A.hyp], tan: [A.opp, A.adj] });

    const GEN = [
      () => { // formule avec des lettres
        const t = triangle(), A = t.angle(pick([t.E, t.F])), f = pick(['cos', 'sin', 'tan']), r = R(A);
        const vrai = Math.random() < .5, g = vrai ? f : pick(['cos', 'sin', 'tan'].filter(x => x !== f));
        const [n, d] = vrai ? r[f] : pick([r[g], [r[f][1], r[f][0]]]);
        return { txt: `${v(t.D + t.E + t.F)} rectangle en ${v(t.D)} :<br>${f} ${ang(A.nom)} = ${rap(n, d)}`, vrai, why: `${f} ${ang(A.nom)} = ${FORM[f][0]} / ${FORM[f][1]} = ${r[f][0]} / ${r[f][1]}.` };
      },
      () => { // côté nommé
        const t = triangle(), A = t.angle(pick([t.E, t.F])), role = pick(['adj', 'opp', 'hyp']);
        const nom = { adj: 'adjacent à', opp: 'opposé à', hyp: 'l’hypoténuse, pas' }[role];
        const bon = A[role], vrai = Math.random() < .5, s = vrai ? bon : pick([A.adj, A.opp, A.hyp].filter(x => x !== bon));
        const txt = role === 'hyp' ? `${v(t.D + t.E + t.F)} rectangle en ${v(t.D)} :<br>${seg(s)} est l’hypoténuse` : `${v(t.D + t.E + t.F)} rectangle en ${v(t.D)} :<br>${seg(s)} est le côté ${nom} ${ang(A.nom)}`;
        return { txt, vrai, why: role === 'hyp' ? `L’hypoténuse est en face de l’angle droit : [${A.hyp}].` : `Le côté ${nom} ${ang(A.nom)} est [${bon}].` };
      },
      () => pick([
        { txt: 'cos 60° = 0,5', vrai: true, why: 'cos 60° = 0,5.' },
        { txt: 'sin 60° = 0,5', vrai: false, why: 'C’est sin 30° = 0,5 (et cos 60° = 0,5).' },
        { txt: 'sin 30° = 0,5', vrai: true, why: 'sin 30° = 0,5.' },
        { txt: 'tan 45° = 1', vrai: true, why: 'tan 45° = 1 : les deux côtés de l’angle droit sont égaux.' },
        { txt: 'tan 45° = 0,5', vrai: false, why: 'tan 45° = 1.' },
        { txt: 'cos 30° = 0,5', vrai: false, why: 'C’est cos 60° = 0,5.' }
      ]),
      () => pick([
        { txt: 'Un cosinus peut valoir 1,2', vrai: false, why: 'Le cosinus d’un angle aigu est compris entre 0 et 1.' },
        { txt: 'Un sinus peut valoir 0,7', vrai: true, why: 'Il est bien compris entre 0 et 1.' },
        { txt: 'Une tangente peut valoir 3', vrai: true, why: 'La tangente peut dépasser 1.' },
        { txt: 'Un sinus peut valoir 1,5', vrai: false, why: 'Le sinus d’un angle aigu est compris entre 0 et 1.' },
        { txt: 'Une tangente peut valoir 0,4', vrai: true, why: 'La tangente est un nombre positif, plus petit ou plus grand que 1.' },
        { txt: 'L’hypoténuse est le plus grand côté', vrai: true, why: 'Elle est en face de l’angle droit.' },
        { txt: 'Le cosinus change si on agrandit le triangle', vrai: false, why: 'Il ne dépend que de l’angle.' },
        { txt: 'cos = opposé / hypoténuse', vrai: false, why: 'CAH : cos = adjacent / hypoténuse.' },
        { txt: 'sin = opposé / hypoténuse', vrai: true, why: 'SOH : sin = opposé / hypoténuse.' },
        { txt: 'tan = adjacent / opposé', vrai: false, why: 'TOA : tan = opposé / adjacent.' },
        { txt: 'tan = opposé / adjacent', vrai: true, why: 'TOA.' },
        { txt: 'Pour trouver un angle,<br>on utilise cos⁻¹', vrai: true, why: 'Les touches cos⁻¹, sin⁻¹, tan⁻¹ donnent l’angle.' }
      ])
    ];

    return MJ.Mont.jeu(root, {
      scoreId, backHref, classe: 'tr-slalom', titre: 'Le slalom', bouton: '⛷️ Départ !',
      consigne: 'Vrai : porte verte. Faux : porte rouge.', seuils: [10, 18], unite: ['porte passée', 'portes passées'],
      regles: ['Une affirmation s’affiche sur le panneau. Si elle est <strong>vraie</strong>, passe par la porte verte ; si elle est <strong>fausse</strong>, par la porte rouge.',
        'CAH – SOH – TOA, côtés d’un triangle, valeurs à connaître : va vite, mais sans rater de porte !'],
      tour(api) {
        const E = pick(GEN)();
        const skieur = h('img', { class: 'tr-slalomeur', src: art.img.skieur, alt: 'Le skieur' });
        const porte = (vrai) => h('button', { class: 'tr-porte ' + (vrai ? 'tr-p-vrai' : 'tr-p-faux'), type: 'button', onclick: () => choisir(vrai) }, vrai ? 'VRAI' : 'FAUX');
        const piste = h('div', { class: 'tr-piste-slalom' }, porte(true), skieur, porte(false));
        let fait = false;
        const choisir = rep => {
          if (fait || api.fini()) return;
          fait = true;
          piste.classList.add(rep ? 'tr-va-g' : 'tr-va-d');
          if (rep === E.vrai) { api.bon(E.why); api.plus(700, () => this.tour(api)); }
          else { api.faux(E.why); api.plus(2000, () => this.tour(api)); }
        };
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'tr-panneau-q' }, h('strong', { html: E.txt })), piste);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.slalom = mount;
})(window.MJ);
