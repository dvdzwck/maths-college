/* Mini-jeu « La voile solaire » (5e · parallélogramme, partie V : l'aire).
   On touche d'abord la hauteur parmi trois segments, puis on choisit l'aire (ou la longueur manquante).
   À la fin, le triangle coupé glisse de l'autre côté : la voile devient un rectangle. Série de 8 questions sans chrono, deux essais par question. */
(function (MJ) {
  const { h, pick, shuffle, dec } = MJ.U;
  const W = 640, H = 330, INK = '#1d2350';
  /* base, hauteur, côté oblique (arrondi au dixième), décalage */
  const DIM = [[6, 3, 1.5], [8, 3, 2], [7, 4, 2], [5, 4, 2], [9, 4, 3], [10, 3, 2.5], [8, 5, 2.5], [6, 5, 2], [10, 5, 3], [9, 3, 2]];

  function tirer(sorte) {
    const [b, t, d] = pick(DIM), c = Math.round(Math.hypot(t, d) * 10) / 10, S = b * t, m = x => `${dec(x)} m`, m2 = x => `${dec(x)} m²`;
    const E = { sorte, b, t, d, c, S };
    if (sorte === 'aire') {
      const faux = [[b * c, 'Le côté penché n’est pas la hauteur.'], [2 * (b + c), 'Ça, c’est le périmètre.'], [S / 2, 'Pas de ÷ 2 : ce n’est pas un triangle.'], [b + t, 'On multiplie, on n’ajoute pas.'], [S + b, 'Recompte : base × hauteur.']];
      E.q = 'Quelle est l’aire de la voile ?'; E.bon = m2(S); E.faux = faux.map(([x, i]) => [m2(x), i]); E.why = `Aire = base × hauteur = ${b} × ${t} = ${S} m².`;
    } else {
      E.q = `L’aire de la voile est ${S} m². Combien mesure la hauteur ?`; E.bon = m(t); E.faux = [[m(S - b), 'On divise l’aire par la base.'], [m(c), 'C’est la longueur du côté penché.'], [m(t + 1), `Cherche : ${b} × ? = ${S}.`], [m(t + 2), `Cherche : ${b} × ? = ${S}.`]]; E.why = `Hauteur = aire ÷ base = ${S} ÷ ${b} = ${t} m.`;
    }
    const vus = new Set([E.bon]); E.faux = E.faux.filter(x => !vus.has(x[0]) && vus.add(x[0])).slice(0, 3);
    return E;
  }

  function dessin(E, { etape = 1, rate = null, fini = false } = {}) {
    const k = Math.min((W - 130) / (E.b + E.d), (H - 110) / E.t), x0 = (W - (E.b + E.d) * k) / 2, y0 = H - 58, f = x => x.toFixed(1);
    const A = [x0, y0], B = [x0 + E.b * k, y0], D = [x0 + E.d * k, y0 - E.t * k], C = [D[0] + E.b * k, D[1]], F = [D[0], y0], pts = L => L.map(p => p.map(f).join()).join(' ');
    const seg = (a, b, c, w, plus = '') => `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${plus}/>`;
    const petit = innerWidth < 620, fs = petit ? 37 : 24;   // sur téléphone, la figure est réduite de moitié
    const txt = (p, s, c) => `<text x="${f(p[0])}" y="${f(p[1] + fs / 3)}" text-anchor="middle" font-size="${fs}" fill="${c}" stroke="#fff" stroke-width="7" class="ob-mes">${s}</text>`;
    const col = n => (etape > 1 && n === 'haut' ? '#2b8a3e' : rate === n ? '#e03131' : null);
    const z = (n, a, b, dit, c0, dash) => { const c = col(n); return `<g class="sp-touche${c ? ' sp-pris' : ''}"${etape === 1 ? ` data-p="${n}" role="button" tabindex="0" aria-label="${dit}"` : ''}>${seg(a, b, 'transparent', 34)}${seg(a, b, c || c0, c ? 10 : 6, `class="sp-trait"${dash && !c ? ' stroke-dasharray="4 12"' : ''}`)}</g>`; };
    const h1 = E.sorte === 'aire' ? `${E.t} m` : fini ? `${E.t} m` : '?';
    return `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Une voile en forme de parallélogramme avec trois segments"><rect width="${W}" height="${H}" fill="#e9edff"/>
      <polygon points="${pts([F, B, C, D])}" fill="#a5d8ff"/><g${fini ? ` class="sp-glisse" style="--dx:${f(E.b * k)}px"` : ''}><polygon points="${pts([A, F, D])}" fill="${fini ? '#ffc078' : '#a5d8ff'}"${fini ? ` stroke="${INK}" stroke-width="4" stroke-linejoin="round"` : ''}/></g>
      ${fini ? `<polygon points="${pts([F, [C[0], y0], C, D])}" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>${seg(B, C, INK, 3, 'stroke-dasharray="6 8"')}` : `<polygon points="${pts([A, B, C, D])}" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`}
      ${fini ? '' : z('cote', A, D, 'côté penché', INK) + z('diag', B, D, 'diagonale', '#7048e8', true)}${z('haut', F, D, 'segment vertical', '#d6336c', true)}${MJ.Med.angleDroit(F, B, D, INK, 18)}
      ${txt([(fini ? (F[0] + C[0]) / 2 : (A[0] + B[0]) / 2), y0 + (petit ? 34 : 30)], `base : ${E.b} m`, INK)}${etape > 1 ? txt([F[0] + (h1 === '?' ? 22 : petit ? 48 : 34), (F[1] + D[1]) / 2 + 12], h1, '#2b8a3e') : ''}${fini ? '' : txt([(A[0] + D[0]) / 2 - (petit ? 48 : 34), (A[1] + D[1]) / 2 - 8], `${dec(E.c)} m`, INK)}</svg>`;
  }

  function mount(root, { scoreId, backHref }) {
    const { ecoute } = MJ.Ciel;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'sp-stage', titre: 'La voile solaire', bouton: '✂️ Déplier la voile', titreFin: 'La voile est prête !', unite: ['voile mesurée', 'voiles mesurées'],
      regles: ['Une voile solaire a la forme d’un <strong>parallélogramme</strong>. Pour connaître son aire, touche d’abord sa <strong>hauteur</strong> parmi les trois segments.', 'Ensuite, calcule : <strong>aire = base × hauteur</strong>. À la fin, regarde la voile devenir un rectangle !'],
      tour(api) {
        if (!sac.length) sac = shuffle(['aire', 'aire', 'aire', 'aire', 'aire', 'aire', 'hauteur', 'hauteur']);
        const E = tirer(sac.pop()), zone = h('div', { class: 'sp-zone' }), question = h('div', { class: 'sp-question' }, 'Étape 1 : touche la hauteur de la voile.');
        let etape = 1, essais = 0;
        api.info.innerHTML = 'La hauteur est perpendiculaire à la base.';
        ecoute(zone, k => {
          if (etape !== 1 || api.fini()) return;
          if (k !== 'haut') {
            if (!essais++) api.essai(k === 'cote' ? 'Ce côté est penché : il n’est pas perpendiculaire à la base.' : 'C’est une diagonale : elle n’est pas perpendiculaire à la base.');
            else api.info.innerHTML = 'Cherche le segment qui porte un <strong>angle droit</strong> avec la base.';
            zone.innerHTML = dessin(E, { rate: k }); return;
          }
          etape = 2; MJ.U.sound('pop');
          api.info.innerHTML = '<strong>Oui, c’est la hauteur !</strong> À toi de calculer.';
          zone.innerHTML = dessin(E, { etape });
          question.textContent = `Étape 2 : ${E.q[0].toLowerCase()}${E.q.slice(1)}`;
          const R = MJ.Explo.essais(api, shuffle([{ html: E.bon, bon: true }, ...E.faux.map(([html, indice]) => ({ html, indice }))]), { classe: 'sp-quatre', pourquoi: E.why, fin: () => { zone.innerHTML = dessin(E, { etape: 3, fini: true }); question.textContent = 'La voile a la même aire que ce rectangle.'; } });
          api.stage.append(R.el);
        });
        zone.innerHTML = dessin(E);
        api.stage.replaceChildren(question, zone);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sp-voile'] = mount;
  MJ.GAMES['sp-voile'].tirer = tirer;   // pour les vérifications
})(window.MJ);
