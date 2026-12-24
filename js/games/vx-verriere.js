/* Mini-jeu « La verrière à colorier » (4e · Triangles égaux, parties I et II).
   Une verrière est partagée en triangles. L'un d'eux est déjà peint : on peint de la même couleur tous ceux qui lui sont égaux.
   Parallélogramme, rectangle, cerf-volant, hexagone, étoile… Série de 8 verrières sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const W = 640, H = 350, RAD = Math.PI / 180;
  const cotes = P => [[0, 1], [1, 2], [2, 0]].map(([i, j]) => Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1])).sort((a, b) => a - b);
  const ecart = (A, B) => { const p = cotes(A), q = cotes(B); return Math.max(...p.map((x, i) => Math.abs(x - q[i]))) / Math.max(p[2], q[2]); };
  const polaire = (r, a) => [W / 2 + r * Math.cos(a * RAD), H / 2 + r * Math.sin(a * RAD)];

  /* chaque verrière : { pts (points nommés, « _ » : sans lettre), T : triangles à toucher, deco : autres pièces, ticks, q : ce qu'on sait, why } */
  const VERRIERES = {
    parallelogramme: () => ({ pts: { A: [80, 300], B: [420, 300], C: [560, 50], D: [220, 50], O: [320, 175] }, T: ['OAB', 'OBC', 'OCD', 'ODA'], q: '$ABCD$ est un parallélogramme de centre $O$.', why: 'Le centre est le milieu des diagonales, et les angles en $O$ sont opposés par le sommet : un angle entre deux côtés.' }),
    rectangle: () => ({ pts: { A: [90, 40], B: [550, 40], C: [550, 310], D: [90, 310], O: [320, 175] }, T: ['OAB', 'OBC', 'OCD', 'ODA'], q: '$ABCD$ est un rectangle de centre $O$.', why: 'Côtés opposés de même longueur et diagonales qui se coupent en leur milieu : trois côtés. Les deux autres triangles ont d’autres côtés.' }),
    cerfvolant: () => ({ pts: { A: [60, 175], B: [210, 45], C: [585, 175], D: [210, 305], O: [210, 175] }, T: ['OAB', 'OBC', 'OCD', 'ODA'], ticks: [['A', 'B', 1], ['A', 'D', 1], ['C', 'B', 2], ['C', 'D', 2]], q: '$ABCD$ est un cerf-volant. Ses diagonales se coupent en $O$, le milieu de $[BD]$.', why: 'De chaque côté de $(AC)$, les triangles ont leurs trois côtés de même longueur : le côté sur $(AC)$ est commun.' }),
    milieux: () => ({ pts: { A: [320, 34], B: [70, 312], C: [570, 312], I: [195, 173], J: [445, 173], K: [320, 312], _d: [70, 34], _e: [570, 34] }, T: ['AIJ', 'IBK', 'JKC', 'IJK', 'A_dB', 'A_eC'], ticks: [['A', 'I', 1], ['I', 'B', 1], ['A', 'J', 2], ['J', 'C', 2], ['B', 'K', 3], ['K', 'C', 3]], q: '$I$, $J$ et $K$ sont les milieux des côtés du triangle $ABC$.', why: 'Les quatre triangles du milieu ont leurs trois côtés de même longueur. Les deux grands sont égaux entre eux.' }),
    plie: () => ({ pts: { A: [70, 45], M: [230, 45], B: [570, 45], C: [570, 305], N: [230, 305], D: [70, 305] }, T: ['AMD', 'MND', 'MBC', 'MNC'], q: '$ABCD$, $AMND$ et $MBCN$ sont des rectangles.', why: 'La diagonale d’un rectangle le partage en deux triangles égaux : côtés opposés de même longueur et diagonale commune.' }),
    carres: () => ({ pts: { A: [185, 40], B: [455, 40], C: [455, 310], D: [185, 310], E: [275, 40], F: [455, 130], G: [365, 310], H: [185, 220] }, T: ['AEH', 'BFE', 'CGF', 'DHG', 'EFG', 'EGH'], ticks: [['A', 'E', 1], ['B', 'F', 1], ['C', 'G', 1], ['D', 'H', 1]], q: '$ABCD$ est un carré et $AE$ = $BF$ = $CG$ = $DH$.', why: 'Les quatre coins ont un angle droit entre deux côtés de mêmes longueurs. Les deux triangles du milieu sont égaux entre eux : trois côtés.' }),
    grille: () => {
      const xs = [40, 180, 460, 600], ys = [35, 175, 315], pts = {}, T = [];
      xs.forEach((x, i) => ys.forEach((y, j) => { pts[`_${i}${j}`] = [x, y]; }));
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const n = (a, b) => `_${i + a}${j + b}`; T.push(...(Math.random() < .5 ? [[n(0, 0), n(1, 0), n(1, 1)], [n(0, 0), n(0, 1), n(1, 1)]] : [[n(0, 0), n(1, 0), n(0, 1)], [n(1, 0), n(1, 1), n(0, 1)]])); }
      return { pts, T, q: 'Six rectangles, chacun coupé par une diagonale. Les quatre des bords sont des carrés identiques.', why: 'Un angle droit entre deux côtés de mêmes longueurs : tous les demi-carrés sont égaux. Les demi-rectangles du milieu le sont entre eux.' };
    },
    hexagone: () => {
      const pts = { _o: [W / 2, H / 2] }, T = [], s = pick([0, 1]);
      for (let i = 0; i < 6; i++) pts[`_${i}`] = polaire(160, i * 60);
      for (let i = 0; i < 6; i++) { const j = (i + 1) % 6; if (i % 2 === s) T.push(['_o', `_${i}`, `_${j}`]); else { pts[`_m${i}`] = [(pts[`_${i}`][0] + pts[`_${j}`][0]) / 2, (pts[`_${i}`][1] + pts[`_${j}`][1]) / 2]; T.push(['_o', `_${i}`, `_m${i}`], ['_o', `_m${i}`, `_${j}`]); } }
      return { pts, T, q: 'Un hexagone régulier est partagé en six triangles équilatéraux. Trois d’entre eux sont coupés en deux par une hauteur.', why: 'Les triangles équilatéraux ont le même côté : trois côtés. Leurs moitiés ont aussi leurs trois côtés de même longueur.' };
    },
    etoile: () => {
      const n = pick([5, 6]), R = 166, r = n === 5 ? R * .381966 : R / Math.sqrt(3), pts = {}, T = [], deco = [];
      for (let i = 0; i < n; i++) { pts[`_e${i}`] = polaire(R, -90 + i * 360 / n); pts[`_c${i}`] = polaire(r, -90 + (i + .5) * 360 / n); }
      for (let i = 0; i < n; i++) { const j = (i + 1) % n, k = (i + n - 1) % n; T.push([`_e${i}`, `_c${i}`, `_c${k}`], [`_e${i}`, `_e${j}`, `_c${i}`]); deco.push(`_c${i}`); }
      return { pts, T, deco: [deco], q: `Une étoile régulière à ${n} branches, dans un ${n === 5 ? 'pentagone régulier' : 'hexagone régulier'}.`, why: 'Les branches ont toutes les mêmes trois côtés. Les triangles entre les branches sont égaux entre eux.' };
    }
  };

  function tirer(nom) {
    const V = VERRIERES[nom](), noms = t => (Array.isArray(t) ? t : t.match(/_?[A-Za-z]/g));
    V.nom = nom; V.T = V.T.map(noms); V.P = V.T.map(t => t.map(n => V.pts[n])); V.modele = Math.floor(Math.random() * V.T.length);
    V.egaux = V.P.map((p, i) => i).filter(i => i !== V.modele && ecart(V.P[i], V.P[V.modele]) < .015);
    return V;
  }

  function mount(root, { art, scoreId, backHref }) {
    const { T, ecoute } = MJ.Ciel, X = MJ.Verre, INK = X.INK;
    let sac = [], teinte = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'vx-stage', titre: 'La verrière à colorier', bouton: '🎨 Prendre les pinceaux', titreFin: 'Quelle belle verrière !', unite: ['verrière sans faute', 'verrières sans faute'],
      regles: ['Le verre marqué d’une étoile est déjà peint. Touche <strong>tous les triangles égaux</strong> à celui-ci pour les peindre de la même couleur.', 'Lis bien ce qu’on sait de la figure, puis vérifie ta verrière.'],
      tour(api) {
        if (!sac.length) sac = shuffle(Object.keys(VERRIERES));
        const V = tirer(sac.pop()), col = X.VERRES[teinte++ % X.VERRES.length], petit = innerWidth < 620, zone = h('div', { class: 'vx-zone' }), choisis = new Set();
        let rates = 0, fait = false;
        const c = P => [0, 1].map(j => (P[0][j] + P[1][j] + P[2][j]) / 3), d = L => 'M' + L.map(p => p.map(x => x.toFixed(1)).join(' ')).join(' L') + ' Z';
        const dessin = () => {
          const pieces = V.P.map((P, i) => {
            const m = i === V.modele, bon = V.egaux.includes(i), pris = choisis.has(i), [x, y] = c(P), f = m || (fait ? bon : pris) ? col : '#fff';
            const marque = m ? `<path d="${MJ.Ciel.etoile([x, y], petit ? 20 : 17)}" fill="#fff" stroke="${INK}" stroke-width="3"/>` : fait && pris !== bon ? `<text x="${x.toFixed(1)}" y="${(y + 12).toFixed(1)}" text-anchor="middle" font-size="36" fill="${bon ? '#fff' : '#e03131'}" stroke="${bon ? INK : '#fff'}" stroke-width="5" class="ob-mes">${bon ? '!' : '✗'}</text>` : '';
            return `<g class="vx-carreau"${m ? '' : ` data-p="${i}" role="button" tabindex="0" aria-pressed="${pris}" aria-label="Triangle ${i + 1}"`}><path d="${d(P)}" fill="${f}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>${marque}</g>`;
          }).join('');
          const deco = (V.deco || []).map(L => `<path d="${d(L.map(n => V.pts[n]))}" fill="#e9ecef" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`).join('');
          const lettres = X.fig({ w: W, h: H, fs: petit ? 30 : 24, fond: false, pts: V.pts, segs: V.T.flatMap(t => [[t[0], t[1]], [t[1], t[2]], [t[2], t[0]]]).map(p => ({ p, c: 'none' })), ticks: V.ticks || [] }).replace(/^<svg[^>]*>|<\/svg>$/g, '');
          /* sur téléphone, on cadre au plus près */
          const xs = Object.values(V.pts).map(p => p[0]), x0 = petit ? Math.max(0, Math.min(...xs) - 44) : 0, l = petit ? Math.min(W, Math.max(...xs) + 44) - x0 : W;
          zone.innerHTML = `<svg viewBox="${x0.toFixed(0)} 0 ${l.toFixed(0)} ${H}" role="group" aria-label="Une verrière partagée en triangles"><rect width="${W}" height="${H}" fill="#e5dbff"/>${deco}${pieces}<g pointer-events="none">${lettres}</g></svg>`;
        };
        ecoute(zone, p => { if (fait || api.fini()) return; const i = +p; choisis.has(i) ? choisis.delete(i) : choisis.add(i); MJ.U.sound('pop'); dessin(); });
        const valider = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fait || api.fini()) return;
          if (!choisis.size) { api.info.innerHTML = 'Touche au moins un triangle avant de vérifier.'; return; }
          const trop = [...choisis].filter(i => !V.egaux.includes(i)).length, manque = V.egaux.filter(i => !choisis.has(i)).length;
          if ((trop || manque) && !rates++) return api.essai(trop ? `${trop > 1 ? `${trop} triangles peints ne sont pas égaux` : 'Un triangle peint n’est pas égal'} au modèle.` : `Il en manque ${manque}.`);
          fait = true; dessin(); valider.remove();
          trop || manque ? api.faux(T(V.why)) : api.bon(T(V.why));
          api.continuer();
        } }, '🎨 Vérifier la verrière');
        api.info.innerHTML = 'Touche un triangle pour le peindre, touche-le encore pour l’effacer.';
        dessin();
        api.stage.replaceChildren(h('div', { class: 'vx-question vx-avec' }, h('img', { src: art.img.palette, alt: '' }), h('span', { html: `${T(V.q)} Peins tous les triangles <strong>égaux</strong> à celui qui a une étoile.` })), zone, valider);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vx-verriere'] = mount;
  Object.assign(MJ.GAMES['vx-verriere'], { tirer, VERRIERES, ecart });   // pour les vérifications
})(window.MJ);
