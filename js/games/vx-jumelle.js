/* Mini-jeu « La pièce jumelle » (4e · Triangles égaux, partie I).
   Un verre modèle et quatre pièces tournées ou retournées : une seule lui est superposable. Les pièges : même forme mais plus petite,
   ou un côté changé. Jeu de réflexes : 60 s, 3 vies. La pièce touchée glisse sur le modèle pour vérifier. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const MODELES = [[4, 6, 7], [4, 5, 8], [5, 7, 10], [5, 8, 9], [3, 6, 7], [5, 9, 10], [4, 7, 9]];
  const ecart = (a, b) => { const p = a.slice().sort((x, y) => x - y), q = b.slice().sort((x, y) => x - y); return Math.max(...p.map((x, i) => Math.abs(x - q[i]))) / Math.max(p[2], q[2]); };
  const valide = c => { const s = c.slice().sort((x, y) => x - y); return s[0] + s[1] > s[2] * 1.12; };

  function tirer() {
    const c = shuffle(pick(MODELES)), faux = [{ c: c.map(x => x * pick([.64, .7])), petit: true }];
    while (faux.length < 3) { const d = c.slice(), i = pick([0, 1, 2]); d[i] *= pick([.62, .7, 1.35, 1.5]); if (valide(d) && ecart(c, d) > .19 && faux.every(f => ecart(f.c, d) > .1) && Math.max(...d) < Math.max(...c) * 1.35) faux.push({ c: d }); }
    return { c, pieces: shuffle([{ c, bon: true }, ...faux]) };
  }

  function mount(root, { scoreId, backHref }) {
    const { ecoute } = MJ.Ciel, X = MJ.Verre, INK = X.INK;
    let teinte = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'vx-stage', titre: 'La pièce jumelle', bouton: '🔍 Chercher la première jumelle', titreTemps: 'La commande part !', unite: ['jumelle trouvée', 'jumelles trouvées'], seuils: [7, 13],
      consigne: 'Même forme et même taille : fais-la glisser, tourner ou se retourner dans ta tête.',
      regles: ['Une pièce du vitrail s’est cassée ! Touche le verre <strong>égal</strong> au modèle.', 'Il peut être tourné ou <strong>retourné</strong>. Attention aux pièces de même forme mais <strong>plus petites</strong> !'],
      tour(api) {
        const E = tirer(), petit = innerWidth < 620, W = petit ? 400 : 700, H = petit ? 500 : 340, col = X.VERRES[teinte++ % X.VERRES.length], zone = h('div', { class: 'vx-zone' });
        const M = petit ? [0, 0, 400, 170] : [0, 0, 250, 340], z = i => (petit ? [(i % 2) * 200, 170 + Math.floor(i / 2) * 165, 200, 165] : [250 + (i % 2) * 225, Math.floor(i / 2) * 170, 225, 170]);
        const L = X.placer([{ P: X.poser({ c: E.c }, pick([0, 0, 15, -15])), z: M }, ...E.pieces.map((p, i) => ({ P: X.poser({ c: p.c }, pick(X.ROTS) + pick([-10, 0, 10]), Math.random() < .5), z: z(i) }))], 22);
        const verre = (P, c) => { const [a, b, d] = P, m = [(a[0] + b[0] + d[0]) / 3, (a[1] + b[1] + d[1]) / 3], t = P.map(p => [m[0] + (p[0] - m[0]) * .55, m[1] + (p[1] - m[1]) * .55]), q = Q => 'M' + Q.map(p => p.map(x => x.toFixed(1)).join(' ')).join(' L') + ' Z'; return `<path class="vx-verre" d="${q(P)}" fill="${c}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="${q(t)}" fill="#fff" opacity=".22" pointer-events="none"/>`; };
        const dessin = (choisi = -1) => `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Un verre modèle et quatre pièces à comparer"><rect width="${W}" height="${H}" fill="#fff8ea"/><rect x="${M[0]}" y="${M[1]}" width="${M[2]}" height="${M[3]}" fill="#e5dbff"/><text x="14" y="${petit ? 30 : 28}" font-size="${petit ? 25 : 22}" fill="${INK}" class="ob-mes">Modèle</text>${verre(L[0], col)}${E.pieces.map((p, i) => { const [x, y, l, k] = z(i), c = choisi < 0 ? '#fff' : p.bon ? '#b2f2bb' : i === choisi ? '#ffc9c9' : '#fff'; return `<g class="vx-piece" data-p="${i}" role="button" tabindex="0" aria-label="Pièce ${i + 1}"><rect x="${x + 5}" y="${y + 5}" width="${l - 10}" height="${k - 10}" rx="14" fill="${c}" stroke="${INK}" stroke-width="2.5"/>${verre(L[i + 1], col)}</g>`; }).join('')}</svg>`;
        let fait = false;
        ecoute(zone, p => {
          if (fait || api.fini()) return;
          fait = true;
          const i = +p, E1 = E.pieces[i], k = E.pieces.findIndex(q => q.bon);
          zone.innerHTML = dessin(i);
          X.superposer(zone.querySelector('svg'), L[E1.bon ? i + 1 : k + 1], L[0]);
          E1.bon ? api.bon('Elle se superpose parfaitement au modèle.') : api.faux(E1.petit ? 'Même forme, mais plus petite : ces triangles ne sont pas superposables.' : 'Un côté n’a pas la bonne longueur : elle ne se superpose pas.');
          api.suivant(E1.bon ? 1500 : 2800);
        });
        zone.innerHTML = dessin();
        api.stage.replaceChildren(zone);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vx-jumelle'] = mount;
  Object.assign(MJ.GAMES['vx-jumelle'], { tirer, ecart });   // pour les vérifications
})(window.MJ);
