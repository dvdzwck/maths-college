/* Mini-jeu « Le télésiège » (3e · trigonométrie, partie III : calculer une longueur).
   Câble du télésiège, fil du cerf-volant, échelle du chalet, piste de luge : un angle et une longueur sont connus,
   le panneau donne cos, sin et tan de l'angle au centième. Choisis la bonne formule et trouve la longueur cherchée.
   Calculs de tête : longueurs de 10, 20, 100, 200 m… Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { fig, fmt, val, arr } = MJ.Trigo;
    const T = { D: '', E: 'E', F: 'F' };
    const m = (x, u = 'm') => `${fmt(arr(x, 3))} ${u}`;

    /* r : côté connu, c : côté cherché (adj, opp ou hyp) ; f : la formule */
    const SITU = [
      () => { const L = pick([100, 200, 300, 500]), a = pick([20, 25, 30, 35]); return { titre: 'Le télésiège', img: null, texte: `Le câble du télésiège mesure ${L} m et monte avec un angle de ${a}°. À quelle hauteur arrive-t-il ?`, a, conn: ['hyp', L, `câble ${L} m`], cher: ['opp', 'hauteur ?'], f: 'sin' }; },
      () => { const L = pick([20, 40, 50, 100]), a = pick([30, 35, 40, 50]); return { titre: 'Le cerf-volant', img: 'cerfVolant', texte: `Le fil du cerf-volant mesure ${L} m et fait un angle de ${a}° avec le sol. À quelle hauteur vole-t-il ?`, a, conn: ['hyp', L, `fil ${L} m`], cher: ['opp', 'hauteur ?'], f: 'sin' }; },
      () => { const L = pick([4, 5, 6, 10]), a = pick([60, 70, 66, 75]); return { titre: 'L’échelle du chalet', img: 'echelle', texte: `L’échelle mesure ${L} m et fait un angle de ${a}° avec le sol. À quelle distance du mur est son pied ?`, a, conn: ['hyp', L, `échelle ${L} m`], cher: ['adj', 'pied ?'], f: 'cos' }; },
      () => { const L = pick([100, 200, 10, 20]), a = pick([20, 25, 30, 35, 40]); return { titre: 'La piste de luge', img: 'luge', texte: `La piste de luge avance de ${L} m à l’horizontale et descend avec un angle de ${a}°. Quel est son dénivelé ?`, a, conn: ['adj', L, `${L} m`], cher: ['opp', 'dénivelé ?'], f: 'tan' }; },
      () => { const [L, a] = pick([[5, 60], [8, 60], [12, 60], [40, 60], [8, 37], [16, 37], [6, 53], [12, 53]]); return { titre: 'Le câble du téléphérique', img: null, texte: `La gare d’arrivée est à ${L} hm à l’horizontale du départ et le câble monte avec un angle de ${a}°. Quelle est la longueur du câble ?`, a, u: 'hm', conn: ['adj', L, `${L} hm`], cher: ['hyp', 'câble ?'], f: 'cos' }; },
      () => { const [L, a] = pick([[3, 30], [6, 30], [12, 37], [6, 37], [8, 53], [4, 53]]); return { titre: 'Le tremplin', img: null, texte: `Le tremplin monte de ${L} m avec un angle de ${a}°. Quelle est la longueur de la rampe ?`, a, conn: ['opp', L, `${L} m`], cher: ['hyp', 'rampe ?'], f: 'sin' }; }
    ];

    return MJ.Mont.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 questions sans chrono
      scoreId, backHref, classe: 'tr-telesiege', titre: 'Le télésiège', bouton: '🚠 En selle !',
      consigne: 'Choisis la formule, puis calcule la longueur cherchée.', seuils: [5, 7], unite: ['longueur trouvée', 'longueurs trouvées'],
      regles: ['Un angle et une longueur sont connus. Le panneau donne cos, sin et tan de l’angle : prends la bonne valeur et calcule de tête.',
        'Le côté cherché est au numérateur ? On multiplie. Au dénominateur ? On divise. Exemple : sin 30° = h ÷ 200, donc h = 200 × 0,5 = 100 m.'],
      tour(api) {
        const S = pick(SITU)(), u = S.u || 'm', a = S.a;
        const V = { cos: val('cos', a), sin: val('sin', a), tan: val('tan', a) };
        const [rc, L] = S.conn, rx = S.cher[0];
        // valeur juste et pièges
        const calc = (f, r, x) => {   // x = côté cherché avec la formule f ; r = côté connu
          const k = V[f], ROLE = { cos: ['adj', 'hyp'], sin: ['opp', 'hyp'], tan: ['opp', 'adj'] }[f];
          if (ROLE[0] === x && ROLE[1] === r) return L * k;   // cherché au numérateur
          if (ROLE[1] === x && ROLE[0] === r) return L / k;   // cherché au dénominateur
          return null;
        };
        const bon = calc(S.f, rc, rx);
        const faux = [L * V.cos, L * V.sin, L * V.tan, L / V.cos, L / V.sin, L / V.tan].filter(x => Math.abs(x - bon) > 1e-6);
        // figure : l'angle en E, sommet de l'angle droit en D
        const cle = { adj: 'e', opp: 'f', hyp: 'h' };
        const [aa, bb] = [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)];
        const figure = fig({ t: T, sansNoms: true, rot: 0, flip: true, a: aa, b: bb, angle: 'E', angleTxt: `${a}°`,
          cotes: { [cle[rc]]: S.conn[2], [cle[rx]]: S.cher[1] }, couleurs: { [cle[rx]]: '#e63946' }, fs: 18, classe: 'tr-fig-jeu' });
        const panneau = h('div', { class: 'tr-panneau-q' }, h('small', {}, S.titre), h('strong', { html: S.texte }));
        const valeurs = h('div', { class: 'tr-valeurs' }, ['cos', 'sin', 'tan'].map(f => h('span', {}, `${f} ${a}° ${(f === 'cos' && a === 60) || (f === 'sin' && a === 30) || (f === 'tan' && a === 45) ? '=' : '≈'} ${fmt(V[f])}`)));
        const reps = [{ html: m(bon, u), bon: true }, ...faux.map(x => ({ html: m(Math.round(x * 100) / 100, u), bon: false }))];
        const choisies = [reps[0], ...MJ.U.shuffle(reps.slice(1)).filter((r, i, t) => r.html !== reps[0].html && t.findIndex(z => z.html === r.html) === i).slice(0, 3)];
        const why = `${S.f} ${a}° relie ${({ adj: 'le côté adjacent', opp: 'le côté opposé', hyp: 'l’hypoténuse' })[rc]} et ${({ adj: 'le côté adjacent', opp: 'le côté opposé', hyp: 'l’hypoténuse' })[rx]} : ${Math.abs(bon - L * V[S.f]) < 1e-9 ? `${L} × ${fmt(V[S.f])}` : `${L} ÷ ${fmt(V[S.f])}`} = ${m(bon, u)}.`;
        const scene = h('div', { class: 'tr-scene-jeu' }, h('div', { html: figure }), S.img ? h('img', { class: 'tr-objet', src: art.img[S.img], alt: '' }) : null);
        const zone = MJ.Mont.choix(choisies, ok => {
          if (api.fini()) return;
          if (ok) { scene.classList.add('tr-reussi'); api.bon(why); api.plus(1400, () => this.tour(api)); }
          else { api.faux(why); api.plus(3000, () => this.tour(api)); }
        }, 'tr-reps');
        api.stage.innerHTML = '';
        api.stage.append(panneau, scene, valeurs, zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.telesiege = mount;
})(window.MJ);
