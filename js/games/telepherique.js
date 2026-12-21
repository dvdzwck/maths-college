/* Mini-jeu « La gare du téléphérique » (3e · trigonométrie, partie II : cosinus, sinus et tangente).
   Chaque cabine affiche une question : cos, sin ou tan d'un angle avec les lettres du triangle, avec des longueurs
   (triangles 3-4-5, 6-8-10, 5-12-13…), ou à l'envers : quel rapport est le sinus ? Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, shuffle, frac } = MJ.U;

  function mount(root, { art, scoreId, backHref, content }) {
    const { triangle, fig, pose, ang, v, rap, FORM, fmt } = MJ.Trigo;
    const R = A => ({ cos: [A.adj, A.hyp], sin: [A.opp, A.hyp], tan: [A.opp, A.adj] });
    const regle = f => `${f} = ${FORM[f][0]} / ${FORM[f][1]}`;

    const EPREUVES = [
      () => { // lettres
        const t = triangle(), X = pick([t.E, t.F]), A = t.angle(X), f = pick(['cos', 'sin', 'tan']), r = R(A);
        return { fig: fig({ t, ...pose(), a: 4, b: 3, angle: X, fs: 20 }), q: `${f} ${ang(A.nom)} = ?`,
          reps: [{ html: rap(...r[f]), bon: true }, ...['cos', 'sin', 'tan'].filter(g => g !== f).map(g => ({ html: rap(...r[g]), bon: false })), { html: rap(r[f][1], r[f][0]), bon: false }],
          why: `${regle(f)} : ${f} ${ang(A.nom)} = ${r[f][0]} / ${r[f][1]}.` };
      },
      () => { // nombres
        const [p, q, hh] = pick(content.PYTHA), t = triangle(), X = pick([t.E, t.F]), A = t.angle(X), f = pick(['cos', 'sin', 'tan']);
        const cotes = { h: String(hh), [A.cle.adj]: String(p), [A.cle.opp]: String(q) };
        const [a, b] = A.cle.adj === 'e' ? [p, q] : [q, p];
        const x = { cos: [p, hh], sin: [q, hh], tan: [q, p] };
        return { fig: fig({ t, ...pose(), a, b, angle: X, cotes, fs: 20 }), q: `${f} ${ang(A.nom)} = ?`,
          reps: [{ html: frac(...x[f]), bon: true }, ...['cos', 'sin', 'tan'].filter(g => g !== f).map(g => ({ html: frac(...x[g]), bon: false })), { html: frac(x[f][1], x[f][0]), bon: false }],
          why: `${regle(f)} = ${x[f][0]}/${x[f][1]}.` };
      },
      () => { // à l'envers : quel nom pour ce rapport ?
        const t = triangle(), X = pick([t.E, t.F]), A = t.angle(X), Y = X === t.E ? t.F : t.E, B = t.angle(Y), f = pick(['cos', 'sin', 'tan']), r = R(A);
        return { fig: fig({ t, ...pose(), a: 4, b: 3, angle: X, fs: 20 }), q: `${rap(...r[f])} = ?`,
          reps: [{ html: `${f} ${ang(A.nom)}`, bon: true }, ...['cos', 'sin', 'tan'].filter(g => g !== f).map(g => ({ html: `${g} ${ang(A.nom)}`, bon: false })), { html: `tan ${ang(B.nom)}`, bon: false }],
          why: `${r[f][0]} est ${r[f][0] === A.adj ? 'adjacent' : 'opposé'} à ${ang(A.nom)} et ${r[f][1]} ${r[f][1] === A.hyp ? 'est l’hypoténuse' : 'est adjacent'} : c’est ${f} ${ang(A.nom)}.` };
      },
      () => { // décimal
        const [n, d, f] = pick([[3, 5, 'sin'], [4, 5, 'cos'], [6, 10, 'cos'], [8, 10, 'sin'], [3, 4, 'tan'], [5, 10, 'cos'], [9, 12, 'tan'], [2, 8, 'sin']]);
        const t = triangle(), X = pick([t.E, t.F]), A = t.angle(X);
        const roles = { cos: ['adj', 'h'], sin: ['opp', 'h'], tan: ['opp', 'adj'] }[f], cle = r => (r === 'h' ? 'h' : A.cle[r]);
        const k = n / d;
        return { fig: fig({ t, ...pose(), a: 4, b: 3, angle: X, cotes: { [cle(roles[0])]: String(n), [cle(roles[1])]: String(d) }, fs: 20 }), q: `${f} ${ang(A.nom)} = ? <small>(écriture décimale)</small>`,
          reps: [{ html: fmt(k), bon: true }, ...[d / n, 1 - k, n / (n + d)].map(x => ({ html: fmt(Math.round(x * 100) / 100), bon: false }))],
          why: `${f} ${ang(A.nom)} = ${n} ÷ ${d} = ${fmt(k)}.` };
      }
    ];

    return MJ.Mont.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 questions sans chrono
      scoreId, backHref, classe: 'tr-telepherique', titre: 'La gare du téléphérique', bouton: '🚡 Montons !',
      consigne: 'Choisis le bon rapport pour faire monter la cabine.', seuils: [5, 7], unite: ['cabine montée', 'cabines montées'],
      regles: ['Chaque cabine porte une question sur le cosinus, le sinus ou la tangente d’un angle. Touche la bonne réponse pour la faire monter au sommet.',
        'CAH : cos = adjacent / hypoténuse. SOH : sin = opposé / hypoténuse. TOA : tan = opposé / adjacent.'],
      tour(api) {
        const E = pick(EPREUVES)();
        const cabine = h('div', { class: 'tr-cabine-jeu' }, h('div', { class: 'tr-cable' }), h('div', { class: 'tr-cab' }, h('span', { html: E.q })));
        const zone = MJ.Mont.choix(E.reps, bon => {
          if (api.fini()) return;
          if (bon) { cabine.classList.add('tr-monte'); api.bon(E.why); api.plus(1300, () => this.tour(api)); }
          else { api.faux(E.why); api.plus(2600, () => this.tour(api)); }
        }, 'tr-reps');
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'tr-gare' }, h('div', { class: 'tr-gare-fig', html: E.fig }), cabine, h('img', { class: 'tr-guide', src: art.img.skieuse, alt: '' })), zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.telepherique = mount;
})(window.MJ);
