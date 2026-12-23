/* Mini-jeu « Monter le chapiteau » (6e · distance, cercle et triangles, partie III, inégalité triangulaire).
   Deux perches sont données, on choisit la troisième pour que le chapiteau triangulaire tienne debout : la plus grande longueur doit être
   plus petite que la somme des deux autres. Sinon, les perches mises bout à bout montrent pourquoi. Série de 8 sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const W = 560, HT = 300;

  /* a : sol, b : perche donnée, choix : quatre perches dont une seule convient */
  function tirer() {
    const { constructible } = MJ.Cirq;
    for (;;) {
      const a = rand(4, 9), b = rand(2, 8), bon = [], non = [];
      for (let c = 1; c <= a + b + 4; c++) (constructible([a, b, c]) ? bon : non).push(c);
      const oui = bon.filter(c => c >= 2 && c <= 11), faux = non.filter(c => c <= 16);
      if (!oui.length || a === b || faux.length < 3) continue;
      /* toujours le cas « juste égal » (points alignés) parmi les pièges */
      const plat = pick([a + b, Math.abs(a - b)]), F = [plat, ...shuffle(faux.filter(c => c !== plat)).slice(0, 2)];
      return { a, b, bon: pick(oui), F };
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    const { T, N } = MJ.Ciel, { triangle, pourquoiTri, constructible } = MJ.Cirq;
    const perche = (x, y, L, k, c, nom) => `<rect x="${x}" y="${y}" width="${(L * k).toFixed(1)}" height="22" rx="8" fill="${c}" stroke="#1b2145" stroke-width="3"/><text x="${(x + L * k / 2).toFixed(1)}" y="${y + 18}" text-anchor="middle" font-size="19" class="ob-mes" fill="#fff" stroke="#1b2145" stroke-width="4">${nom}</text>`;
    /* les deux plus petites perches bout à bout, au-dessus de la plus grande */
    function barres(L, y0 = 0) {
      const [p, q, g] = [...L].sort((x, y) => x - y), k = (W - 60) / Math.max(g, p + q), fin = 30 + (p + q) * k, lim = 30 + g * k;
      return `${perche(30, y0 + 26, p, k, '#e8590c', `${p} m`)}${perche(30 + p * k, y0 + 26, q, k, '#2b7a3e', `${q} m`)}${perche(30, y0 + 66, g, k, '#1c5fc4', `${g} m`)}<path d="M${fin} ${y0 + 14} V${y0 + 100} M${lim} ${y0 + 14} V${y0 + 100}" stroke="#d6336c" stroke-width="3" stroke-dasharray="6 6"/>`;
    }
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'cq-stage', titre: 'Monter le chapiteau', bouton: '🎪 Monter la toile', titreFin: 'Tous les chapiteaux tiennent debout !', unite: ['chapiteau monté', 'chapiteaux montés'],
      consigne: 'Choisis la troisième perche.',
      regles: ['Un chapiteau est un triangle : il faut <strong>trois perches</strong> qui se rejoignent.', 'Il tient debout si la <strong>plus grande</strong> longueur est <strong>plus petite que la somme des deux autres</strong>.'],
      tour(api) {
        const E = tirer(), zone = h('div', { class: 'cq-chantier' });
        const depart = () => { const k = (W - 60) / Math.max(E.a, E.b, 9); zone.innerHTML = `<svg class="cq-fig" viewBox="0 0 ${W} 130" role="img" aria-label="Deux perches de ${E.a} m et ${E.b} m">${perche(30, 26, E.a, k, '#1c5fc4', `${E.a} m`)}${perche(30, 74, E.b, k, '#2b7a3e', `${E.b} m`)}</svg>`; };
        const montrer = c => {
          const L = [E.a, E.b, c];
          zone.innerHTML = constructible(L)
            ? triangle({ w: W, h: HT, fs: 24, fond: false, classe: 'cq-fig', L, noms: ['A', 'B', 'C'], mes: { AB: `${E.a} m`, AC: `${E.b} m`, BC: `${c} m` }, angle: 0, miroir: false, m: 46, remplir: 'url(#cqToile)', aria: 'Le chapiteau monté, un triangle' }).replace('>', '><defs><pattern id="cqToile" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#fff"/><rect width="22" height="44" fill="#f4a3a8"/></pattern></defs>')
            : `<svg class="cq-fig" viewBox="0 0 ${W} 112" role="img" aria-label="Les deux petites perches bout à bout, comparées à la grande">${barres(L)}</svg>`;
        };
        const choix = shuffle([{ c: E.bon, bon: true }, ...E.F.map(c => ({ c, bon: false }))]);
        const raison = r => pourquoiTri([E.a, E.b, r.c], 'm');
        const X = MJ.Explo.essais(api, choix.map(r => Object.assign(r, { html: `${r.c} m` })), {
          classe: 'cq-perches', indice: raison, rate: i => montrer(choix[i].c),
          pourquoi: pourquoiTri([E.a, E.b, E.bon], 'm').replace('le triangle est constructible', 'le chapiteau tient debout'), fin: () => montrer(E.bon)
        });
        api.stage.replaceChildren(h('div', { class: 'cq-affiche' }, h('img', { class: 'cq-aide', src: art.img.clown, alt: '' }), h('div', { class: 'cq-question', html: `Les perches mesurent <b>${E.a} m</b> et <b>${E.b} m</b>. Laquelle ajouter pour fermer le triangle ?` })), zone, X.el);
        depart();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['cq-chapiteau'] = mount;
  MJ.GAMES['cq-chapiteau'].tirer = tirer;   // pour les vérifications
})(window.MJ);
