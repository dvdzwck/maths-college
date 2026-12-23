/* Mini-jeu « L'avion fantôme » (3e · repérage, partie II : latitude et longitude).
   Six points sur l'écran radar, trois indices : hémisphère, côté de Greenwich, latitude ou longitude. Un seul point convient.
   Série de 8 recherches, sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const LAT = [-60, -45, -30, -15, 15, 30, 45, 60], LON = [-150, -120, -90, -60, -30, 30, 60, 90, 120, 150];
  const NOMS = ['A', 'B', 'C', 'D', 'E', 'F'];

  /* Trois indices vrais pour le point p ; ok(q) : le point q respecte-t-il l'indice ? non : phrase si un point ne le respecte pas */
  function indices(p) {
    const { latTxt, lonTxt } = MJ.Esp, a = Math.abs(p.lat), o = Math.abs(p.lon), nord = p.lat > 0, est = p.lon > 0;
    const hemi = { t: `Il vole dans l’hémisphère ${nord ? 'Nord' : 'Sud'}.`, ok: q => q.lat > 0 === nord, non: `est ${nord ? 'au sud' : 'au nord'} de l’équateur` };
    const cote = { t: `Il est à ${est ? 'l’est' : 'l’ouest'} du méridien de Greenwich.`, ok: q => q.lon > 0 === est, non: `est à ${est ? 'l’ouest' : 'l’est'} de Greenwich` };
    const lat = { t: `Sa latitude est ${latTxt(p.lat)}.`, ok: q => q.lat === p.lat, non: `n’est pas à la latitude ${latTxt(p.lat)}` };
    const lon = { t: `Sa longitude est ${lonTxt(p.lon)}.`, ok: q => q.lon === p.lon, non: `n’est pas à la longitude ${lonTxt(p.lon)}` };
    const loinLat = a >= 45 ? { t: 'Il est à plus de 40° de l’équateur.', ok: q => Math.abs(q.lat) > 40, non: 'est à moins de 40° de l’équateur' } : { t: 'Il est à moins de 40° de l’équateur.', ok: q => Math.abs(q.lat) < 40, non: 'est à plus de 40° de l’équateur' };
    const loinLon = o >= 90 ? { t: 'Sa longitude dépasse 80°.', ok: q => Math.abs(q.lon) > 80, non: 'a une longitude plus petite que 80°' } : { t: 'Sa longitude est plus petite que 80°.', ok: q => Math.abs(q.lon) < 80, non: 'a une longitude plus grande que 80°' };
    return pick([[hemi, cote, loinLat], [hemi, cote, loinLon], [lat, cote, loinLon], [hemi, lon, loinLat]]);
  }
  function tirage() {
    for (;;) {
      const tout = shuffle(LAT.flatMap(lat => LON.map(lon => ({ lat, lon })))), p = tout[0], I = indices(p), pts = [p];
      const loin = q => pts.every(r => Math.abs(r.lat - q.lat) >= 30 || Math.abs(r.lon - q.lon) >= 30);
      /* chaque indice sert : au moins un point ne rate que celui-là */
      for (const i of I) { const q = tout.find(q => loin(q) && I.every(j => j.ok(q) === (j !== i))); if (q) pts.push(q); }
      if (pts.length < 4) continue;
      for (const q of tout) if (pts.length < 6 && loin(q) && !I.every(j => j.ok(q))) pts.push(q);
      if (pts.length === 6) return { p, I, pts: shuffle(pts) };
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'rj-stage', titre: 'L’avion fantôme', bouton: '📡 Allumer le radar', titreFin: 'Tous les avions sont retrouvés !', unite: ['avion retrouvé', 'avions retrouvés'],
      consigne: 'Quel point correspond aux trois indices ?',
      regles: ['Un avion a disparu ! Le radar montre six points, mais un seul respecte les <strong>trois indices</strong>.', 'Élimine les autres avec la latitude (nord, sud) et la longitude (est, ouest).'],
      tour(api) {
        const E = MJ.Esp, { p, I, pts } = tirage(), R = E.Planis({ w: 720, h: 360 }), bon = pts.indexOf(p);
        const point = (q, i, etat) => `<g class="rj-touche" data-i="${i}"${etat === 'non' ? ' opacity=".4"' : ''}><circle cx="${R.X(q.lon)}" cy="${R.Y(q.lat)}" r="30" fill="transparent"/><circle cx="${R.X(q.lon)}" cy="${R.Y(q.lat)}" r="19" fill="${etat === 'oui' ? '#2f9a5a' : '#ffcf4a'}" stroke="#1e3a4c" stroke-width="3"/><text x="${R.X(q.lon)}" y="${R.Y(q.lat) + 9}" text-anchor="middle" font-size="26" class="rj-txt" fill="${etat === 'oui' ? '#fff' : '#1e3a4c'}">${NOMS[i]}</text></g>`;
        const plan = h('div', { class: 'rj-plan gl-radar' }), etats = {};
        const dessiner = fin => {
          plan.innerHTML = R.svg(R.carte({ pas: 15, pasEt: 30, taille: 13 }) + pts.map((q, i) => point(q, i, etats[i])).join('') + (fin ? `<image href="${art.img.biplan}" x="${R.X(p.lon) - 32}" y="${R.Y(p.lat) + (p.lat > 30 ? 20 : -72)}" width="64" height="50"/>` : ''));
          plan.querySelectorAll('[data-i]').forEach(g => g.addEventListener('click', () => Q.repondre(+g.dataset.i)));
        };
        const Q = MJ.Explo.essais(api, pts.map((q, i) => ({ html: NOMS[i], bon: i === bon, indice: `Le point ${NOMS[i]} ${(I.find(j => !j.ok(q)) || I[0]).non}.` })), {
          classe: 'rj-six', pourquoi: `L’avion est au point ${NOMS[bon]}, en ${E.geo(p.lat, p.lon)}.`,
          rate(i) { etats[i] = 'non'; dessiner(); }, fin() { etats[bon] = 'oui'; dessiner(true); }
        });
        api.stage.replaceChildren(
          h('ul', { class: 'rj-indices' }, I.map(i => h('li', {}, i.t))), plan,
          h('p', { class: 'g-donnees', html: E.legendeCarte(15) }), Q.el);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['gl-avion'] = mount;
})(window.MJ);
