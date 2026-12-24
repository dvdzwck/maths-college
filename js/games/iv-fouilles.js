/* Mini-jeu « Le vol de Piton » (4e · Pyramides, cônes et volumes, partie III).
   Piton le toucan vole dans une grande salle du temple, repérée par trois axes. On le pilote jusqu'au point demandé,
   on lit les coordonnées d'un coffre, ou on suit un déplacement. Série de 8 sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const D = [5, 4, 4];
  const point = () => [rand(0, D[0]), rand(0, D[1]), rand(0, D[2])];
  const cle = p => p.join();
  function lire() {   // un point aux coordonnées bien différentes, et des réponses qui mélangent l'ordre
    let p; do p = [rand(1, 5), rand(1, 4), rand(1, 4)]; while (new Set(p).size < 3);
    return { p, rep: shuffle([p, ...shuffle([[p[1], p[0], p[2]], [p[0], p[2], p[1]], [p[2], p[1], p[0]], [p[1], p[2], p[0]]]).slice(0, 3)]) };
  }
  const MOTS = [['avance', 'recule', 'l’abscisse'], ['s’enfonce vers le fond', 'revient vers toi', 'l’ordonnée'], ['monte', 'descend', 'l’altitude']];
  function bouge() {
    let p, d; const i = rand(0, 2);
    do { p = point(); d = pick([-3, -2, -1, 1, 2, 3]); } while (p[i] + d < 0 || p[i] + d > D[i]);
    const add = (j, e) => p.map((x, k) => (k === j ? x + e : x)), q = add(i, d), L = [], vus = new Set([cle(q)]);
    shuffle([add((i + 1) % 3, d), add((i + 2) % 3, d), add(i, -d), add((i + 1) % 3, -d), add((i + 2) % 3, -d), p]).forEach(z => { if (z.every(x => x >= 0) && !vus.has(cle(z)) && L.length < 3) { vus.add(cle(z)); L.push(z); } });
    return { p, q, i, d, rep: shuffle([q, ...L]) };
  }
  function mount(root, { art, scoreId, backHref }) {
    const { c3, Pave, COL } = MJ.Esp;
    let sac = [], ici = [0, 0, 0];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'iv-stage', titre: 'Le vol de Piton', bouton: '🪶 Prendre son envol', titreFin: 'Quel pilote, ce Piton !', unite: ['mission réussie', 'missions réussies'],
      regles: ['La salle est un pavé droit. On part toujours du coin <strong>A</strong> : <span class="iv-x">abscisse</span> (à droite), <span class="iv-y">ordonnée</span> (vers le fond), <span class="iv-z">altitude</span> (en haut).', 'Pilote Piton jusqu’au bon point, ou lis les coordonnées qu’on te demande.'],
      tour(api) {
        if (!sac.length) sac = shuffle(['va', 'va', 'va', 'lit', 'lit', 'lit', 'bouge', 'bouge']);
        const genre = sac.pop(), petit = innerWidth < 620, R = Pave({ L: D[0], P: D[1], H: D[2], u: 62, k: .62, marge: 34 }), zone = h('div', { class: 'iv-salle' });
        const image = (n, p, w) => { const [x, y] = R.X(...p), r = n === 'envol' ? .82 : .95; return `<image href="${art.img[n]}" x="${(x - w / 2).toFixed(1)}" y="${(y - w * r / 2).toFixed(1)}" width="${w}" height="${(w * r).toFixed(1)}"/>`; };
        const pt = p => { const [x, y] = R.X(...p); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="#c42b12" stroke="#fff" stroke-width="2.5"/>`; };
        const A = (() => { const [x, y] = R.X(0, 0, 0); return `<text x="${x - 16}" y="${y + 20}" class="iv-cote" font-size="19" fill="#3a1f1a">A</text>`; })();
        const dessin = (p, o = {}) => { zone.innerHTML = R.svg(R.piece() + R.graduations(petit ? 21 : 16) + A + (o.chemin === false ? '' : R.chemin(...p, 3.4) + R.pas(...p)) + R.ombre(...p) + image(o.im || 'envol', p, 58) + pt(p) + (o.but ? R.chemin(...o.but, 3) + pt(o.but) + image('coffre', o.but, 40) : '')); };
        const chemin = p => `depuis A, ${p[0]} vers la droite, ${p[1]} vers le fond, ${p[2]} vers le haut`;
        const dit = html => h('div', { class: 'iv-question iv-avec' }, h('img', { src: art.img.toucan, alt: '' }), h('span', { html }));
        const reps = (L, bon) => L.map(p => ({ html: c3(p), bon: cle(p) === cle(bon) }));

        if (genre === 'lit') {
          const E = lire(); dessin(E.p, { im: 'coffre' });
          api.info.innerHTML = 'Suis le chemin depuis A : rouge, puis bleu, puis vert.';
          const z = MJ.Explo.essais(api, reps(E.rep, E.p), { classe: 'iv-coord', indice: 'L’ordre : abscisse (rouge), ordonnée (bleu), altitude (vert).', pourquoi: `Le coffre est en ${c3(E.p)} : ${chemin(E.p)}.` });
          return api.stage.replaceChildren(dit('Quelles sont les <strong>coordonnées du coffre</strong> ?'), zone, z.el);
        }
        if (genre === 'bouge') {
          const E = bouge(), n = Math.abs(E.d), t = MOTS[E.i][E.d > 0 ? 0 : 1]; dessin(E.p, { chemin: false });
          api.info.innerHTML = 'Une seule coordonnée change. Laquelle ?';
          const z = MJ.Explo.essais(api, reps(E.rep, E.q), { classe: 'iv-coord', indice: `Quand Piton ${t}, c’est ${MOTS[E.i][2]} qui change.`, pourquoi: `${MOTS[E.i][2][0].toUpperCase() + MOTS[E.i][2].slice(1)} passe de ${E.p[E.i]} à ${E.q[E.i]} : Piton arrive en ${c3(E.q)}.`, fin: () => { ici = E.q; dessin(E.q); } });
          return api.stage.replaceChildren(dit(`Piton est en <strong>${c3(E.p)}</strong>. Il ${t} de <strong>${n}</strong>. Où arrive-t-il ?`), zone, z.el);
        }
        let but, p = ici.slice(), rates = 0, fait = false; do but = point(); while (Math.abs(but[0] - p[0]) + Math.abs(but[1] - p[1]) + Math.abs(but[2] - p[2]) < 4 || but.filter(x => !x).length > 1);
        dessin(p, { chemin: false });
        const fl = (t, i, d, nom) => h('button', { class: `iv-fl iv-fl-${'xyz'[i]}`, type: 'button', 'data-axe': i, 'data-sens': d, 'aria-label': nom, onclick: () => { if (fait || api.fini()) return; const x = p[i] + d; if (x < 0 || x > D[i]) { sound('bad'); api.info.innerHTML = 'Aïe, un mur !'; return; } p[i] = x; sound('pop'); dessin(p, { chemin: false }); } }, t);
        const ok = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fait || api.fini()) return;
          const juste = cle(p) === cle(but);
          if (!juste && !rates++) return api.essai(`Piton est en ${c3(p)}. Il doit aller en ${c3(but)}.`);
          fait = true; ici = but; dessin(juste ? p : p, juste ? {} : { chemin: false, but }); cmd.remove();
          juste ? api.bon(`${c3(but)} : ${chemin(but)}.`) : api.faux(`Le coffre était en ${c3(but)} : ${chemin(but)}.`);
          api.continuer();
        } }, '🔎 Creuser ici');
        const cmd = h('div', { class: 'iv-pilote' }, h('div', { class: 'iv-fleches' }, fl('← gauche', 0, -1, 'Vers la gauche'), fl('droite →', 0, 1, 'Vers la droite'), fl('↙ devant', 1, -1, 'Vers l’avant'), fl('fond ↗', 1, 1, 'Vers le fond'), fl('↓ bas', 2, -1, 'Vers le bas'), fl('haut ↑', 2, 1, 'Vers le haut')), ok);
        api.info.innerHTML = 'Chaque touche déplace Piton d’une unité.';
        api.stage.replaceChildren(dit(`Un trésor est caché en <strong>${c3(but)}</strong>. Conduis Piton jusqu’à ce point !`), zone, cmd);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['iv-fouilles'] = mount;
  Object.assign(MJ.GAMES['iv-fouilles'], { lire, bouge });   // pour les vérifications
})(window.MJ);
