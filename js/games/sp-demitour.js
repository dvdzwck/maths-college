/* Mini-jeu « Le demi-tour en orbite » (5e · parallélogramme, partie II : centre de symétrie).
   La station, en forme de parallélogramme, fait un demi-tour autour de son centre : où arrive l'élément allumé ?
   On touche la réponse sur la figure, puis la station tourne vraiment. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const W = 600, H = 380, INK = '#1d2350';

  /* sorte : 'cote', 'sommet', 'demi' (demi-diagonale), 'angle' ou 'balise' (un point posé sur un côté) */
  function tirer(sorte) {
    const Z = MJ.Quad, X = MJ.Para, N = pick(X.NOMS), O = X.centre(N), P = X.pose(pick([6, 7]), pick([3.8, 4.4]), pick([58, 66, 114, 122]), { w: W, h: H, m: 62, rot: pick([0, -8, 8]) });
    const i = pick([0, 1, 2, 3]), j = (i + 2) % 4, S = k => Z.cotes(N)[k];
    const E = { sorte, N, O, P, C: MJ.Ciel.milieu(P[0], P[2]) };
    if (sorte === 'cote') Object.assign(E, { choix: [0, 1, 2, 3].map(k => 'c' + k), donne: 'c' + i, bon: 'c' + j, q: `Où arrive le côté $[${S(i)}]$ ?`, why: `$[${S(i)}]$ arrive sur $[${S(j)}]$ : les <strong>côtés opposés</strong> ont la même longueur.`, indice: 'Après un demi-tour, un côté arrive sur le côté <strong>opposé</strong>.' });
    else if (sorte === 'sommet') Object.assign(E, { choix: [0, 1, 2, 3].map(k => 's' + k), donne: 's' + i, bon: 's' + j, q: `Où arrive le sommet $${N[i]}$ ?`, why: `$${O}$ est le milieu de $[${N[i]}${N[j]}]$ : $${N[i]}$ arrive en $${N[j]}$.`, indice: `$${O}$ doit être le milieu entre le départ et l’arrivée : suis la diagonale.` });
    else if (sorte === 'demi') Object.assign(E, { choix: [0, 1, 2, 3].map(k => 'd' + k), donne: 'd' + i, bon: 'd' + j, q: `Où arrive le segment $[${O}${N[i]}]$ ?`, why: `$[${O}${N[i]}]$ arrive sur $[${O}${N[j]}]$ : donc $${O}${N[i]}$ = $${O}${N[j]}$.`, indice: `$${O}$ ne bouge pas, et $${N[i]}$ arrive sur le sommet opposé.` });
    else if (sorte === 'angle') Object.assign(E, { choix: [0, 1, 2, 3].map(k => 'a' + k), donne: 'a' + i, bon: 'a' + j, q: `Où arrive l’angle ${X.angle(N, i)} ?`, why: `${X.angle(N, i)} arrive sur ${X.angle(N, j)} : les <strong>angles opposés</strong> ont la même mesure.`, indice: 'Après un demi-tour, un angle arrive sur l’angle <strong>opposé</strong>.' });
    else {
      const sur = (k, t) => [0, 1].map(m => P[k][m] + t * (P[(k + 1) % 4][m] - P[k][m])), t = pick([.25, .3]);
      E.pts = shuffle([sur(j, t), sur(j, 1 - t), sur((i + 1) % 4, .5), sur((i + 3) % 4, .5)].map((p, k) => ({ p, ok: k === 0 })));
      E.M = sur(i, t);
      Object.assign(E, { choix: [0, 1, 2, 3].map(k => 'p' + k), donne: 'm', bon: 'p' + E.pts.findIndex(x => x.ok), q: 'Où arrive la balise orange ?', why: `$${O}$ est le milieu entre le départ et l’arrivée de la balise.`, indice: `Trace dans ta tête la droite qui passe par la balise et par $${O}$, puis reporte la même distance.` });
    }
    return E;
  }

  function dessin(art, E, { choisi = null, fini = false } = {}) {
    const { sur, vers } = MJ.Ciel, { P, C, N, O } = E, f = x => x.toFixed(1), xy = p => `${f(p[0])} ${f(p[1])}`;
    const etat = k => (fini && k === E.bon ? '#2b8a3e' : k === choisi ? '#e03131' : k === E.donne ? '#f76707' : null);
    const trait = (a, b, c, w, plus = '') => `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${plus}/>`;
    const secteur = (i, r) => { const a = sur(P[i], vers(P[i], P[(i + 1) % 4]), r), b = sur(P[i], vers(P[i], P[(i + 3) % 4]), r); return `M${xy(P[i])} L${xy(a)} A${r} ${r} 0 0 0 ${xy(b)} Z`; };
    const zone = (k, dit, dedans) => { const actif = E.choix.includes(k) && k !== E.donne && !fini; return `<g class="sp-touche${etat(k) ? ' sp-pris' : ''}"${actif ? ` data-p="${k}" role="button" tabindex="0" aria-label="${dit}"` : ''}>${dedans}</g>`; };
    let s = '';
    if (E.sorte === 'angle') [0, 1, 2, 3].forEach(i => { const c = etat('a' + i); s += zone('a' + i, `angle de sommet ${N[i]}`, `<path d="${secteur(i, 62)}" fill="transparent"/><path class="sp-forme" d="${secteur(i, 46)}" fill="${c || '#a5b4e8'}" fill-opacity="${c ? .85 : .6}" stroke="${c || INK}" stroke-width="3"/>`); });
    [0, 1, 2, 3].forEach(i => { const c = etat('d' + i), t = trait(C, P[i], c || '#6b77a8', c ? 9 : E.sorte === 'demi' ? 5 : 2.6, c || E.sorte === 'demi' ? 'class="sp-trait"' : 'stroke-dasharray="7 7"'); s += E.sorte === 'demi' ? zone('d' + i, `segment ${O}${N[i]}`, trait(C, P[i], 'transparent', 34) + t) : t; });
    [0, 1, 2, 3].forEach(i => { const c = etat('c' + i), t = trait(P[i], P[(i + 1) % 4], c || INK, c ? 11 : 6, 'class="sp-trait"'); s += E.sorte === 'cote' ? zone('c' + i, `côté ${N[i]}${N[(i + 1) % 4]}`, trait(P[i], P[(i + 1) % 4], 'transparent', 38) + t) : t; });
    [0, 1, 2, 3].forEach(i => { const c = etat('s' + i), r = E.sorte === 'sommet' ? 13 : 6, t = `<circle class="sp-rond" cx="${f(P[i][0])}" cy="${f(P[i][1])}" r="${c ? 16 : r}" fill="${c || '#fff'}" stroke="${INK}" stroke-width="4"/>`; s += E.sorte === 'sommet' ? zone('s' + i, `sommet ${N[i]}`, `<circle cx="${f(P[i][0])}" cy="${f(P[i][1])}" r="32" fill="transparent"/>${t}`) : t; });
    if (E.pts) {
      E.pts.forEach((x, k) => { const c = etat('p' + k); s += zone('p' + k, `point ${k + 1}`, `<circle cx="${f(x.p[0])}" cy="${f(x.p[1])}" r="30" fill="transparent"/><circle class="sp-rond" cx="${f(x.p[0])}" cy="${f(x.p[1])}" r="${c ? 16 : 12}" fill="${c || '#fff'}" stroke="${INK}" stroke-width="4"/>`); });
      s += `<circle cx="${f(E.M[0])}" cy="${f(E.M[1])}" r="15" fill="#f76707" stroke="${INK}" stroke-width="4"/>`;
    }
    s += `<circle cx="${f(C[0])}" cy="${f(C[1])}" r="8" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
    const nom = (p, n) => `<text x="${f(p[0])}" y="${f(p[1] + 11)}" text-anchor="middle" font-size="33" fill="${INK}" stroke="#fff" stroke-width="7" class="ob-nom">${n}</text>`;
    const u = vers(P[0], P[1]);
    [...N].forEach((n, i) => { s += nom(sur(P[i], vers(C, P[i]), 36), n); });
    s += nom([C[0] - u[1] * 32 , C[1] + 32], O);
    /* la copie qui fait le demi-tour, avec l'élément allumé */
    let copie = '';
    if (fini) {
      const i = +E.donne[1], el = { c: () => trait(P[i], P[(i + 1) % 4], '#f76707', 9), s: () => `<circle cx="${f(P[i][0])}" cy="${f(P[i][1])}" r="15" fill="#f76707"/>`, d: () => trait(C, P[i], '#f76707', 9), a: () => `<path d="${secteur(i, 46)}" fill="#f76707"/>`, m: () => `<circle cx="${f(E.M[0])}" cy="${f(E.M[1])}" r="14" fill="#f76707"/>` }[E.donne[0]]();
      copie = `<g class="sp-tourne" style="transform-origin:${f(C[0])}px ${f(C[1])}px"><polygon points="${P.map(p => p.map(f).join()).join(' ')}" fill="#ffd8a8" fill-opacity=".45" stroke="#f76707" stroke-width="3" stroke-dasharray="9 7"/>${el}</g>`;
    }
    return `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="La station ${N}, un parallélogramme de centre ${O}"><rect width="${W}" height="${H}" fill="#eef2ff"/><polygon points="${P.map(p => p.map(f).join()).join(' ')}" fill="#d0d9ff"/>${s}${copie}</svg>`;
  }

  function mount(root, { art, scoreId, backHref }) {
    const { T, ecoute } = MJ.Ciel;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'sp-stage', titre: 'Le demi-tour en orbite', bouton: '🛰️ Lancer la rotation', titreFin: 'La station est bien orientée !', unite: ['demi-tour réussi', 'demi-tours réussis'],
      regles: ['La station a la forme d’un <strong>parallélogramme</strong>. Elle va faire un <strong>demi-tour</strong> autour de son centre, et se superposer à elle-même.', 'Un élément est allumé en <strong>orange</strong>. Touche l’endroit où il va arriver.'],
      tour(api) {
        if (!sac.length) sac = shuffle(['cote', 'cote', 'sommet', 'sommet', 'demi', 'angle', 'angle', 'balise']);
        const E = tirer(sac.pop()), zone = h('div', { class: 'sp-zone' });
        let essais = 0, fait = false;
        api.info.innerHTML = 'La station fait un demi-tour autour de son centre.';
        ecoute(zone, k => {
          if (fait || api.fini()) return;
          const ok = k === E.bon;
          if (!ok && !essais++) { api.essai(T(E.indice)); zone.innerHTML = dessin(art, E, { choisi: k }); return; }
          fait = true;
          ok ? api.bon(T(E.why)) : api.faux(T(E.why));
          zone.innerHTML = dessin(art, E, { choisi: ok ? null : k, fini: true });
          api.continuer();
        });
        zone.innerHTML = dessin(art, E);
        api.stage.replaceChildren(h('div', { class: 'sp-question', html: T(E.q) }), zone);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sp-demitour'] = mount;
  MJ.GAMES['sp-demitour'].tirer = tirer;   // pour les vérifications
})(window.MJ);
