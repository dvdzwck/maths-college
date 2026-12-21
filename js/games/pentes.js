/* Mini-jeu « Les pentes de la station » (3e · trigonométrie, partie IV : calculer un angle).
   Une piste, une route ou un câble : deux longueurs sont connues. Calcule le cosinus, le sinus ou la tangente de l'angle,
   puis retrouve l'angle dans le tableau de la station (comme avec la touche cos⁻¹, sin⁻¹ ou tan⁻¹).
   Pièges : l'angle complémentaire et la mauvaise colonne. Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { fig, fmt, val, arc, NOMF } = MJ.Trigo;
    const T = { D: '', E: 'E', F: 'F' };
    /* rapports dont la valeur au centième est exacte dans le tableau : [fonction, numérateur, dénominateur] */
    const RAP = [['sin', 1, 2], ['sin', 3, 5], ['sin', 4, 5], ['sin', 9, 10], ['cos', 1, 2], ['cos', 3, 5], ['cos', 4, 5], ['cos', 9, 10],
      ['tan', 1, 1], ['tan', 3, 4], ['tan', 3, 5], ['tan', 2, 5], ['tan', 7, 10], ['tan', 9, 10]];
    const CTX = {
      sin: k => ({ titre: 'La piste de ski', texte: (n, d) => `La piste descend de ${n} m sur une longueur de ${d} m. Quel angle fait-elle avec l’horizontale ?`, cotes: (n, d) => ({ f: `${n} m`, h: `${d} m` }) }),
      cos: k => ({ titre: 'Le câble du télésiège', texte: (n, d) => `Le câble mesure ${d} m et s’éloigne de ${n} m à l’horizontale. Quel angle fait-il avec l’horizontale ?`, cotes: (n, d) => ({ e: `${n} m`, h: `${d} m` }) }),
      tan: k => ({ titre: 'La route du col', texte: (n, d) => `La route monte de ${n} m pour ${d} m parcourus à l’horizontale. Quel angle fait-elle avec l’horizontale ?`, cotes: (n, d) => ({ f: `${n} m`, e: `${d} m` }) })
    };

    return MJ.Mont.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 questions sans chrono
      scoreId, backHref, classe: 'tr-pentes', titre: 'Les pentes de la station', bouton: '🛷 À la descente !',
      consigne: 'Calcule le rapport, puis lis l’angle dans le tableau de la station.', seuils: [5, 7], unite: ['pente mesurée', 'pentes mesurées'],
      regles: ['Deux longueurs du triangle sont connues. Choisis cos, sin ou tan, calcule le quotient de tête, puis cherche-le dans <strong>la bonne colonne</strong> du tableau : tu as l’angle !',
        'C’est ce que fait la touche cos⁻¹, sin⁻¹ ou tan⁻¹ de la calculatrice. Attention aux pièges : la mauvaise colonne donne un autre angle.'],
      tour(api) {
        const [f, n0, d0] = pick(RAP), k = pick(d0 === 10 ? [10, 20, 50] : [10, 20, 40, 100]);
        const n = n0 * k, d = d0 * k;
        const r = n0 / d0, a = Math.round(arc(f, r));
        const autres = ['cos', 'sin', 'tan'].filter(g => g !== f && r <= (g === 'tan' ? 99 : 1)).map(g => Math.round(arc(g, r)));
        const pieges = [...new Set([...autres, 90 - a].filter(x => x !== a && x > 0 && x < 90))];
        const lignes = [...new Set([a, ...pieges, ...shuffle([15, 20, 25, 40, 50, 70]).slice(0, 2)])].filter(x => x > 0 && x < 90).sort((x, y) => x - y);
        const C = CTX[f]();
        const [aa, bb] = [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)];
        const figure = fig({ t: T, sansNoms: true, rot: 0, flip: true, a: aa, b: bb, angle: 'E', angleTxt: '?', cotes: C.cotes(n, d), fs: 18, classe: 'tr-fig-jeu' });
        const table = h('table', { class: 'tr-table' },
          h('thead', {}, h('tr', {}, h('th', {}, 'angle'), h('th', {}, 'cos'), h('th', {}, 'sin'), h('th', {}, 'tan'))),
          h('tbody', {}, lignes.map(x => h('tr', {}, h('th', {}, `${x}°`), ['cos', 'sin', 'tan'].map(g => h('td', {}, fmt(val(g, x))))))));
        const panneau = h('div', { class: 'tr-panneau-q' }, h('small', {}, C.titre), h('strong', { html: C.texte(n, d) }));
        const reps = [{ html: `${a}°`, bon: true }, ...pieges.map(x => ({ html: `${x}°`, bon: false })), ...lignes.filter(x => x !== a && !pieges.includes(x)).map(x => ({ html: `${x}°`, bon: false }))].slice(0, 4);
        const why = `${f} = ${MJ.Trigo.FORM[f][0]} / ${MJ.Trigo.FORM[f][1]} = ${n} ÷ ${d} = ${fmt(r)}. Dans la colonne « ${f} », ${fmt(r)} correspond à ${a}°.`;
        const zone = MJ.Mont.choix(reps, ok => {
          if (api.fini()) return;
          if (ok) { api.bon(why); api.plus(1500, () => this.tour(api)); }
          else { api.faux(why); api.plus(3200, () => this.tour(api)); }
        }, 'tr-reps');
        api.stage.innerHTML = '';
        api.stage.append(panneau, h('div', { class: 'tr-scene-jeu' }, h('div', { html: figure }), table, h('img', { class: 'tr-objet', src: pick([art.img.luge, art.img.marmotte]), alt: '' })), zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.pentes = mount;
})(window.MJ);
