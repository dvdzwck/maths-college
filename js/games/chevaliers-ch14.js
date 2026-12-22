/* Mini-jeux du chapitre 14 de CE1 « Points, segments et angles droits » :
   cv-alignes (points alignés), cv-milieu (milieu d'un segment), cv-equerre (aigu, droit, obtus), cv-tracer (tracer un segment ou une droite). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle, sound } = MJ.U, G = MJ.GAMES;
  const { seg, Geo } = J, { svg, croix, trait, droite, code, milieu, angle, carre, equerre, bout } = Geo;
  const L = 640, H = 330, LETTRES = 'CDEFGHKN'.split('');
  const quadrille = (p = 40) => `<path d="${Array.from({ length: L / p + 1 }, (_, i) => `M${i * p} 0V${H}`).join('')}${Array.from({ length: Math.floor(H / p) + 1 }, (_, i) => `M0 ${i * p + 5}H${L}`).join('')}" stroke="#b9cfe2" stroke-width="1.5"/>`;
  const zone = ([x, y], i, s, r = 34) => `<g class="cv-point" data-i="${i}"><circle class="cv-halo" cx="${x}" cy="${y}" r="${r}"/>${s}</g>`;
  const etat = (racine, i, c) => racine.querySelector(`[data-i="${i}"]`).classList.add(c);

  /* Les boucliers alignés : quel bouclier est sur la droite qui passe par A et B ? */
  G['cv-alignes'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'cv-alignes',
    regles: ['Les chevaliers accrochent leurs boucliers bien droit sur le mur.', 'Touche le bouclier qui est aligné avec les points A et B.'],
    tour(api) {
      const n = api.n, pente = [0, .25, -.3, .45, -.5, .6, -.35][n - 1] + rand(-4, 4) / 100 * (n > 1 ? 1 : 0), y0 = H / 2 - pente * (L / 2 - 20), y = x => y0 + pente * (x - 20) + 0;
      const [xa, xb, xc] = n % 2 ? [70, 270, rand(480, 570)] : [70, 560, rand(260, 380)], A = [xa, y(xa)], B = [xb, y(xb)], C = [xc, y(xc)];
      const e = n < 4 ? 78 : 62, faux = [[xc + rand(-20, 20), C[1] - e], [xc + rand(-20, 20), C[1] + e]].concat([[n % 2 ? 390 : 170, y(n % 2 ? 390 : 170) + pick([-1, 1]) * (e + 8)]]).map(([a, b]) => [a, Math.max(32, Math.min(H - 32, b))]).filter(([a, b]) => Math.abs(b - y(a)) > 44);
      const aide = 'Imagine la droite qui passe par A et par B. La règle peut t’aider.', explique = 'Les trois points sont sur la même droite. Ils sont alignés.';
      J.prevoir(aide, explique);
      api.consigne('Quel bouclier est aligné avec A et B ?');
      const pts = shuffle([{ p: C, ok: true }, ...faux.map(p => ({ p }))]), bouclier = ([a, b]) => `<image href="${J.src('bouclier')}" x="${a - 22}" y="${b - 22}" width="44" height="44"/>`;
      const ang = Math.atan(pente) * 180 / Math.PI;
      const vue = h('div', { class: 'cv-tableau', html: svg(L, H, `<g class="cv-regle" transform="translate(${A[0]} ${A[1]}) rotate(${ang})"><rect x="-50" y="2" width="${n % 2 ? 330 : 640}" height="40" fill="#ffe89a" fill-opacity=".85" stroke="#a87a00" stroke-width="2.5"/></g><g class="cv-trace">${droite(A, B, '#c62f2f', 3)}</g>${croix(A, 'A')}${croix(B, 'B')}${pts.map((x, i) => zone(x.p, i, bouclier(x.p))).join('')}`) });
      let fini = false;
      const regle = h('button', { class: 'btn ghost small', onclick: () => vue.classList.toggle('mesure') }, 'Poser la règle');
      J.toucher(vue, '.cv-point', g => {
        if (fini || g.classList.contains('ko')) return;
        const i = +g.dataset.i, st = api.essai(!!pts[i].ok, { indice: aide, explique });
        if (st === 'encore') { g.classList.add('ko'); return; }
        fini = true; if (st === 'fini') g.classList.add('ko'); etat(vue, pts.findIndex(p => p.ok), 'ok'); vue.classList.add('fini'); regle.disabled = true;
      });
      api.stage.append(vue, h('div', { class: 'jg-choix' }, regle));
    }
  });

  /* Le milieu de la corde : sur le segment, et à la même distance des deux bouts. */
  G['cv-milieu'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'cv-milieu',
    regles: ['Zoé doit attacher un drapeau juste au milieu de la corde.', 'Touche le milieu du segment. Tu peux compter les carreaux.'],
    tour(api) {
      const n = api.n, P = 40, g = (a, b) => [a * P, b * P + 5];
      const [a, b, d] = [[[2, 4], [10, 4]], [[2, 5], [14, 5]], [[8, 1], [8, 7]], [[3, 2], [13, 6]], [[3, 6], [11, 2]], [[2, 1], [14, 7]], [[4, 7], [12, 1]]][n - 1].concat(0), u = rand(0, 1), A = [a[0] + u, a[1]], B = [b[0] + u, b[1]], M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      const t = { x: B[0] - A[0], y: B[1] - A[1] }, pas = ([k, q]) => [A[0] + t.x * k / q, A[1] + t.y * k / q]; // points du segment, sur les nœuds du quadrillage quand c'est possible
      const parts = [8, 6, 6, 2, 4, 6, 2][n - 1], autres = parts > 2 ? shuffle(J.premiers(parts + 1).filter(k => k > 0 && k < parts && k !== parts / 2 && Math.abs(k - parts / 2) < 3)).slice(0, 2).map(k => pas([k, parts])) : [pas([1, 4]), pas([3, 4])].slice(0, 2);
      const hors = n > 2 ? [Math.abs(t.x) > Math.abs(t.y) ? [M[0], M[1] + (M[1] > 3 ? -2 : 2)] : [M[0] + 3, M[1]]] : [];
      const noms = LETTRES.slice(0, 1 + autres.length + hors.length), pts = shuffle([{ p: M, ok: true }, ...autres.map(p => ({ p })), ...hors.map(p => ({ p }))]).map((x, i) => ({ ...x, nom: noms[i], c: g(...x.p) })), bon = pts.find(p => p.ok);
      const aide = 'Le milieu est sur le segment, et il le partage en deux longueurs égales.', explique = `Le milieu est le point ${bon.nom}. Il y a la même longueur de chaque côté.`;
      J.prevoir(aide, explique);
      api.consigne(`Touche le milieu du segment ${seg('A', 'B')}.`);
      const cA = g(...A), cB = g(...B), cote = Math.abs(t.x) >= Math.abs(t.y) ? [0, -16] : [22, 8], dec = t.y && t.x ? [t.x * t.y > 0 ? 16 : -16, -12] : cote;
      const vue = h('div', { class: 'cv-tableau', html: svg(L, H, `${quadrille(P)}${trait(cA, cB, '#7a4a2a', 7)}<g class="cv-trace">${code(cA, cB)}</g>${croix(cA, 'A', dec)}${croix(cB, 'B', dec)}${pts.map((p, i) => zone(p.c, i, croix(p.c, p.nom, dec, '#1969be'), 26)).join('')}<image class="cv-trace" href="${J.src('drapeau')}" x="${bon.c[0] - 5}" y="${bon.c[1] - 58}" width="52" height="58"/>`) });
      let fini = false;
      J.toucher(vue, '.cv-point', e => {
        if (fini || e.classList.contains('ko')) return;
        const st = api.essai(!!pts[+e.dataset.i].ok, { indice: aide, explique });
        if (st === 'encore') { e.classList.add('ko'); return; }
        fini = true; if (st === 'fini') e.classList.add('ko'); etat(vue, pts.indexOf(bon), 'ok'); vue.classList.add('fini');
      });
      api.stage.append(vue);
    }
  });

  /* L'équerre du bâtisseur : poser l'équerre sur l'angle, puis le nommer. */
  G['cv-equerre'] = (root, ctx) => {
    let sacs = [];
    return J.jeu(root, {
      ctx, nb: 9, classe: 'cv-equerre',
      regles: ['Le bâtisseur vérifie les angles du château.', 'Pose l’équerre sur l’angle, puis dis s’il est aigu, droit ou obtus.'],
      tour(api) {
        const n = api.n; if (n === 1) sacs = J.tirer('equerre', 8, () => [1, 2, 3].flatMap(() => shuffle(['aigu', 'droit', 'obtus'])));
        const k = sacs[n - 1], ec = n < 4 ? rand(35, 50) : n < 7 ? rand(20, 32) : rand(12, 18), o = { aigu: 90 - ec, droit: 90, obtus: 90 + ec }[k], dir = n < 4 ? pick([0, 0, 90, 180]) : rand(0, 23) * 15, c = bout([210, H / 2], dir + o / 2 + 180, 62), court = n > 4 && rand(0, 1);
        const aide = 'Regarde les deux bords de l’équerre. Est-ce que l’angle est plus petit ou plus grand ?', explique = { aigu: 'L’angle est plus petit que l’angle droit. Il est aigu.', droit: 'L’angle suit les deux bords de l’équerre. Il est droit.', obtus: 'L’angle est plus grand que l’angle droit. Il est obtus.' }[k];
        J.prevoir(aide, explique);
        api.consigne('Cet angle est-il aigu, droit ou obtus ?');
        const vue = h('div', { class: 'cv-tableau cv-pierre', html: svg(420, H, `<g class="cv-regle">${equerre(c, dir)}</g>${angle(c, dir, o, court ? 90 : 165, court ? 100 : 150)}<g class="cv-trace">${k === 'droit' ? carre(c, dir) : ''}</g>`) });
        const poser = h('button', { class: 'btn ghost small', onclick: () => { vue.classList.toggle('mesure'); sound('pop'); poser.textContent = vue.classList.contains('mesure') ? 'Enlever l’équerre' : 'Poser l’équerre'; } }, 'Poser l’équerre');
        api.stage.append(h('div', { class: 'jg-duo' }, h('div', { class: 'nl-centre' }, vue, poser), J.choix(['aigu', 'droit', 'obtus'].map(x => ({ html: x, ok: x === k })), op => {
          const st = api.essai(op.ok, { indice: aide, explique });
          vue.classList.add('mesure'); poser.textContent = 'Enlever l’équerre';
          if (st !== 'encore') vue.classList.add('fini');
          return st;
        })));
      }
    });
  };

  /* Les plans du château : choisir l'outil, puis toucher deux points. */
  G['cv-tracer'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'cv-tracer',
    regles: ['Aide le bâtisseur à dessiner le plan du château.', 'Choisis « Segment » ou « Droite », puis touche deux points.'],
    tour(api) {
      const n = api.n, noms = ['A', 'B', 'C', 'D', 'E'].slice(0, n < 3 ? 4 : 5), base = shuffle([[90, 70], [300, 50], [550, 80], [120, 260], [350, 200], [540, 270]]).slice(0, noms.length).map(([x, y]) => [x + rand(-20, 20), y + rand(-12, 12)]);
      const type = ['segment', 'droite', 'segment', 'droite', 'droite', 'segment', 'droite'][n - 1], mil = n > 5, [i, j, k] = shuffle(J.premiers(noms.length)), l = noms.map((nom, x) => ({ nom, p: base[x] }));
      if (mil) l.push({ nom: '', p: milieu(base[j], base[k]) });
      const cible = mil ? [i, l.length - 1] : [i, j].sort((a, b) => a - b), [a, b] = cible.map(x => l[x]), fin = mil ? `le milieu du segment ${seg(...[noms[j], noms[k]].sort())}` : '';
      const aides = { outil: type === 'segment' ? 'Un segment s’arrête aux deux points.' : 'Une droite continue des deux côtés, sans fin.', pts: mil ? 'Cherche le code rouge : il montre les longueurs égales.' : 'Regarde bien les lettres des deux points.' };
      const explique = type === 'segment' ? 'Le segment commence à un point et finit à l’autre.' : 'La droite passe par les deux points et continue des deux côtés.';
      J.prevoir(aides.outil, aides.pts, explique);
      api.consigne(type === 'segment' ? (mil ? `Trace le segment qui va de ${a.nom} au ${fin.slice(3)}.` : `Trace le segment ${seg(a.nom, b.nom)}.`) : `Trace la droite qui passe par ${a.nom} et par ${mil ? fin : b.nom}.`);
      let outil = '', choisis = [], fini = false;
      const fond = mil ? trait(base[j], base[k]) + code(base[j], base[k]) : '';
      const etiq = q => { if (!mil || (q !== j && q !== k)) return [0, -16]; const m = l[l.length - 1].p, [x, y] = l[q].p, r = Math.hypot(x - m[0], y - m[1]); return [26 * (x - m[0]) / r, 26 * (y - m[1]) / r + 8]; }; // le nom à l'écart du segment déjà tracé
      const vue = h('div', { class: 'cv-tableau cv-plan', html: svg(L, H, `${fond}<g class="cv-dessin"></g>${l.map((x, q) => zone(x.p, q, croix(x.p, x.nom, etiq(q)), 30)).join('')}`) }), dessin = vue.querySelector('.cv-dessin');
      const maj = () => {
        vue.querySelectorAll('.cv-point').forEach((e, q) => e.classList.toggle('pris', choisis.includes(q)));
        dessin.innerHTML = choisis.length === 2 ? (outil === 'segment' ? trait : droite)(l[choisis[0]].p, l[choisis[1]].p, '#1969be', 5) : '';
        outils.forEach(o => { o.classList.toggle('pris', o.dataset.o === outil); o.setAttribute('aria-pressed', o.dataset.o === outil); });
        ok.disabled = fini || choisis.length < 2;
      };
      const outils = [['segment', 'Segment', [[14, 24], [86, 24]]], ['droite', 'Droite', [[0, 24], [100, 24]]]].map(([o, nom, [p, q]]) => h('button', { type: 'button', class: 'jg-carte cv-outil', 'data-o': o, html: `<svg viewBox="0 0 100 40" width="84">${trait(p, q)}${croix([o === 'segment' ? 14 : 30, 24])}${croix([o === 'segment' ? 86 : 70, 24])}</svg>${nom}`, onclick: () => { if (fini) return; outil = o; sound('pop'); maj(); } }));
      J.toucher(vue, '.cv-point', e => {
        if (fini) return;
        if (!outil) { outils.forEach(o => { o.classList.remove('jg-appel'); void o.offsetWidth; o.classList.add('jg-appel'); }); return; }
        const q = +e.dataset.i;
        choisis = choisis.includes(q) ? choisis.filter(x => x !== q) : [...choisis.slice(-1), q]; if (choisis.length > 2) choisis = [q];
        sound('pop'); maj();
      });
      const ok = h('button', { class: 'btn', onclick: () => {
        if (fini) return;
        const bonsPts = cible.every(x => choisis.includes(x)), juste = bonsPts && outil === type;
        fini = api.essai(juste, { indice: bonsPts ? aides.outil : aides.pts, explique, corrige: () => { outil = type; choisis = cible.slice(); } }) !== 'encore';
        maj(); if (fini) vue.classList.add('fini');
      } }, 'C’est tracé !');
      maj();
      api.stage.append(h('div', { class: 'jg-choix' }, outils), vue, h('div', { class: 'jg-choix' }, ok));
    }
  });
})(window.MJ);
