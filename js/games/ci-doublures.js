/* Mini-jeu « Le casting des doublures » (3e · homothéties, partie III). Jeu de réflexion : 8 castings sans chrono.
   La vedette est un triangle ; sa doublure doit avoir la même forme : c'est le triangle semblable.
   Avec les longueurs (rapports égaux) ou avec les angles (penser au troisième angle).
   Pièges : on a ajouté le même nombre à chaque côté, un seul côté est faux, un angle ne correspond pas. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { triangle, fmt, BLEU, ROUGE } = MJ.Hom;
    const TR = [[3, 4, 5], [2, 3, 4], [4, 5, 6], [2, 4, 5], [4, 6, 8], [4, 6, 7], [6, 8, 10]];
    const valide = ([a, b, c]) => a + b > c && a + c > b && b + c > a;

    function longueurs() {
      const t = pick(TR), k = pick([2, 3, 1.5, .5, 2.5, 10]);
      const u = t.map(x => x * k), plus = k < 1 ? -1 : Math.max(2, Math.round(t[0] * k - t[0])), v = t.map(x => x + plus);
      const w = pick([2, 3]), x = t.map(z => z * w); x[pick([0, 1])] += pick([1, 2]);
      const y = [t[0] * w, t[1] * w, t[2] * w + 1], sem = z => Math.abs(z[0] / t[0] - z[1] / t[1]) < 1e-9 && Math.abs(z[1] / t[1] - z[2] / t[2]) < 1e-9;
      const tri = z => [...z].sort((p, q) => p - q);
      const faux = [v, x, y].filter(z => valide(z) && z.every(q => q > 0) && !sem(tri(z)));
      const taille = z => Math.max(74, Math.min(128, 96 * Math.sqrt(z[2] / t[2])));
      const dessin = (z, col) => { const o = shuffle([0, 1, 2]).map(q => z[q]); return triangle({ c: o, lab: o.map(fmt), taille: taille(z), col }); };
      return { vedette: dessin(t, BLEU), bon: dessin(u, ROUGE), faux: faux.slice(0, 2).map(z => dessin(z, ROUGE)), note: 'Longueurs en cm. Compare les côtés du plus petit au plus grand.',
        why: `${fmt(u[0])} ÷ ${t[0]} = ${fmt(u[1])} ÷ ${t[1]} = ${fmt(u[2])} ÷ ${t[2]} = ${fmt(k)} : les longueurs sont proportionnelles.` };
    }
    function angles() {
      const A = pick([[50, 60, 70], [40, 60, 80], [30, 70, 80], [35, 65, 80], [30, 50, 100], [90, 25, 65], [45, 60, 75], [90, 35, 55]]);
      const dessin = (B, col, taille) => { const o = shuffle(B), s = o.map(x => Math.sin(x * Math.PI / 180)); return triangle({ c: [s[2], s[0], s[1]], ang: [o[0] + '°', o[1] + '°', null], taille, col }); };
      /* deux angles donnés, dont le troisième caché ne correspond pas à la vedette */
      const faux = [10, -10].map(d => { const i = pick([0, 1, 2]), j = (i + 1) % 3, B = A.slice(); B[i] += d; B[j] -= d; return B; }).filter(B => [...B].sort().join() !== [...A].sort().join() && Math.min(...B) > 14);
      if (faux.length < 2) return angles();
      return { vedette: dessin(A, BLEU, 104), bon: dessin(A, ROUGE, pick([84, 128])), faux: faux.map(B => dessin(B, ROUGE, pick([90, 122]))), note: 'Deux angles sont donnés : calcule le troisième (la somme vaut 180°).',
        why: `Les angles de la vedette sont ${A.join('°, ')}° : la doublure a les mêmes, deux à deux.` };
    }
    const suite = shuffle(['l', 'l', 'l', 'l', 'a', 'a', 'a', 'a']);
    let i = 0;
    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ci-stage ci-casting', titre: 'Le casting des doublures', bouton: '⭐ Ouvrir le casting',
      consigne: 'Quelle doublure a exactement la même forme que la vedette ?', unite: ['doublure engagée', 'doublures engagées'], titreFin: 'Casting terminé !',
      regles: ['La vedette du film est un triangle. Sa doublure doit avoir <strong>la même forme</strong>, mais pas forcément la même taille : c’est un triangle <strong>semblable</strong>.',
        'Vérifie que les <strong>longueurs sont proportionnelles</strong> ou que les <strong>angles sont égaux deux à deux</strong>. Attention, les triangles ont tourné !'],
      tour(api) {
        const E = suite[i++ % suite.length] === 'l' ? longueurs() : angles(), tour = () => this.tour(api);
        const haut = h('div', { class: 'ci-vedette' }, h('img', { src: art.img.camera, alt: '', class: 'ci-deco' }), h('figure', { html: E.vedette + '<figcaption>⭐ La vedette</figcaption>' }));
        const zone = MJ.Foire.choix([{ html: E.bon, bon: true }, ...E.faux.map(f => ({ html: f, bon: false }))], ok => {
          if (api.fini()) return;
          if (ok) { api.bon(E.why); api.plus(2000, tour); } else { api.faux(E.why); api.plus(4400, tour); }
        }, 'ci-cartes');
        api.stage.innerHTML = '';
        api.stage.append(haut, h('p', { class: 'ci-suite' }, E.note), zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.cidoublures = mount;
})(window.MJ);
