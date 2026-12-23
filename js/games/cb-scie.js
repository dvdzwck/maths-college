/* Mini-jeu « La scie du charpentier » (6e · chapitre 16, partie II) : l'aire d'une figure composée.
   Plancher en L : l'élève choisit où scier (deux découpes possibles), les deux rectangles se séparent, puis il calcule les deux aires et le total.
   Plancher percé d'une trappe : on enlève l'aire de la trappe. Série de 6 planchers sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle } = MJ.U;
  const ELLES = [[5, 5, 3, 2], [6, 5, 4, 3], [7, 4, 5, 2], [8, 5, 5, 2], [6, 6, 3, 2], [7, 5, 4, 3], [9, 4, 6, 2], [8, 6, 4, 4]];
  const TRAPPES = [[6, 5, 2, 1], [8, 5, 3, 2], [7, 4, 2, 2], [10, 5, 4, 2], [9, 6, 2, 2], [8, 6, 4, 2]];

  function mount(root, { art, scoreId, backHref }) {
    const { nb } = MJ.Aire, { fig, rect, elle, saisie } = MJ.Cab;
    const A = (x, msgs) => nb(x, msgs, { genre: 'A' }), m = x => `${x} m`;
    let num = 0, sacs = {};
    const tirer = (nom, l) => { if (!(sacs[nom] || []).length) sacs[nom] = shuffle(l); return sacs[nom].pop(); };
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'cb-stage', serie: 6, titre: 'La scie du charpentier', bouton: '🪚 Au travail !', titreFin: 'Tous les planchers sont posés !', unite: ['plancher bien mesuré', 'planchers bien mesurés'],
      regles: ['Pour connaître l’aire d’un plancher en L, <strong>scie-le</strong> en deux rectangles : tu choisis où couper !', 'Calcule l’aire de chaque morceau, puis l’aire totale. S’il y a une <strong>trappe</strong>, il faut l’enlever.'],
      tour(api) {
        const trappe = num % 3 === 2; num++;
        const zone = h('div', { class: 'cb-dessin' }), bas = h('div', { class: 'cb-bas' });
        const scene = t => [h('div', { class: 'cb-ordre', html: t }), h('div', { class: 'cb-ligne' }, h('img', { src: art.img.epine, alt: '', class: 'cb-perso' }), zone), bas];
        if (trappe) {
          const [L, l, a, b] = tirer('t', TRAPPES), T = L * l, t = a * b;
          zone.innerHTML = fig(rect(L, l), { labels: ['', m(l), m(L), ''], trou: { x: (L - a) / 2 - .3, y: (l - b) / 2 + .25, L: a, l: b, lab: [m(a), m(b)] }, w: 290, h: 190, aria: `Plancher de ${L} m sur ${l} m, avec une trappe de ${a} m sur ${b} m` });
          bas.append(saisie(api, { html: 'Plancher entier : {0} m² &nbsp; Trappe : {1} m²<br>Aire à poser : {2} m²', trous: [A(T, { [2 * (L + l)]: 'Ça, c’est un périmètre : pour l’aire, on multiplie.' }), A(t, { [2 * (a + b)]: 'Ça, c’est un périmètre : pour l’aire, on multiplie.' }), A(T - t, { [T + t]: 'La trappe est un trou : on enlève son aire.' })],
            indice: 'Aire d’un rectangle : longueur × largeur.', pourquoi: `${L} × ${l} = ${T} ; ${a} × ${b} = ${t} ; ${T} − ${t} = ${T - t} m².` }));
          api.stage.dataset.rep = [T, t, T - t].join('|');
          api.stage.replaceChildren(...scene('Un passage pour l’échelle : on ne met pas de planches sur la <strong>trappe</strong>.<br>Quelle est l’aire du plancher ?'));
          return;
        }
        const [L, H, a, b] = tirer('l', ELLES), pts = elle(L, H, a, b), labels = [m(L - a), '', '', m(H - b), m(L), m(H)];
        const COUPES = {
          h: { t: 'Couper à l’horizontale', p: [[[0, b], [L, b], [L, H], [0, H]], [[0, 0], [L - a, 0], [L - a, b], [0, b]]], d: [[L, H - b], [L - a, b]], aide: `La hauteur du morceau 2 n’est pas écrite : ${H} − ${H - b} = ${b} m.` },
          v: { t: 'Couper à la verticale', p: [[[0, 0], [L - a, 0], [L - a, H], [0, H]], [[L - a, b], [L, b], [L, H], [L - a, H]]], d: [[L - a, H], [a, H - b]], aide: `La longueur du morceau 2 n’est pas écrite : ${L} − ${L - a} = ${a} m.` }
        };
        const base = { labels, w: 290, h: 200, aria: `Plancher en L : ${L} m en bas, ${H} m à gauche, ${L - a} m en haut, ${H - b} m à droite` };
        zone.innerHTML = fig(pts, { ...base, traits: [[0, b, L - a, b, 'h'], [L - a, b, L - a, H, 'v']] });
        zone.classList.add('cb-a-couper');
        zone.addEventListener('click', e => { const g = e.target.closest && e.target.closest('[data-coupe]'); if (g) couper(g.dataset.coupe); });
        const boutons = h('div', { class: 'fo-choix' }, Object.entries(COUPES).map(([k, c]) => h('button', { type: 'button', class: 'fo-rep cb-coupe', onclick: () => couper(k) }, c.t)));
        bas.append(boutons);
        let fait = false;
        function couper(k) {
          if (fait || api.fini()) return;
          fait = true; MJ.U.sound('pop'); zone.classList.remove('cb-a-couper');
          const c = COUPES[k], [[x1, y1], [x2, y2]] = c.d, A1 = x1 * y1, A2 = x2 * y2;
          zone.innerHTML = fig(pts, { ...base, pieces: [{ pts: c.p[0], c: '#8ec5e8', n: 1 }, { pts: c.p[1], c: '#f7c948', n: 2 }] });
          api.info.innerHTML = 'Deux rectangles ! Calcule leurs aires.';
          bas.replaceChildren(saisie(api, { html: 'Morceau 1 : {0} m² &nbsp; Morceau 2 : {1} m²<br>Aire totale : {2} m²',
            trous: [A(A1, { [2 * (x1 + y1)]: 'Ça, c’est un périmètre : pour l’aire, on multiplie.' }), A(A2, { [2 * (x2 + y2)]: 'Ça, c’est un périmètre : pour l’aire, on multiplie.', [k === 'h' ? (L - a) * H : L * (H - b)]: c.aide }), A(A1 + A2, { [L * H]: 'Ça, c’est l’aire du grand rectangle entier.' })],
            indice: c.aide, pourquoi: `${x1} × ${y1} = ${A1} ; ${x2} × ${y2} = ${A2} ; ${A1} + ${A2} = ${A1 + A2} m².` }));
          api.stage.dataset.rep = [A1, A2, A1 + A2].join('|');
        }
        delete api.stage.dataset.rep;
        api.stage.replaceChildren(...scene('Où veux-tu <strong>scier</strong> ce plancher ? Touche un trait rouge.<br><small>Tous les angles sont droits.</small>'));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['cb-scie'] = mount;
})(window.MJ);
