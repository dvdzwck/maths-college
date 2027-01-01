/* Le Fantôme de l’opéra Bellombre · 5e, période 3 (chapitres 9 à 12). Il faut monter un gala : quatre tableaux, dans l’ordre que l’on veut, chacun avec trois préparatifs,
   puis le jouer en direct (spectacle.js). Chaque représentation fait apparaître un fragment de la partition perdue de Séraphine, le fantôme.
   Angles = ch. 9 (La Reine de la nuit), fractions = ch. 10 (Carmen), proportionnalité = ch. 11 (Le Lac des cygnes), divisibilité = ch. 12 (la montagne, les loges).
   Chaque énigme : tirage(R) donne ses nombres, rendu(ctx) la dessine, solution(d) sert à l’aide et à la fiche du professeur. */
(function (MJ) {
  const U = MJ.U, { h, frac } = U, E = MJ.Escape, { champ, bouton, svg } = E, FAIT = E.fait, TAB = E.TABLEAUX, LES4 = Object.keys(TAB);
  /* Tous les sons sont faits pour ce jeu (outil sons-opera.py) */
  E.bruits(Object.fromEntries(['porte', 'rideau', 'troiscoups', 'bravo', 'ovation', 'couac', 'fantome', 'loge', 'projecteurs', 'echelle', 'etoiles', 'rythme', 'mur', 'eventail', 'maquette', 'brume', 'lampes', 'trolls', 'trappe', 'cristaux', 'fragment', 'orgue', 'descente', 'alerte', 'touche1', 'touche2', 'touche3', 'touche4', 'touche5'].map(n => [n, `opera/${n}.mp3`])));
  const FAM = { flute: ['celesta', 'harpe'], carmen: ['guitare', 'bois'], cygnes: ['harpe', 'bois'], montagne: ['cors', 'pizzicati'], salle: ['pizzicati', 'bois'], coulisses: ['pizzicati', 'celesta'], lac: ['harpe', 'cors'] };
  E.familles({ pizzicati: 'opera/f-pizzicati.mp3', celesta: 'opera/f-celesta.mp3', bois: 'opera/f-bois.mp3', guitare: 'opera/f-guitare.mp3', cors: 'opera/f-cors.mp3', harpe: 'opera/f-harpe.mp3' }, () => FAM[E.etat() ? E.etat().lieu : 'salle'] || ['pizzicati', 'harpe']);
  E.fonds(E.FONDS = { salle: ['opera/salle.mp3', 24, 1], coulisses: ['opera/coulisses.mp3', 25.7143, 1], lac: ['opera/lac.mp3', 34.2857, 1], tension: ['opera/tension.mp3', 15.4839, .85], 'rep-flute': ['opera/rep-flute.mp3', 22.8571, .9], 'rep-carmen': ['opera/rep-carmen.mp3', 27.6923, .9], 'rep-cygnes': ['opera/rep-cygnes.mp3', 24, .9], 'rep-montagne': ['opera/rep-montagne.mp3', 27.6923, .9], 'show-flute': ['opera/show-flute.mp3', 21.4925, .85], 'show-carmen': ['opera/show-carmen.mp3', 42.8571, .85], 'show-cygnes': ['opera/show-cygnes.mp3', 43.6364, .85], 'show-montagne': ['opera/show-montagne.mp3', 36.9468, .85], 'show-final': ['opera/show-final.mp3', 51.4286, .9] });
  const MORCEAUX = E.MORCEAUX = { piano: 'opera/piano.mp3', trompette: 'opera/trompette.mp3', violoncelle: 'express/violoncelle.mp3', harpe: 'paradoxe/prelude.mp3' };
  const div = (html, cl = '') => h('div', { class: cl, html }), s_ = n => n > 1 ? 's' : '', fr = E.fr, melodie = [3, 5, 4, 2, 3, 1, 2, 1];
  const tx = (a, b, t, s = 26, c = '#fff', an = 'middle') => `<text x="${a}" y="${b}" text-anchor="${an}" font-size="${s}" fill="${c}">${t}</text>`;
  const seg = (a, b, c = '#9fccff', w = 5, plus = '') => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${plus}/>`;
  const nb = (label, o = {}) => champ({ label, large: 2, ...o });
  const verifier = (cs, vs) => { if (cs.some(c => !c.v.trim())) { E.dire('Il reste une case vide.'); return null; } const r = cs.map((c, i) => E.egal(c.v, vs[i])); cs.forEach((c, i) => c.marque(r[i])); return r; };
  const valider = (zone, cs, vs, texte, oui, non) => { const v = () => { const r = verifier(cs, vs); if (r) r.every(Boolean) ? oui() : non(r); }, b = bouton(texte, v); zone.append(b); E.entree(zone, v); return b; };
  const tuile = (t, f, cl = '', plus = {}) => h('button', { class: 'tuile ' + cl, type: 'button', html: t, onclick: f, ...plus });
  const fracChamp = (c, d) => h('span', { class: 'frac' }, h('span', {}, c.el), h('span', {}, String(d)));
  const H = html => h('span', { html });

  /* ---------- Angles : point sur un cercle (degrés, sens habituel) et secteur ---------- */
  const pol = (O, a, r) => [+(O[0] + r * Math.cos(a * Math.PI / 180)).toFixed(1), +(O[1] - r * Math.sin(a * Math.PI / 180)).toFixed(1)];
  const secteur = (O, a, b, r, cl, plus = '') => `<path d="M${O}L${pol(O, a, r)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 0 ${pol(O, b, r)}Z" class="secteur ${cl}" ${plus}/>`;
  const mi = (O, a, b, r, t, c, s = 26) => { const p = pol(O, (a + b) / 2, r); return tx(p[0], p[1] + 9, t, s, c); };
  const RELATIONS = ['complémentaires', 'supplémentaires', 'opposés par le sommet'];
  const figProj = (t, a) => { const O = t === 'comp' ? [60, 190] : [150, t === 'supp' ? 170 : 112], g = (x, y) => seg(pol(O, x, y), O, '#fff3c9', 6);
    if (t === 'comp') return svg('0 0 300 220', secteur(O, 0, a, 88, 'or') + secteur(O, a, 90, 74, 'bleu') + g(0, 220) + g(90, 172) + g(a, 212) + seg([60, 168], [82, 168], '#fff', 3) + seg([82, 168], [82, 190], '#fff', 3) + mi(O, 0, a, 118, a + '°', '#ffd35c') + mi(O, a, 90, 106, '?', '#9fccff', 32), `Un angle droit partagé en deux angles : ${a} degrés et un angle inconnu`);
    if (t === 'supp') return svg('0 0 300 220', secteur(O, 0, a, 62, 'or') + secteur(O, a, 180, 52, 'bleu') + g(0, 138) + g(180, 138) + g(a, 150) + mi(O, 0, a, 94, a + '°', '#ffd35c') + mi(O, a, 180, 84, '?', '#9fccff', 32), `Un angle plat partagé en deux angles : ${a} degrés et un angle inconnu`);
    const r = 14; return svg('0 0 300 220', secteur(O, r, r + a, 62, 'or') + secteur(O, r + 180, r + 180 + a, 62, 'bleu') + [r, r + a, r + 180, r + 180 + a].map(x => g(x, 138)).join('') + mi(O, r, r + a, 92, a + '°', '#ffd35c') + mi(O, r + 180, r + 180 + a, 92, '?', '#9fccff', 32), `Deux droites qui se coupent : un angle de ${a} degrés et l’angle opposé`); };
  const valRel = { comp: a => 90 - a, supp: a => 180 - a, opp: a => a }, nomRel = { comp: RELATIONS[0], supp: RELATIONS[1], opp: RELATIONS[2] };
  /* Deux droites et une sécante : sommet 0 (en haut) ou 1 ; secteurs 0 à 3 à partir de la droite, dans le sens habituel */
  const bornes = (t, k) => [[0, t], [t, 180], [180, 180 + t], [180 + t, 360]][k], S2 = t => [[320 + 74 / Math.tan(t * Math.PI / 180), 106], [320 - 74 / Math.tan(t * Math.PI / 180), 254]];

  const MURS = [[1, 4, 1, 3], [2, 5, 1, 3], [1, 4, 2, 5], [1, 5, 2, 3], [1, 4, 2, 3]];
  const EVA = [['1/2', '1/12', '+', 7], ['2/3', '1/12', '+', 9], ['1/6', '5/12', '+', 7], ['1/3', '5/12', '+', 9], ['3/4', '1/12', '+', 10]], EVB = [['1/2', '1/3', '+', 10], ['1/4', '1/6', '+', 5], ['3/4', '1/6', '−', 7], ['2/3', '1/4', '−', 5], ['1/3', '1/4', '+', 7], ['5/6', '1/4', '−', 7]], EVC = [5, 7, 1, 3];
  const fx = s => { const [a, b] = s.split('/'); return frac(a, b); }, dz = s => { const [a, b] = s.split('/'); return a * 12 / b; };
  const MES = [[[['3/8', 3], ['2/8', 2]], [['1/8', 1], ['4/8', 4]], [['5/8', 5], ['1/8', 1]], [['4/8', 4], ['3/8', 3]]], [[['1/2', 4], ['1/8', 1]], [['1/2', 4], ['3/8', 3]], [['1/4', 2], ['5/8', 5]], [['1/4', 2], ['1/8', 1]]], [[['1/4', 2], ['1/2', 4]], [['3/4', 6], ['1/8', 1]], [['1/4', 2], ['3/8', 3]]]];
  const NOTES = [['1/8', 1], ['1/4', 2], ['3/8', 3], ['1/2', 4], ['5/8', 5]];
  const premier = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const facteurs = n => { const L = []; for (let p = 2; n > 1; p++) while (n % p === 0) { L.push(p); n /= p; } return L; };
  const paires = n => { const L = []; for (let i = 1; i * i <= n; i++) if (n % i === 0) L.push([i, n / i]); return L; };
  const REGLES = [['un multiple de 5', n => n % 5 === 0, n => n % 5 && (n % 10 === 1 || n % 10 === 2 || n % 10 === 7 || Math.floor(n / 10) % 10 === 5)], ['un multiple de 3', n => n % 3 === 0, n => n % 3 && (n % 10 === 3 || n % 10 === 6)], ['un multiple de 9', n => n % 9 === 0, n => n % 9 && (n % 3 === 0 || n % 10 === 9)], ['un multiple de 2 et de 3', n => n % 6 === 0, n => n % 6 && (n % 2 === 0 || n % 3 === 0)]];
  const pourquoi = (n, i) => { const s = String(n).split('').map(Number), som = s.join(' + ') + ' = ' + s.reduce((a, b) => a + b, 0), u = n % 10; return i === 0 ? `Le chiffre des unités est ${u}.` : i === 3 ? (n % 2 ? `${n} est impair : il n’est pas multiple de 2.` : `${som} : ce n’est pas un multiple de 3.`) : `${som} : ce n’est pas un multiple de ${i === 1 ? 3 : 9}.`; };
  const REG = d => [`Deux angles sont <b>supplémentaires</b>. L’un mesure ${d.a}°. L’autre, en degrés ?`, `${frac(1, d.f[0])} + ${frac(1, d.f[1])} = ${frac('?', d.f[0] * d.f[1])}`, `${d.p} % de ${d.n}`, `Le plus petit <b>nombre premier</b> plus grand que ${d.m}`];
  const suivant = m => { let n = m + 1; while (!premier(n)) n++; return n; }, REP = d => [180 - d.a, d.f[0] + d.f[1], d.p * d.n / 100, suivant(d.m)];

  const ENIGMES = [
    /* ================= La salle ================= */
    {
      id: 'loge', ch: 12, titre: 'La loge du fantôme', partie: 'Nombres premiers et multiples',
      tirage: R => { const [n, m] = R.un([[13, 7], [17, 9], [19, 10], [23, 8]]); return { n, m }; },
      consigne: 'Un billet est tombé du lustre : « Le numéro de ma loge est un nombre premier. Allume toutes les loges qui conviennent. » Elles vont de 10 à 24.',
      rendu({ d, zone, etat, garder, ok, non, bien }) {
        etat.on = etat.on || []; const N = Array.from({ length: 15 }, (_, i) => i + 10), P = N.filter(premier), g = h('div', { class: 'grille-loges' }), bas = h('div', { class: 'zone' });
        const b = N.map(n => tuile(n, () => { if (etat.ok) { if (!premier(n)) return; U.sound('pop'); etat.c = n; } else { U.sound('pop'); etat.on = etat.on.includes(n) ? etat.on.filter(x => x !== n) : [...etat.on, n]; } garder(); peindre(); })); g.append(...b);
        const peindre = () => b.forEach((e, i) => { e.classList.remove('faux'); e.classList.toggle('eteinte', !!etat.ok && !premier(N[i])); e.setAttribute('aria-pressed', String(etat.ok ? etat.c === N[i] : etat.on.includes(N[i]))); });
        const suite = () => { peindre(); bas.replaceChildren(h('p', { class: 'consigne', html: `Au dos du billet : « Si tu ajoutes 1 au numéro de ma loge, tu obtiens un <b>multiple de ${d.m}</b>. » Laquelle est-ce ?` }), bouton('Ouvrir cette loge', () => { if (!etat.c) return E.dire('Choisis une loge allumée.'); if (etat.c === d.n) return ok(`Loge ${d.n} ! ${d.n} + 1 = ${d.n + 1}, et ${d.n + 1} est un multiple de ${d.m}.`); non(`${etat.c} + 1 = ${etat.c + 1}. Ce n’est pas un multiple de ${d.m}.`); })); E.typo(bas); };
        bas.append(bouton('Vérifier les loges', () => { const faux = etat.on.filter(n => !premier(n)), manque = P.filter(n => !etat.on.includes(n)); if (!etat.on.length) return E.dire('Allume d’abord des loges.'); if (faux.length) { b[faux[0] - 10].classList.add('faux'); const k = facteurs(faux[0])[0]; return non(`${faux[0]} n’est pas premier : ${faux[0]} = ${k} × ${faux[0] / k}.`); } if (manque.length) return non(`C’est juste, mais il en manque ${manque.length}.`); etat.ok = true; garder(); bien('Ce sont les cinq nombres premiers entre 10 et 24.'); suite(); }));
        zone.append(g, bas); peindre(); if (etat.ok) suite();
      },
      rappel: '<p>Un <b>nombre premier</b> a exactement deux diviseurs : 1 et lui-même.</p><p>7 est premier. 15 ne l’est pas, car 15 = 3 × 5.</p><p>Un <b>multiple</b> de 4 est dans la table de 4 : 4, 8, 12…</p>',
      pouce: d => `<p>Élimine les nombres pairs, puis ceux des tables de 3 et de 5. Il doit rester cinq loges. Ensuite, cherche celle qui vient juste avant un multiple de ${d.m}.</p>`,
      solution: d => `<p>Nombres premiers : 11, 13, 17, 19 et 23. ${d.n} + 1 = ${d.n + 1}, multiple de ${d.m} : c’est la loge <b>${d.n}</b>.</p>`,
      victoire: 'Il est là ! Et il a déréglé tous nos décors. Viens en coulisses, le gala commence bientôt !', apres: 'La loge du fantôme est vide, maintenant. Il se promène dans tout l’opéra.'
    },
    /* ================= La Reine de la nuit : angles ================= */
    {
      id: 'projecteurs', ch: 9, titre: 'Les projecteurs', partie: 'Angles complémentaires, supplémentaires, opposés',
      tirage: R => R.melange([{ t: 'comp', a: R.ent(4, 14) * 5 }, { t: 'supp', a: R.ent(8, 14) * 5 }, { t: 'opp', a: R.ent(7, 15) * 5 }].map(x => x.t === 'comp' && x.a === 45 ? { t: 'comp', a: 40 } : x)),
      consigne: 'Le fantôme a déréglé les projecteurs. Pour chaque réglage, dis comment sont les deux angles colorés, puis calcule l’angle bleu.',
      rendu({ d, zone, etat, garder, ok, non }) {
        etat.r = etat.r || [null, null, null]; const c = d.map((_, i) => nb(`Angle bleu, réglage ${i + 1}`, { unite: '°' })), T = [];
        zone.append(h('div', { class: 'cartes' }, d.map((q, i) => { const b = RELATIONS.map((r, j) => tuile(r, () => { etat.r[i] = j; U.sound('pop'); garder(); b.forEach((e, k) => { e.classList.remove('faux'); e.setAttribute('aria-pressed', String(k === j)); }); }, '', { 'aria-pressed': String(etat.r[i] === j) })); T.push(b); return h('div', { class: 'carte' }, div(figProj(q.t, q.a), 'figure'), ...b, h('div', { class: 'ligne' }, 'Angle bleu :', c[i].el)); })));
        const v = () => { if (etat.r.some(x => x == null)) return E.dire('Choisis une relation pour chaque réglage.'); const r = verifier(c, d.map(q => valRel[q.t](q.a))); if (!r) return; const R = d.map((q, i) => RELATIONS[etat.r[i]] === nomRel[q.t]); R.forEach((x, i) => T[i][etat.r[i]].classList.toggle('faux', !x)); if (R.every(Boolean) && r.every(Boolean)) return ok('Clac, clac, clac ! Les faisceaux se croisent pile au bon endroit.'); const i = R.indexOf(false), j = r.indexOf(false); non(i >= 0 ? 'Regarde la figure entière : angle droit, angle plat, ou deux droites qui se croisent ?' : { comp: 'Ensemble, les deux angles font 90°.', supp: 'Ensemble, les deux angles font 180°.', opp: 'Deux angles opposés par le sommet ont la même mesure.' }[d[j].t]); };
        zone.append(bouton('Allumer', v)); E.entree(zone, v);
      },
      rappel: '<p><b>Complémentaires</b> : la somme fait 90° (un angle droit).<br><b>Supplémentaires</b> : la somme fait 180° (un angle plat).<br><b>Opposés par le sommet</b> : formés par deux droites qui se coupent, ils ont la même mesure.</p>',
      pouce: d => `<p>${d.map((q, i) => `Réglage ${i + 1} : ${{ comp: 'un angle droit, donc 90 − ' + q.a, supp: 'un angle plat, donc 180 − ' + q.a, opp: 'deux droites qui se coupent, donc deux angles égaux' }[q.t]}.`).join('<br>')}</p>`,
      solution: d => `<p>${d.map((q, i) => `Réglage ${i + 1} : ${nomRel[q.t]}, <b>${valRel[q.t](q.a)}°</b>`).join('<br>')}</p>`,
      apres: 'Les projecteurs se croisent parfaitement.'
    },
    {
      id: 'echelle', ch: 9, titre: 'Les deux perches', partie: 'Angles alternes-internes et correspondants',
      tirage: R => { const t = R.un([52, 55, 58, 62, 65, 68]), k = R.un([2, 3]); return { t, k, v: k === 2 ? t : 180 - t }; },
      consigne: d => `Les deux perches sont parallèles. L’angle rouge mesure ${d.v}°. Touche l’angle demandé sur la figure.`,
      rendu({ d, zone, etat, garder, ok, non, bien }) {
        etat.e = etat.e || 0; const O = S2(d.t), fig = div('', 'figure'), q = h('p', { class: 'consigne' }), bas = h('div', { class: 'zone' });
        /* étapes : [nom, sommet, secteur, couleur] */
        const ET = [['alterne-interne', 1, (d.k + 2) % 4, 'bleu'], ['correspondant', 1, d.k, 'vert'], ['opposé par le sommet', 0, (d.k + 2) % 4, 'or']], ask = [1, (d.k + 1) % 4];
        const peindre = () => { const fait = (s, k) => { if (s === 0 && k === d.k) return 'rouge'; const i = ET.findIndex((e, j) => j < etat.e && e[1] === s && e[2] === k); return i >= 0 ? ET[i][3] : etat.e === 3 && s === ask[0] && k === ask[1] ? 'ask' : ''; };
          fig.innerHTML = svg('0 0 640 360', [0, 1].map(s => [0, 1, 2, 3].map(k => { const c = fait(s, k), [a, b] = bornes(d.t, k); return secteur(O[s], a, b, 66, c, c ? '' : `role="button" tabindex="0" data-a="${s}${k}" aria-label="Angle ${'abcd'[k]}, perche du ${s ? 'bas' : 'haut'}"`); }).join('')).join('').replace(/class="secteur /g, 'class="secteur ') + [0, 1].map(s => seg([40, O[s][1]], [600, O[s][1]], '#e9b958', 9)).join('') + seg(pol(O[0], d.t, 110), pol(O[1], d.t + 180, 110), '#fff3c9', 7) + tx(70, 90, 'perche 1', 22, '#ffe7a8') + tx(70, 290, 'perche 2', 22, '#ffe7a8') + mi(O[0], ...bornes(d.t, d.k), 92, d.v + '°', '#ff9a86', 27) + (etat.e === 3 ? mi(O[1], ...bornes(d.t, ask[1]), 90, '?', '#d9bcff', 34) : ''), 'Deux perches parallèles coupées par un câble');
          if (etat.e < 3) q.innerHTML = `Touche l’angle <b>${ET[etat.e][0]}</b> à l’angle rouge. (${etat.e + 1} sur 3)`; };
        const toucher = e => { const g = e.target.closest('[data-a]'); if (!g || etat.e > 2) return; const [s, k] = g.dataset.a.split('').map(Number), t = ET[etat.e]; if (s === t[1] && k === t[2]) { etat.e++; garder(); bien(`Oui, c’est l’angle ${t[0]}.`); peindre(); if (etat.e === 3) fin(); } else non([`Alterne-interne : entre les deux perches, de l’autre côté du câble, sur l’autre perche.`, 'Correspondant : à la même place, mais sur l’autre perche.', 'Opposé par le sommet : juste en face, autour du même point.'][etat.e]); };
        fig.addEventListener('click', toucher); fig.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toucher(e); } });
        const fin = () => { q.innerHTML = 'Dernier réglage : combien mesure l’angle violet ?'; const c = nb('Angle violet', { unite: '°', large: 3 }); bas.append(h('div', { class: 'ligne' }, 'Angle violet =', c.el)); valider(bas, [c], [180 - d.v], 'Tendre le câble', () => ok('Le câble est tendu. Les nuages montent !'), () => non('L’angle violet et son voisin forment un angle plat : 180°.')); E.typo(bas); };
        zone.append(q, fig, bas); peindre(); if (etat.e === 3) fin();
      },
      rappel: '<p>Deux droites sont coupées par une sécante.</p><p><b>Alternes-internes</b> : entre les deux droites, de part et d’autre de la sécante, sommets différents.<br><b>Correspondants</b> : du même côté de la sécante, « à la même place » sur chaque droite.</p><p>Si les droites sont <b>parallèles</b>, ces angles sont <b>égaux</b>.</p>',
      pouce: d => `<p>Les trois angles à toucher mesurent tous ${d.v}°. Les deux premiers sont sur la perche du bas.</p>`,
      solution: d => { const c = d.k === 2; return `<p>Alterne-interne : perche du bas, au-dessus, à ${c ? 'droite' : 'gauche'} du câble. Correspondant : perche du bas, en dessous, à ${c ? 'gauche' : 'droite'}. Opposé : perche du haut, au-dessus, à ${c ? 'droite' : 'gauche'}. Angle violet : 180 − ${d.v} = <b>${180 - d.v}°</b>.</p>`; },
      apres: 'Les nuages flottent au-dessus de la scène.'
    },
    {
      id: 'etoiles', ch: 9, titre: 'La toile étoilée', partie: 'Démontrer que des droites sont parallèles',
      tirage: R => { const t = R.un([60, 65, 70, 75]); return { t, v: R.melange([t, t + R.un([-10, -5]), t + R.un([5, 10])]) }; },
      consigne: d => `La toile pend à quatre perches, coupées par le même câble. L’angle de la perche du haut mesure ${d.t}°. Compare les angles correspondants : quelles perches sont parallèles à celle du haut ?`,
      rendu({ d, zone, etat, garder, ok, non, bien }) {
        etat.v = etat.v || d.v.slice(); etat.r = etat.r || {}; const fig = div('', 'figure'), L = h('div', { class: 'rangs' }), P = ['parallèle', 'pas parallèle'], x0 = y => 330 + (200 - y) / Math.tan(d.t * Math.PI / 180), Y = [52, 152, 252, 352];
        const peindre = () => { fig.innerHTML = svg('0 0 640 410', [d.t, ...etat.v].map((v, i) => { const O = [x0(Y[i]), Y[i]], k = d.t - v, juste = v === d.t; return secteur(O, k, d.t, 46, i ? (etat.ok ? (juste ? 'vert' : 'ask') : 'bleu') : 'rouge') + seg(pol(O, k, 590 - O[0]), pol(O, k + 180, O[0] - 90), !i ? '#e9b958' : etat.ok && juste ? '#7fdc9b' : '#d8a98a', 8) + tx(46, Y[i] + 9, i ? String(i) : 'haut', 24, '#ffe7a8') + tx(O[0] + 84, O[1] - 20, v + '°', 27, '#fff'); }).join('') + seg([x0(8), 8], [x0(402), 402], '#fff3c9', 6), 'Quatre perches coupées par un câble'); };
        const lignes = () => L.replaceChildren(...etat.v.map((v, i) => etat.ok ? h('div', { class: 'rang' + (v === d.t ? ' fini' : '') }, h('span', {}, `Perche ${i + 1} : ${v}°`), v === d.t ? h('span', {}, 'parallèle') : h('div', { class: 'ligne' }, ...[-5, 5].map(s => tuile(s < 0 ? '−5°' : '+5°', () => { etat.v[i] += s; U.sound('pop'); garder(); peindre(); lignes(); if (etat.v.every(w => w === d.t)) ok('Toutes les perches sont parallèles. La toile se redresse !'); })))) : h('div', { class: 'rang' }, `Perche ${i + 1}`, h('div', { class: 'ligne' }, ...P.map((p, j) => tuile(p, () => { etat.r[i] = j; U.sound('pop'); garder(); lignes(); }, '', { 'aria-pressed': String(etat.r[i] === j) }))))));
        const bt = bouton('Vérifier', () => { if ([0, 1, 2].some(i => etat.r[i] == null)) return E.dire('Il reste une perche sans réponse.'); const f = [0, 1, 2].filter(i => (d.v[i] === d.t) !== (etat.r[i] === 0)); if (f.length) { f.forEach(i => { delete etat.r[i]; }); garder(); lignes(); return non('Compare avec l’angle rouge. Angles correspondants égaux : parallèles. Différents : pas parallèles.'); } etat.ok = true; garder(); bt.remove(); bien('Exact ! Redresse maintenant les deux autres.'); peindre(); lignes(); });
        zone.append(h('div', { class: 'deux large' }, fig, h('div', { class: 'zone' }, L, etat.ok ? null : bt))); peindre(); lignes();
      },
      rappel: '<p>Si deux droites coupées par une sécante forment deux angles <b>correspondants égaux</b> (ou deux angles alternes-internes égaux), alors ces droites sont <b>parallèles</b>.</p><p>Si ces angles sont différents, elles ne sont pas parallèles. Ne te fie pas à ton œil : compare les mesures.</p>',
      pouce: d => `<p>Une seule perche a un angle de ${d.t}°, comme celle du haut. Les autres doivent être tournées jusqu’à ${d.t}°.</p>`,
      solution: d => `<p>${d.v.map((v, i) => `Perche ${i + 1} : ${v}°, ${v === d.t ? '<b>parallèle</b>' : `<b>pas parallèle</b>, à régler sur ${d.t}°`}`).join('<br>')}</p>`,
      apres: 'La toile étoilée est bien droite.'
    },
    /* ================= Carmen : fractions ================= */
    {
      id: 'rythme', ch: 10, titre: 'Les castagnettes', partie: 'Additionner des fractions, compléter à 1',
      tirage: R => MES.map(L => R.un(L)),
      consigne: 'Le fantôme a volé une note dans chaque mesure. Une mesure complète vaut 1. Choisis la note qui la remplit exactement.',
      rendu({ d, zone, etat, garder, ok, non, bien }) {
        etat.n = etat.n || 0; const M = h('div', { class: 'mesures' }), calc = h('div', { class: 'calc' }), N = h('div', { class: 'ligne' });
        const bloc = ([t, w], cl = '') => h('span', { class: 'n ' + cl, style: `width:${w * 12.5}%`, html: fx(t) });
        const peindre = (essai) => { M.replaceChildren(...d.map((m, i) => { const r = 8 - m[0][1] - m[1][1], n = i < etat.n ? NOTES[r - 1] : i === etat.n ? essai : null; return h('div', { class: 'mesure' + (i === etat.n ? ' active' : '') + (n && n[1] > r ? ' trop' : '') }, h('span', {}, String(i + 1)), h('div', { class: 'barre' }, bloc(m[0]), bloc(m[1]), n ? bloc(n, 'pose') : null, !n || n[1] < r ? h('span', { class: 'vide' }, '?') : null)); })); const m = d[etat.n]; calc.replaceChildren(...(m ? [H(`${fx(m[0][0])} + ${fx(m[1][0])} + ? = 1`)] : [])); };
        N.append(...NOTES.map(n => tuile(fx(n[0]), () => { const m = d[etat.n]; if (!m) return; const s = m[0][1] + m[1][1] + n[1]; U.sound('pop'); if (s === 8) { etat.n++; garder(); peindre(); if (etat.n === 3) { N.remove(); return ok('Olé ! Le rythme est parfait.'); } bien(`Oui : ${m[0][1] + m[1][1]} huitièmes + ${n[1]} huitième${s_(n[1])} = 8 huitièmes.`); } else { peindre(n); non(s > 8 ? 'La mesure déborde ! Compte en huitièmes.' : 'Il reste un trou dans la mesure. Compte en huitièmes.'); } })));
        zone.append(M, calc, h('p', { class: 'etapes' }, 'Les notes de la boîte :'), N); peindre();
      },
      rappel: `<p>Même dénominateur : on additionne les numérateurs et on garde le dénominateur. ${frac(3, 8)} + ${frac(2, 8)} = ${frac(5, 8)}.</p><p>Dénominateurs différents : on transforme d’abord. ${frac(1, 2)} = ${frac(4, 8)} et ${frac(1, 4)} = ${frac(2, 8)}.</p><p>Le tout vaut 1 = ${frac(8, 8)}.</p>`,
      pouce: d => `<p>Écris tout en huitièmes. Mesure 1 : ${d[0][0][1]} + ${d[0][1][1]} = ${d[0][0][1] + d[0][1][1]} huitièmes. Combien en manque-t-il pour faire 8 ?</p>`,
      solution: d => `<p>${d.map((m, i) => { const r = 8 - m[0][1] - m[1][1]; return `Mesure ${i + 1} : ${fx(m[0][0])} + ${fx(m[1][0])} = ${frac(8 - r, 8)}, il manque <b>${fx(NOTES[r - 1][0])}</b>`; }).join('<br>')}</p>`,
      apres: 'Ta-ca-ta, ta ! Les castagnettes claquent en rythme.'
    },
    {
      id: 'mur', ch: 10, titre: 'Le mur de Séville', partie: 'Fractions de dénominateurs différents',
      tirage: R => { const [a, p, b, q] = R.un(MURS); return { a, p, b, q, n: p * q, o: a * q, r: b * p }; },
      consigne: d => H(`Peins ${frac(d.a, d.p)} du mur en ocre et ${frac(d.b, d.q)} en rouge. Le reste sera blanc. Touche les carreaux, ou glisse le pinceau.`),
      rendu({ d, zone, etat, garder, ok, non, bien }) {
        etat.m = etat.m || Array(d.n).fill(''); etat.b = etat.b || 'o'; const M = h('div', { class: 'mur', style: `grid-template-columns:repeat(${d.p},minmax(0,1fr))` }), compte = h('p', { class: 'etapes' }), bas = h('div', { class: 'zone' });
        const B = etat.m.map((_, i) => h('button', { type: 'button', 'data-i': i, 'aria-label': `Carreau ${i + 1}` })); M.append(...B); let mode = null;
        const peindre = () => { B.forEach((b, i) => { b.className = etat.m[i]; }); const n = c => etat.m.filter(x => x === c).length; compte.textContent = `Le mur a ${d.n} carreaux. Ocre : ${n('o')}. Rouge : ${n('r')}.`; };
        const poser = i => { if (etat.ok || i == null) return; if (mode == null) mode = etat.m[i] === etat.b ? '' : etat.b; if (etat.m[i] === mode) return; etat.m[i] = mode; U.sound('pop'); garder(); peindre(); };
        const sous = e => { const t = document.elementFromPoint(e.clientX, e.clientY); return t && t.dataset && t.dataset.i != null && M.contains(t) ? +t.dataset.i : null; };
        M.addEventListener('pointerdown', e => { mode = null; poser(sous(e)); }); M.addEventListener('pointermove', e => { if (e.buttons) poser(sous(e)); }); M.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mode = null; poser(+e.target.dataset.i); } });
        const pots = [['o', 'Ocre', '#e8a33d'], ['r', 'Rouge', '#c9532f'], ['', 'Gomme', '#f3ead6']].map(([k, n, c]) => tuile(`<i style="background:${c}"></i>${n}`, () => { etat.b = k; U.sound('pop'); garder(); pots.forEach((p, j) => p.setAttribute('aria-pressed', String(['o', 'r', ''][j] === k))); }, '', { 'aria-pressed': String(etat.b === k) })), P = h('div', { class: 'ligne pinceaux' }, pots);
        const suite = () => { P.remove(); go.remove(); const c = ['ocre', 'rouge', 'total', 'blanc'].map(n => nb('Numérateur : ' + n)); bas.append(h('div', { class: 'calc' }, h('span', {}, H(frac(d.a, d.p)), ' = ', fracChamp(c[0], d.n)), h('span', {}, H(frac(d.b, d.q)), ' = ', fracChamp(c[1], d.n))), h('div', { class: 'calc' }, h('span', {}, H(`${frac(d.a, d.p)} + ${frac(d.b, d.q)}`), ' = ', fracChamp(c[2], d.n)), h('span', {}, 'Part blanche : ', fracChamp(c[3], d.n)))); valider(bas, c, [d.o, d.r, d.o + d.r, d.n - d.o - d.r], 'Sécher la peinture', () => ok('Quel mur ! On se croirait à Séville.'), () => non('Compte les carreaux de chaque couleur sur le mur : ce sont les numérateurs.')); bas.scrollIntoView({ block: 'nearest' }); };
        const go = bouton('Vérifier la peinture', () => { const o = etat.m.filter(x => x === 'o').length, r = etat.m.filter(x => x === 'r').length; if (o === d.o && r === d.r) { etat.ok = true; garder(); bien('Le mur est bien peint. Écris les calculs.'); suite(); } else if (!o && !r) E.dire('Le mur est encore tout blanc.'); else non(o !== d.o ? `Ocre : partage les ${d.n} carreaux en ${d.p} parts égales${d.a > 1 ? `, puis prends-en ${d.a}` : ''}. Une part, c’est une colonne.` : `Rouge : partage les ${d.n} carreaux en ${d.q} parts égales${d.b > 1 ? `, puis prends-en ${d.b}` : ''}.`); });
        zone.append(P, M, compte, go, bas); peindre(); if (etat.ok) suite();
      },
      rappel: `<p>Pour additionner des fractions de dénominateurs différents, on cherche un <b>dénominateur commun</b>, c’est-à-dire un multiple des deux dénominateurs.</p><p>${frac(1, 2)} + ${frac(1, 3)} = ${frac(3, 6)} + ${frac(2, 6)} = ${frac(5, 6)}.</p><p>Part restante : 1 − ${frac(5, 6)} = ${frac(1, 6)}.</p>`,
      pouce: d => `<p>${frac(1, d.p)} du mur, c’est une colonne : ${d.q} carreaux. ${frac(1, d.q)} du mur, c’est ${d.n} ÷ ${d.q} = ${d.p} carreaux.</p>`,
      solution: d => `<p>Ocre : <b>${d.o}</b> carreaux, rouge : <b>${d.r}</b> carreaux. ${frac(d.o, d.n)} + ${frac(d.r, d.n)} = <b>${frac(d.o + d.r, d.n)}</b>. Blanc : <b>${frac(d.n - d.o - d.r, d.n)}</b>.</p>`,
      apres: 'Le mur de Séville est superbe.'
    },
    {
      id: 'eventail', ch: 10, titre: 'Les éventails', partie: 'Additionner et soustraire des fractions',
      tirage: R => [R.un(EVA), R.un(EVB), ['1', R.un(EVC) + '/12', '−', 0]].map((q, i) => i === 2 ? ['1', q[1], '−', 12 - parseInt(q[1])] : q),
      consigne: H(`Chaque éventail a 12 lames : une lame, c’est ${frac(1, 12)}. Ouvre le bon nombre de lames pour montrer le résultat.`),
      rendu({ d, zone, etat, garder, ok, non }) {
        etat.o = etat.o || [0, 0, 0]; const C = d.map((q, i) => { const fig = div('', 'figure'), n = h('div', { class: 'code' }), carte = h('div', { class: 'carte' }, h('div', { class: 'code', html: `${q[0] === '1' ? '1' : fx(q[0])} ${q[2]} ${fx(q[1])}` }), fig, h('div', { class: 'pas' }, ...[-1, 1].map(s => tuile(s < 0 ? '−' : '+', () => { regler(Math.max(0, Math.min(12, etat.o[i] + s))); }, '', { 'aria-label': s < 0 ? 'Fermer une lame' : 'Ouvrir une lame' })).flatMap((b, j) => j ? [n, b] : [b])));
          const regler = v => { etat.o[i] = v; U.sound('pop'); garder(); peindre(); }, peindre = () => { n.innerHTML = frac(etat.o[i], 12); carte.classList.remove('fausse'); const O = [150, 158]; fig.innerHTML = svg('0 0 300 180', Array.from({ length: 12 }, (_, k) => { const a = 180 - k * 15, b = a - 15, on = k < etat.o[i]; return `<g class="lame" data-k="${k}"><path d="M${pol(O, a, 44)}L${pol(O, a, 140)}L${pol(O, (a + b) / 2, 147)}L${pol(O, b, 140)}L${pol(O, b, 44)}Z" fill="${on ? k % 2 ? '#d9354f' : '#f2b84b' : '#4d3140'}" stroke="#1b0910" stroke-width="3"/></g>` + seg(O, pol(O, (a + b) / 2, 44), '#8a5a30', 3); }).join('') + `<circle cx="150" cy="158" r="9" fill="#ffd35c"/>`, `Éventail : ${etat.o[i]} lames ouvertes sur 12`); };
          fig.addEventListener('click', e => { const g = e.target.closest('.lame'); if (g) { const k = +g.dataset.k + 1; regler(k === etat.o[i] ? k - 1 : k); } }); peindre(); return carte; });
        zone.append(h('div', { class: 'cartes' }, C), bouton('Ouvrir les éventails', () => { const f = d.map((q, i) => etat.o[i] !== q[3] ? i : -1).filter(i => i >= 0); if (!f.length) return ok('Flap ! Les trois éventails s’ouvrent d’un coup.'); C.forEach((c, i) => { c.style.outline = f.includes(i) ? '3px solid #ff9a86' : '3px solid #9be8b2'; }); const q = d[f[0]]; non(`Éventail ${f[0] + 1} : écris chaque fraction en douzièmes. ${q[0] === '1' ? '1, c’est 12 douzièmes.' : `Un éventail ouvert à ${q[0]}, c’est ${dz(q[0])} lames.`}`); }));
      },
      rappel: `<p>On écrit les deux fractions avec le même dénominateur, puis on ajoute ou on soustrait les numérateurs.</p><p>${frac(1, 2)} = ${frac(6, 12)}, ${frac(1, 3)} = ${frac(4, 12)}, ${frac(1, 4)} = ${frac(3, 12)}, ${frac(1, 6)} = ${frac(2, 12)}.</p>`,
      pouce: d => `<p>${d.slice(0, 2).map((q, i) => `Éventail ${i + 1} : ${dz(q[0])} lames ${q[2]} ${dz(q[1])} lame${s_(dz(q[1]))}.`).join('<br>')}<br>Éventail 3 : pars de 12 lames.</p>`,
      solution: d => `<p>${d.map(q => `${q[0] === '1' ? '1' : fx(q[0])} ${q[2]} ${fx(q[1])} = <b>${frac(q[3], 12)}</b>`).join('<br>')}</p>`,
      apres: 'L’éventail géant est grand ouvert.'
    },
    /* ================= Le Lac des cygnes : proportionnalité ================= */
    {
      id: 'maquette', ch: 11, titre: 'La maquette du décor', partie: 'Utiliser une échelle',
      tirage: R => R.un([{ s: 50, ch: R.un([6, 8]), lu: 2, ba: R.un([4, 6]) }, { s: 200, ch: R.un([6, 7, 8]), lu: R.un([2, 3]), ba: R.un([4, 5, 6]) }]),
      consigne: d => H(`Voici la maquette du décor, à l’échelle ${frac(1, fr(d.s))}. Chaque carreau mesure 1 cm. Calcule les vraies dimensions, en mètres.`),
      rendu({ d, zone, ok, non }) {
        const K = 38, W = 16, Hh = 9, g = Array.from({ length: W + 1 }, (_, i) => seg([10 + i * K, 10], [10 + i * K, 10 + Hh * K], '#7d9bcf', 1.2)).join('') + Array.from({ length: Hh + 1 }, (_, i) => seg([10, 10 + i * K], [10 + W * K, 10 + i * K], '#7d9bcf', 1.2)).join(''), y0 = 10 + Hh * K, hc = d.ch * K, xl = 10 + 8 * K, rl = d.lu * K / 2, bw = d.ba * K, xb = 10 + 9 * K;
        const fl = (a, b, c) => { const v = a[0] === b[0], q = (p, s) => v ? `M${p[0] - 7} ${p[1]}h14` : `M${p[0]} ${p[1] - 7}v14`; return seg(a, b, c, 5) + `<path d="${q(a)}${q(b)}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`; };
        const fig = svg(`0 0 ${20 + W * K} ${20 + Hh * K}`, `<rect x="10" y="10" width="${W * K}" height="${Hh * K}" fill="#1c3160"/><rect x="10" y="${y0 - K}" width="${W * K}" height="${K}" fill="#3d6ba8"/>` + `<image href="${E.IMG.chateau}" x="${10 + 2 * K}" y="${y0 - hc}" width="${hc * .777}" height="${hc}"/>` + `<circle cx="${xl + rl + K}" cy="${10 + K + rl}" r="${rl}" fill="#fdf3cf"/>` + `<path d="M${xb} ${y0 - K * 1.1}h${bw}q-8 ${K * .8}-${K} ${K * .8}h${-(bw - 2 * K)}q${-K + 8} 0-${K}-${K * .8}z" fill="#8a5a30" stroke="#1b0910" stroke-width="3"/><path d="M${xb + bw / 2} ${y0 - K * 1.1}v${-K * 1.5}l${K} ${K * 1.3}z" fill="#fff" stroke="#1b0910" stroke-width="3"/>` + g + fl([10 + K, y0], [10 + K, y0 - hc], '#ffd35c') + fl([xl + K, 10 + K * .5], [xl + K + 2 * rl, 10 + K * .5], '#ff9fb0') + fl([xb, y0 - K * .15], [xb + bw, y0 - K * .15], '#9be8b2'), `Maquette quadrillée : château de ${d.ch} centimètres de haut, lune de ${d.lu} centimètres de large, barque de ${d.ba} centimètres de long`);
        const c = ['1 cm', 'Château', 'Lune', 'Barque'].map(n => nb(n, { unite: 'm' })), u = d.s / 100, li = (t, e, k) => h('div', { class: 'rang' }, h('span', { style: `color:${k}` }, t), e.el);
        zone.append(h('div', { class: 'deux large' }, div(fig, 'figure'), h('div', { class: 'rangs' }, h('p', { class: 'etapes' }, `1 cm sur la maquette, c’est ${d.s} cm en vrai.`), li(`${d.s} cm =`, c[0], '#fff'), li('Hauteur du château', c[1], '#ffd35c'), li('Largeur de la lune', c[2], '#ff9fb0'), li('Longueur de la barque', c[3], '#9be8b2'))));
        valider(zone, c, [u, d.ch * u, d.lu * u, d.ba * u], 'Construire en grand', () => ok('Le château sort de terre, grandeur nature !'), r => non(!r[0] ? `1 m = 100 cm. Convertis ${d.s} cm en mètres.` : `Compte les carreaux, puis multiplie par ${fr(u)} m.`));
      },
      rappel: `<p>Une <b>échelle</b> ${frac(1, 50)} veut dire : 1 cm sur le plan représente 50 cm en réalité. Les longueurs sont proportionnelles.</p><p>3 cm représentent 3 × 50 = 150 cm = 1,5 m. N’oublie pas : 1 m = 100 cm.</p>`,
      pouce: d => `<p>1 cm représente ${fr(d.s / 100)} m. Le château mesure ${d.ch} carreaux : calcule ${d.ch} × ${fr(d.s / 100)}.${d.s === 50 ? ' Multiplier par 0,5, c’est prendre la moitié.' : ''}</p>`,
      solution: d => `<p>1 cm → <b>${fr(d.s / 100)} m</b>. Château : ${d.ch} cm → <b>${fr(d.ch * d.s / 100)} m</b>. Lune : ${d.lu} cm → <b>${fr(d.lu * d.s / 100)} m</b>. Barque : ${d.ba} cm → <b>${fr(d.ba * d.s / 100)} m</b>.</p>`,
      apres: 'La maquette a servi : le grand château est monté.'
    },
    {
      id: 'brume', ch: 11, titre: 'La machine à brume', partie: 'Quatrième proportionnelle',
      tirage: R => ({ k: R.un([1.5, 2.5, 3.5]), c: [6, R.un([12, 14]), 20] }),
      consigne: 'La masse de glace est proportionnelle au volume d’eau. Touche des colonnes du tableau pour remplir la cuve avec la bonne quantité d’eau, puis calcule la glace.',
      rendu({ d, zone, etat, garder, ok, non, bien }) {
        etat.n = etat.n || 0; etat.l = etat.l || []; const X = [2, 4, 10], Y = X.map(x => x * d.k), q = h('p', { class: 'consigne' }), cuve = h('div', { class: 'cuve-b' });
        const T = h('div', { class: 'colonnes' }, h('div', {}, h('span', {}, 'Eau (L)'), h('span', {}, 'Glace (kg)')), ...X.map((x, i) => h('button', { type: 'button', 'aria-label': `Ajouter ${x} litres et ${fr(Y[i])} kilos`, onclick: () => { if (etat.n > 2 || etat.l.length > 6) return; etat.l.push(i); U.sound('pop'); garder(); peindre(); } }, h('span', {}, String(x)), h('span', {}, fr(Y[i])))));
        const peindre = () => { const but = d.c[etat.n]; if (!but) return; q.innerHTML = `Brume n° ${etat.n + 1} sur 3 : il faut <b>${but} L d’eau</b>.`; const s = etat.l.reduce((a, i) => a + X[i], 0), c = nb('Glace', { unite: 'kg', large: 3 }); cuve.replaceChildren(h('div', {}, `Eau : ${etat.l.length ? etat.l.map(i => X[i]).join(' + ') + (etat.l.length > 1 ? ` = ${s}` : '') : '0'} L`), ...(s === but ? [h('div', { class: 'ligne' }, `Glace : ${etat.l.map(i => fr(Y[i])).join(' + ')} =`, c.el), ...[bouton('Verser', () => { if (!c.v.trim()) return E.dire('Écris la masse de glace.'); if (!E.egal(c.v, but * d.k)) { c.marque(false); return non('Ajoute les masses de glace des colonnes choisies.'); } etat.n++; etat.l = []; garder(); if (etat.n === 3) { cuve.replaceChildren(); return ok('Pshhh… Une brume magnifique glisse sur le lac.'); } bien(`${but} L d’eau et ${fr(but * d.k)} kg de glace : parfait !`); peindre(); })]] : [h('div', { class: 'etapes' }, s > but ? 'Trop d’eau : vide la cuve et recommence.' : `Il manque ${but - s} L.`)]), etat.l.length ? bouton('Vider la cuve', () => { etat.l = []; U.sound('pop'); garder(); peindre(); }, 'clair') : null); [...cuve.childNodes].forEach(n => { if (n.nodeType === 3) n.remove(); }); E.typo(cuve); E.typo(q); };
        E.entree(cuve, () => cuve.querySelector('.btn').click()); zone.append(q, T, cuve); peindre();
      },
      rappel: '<p>Dans un tableau de proportionnalité, on peut <b>additionner deux colonnes</b>, ou <b>multiplier une colonne</b> par un nombre.</p><p>6 oranges donnent 45 cL et 3 oranges 22,5 cL. Donc 9 oranges donnent 45 + 22,5 = 67,5 cL.</p>',
      pouce: d => `<p>6 = 2 + 4. ${d.c[1]} = ${d.c[1] - 10} + 10. 20 = 10 + 10.</p>`,
      solution: d => `<p>${d.c.map(c => `${c} L d’eau : <b>${fr(c * d.k)} kg</b> de glace`).join('<br>')}</p>`,
      apres: 'La brume glisse doucement sur l’eau.'
    },
    {
      id: 'lumieres', ch: 11, titre: 'Le pupitre des lumières', partie: 'Appliquer un pourcentage',
      tirage: R => [[50, R.un([24, 30, 36, 16])], [25, R.un([20, 40, 24, 12])], R.un([[10, R.un([20, 30, 40])], [75, R.un([20, 40, 12])]])].map(([p, n], i) => ({ p, n, c: ['#8fc4ff', '#ffffff', '#c79bff'][i], nom: ['Bleu nuit', 'Blanc de lune', 'Violet'][i] })),
      consigne: 'Pour un clair de lune réussi, règle chaque rangée de lampes : allume le bon pourcentage.',
      rendu({ d, zone, etat, garder, ok, non }) {
        etat.v = etat.v || [0, 0, 0]; const L = d.map((q, i) => { const A = h('div', { class: 'ampoules', style: `--n:${q.n % 12 === 0 ? 12 : q.n === 16 ? 8 : 10};--c:${q.c}` }, Array.from({ length: q.n }, () => h('i'))), o = h('output'), r = h('input', { type: 'range', min: 0, max: q.n, step: 1, value: etat.v[i], 'aria-label': `Lampes allumées, ${q.nom}` }), e = h('div', { class: 'lumiere' }, h('b', {}, `${q.nom} : ${q.p} % de ${q.n} lampes`), A, h('div', {}, r, o)); const p = () => { etat.v[i] = +r.value; [...A.children].forEach((x, j) => x.classList.toggle('on', j < etat.v[i])); o.textContent = `${etat.v[i]} lampe${s_(etat.v[i])} allumée${s_(etat.v[i])}`; e.classList.remove('fausse'); }; r.addEventListener('input', () => { p(); garder(); }); p(); return e; });
        zone.append(...L, bouton('Lumière !', () => { const f = d.map((q, i) => etat.v[i] !== q.p * q.n / 100 ? i : -1).filter(i => i >= 0); if (!f.length) return ok('Clac, clac, clac ! La lune se lève sur le lac.'); f.forEach(i => L[i].classList.add('fausse')); non({ 50: '50 %, c’est la moitié.', 25: '25 %, c’est le quart : divise par 4.', 10: '10 %, c’est un dixième : divise par 10.', 75: '75 %, c’est trois quarts : divise par 4, puis multiplie par 3.' }[d[f[0]].p]); }));
      },
      rappel: `<p>50 % = ${frac(1, 2)}, 25 % = ${frac(1, 4)}, 75 % = ${frac(3, 4)}, 10 % = ${frac(1, 10)}.</p><p>25 % de 40, c’est le quart de 40 : 40 ÷ 4 = 10.</p>`,
      pouce: d => `<p>Première rangée : la moitié de ${d[0].n}. Deuxième : ${d[1].n} ÷ 4. Troisième : ${d[2].p === 10 ? `${d[2].n} ÷ 10` : `le quart de ${d[2].n}, c’est ${d[2].n / 4}, puis × 3`}.</p>`,
      solution: d => `<p>${d.map(q => `${q.nom} : ${q.p} % de ${q.n} = <b>${q.p * q.n / 100}</b>`).join('<br>')}</p>`,
      apres: 'Un vrai clair de lune.'
    },
    /* ================= La montagne : divisibilité ================= */
    {
      id: 'trolls', ch: 12, titre: 'Le ballet des trolls', partie: 'Diviseurs et division euclidienne',
      tirage: R => { const n = R.un([18, 20, 24, 28]), b = R.un([5, 10, 4]), q = R.ent(4, 8), r = R.ent(1, b - 1); return { n, b, q, r, m: b * q + r }; },
      consigne: d => `Les ${d.n} trolls doivent danser en rangs égaux, sans que personne reste tout seul. Trouve toutes les formations possibles.`,
      rendu({ d, zone, etat, garder, ok, non, bien }) {
        etat.r = etat.r || 5; etat.f = etat.f || []; const P = paires(d.n), T = h('div', { class: 'troupe' }), F = h('div', { class: 'formations' }), t = h('div', { class: 'code' }), bas = h('div', { class: 'zone' });
        const rang = n => h('div', {}, Array.from({ length: n }, () => h('img', { src: E.IMG.troll, alt: '' }))), cle = r => [r, d.n / r].sort((a, b) => a - b).join(' × ');
        const peindre = () => { const q = Math.floor(d.n / etat.r), x = d.n % etat.r; t.textContent = `${etat.r} rang${s_(etat.r)}`; T.replaceChildren(...Array.from({ length: etat.r }, () => rang(q)), ...(x ? [h('div', { class: 'reste' }, [...rang(x).children], h('b', {}, `${x} tout seul${s_(x)}`))] : [])); F.replaceChildren(...etat.f.map(f => h('span', {}, `${f} = ${d.n}`)), ...Array.from({ length: P.length - etat.f.length }, () => h('span', { class: 'attente' }, '?'))); };
        const regle = h('div', { class: 'ligne' }, tuile('−', () => bouge(-1), '', { 'aria-label': 'Un rang de moins' }), t, tuile('+', () => bouge(1), '', { 'aria-label': 'Un rang de plus' })), bouge = s => { etat.r = Math.max(1, Math.min(9, etat.r + s)); U.sound('pop'); garder(); peindre(); };
        const go = bouton('Noter cette formation', () => { if (d.n % etat.r) return non(`${d.n} = ${etat.r} × ${Math.floor(d.n / etat.r)} + ${d.n % etat.r} : il reste des trolls.`); const k = cle(etat.r); if (etat.f.includes(k)) return E.dire(`${k} est déjà noté. Cherche une autre formation.`); etat.f.push(k); garder(); peindre(); if (etat.f.length === P.length) { bien(`Tous les diviseurs de ${d.n} sont trouvés !`); suite(); } else bien(`${k} = ${d.n}. ${etat.r} et ${d.n / etat.r} sont des diviseurs de ${d.n}.`); });
        const suite = () => { go.remove(); regle.remove(); const c = [nb('Quotient'), nb('Reste')]; bas.append(h('p', { class: 'consigne' }, `D’autres trolls arrivent : ils sont ${d.m}, et ils se rangent par ${d.b}. Combien de rangs complets ? Combien de trolls restent seuls ?`), h('div', { class: 'calcul' }, `${d.m} = ${d.b} ×`, c[0].el, '+', c[1].el)); valider(bas, c, [d.q, d.r], 'En piste !', () => ok('Boum, boum, boum ! Les trolls dansent au pas.'), () => non(`Cherche dans la table de ${d.b} le plus grand nombre qui ne dépasse pas ${d.m}. Le reste doit être plus petit que ${d.b}.`)); E.typo(bas); bas.scrollIntoView({ block: 'nearest' }); };
        zone.append(regle, T, F, go, bas); peindre(); if (etat.f.length === P.length) suite();
      },
      rappel: '<p>On cherche les <b>diviseurs</b> par paires. Pour 12 : 1 × 12, 2 × 6, 3 × 4. Les diviseurs de 12 sont 1, 2, 3, 4, 6 et 12.</p><p><b>Division euclidienne</b> : 47 = 6 × 7 + 5. Le quotient est 7, le reste est 5, et le reste est plus petit que le diviseur 6.</p>',
      pouce: d => `<p>Essaie 1 rang, puis 2, 3, 4… Il y a ${paires(d.n).length} formations à trouver. Ensuite : ${d.b} × ${d.q} = ${d.b * d.q}, tout près de ${d.m}.</p>`,
      solution: d => `<p>Nombre de rangs : ${paires(d.n).map(p => `<b>${p[0]}</b> (${p[0]} × ${p[1]})`).join(', ')}.<br>${d.m} = ${d.b} × <b>${d.q}</b> + <b>${d.r}</b>.</p>`,
      apres: 'Les trolls répètent leur pas de danse. Le plancher tremble un peu.'
    },
    {
      id: 'trappes', ch: 12, titre: 'Les trappes truquées', partie: 'Critères de divisibilité',
      tirage: R => R.melange([0, 1, 2, 3]).map(i => { const [, oui, pres] = REGLES[i], g = f => { let n; do n = R.ent(101, 899); while (!f(n)); return n; }, L = [g(oui)]; while (L.length < 4) { const n = g(pres); if (!L.includes(n)) L.push(n); } return { i, bon: L[0], L: R.melange(L) }; }),
      consigne: 'Une seule trappe par rangée est solide. Traverse la scène, rangée par rangée, grâce aux critères de divisibilité.',
      rendu({ d, zone, etat, garder, ok, non, bien }) {
        etat.n = etat.n || 0; etat.o = etat.o || []; const T = h('div', { class: 'trappes' });
        const peindre = () => T.replaceChildren(...d.map((q, i) => h('div', { class: 'rang' + (i < etat.n ? ' fini' : i > etat.n ? ' attente' : '') }, h('span', {}, `${i + 1}. ${REGLES[q.i][0]}`), ...q.L.map(n => { const ouv = etat.o.includes(i + '-' + n), juste = i < etat.n && n === q.bon, b = tuile(n, () => { if (n === q.bon) { etat.n++; garder(); peindre(); if (etat.n === 4) return ok('Toutes les trappes dangereuses sont repérées et vissées.'); bien(`${n} est solide. Rangée suivante !`); } else { etat.o.push(i + '-' + n); garder(); peindre(); non(`La trappe ${n} s’ouvre ! ${pourquoi(n, q.i)}`); } }, ouv ? 'ouverte' : juste ? 'ok' : ''); b.disabled = i !== etat.n || ouv; return b; }))));
        zone.append(T); peindre();
      },
      rappel: '<p><b>Par 2</b> : le chiffre des unités est 0, 2, 4, 6 ou 8. <b>Par 5</b> : il est 0 ou 5.</p><p><b>Par 3</b> : la somme des chiffres est un multiple de 3. <b>Par 9</b> : elle est un multiple de 9.</p><p>Exemple : 5 + 4 + 2 + 1 = 12. Donc 5 421 est divisible par 3, mais pas par 9.</p>',
      pouce: d => `<p>${d.map((q, i) => `Rangée ${i + 1} : ${['regarde le chiffre des unités', 'additionne les chiffres, puis cherche dans la table de 3', 'additionne les chiffres, puis cherche 9, 18 ou 27', 'garde les nombres pairs, puis additionne leurs chiffres'][q.i]}.`).join('<br>')}</p>`,
      solution: d => `<p>${d.map((q, i) => `Rangée ${i + 1}, ${REGLES[q.i][0]} : <b>${q.bon}</b>`).join('<br>')}</p>`,
      apres: 'Les trappes sont vissées. On peut danser dessus.'
    },
    {
      id: 'cristaux', ch: 12, titre: 'Le lustre de cristal', partie: 'Décomposer en produit de facteurs premiers',
      tirage: R => ({ L: [R.un([12, 18, 20, 30]), R.un([60, 84, 90, 140])] }),
      consigne: 'Les gros cristaux ne brillent pas. Choisis un cristal, puis un marteau : il se casse en deux si sa division tombe juste. Continue jusqu’à n’avoir que des nombres premiers.',
      rendu({ d, zone, etat, garder, ok, non, bien }) {
        etat.n = etat.n || 0; etat.c = etat.c || [d.L[0]]; const q = h('p', { class: 'consigne' }), G = h('div', { class: 'gemmes' }), calc = h('div', { class: 'code' }); let choix = null;
        const peindre = (casse) => { const n = d.L[etat.n]; if (choix == null || premier(etat.c[choix])) choix = etat.c.findIndex(x => !premier(x)); q.textContent = `Cristal ${etat.n + 1} sur 2 : ${n}`; G.replaceChildren(...etat.c.map((x, i) => { const p = premier(x), b = h('button', { class: 'gemme' + (p ? ' premiere' : '') + (casse && i >= casse - 1 && i <= casse ? ' casse' : ''), type: 'button', 'aria-pressed': String(i === choix && !p), 'aria-label': p ? `${x}, premier` : `Cristal ${x}`, onclick: () => { if (p) return E.dire(`${x} est premier : on ne peut plus le casser.`); choix = i; U.sound('pop'); peindre(); } }, String(x)); return b; })); calc.textContent = etat.c.length > 1 ? `${n} = ${etat.c.join(' × ')}` : ''; };
        const M = h('div', { class: 'ligne' }, 'Marteau :', ...[2, 3, 5, 7].map(p => tuile(p, () => { const x = etat.c[choix]; if (x == null) return; if (x % p) return non(`${x} n’est pas divisible par ${p}. ${p === 2 ? 'Il n’est pas pair.' : p === 5 ? 'Il ne finit ni par 0 ni par 5.' : p === 3 ? 'Additionne ses chiffres.' : 'Regarde la table de 7.'}`); etat.c.splice(choix, 1, p, x / p); garder(); const k = choix + 1; choix = null; if (etat.c.every(premier)) { const f = etat.c.slice().sort((a, b) => a - b).join(' × '); peindre(k); if (etat.n) { M.remove(); return ok(`${d.L[1]} = ${f}. Le lustre étincelle !`); } const n = d.L[0]; etat.n = 1; etat.c = [d.L[1]]; garder(); bien(`${n} = ${f}. Au suivant !`); peindre(); } else { bien(`${x} = ${p} × ${x / p}.`); peindre(k); } }, '', { 'aria-label': `Marteau ${p}` })));
        zone.append(q, G, calc, M); peindre();
      },
      rappel: '<p>Tout nombre entier à partir de 2 s’écrit comme un <b>produit de nombres premiers</b>.</p><p>On divise par 2, puis par 3, puis par 5… 60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5.</p>',
      pouce: d => `<p>Commence par le marteau 2 tant que le cristal est pair. ${d.L[0]} = 2 × ${d.L[0] / 2} et ${d.L[1]} = 2 × ${d.L[1] / 2}.</p>`,
      solution: d => `<p>${d.L.map(n => `${n} = <b>${facteurs(n).join(' × ')}</b>`).join('<br>')}</p>`,
      apres: 'Le lustre de cristal étincelle.'
    },
    /* ================= Le lac souterrain ================= */
    {
      id: 'orgue', ch: 11, titre: 'L’orgue des profondeurs', partie: 'Les quatre chapitres réunis',
      tirage: R => ({ a: R.un([110, 120, 130, 140, 150]), f: R.un([[2, 3], [3, 4], [2, 5], [3, 5]]), ...R.un([{ p: 25, n: 80 }, { p: 50, n: 90 }, { p: 10, n: 70 }, { p: 25, n: 60 }]), m: R.un([20, 24, 32, 38]) }),
      consigne: 'Cet orgue ne parle qu’à ceux qui ont compris les quatre tableaux. Règle ses quatre registres, puis joue la mélodie retrouvée.',
      rendu({ d, zone, etat, garder, ok, non, bien }) {
        const jouer = () => { etat.i = 0; const P = h('div', { class: 'portee' }), C = h('div', { class: 'clavier' }), peindre = () => P.replaceChildren(...melodie.map((n, j) => h('b', { class: j < etat.i ? 'jouee' : j === etat.i ? 'ici' : '' }, String(n))));
          C.append(...[1, 2, 3, 4, 5].map(n => h('button', { type: 'button', 'aria-label': `Touche ${n}`, onclick: () => { E.bruitage('touche' + n); if (n === melodie[etat.i]) { etat.i++; peindre(); if (etat.i === melodie.length) setTimeout(() => ok('C’est elle… La mélodie de Séraphine !'), 500); } else { etat.i = 0; peindre(); E.dire('Une fausse note ! Reprends au début, tranquillement.'); } } }, String(n))));
          zone.replaceChildren(h('p', { class: 'consigne' }, 'Les fragments sont réunis. Joue les huit notes dans l’ordre.'), P, C); peindre(); };
        if (etat.ok) return jouer();
        const c = ['Registre des angles', 'Registre des fractions', 'Registre des pourcentages', 'Registre des nombres premiers'].map(n => nb(n));
        zone.append(h('div', { class: 'registres' }, REG(d).map((t, i) => h('div', { class: 'carte' }, h('b', { class: 'choixfait' }, LES4.map(l => TAB[l].nom)[i]), H(t), h('div', { class: 'ligne' }, i === 1 ? '? =' : '', c[i].el)))));
        valider(zone, c, REP(d), 'Tirer les registres', () => { etat.ok = true; garder(); bien('L’air gronde dans les tuyaux. À toi de jouer.'); jouer(); }, r => non(['Supplémentaires : la somme fait 180°.', `Écris les deux fractions avec le dénominateur ${d.f[0] * d.f[1]}.`, { 25: '25 %, c’est le quart.', 50: '50 %, c’est la moitié.', 10: '10 %, c’est un dixième.' }[d.p], `Essaie ${d.m + 1}, puis les suivants : sont-ils dans une table ?`][r.indexOf(false)]));
      },
      rappel: `<p>Supplémentaires : la somme fait 180°.<br>${frac(1, 2)} + ${frac(1, 7)} = ${frac(7, 14)} + ${frac(2, 14)} = ${frac(9, 14)}.<br>25 % = ${frac(1, 4)}, 50 % = ${frac(1, 2)}, 10 % = ${frac(1, 10)}.<br>Un nombre premier a exactement deux diviseurs.</p>`,
      pouce: d => `<p>180 − ${d.a} ; ${d.f[1]} + ${d.f[0]} ; ${d.n} ÷ ${100 / d.p} ; et pour le dernier, commence à ${d.m + 1}.</p>`,
      solution: d => `<p>Registres : <b>${REP(d).join('</b>, <b>')}</b>. Mélodie : <b>${melodie.join(' ')}</b>.</p>`,
      victoire: 'Écoute… Elle pleure ou elle sourit ?', apres: 'L’orgue résonne encore.', suite: () => revelation()
    },
    /* Les représentations comptent dans le bilan de leur chapitre ; leurs questions changent à chaque essai */
    ...LES4.map((l, i) => ({ id: 'show-' + l, ch: 9 + i, titre: `En scène : ${TAB[l].nom}`, partie: 'Représentation, cinq questions rapides', tirage: (R) => ({ l, g: R.ent(1, 9999) }), solution: () => `<p>Exemples de questions : ${E.questionsGala(l, E.hasard(7)).map(q => `${q[0]} <b>${q[1]}</b>`).join(' · ')}</p>` }))
  ];

  /* ---------- Fiches de culture ---------- */
  const CURIO = E.CURIO = {
    robert: { nom: 'Le Ballet de « Robert le Diable »', sous: 'Edgar Degas, 1871', texte: 'Dans cet opéra de Meyerbeer, des fantômes de religieuses sortent de leur tombe au clair de lune. Degas a peint la scène comme on la voyait depuis la salle, derrière les têtes des musiciens.', lien: 'Un vrai fantôme d’opéra' },
    mozart: { nom: 'Wolfgang Amadeus Mozart', sous: 'Compositeur autrichien, 1756-1791', texte: 'La Reine de la nuit est un personnage de son opéra La Flûte enchantée (1791). Le nombre 3 y revient partout : trois accords au début, trois dames, trois garçons, trois temples. L’orchestre du gala joue ici un autre de ses airs, Une petite musique de nuit.', lien: 'Multiples de 3, chapitre 12' },
    saintgeorge: { nom: 'Le chevalier de Saint-George', sous: 'Joseph Bologne, 1745-1799', texte: 'Né en Guadeloupe d’une mère esclave, il devient l’un des meilleurs escrimeurs et violonistes de son temps. En 1776, on pense à lui pour diriger l’Opéra de Paris, mais des artistes refusent à cause de sa couleur de peau.', lien: 'Un grand musicien' },
    metronome: { nom: 'Le métronome', sous: 'Invention brevetée par Johann Maelzel, 1815', texte: 'Il bat la mesure avec régularité. À 60, il donne un battement par seconde ; à 120, deux. Le nombre de battements est proportionnel au temps écoulé. Beethoven a été l’un des premiers à s’en servir.', lien: 'Proportionnalité, chapitre 11' },
    bertin: { nom: 'Louise Bertin et La Esmeralda', sous: 'Compositrice française, 1805-1877', texte: 'En 1836, elle fait jouer à l’Opéra de Paris La Esmeralda. Victor Hugo a écrit les paroles, d’après Notre-Dame de Paris. Une partie du public siffle, et l’opéra quitte vite l’affiche. Louise Bertin n’en écrira plus jamais.', lien: 'Une compositrice oubliée' },
    rampe: { nom: 'Les feux de la rampe', sous: 'Lumière du XIXᵉ siècle', texte: 'Avant l’électricité, on éclairait les vedettes en chauffant un morceau de chaux avec une flamme très vive. En anglais, « être dans la lumière de chaux » (limelight) veut encore dire être célèbre. Pour viser juste, l’éclairagiste règle un angle.', lien: 'Les angles, chapitre 9' },
    corde: { nom: 'La corde de Pythagore', sous: 'Découverte grecque, vers 500 avant J.‑C.', texte: 'Une corde raccourcie de moitié donne la même note, plus aiguë. À 2/3 de sa longueur, elle donne une quinte ; à 3/4, une quarte. On dit que les élèves de Pythagore ont trouvé ainsi les premières fractions de la musique.', lien: 'Les fractions, chapitre 10' },
    germain: { nom: 'Sophie Germain', sous: 'Mathématicienne française, 1776-1831', texte: 'Les femmes n’avaient pas le droit de suivre les cours de l’École polytechnique. Elle se procure les leçons et envoie ses travaux sous un nom d’homme, M. Le Blanc. Elle fait de grandes découvertes sur les nombres premiers. Si p et 2 × p + 1 sont premiers, comme 11 et 23, p est un « nombre premier de Sophie Germain ».', lien: 'Les nombres premiers, chapitre 12' },
    lustre: { nom: 'Le lustre de l’Opéra de Paris', sous: 'Palais Garnier, 1875', texte: 'Il pèse environ 7 tonnes, autant qu’un éléphant. En 1896, l’un de ses contrepoids est tombé dans la salle. Cet accident a inspiré une scène célèbre du roman Le Fantôme de l’Opéra, de Gaston Leroux.', lien: 'Un objet célèbre' },
    garnier: { nom: 'L’Opéra Garnier', sous: 'Bâtiment de Charles Garnier, 1875', texte: 'En creusant les fondations, on a trouvé tant d’eau qu’il a fallu construire un grand bassin sous le bâtiment. Il existe toujours : les pompiers de Paris s’y entraînent à plonger. C’est le fameux « lac » du Fantôme de l’Opéra.', lien: 'Un bâtiment célèbre' },
    lune: { nom: 'Deux hommes contemplant la lune', sous: 'Caspar David Friedrich, vers 1825-1830', texte: 'Friedrich aimait peindre des personnages de dos, pour que l’on regarde le paysage avec eux. On voit aussi la partie sombre de la lune : elle est éclairée par la lumière de la Terre.', lien: 'Une image célèbre' }
  };
  const corde = () => svg('0 0 300 260', [['1', 1], ['3/4', .75], ['2/3', 2 / 3], ['1/2', .5]].map(([t, k], i) => `<rect x="16" y="${20 + i * 60}" width="268" height="40" rx="8" fill="#a8652e"/>` + seg([30, 40 + i * 60], [30 + 240 * k, 40 + i * 60], '#fff6d8', 4) + `<path d="M${30 + 240 * k} ${26 + i * 60}v28" stroke="#ffd35c" stroke-width="6"/>` + (k < 1 ? tx(252, 50 + i * 60, t, 27, '#ffe7a8') : '')).join(''), 'Quatre cordes de longueurs 1, trois quarts, deux tiers et un demi');
  const VIS = { corde, germain: () => svg('0 0 260 320', `<rect width="260" height="320" fill="#f6ead0"/>` + Array.from({ length: 9 }, (_, i) => seg([30, 90 + i * 20], [i === 8 ? 140 : 230 - i % 3 * 14, 90 + i * 20], '#9b7b58', 3)).join('') + tx(30, 52, 'Monsieur,', 26, '#3a1420', 'start') + tx(228, 296, 'M. Le Blanc', 25, '#3a1420', 'end') + '<circle cx="52" cy="284" r="17" fill="#a3283a"/>', 'Lettre signée M. Le Blanc'), bertin: () => svg('0 0 260 330', `<rect width="260" height="330" fill="#e4d0a2"/><rect x="12" y="12" width="236" height="306" fill="none" stroke="#5a1222" stroke-width="5"/>` + tx(130, 62, 'OPÉRA', 34, '#5a1222') + tx(130, 120, 'LA', 24, '#5a1222') + tx(130, 158, 'ESMERALDA', 36, '#5a1222') + tx(130, 204, 'musique de L. Bertin', 20, '#5a1222') + tx(130, 232, 'paroles de V. Hugo', 20, '#5a1222') + tx(130, 290, '1836', 36, '#a3283a'), 'Affiche de La Esmeralda, 1836'), lustre: () => `<svg viewBox="600 0 400 300" role="img" aria-label="Le grand lustre" style="background:#5a1222">${(document.querySelector('.scene .balance-lustre') || { outerHTML: '' }).outerHTML}</svg>`, rampe: () => `<img src="${E.IMG.projecteur}" alt="">`, garnier: () => svg('0 0 300 240', `<rect width="300" height="240" fill="#a9c6e8"/><path d="M60 92Q150 6 240 92Z" fill="#5f8f7c" stroke="#3a1420" stroke-width="4"/><path d="M146 24h8v22h-8z" fill="#e9b958"/><rect x="24" y="92" width="252" height="112" fill="#ecd9ae" stroke="#3a1420" stroke-width="4"/><rect x="18" y="84" width="264" height="14" fill="#d8b872" stroke="#3a1420" stroke-width="3"/>` + Array.from({ length: 7 }, (_, i) => `<rect x="${38 + i * 33}" y="104" width="6" height="44" fill="#fff"/><rect x="${48 + i * 33}" y="110" width="14" height="36" rx="7" fill="#5a4a5e"/><path d="M${40 + i * 33} 204v-26q10-16 20 0v26z" fill="#4a3a4a"/>`).join('') + '<rect y="204" width="300" height="10" fill="#8a7a6a"/><rect y="214" width="300" height="26" fill="#2f5f95"/><path d="M20 226h60M120 230h70M220 224h50" stroke="#9fccff" stroke-width="3"/>', 'Façade de l’Opéra Garnier, avec le bassin dessous') };
  const curio = id => () => { U.sound('pop'); const c = CURIO[id]; E.fenetre(c.nom, c.sous, h('div', { class: 'corps curio' }, h('div', { class: 'curio-img', html: VIS[id] ? VIS[id]() : `<img src="${E.IMG[id]}" alt="">` }), h('div', {}, h('p', { class: 'consigne' }, c.texte), h('p', { class: 'petit' }, c.lien), h('div', { class: 'ligne gauche' }, bouton('Continuer', E.fermer)))), 'e-curio'); };
  const MUSIQUE = { piano: 'Au piano : la Sonate facile, de Mozart (1788).', violoncelle: 'Au violoncelle : le prélude de la Suite n° 1, de Bach (vers 1720).', harpe: 'À la harpe : le Prélude en do majeur, de Bach (1722).', trompette: 'À la trompette : le Te Deum, de Charpentier (vers 1690).' };
  const instrument = id => () => E.dire(E.musique(id, MORCEAUX[id]) ? MUSIQUE[id] + ' Touche encore pour arrêter.' : U.muted ? 'Le son est coupé : remets-le avec le bouton en haut à droite.' : 'La musique s’arrête.');

  /* ---------- L’histoire ---------- */
  const joues = () => LES4.filter(l => FAIT('show-' + l)).length, pret = l => TAB[l].zones.every(FAIT), ici = () => E.etat().lieu;
  const PAROLES = [
    ['Mozart, Bizet, Tchaïkovski, Grieg… Toujours les mêmes ! Et moi, qui se souvient de moi ?', 'Ton spectacle est mal réglé. Je n’y suis pour rien. Enfin… presque.'],
    ['Tu joues juste. Cela faisait longtemps que je n’avais pas entendu de vrais bravos.', 'Moi aussi, j’ai écrit un opéra. En 1877. Personne ne l’a jamais joué.'],
    ['Le directeur a refusé ma partition sans l’ouvrir. « Une femme, écrire un opéra ? » Il a ri.', 'Alors je l’ai signée d’un nom d’homme. Là, il l’a trouvée géniale !'],
    ['Quand il a su que c’était moi, il a déchiré la partition. Depuis, je hante ces murs.', 'Encore un tableau, et ma partition sera complète. Tu la joueras, dis ?']];
  const FRAG = ['« Opéra en un acte, 1877. » Le nom de l’auteur est gratté.', 'Dans la marge : « Refusé. Motif : aucun. »', 'Au dos : « Signé M. Valmore ». Une autre encre a ajouté : « menteuse ! »', 'En bas, une vraie signature : Séraphine Valmore.'];
  const fantome = () => { E.bruitage('fantome'); const S = E.etat(), L = PAROLES[Math.min(3, joues())]; S.f = (S.f || 0) + 1; E.dire('Le fantôme murmure : « ' + L[S.f % 2] + ' »'); };
  const conseil = () => { const l = ici();
    if (l === 'salle') return FAIT('loge') ? 'Le fantôme est repéré. On nous attend en coulisses ! Et si tu veux, touche les instruments : ils jouent vraiment.' : 'Lis le billet : touche les loges numérotées. Ou écoute un instrument, ils sont accordés.';
    if (l === 'coulisses') { const p = LES4.find(k => pret(k) && !FAIT('show-' + k)); return joues() === 4 ? 'La trappe s’est ouverte toute seule… On descend ?' : p ? `« ${TAB[p].nom} » est prêt : il faut le jouer !` : joues() ? `Encore ${4 - joues()} tableau${4 - joues() > 1 ? 'x' : ''} au programme. Touche une affiche.` : 'Choisis le premier tableau : touche une affiche. L’ordre, c’est toi qui le décides.'; }
    if (l === 'lac') return FAIT('orgue') ? 'Jouons son opéra. Parle-lui !' : 'Quel orgue ! Les quatre fragments forment une mélodie. Essaie de la jouer.';
    if (FAIT('show-' + l)) return 'Ce tableau est joué. Tu peux le rejouer avec le levier, ou revenir en coulisses.'; if (pret(l)) return 'Tout est prêt ! Abaisse le levier doré, à droite : le public attend.';
    const r = TAB[l].zones.filter(z => !FAIT(z)); return `Ici, il reste ${r.length} réglage${s_(r.length)} à faire : ${r.map(z => DIRE[z]).join(', ')}.`; };
  const DIRE = { projecteurs: 'les projecteurs', echelle: 'les deux perches', etoiles: 'la toile étoilée', rythme: 'les castagnettes', mur: 'le mur blanc', eventail: 'le grand éventail', maquette: 'la maquette', brume: 'la machine à brume', lumieres: 'le pupitre des lumières', trolls: 'les trolls', trappes: 'les trappes', cristaux: 'le lustre de cristal' };
  const aller = l => { if (E.enGala) return; E.aller(l); if (l === 'lac') E.bruitage('descente'); };
  const lever = l => () => { if (!pret(l)) { U.sound('bad'); return E.dire(conseil()); } E.gala_(l, n => apresGala(l, n)); };
  function apresGala(l, n) {
    const deja = FAIT('show-' + l), S = E.etat(); if (!deja) { E.marquer('show-' + l); S.ordre = [...(S.ordre || []), l]; const k = S.ordre.length - 1; E.noter('frag' + k, `Fragment ${k + 1} de la partition`, `<p><span class="partition">${melodie.slice(k * 2, k * 2 + 2).join(' ')}</span></p><p>${FRAG[k]}</p>`); }
    E.aller('coulisses', true); if (!deja) E.bruitage('fragment'); const k = (S.ordre || []).indexOf(l);
    E.fenetre(`${TAB[l].nom} : ${n} bravo${s_(n)} sur 5`, 'Fin de la représentation', h('div', { class: 'corps' }, div(Array.from({ length: 5 }, (_, i) => `<img src="${E.IMG.bouquet}" alt="" class="${i < n ? '' : 'non'}">`).join(''), 'fleurs'), h('p', { class: 'consigne' }, deja ? 'Le public en redemande ! Ton meilleur score est gardé sur l’affiche.' : `Au milieu des fleurs, il y a un morceau de vieille partition (fragment ${k + 1} sur 4) :`), deja ? null : div(`<span class="partition">${melodie.slice(k * 2, k * 2 + 2).join(' &nbsp; ')}</span>`), deja ? null : h('p', { class: 'consigne' }, FRAG[k]), h('div', { class: 'ligne gauche' }, bouton('Continuer', () => { E.fermer(); E.dire(conseil()); }))), 'e-curio'); 
    E.dire(conseil());
  }
  function revelation() {
    E.fenetre('Séraphine Valmore', 'Compositrice, 1877', h('div', { class: 'corps curio' }, h('div', { class: 'curio-img', html: `<svg viewBox="-170 -200 340 380" style="background:#14264a">${E.defs}${E.seraphine(0, 0, 1)}</svg>` }), h('div', {}, h('p', { class: 'consigne' }, '« Cent cinquante ans que j’attends. Je ne voulais pas gâcher votre gala. Je voulais seulement qu’on m’écoute, une fois. »'), h('p', { class: 'consigne' }, 'Rosalie essuie une larme : « Le public est encore là. On le joue, son opéra ? »'), h('div', { class: 'ligne gauche' }, bouton('Jouer l’opéra de Séraphine', () => { E.fermer(); finale(); })))), 'e-curio');
  }
  const finale = () => E.gala_('final', () => E.gagner());

  const O = id => () => E.ouvrir(id), dit = t => () => { U.sound('pop'); E.dire(typeof t === 'function' ? t() : t); }, rosalie = () => { U.sound('pop'); E.dire(conseil()); };
  const tableau = l => ({ rosalie, fantome, coulisses: () => aller('coulisses'), rideau: lever(l), ...Object.fromEntries(TAB[l].zones.map(z => [z, O(z)])) });
  const LIEUX = {
    salle: ['La salle', () => FAIT('loge') ? 'La salle est pleine à craquer.' : 'Je suis Rosalie, la régisseuse. Le gala commence, et un fantôme a tout déréglé ! Il a laissé un billet : trouve sa loge.'],
    coulisses: ['Les coulisses', () => conseil()],
    flute: ['La Reine de la nuit', () => FAIT('show-flute') ? 'Le décor de la Reine brille encore.' : 'La Reine de la nuit. Trois réglages avant le lever du rideau : projecteurs, perches et toile étoilée.'],
    carmen: ['Carmen', () => FAIT('show-carmen') ? 'Il reste des pétales de rose partout.' : 'Carmen, à Séville. Il manque le rythme, la couleur et l’éventail !'],
    cygnes: ['Le Lac des cygnes', () => FAIT('show-cygnes') ? 'Le lac est calme, maintenant.' : 'Le Lac des cygnes. Il nous faut un château, de la brume et un clair de lune.'],
    montagne: ['L’Antre du roi de la montagne', () => FAIT('show-montagne') ? 'Les trolls ronflent dans un coin.' : 'L’Antre du roi de la montagne. Trolls en pagaille, trappes ouvertes, lustre éteint… Au travail !'],
    lac: ['Le lac souterrain', () => FAIT('orgue') ? 'Séraphine attend.' : 'Un lac, sous l’opéra ! Et cet orgue… Le fantôme vit ici.']
  };
  const ch = (num, titre) => ({ num, titre, lien: `../../index.html#/5e/ch${String(num).padStart(2, '0')}` });
  const piste = (el, S) => { const c = LES4.map(l => FAIT('show-' + l) ? 'joue' : pret(l) ? 'pret' : '') + JSON.stringify(S.bravos || 0) + LES4.map(l => TAB[l].zones.filter(FAIT).length); if (el.dataset.c === c && el.children.length) return; el.dataset.c = c; el.className = 'pieces programme'; el.replaceChildren(...LES4.map(l => { const j = FAIT('show-' + l), n = j ? (S.bravos || {})[l] || 0 : TAB[l].zones.filter(FAIT).length; return h('span', { class: j ? 'joue' : pret(l) ? 'pret' : '', title: TAB[l].nom }, TAB[l].court, h('b', {}, j ? `${n} bravo${s_(n)}` : `${n} sur 3`)); })); };

  E.demarrer({
    id: '5e-p3', titre: 'Le Fantôme de l’opéra Bellombre', sur: 'Escape game de maths · 5e, période 3', minutes: 30, depart: 'salle', retour: '../../index.html#/5e',
    mots: { equipe: 'Nom de la troupe', exemple: 'Les Étoiles', numero: 'Numéro du gala', partie: 'Gala', commencer: 'Entrer à l’opéra', reprendre: 'Reprendre le gala', nouvelle: 'Nouveau gala', fin: 'terminé', jauge: 'Public', reserve: 'Patience du public', secours: 'Rappel', apres: 'le public est resté pour les rappels', carnet: 'Carnet', but: 'Mission', bientot: 'Le public s’impatiente : plus que 5 minutes ! Les rappels de cours sont gratuits.', vide: 'Le public tape du pied ! L’orchestre joue un rappel pour le faire patienter : on continue, vite !' },
    histoire: ['Ce soir, c’est le grand gala de l’opéra Bellombre. Quatre tableaux, une salle pleine… et un fantôme qui a déréglé tous les décors.', 'Avec Rosalie, la régisseuse, monte les quatre tableaux dans l’ordre que tu veux, puis joue-les en direct devant le public. À chaque succès, un morceau de partition apparaît. Que veut vraiment le fantôme ?'],
    fond: p => E.enGala ? 'show-' + E.enGala : p.reste <= 300 && p.reste > 0 ? 'tension' : TAB[p.lieu] ? 'rep-' + p.lieu : p.lieu,
    affiche: g => { E.quitterGala(); return E.affiche(g); }, guide: { nom: 'Rosalie, la régisseuse', img: E.IMG.rosalie }, pieces: [], piste, enigmes: ENIGMES, outils: [{ nom: 'Coulisses', f: () => { if (E.enGala) return; if (!FAIT('loge')) { U.sound('bad'); return E.dire('Le fantôme bloque la porte des coulisses ! Trouve d’abord sa loge.'); } if (ici() !== 'coulisses') aller('coulisses'); else E.dire(conseil()); } }],
    objectif: () => joues() === 4 ? 'Descendre sous la scène et percer le secret du fantôme.' : `Monter et jouer les quatre tableaux du gala. Tableaux joués : ${joues()} sur 4.`,
    lignes: S => [['Bravos', `${[...LES4, 'final'].reduce((t, l) => t + ((S.bravos || {})[l] || 0), 0)} sur 25`]],
    parcours: '<p>Parcours : la salle, puis les coulisses, d’où l’élève choisit l’ordre des quatre tableaux. Chaque tableau demande trois réglages, puis une représentation : cinq questions rapides, qui ne bloquent jamais. Après les quatre, la trappe mène au lac souterrain, à l’orgue et au final. Onze fiches de culture et quatre instruments sont facultatifs.</p>',
    lieux: Object.fromEntries(Object.entries(LIEUX).map(([l, [nom, parole]]) => [l, { nom, parole, decor: () => E.enGala ? E.gala(E.enGala) : E.DECORS[l]() }])),
    zones: {
      salle: { rosalie, loges: O('loge'), coulisses: () => FAIT('loge') ? aller('coulisses') : (U.sound('bad'), E.dire('Le fantôme bloque la porte des coulisses ! Trouve d’abord sa loge.')), violoncelle: instrument('violoncelle'), harpe: instrument('harpe'), trompette: instrument('trompette'), piano: instrument('piano'), 'c-lustre': curio('lustre'), 'c-germain': curio('germain') },
      coulisses: { rosalie, ...Object.fromEntries(LES4.map(l => ['a-' + l, () => aller(l)])), salle: () => aller('salle'), trappe: () => joues() === 4 ? aller('lac') : (U.sound('bad'), E.dire(`La trappe est fermée par le fantôme. Il faut quatre fragments de partition : tu en as ${joues()}.`)), ...Object.fromEntries(['robert', 'mozart', 'saintgeorge', 'metronome', 'bertin', 'rampe', 'corde'].map(c => ['c-' + c, curio(c)])) },
      flute: tableau('flute'), carmen: tableau('carmen'), cygnes: tableau('cygnes'), montagne: tableau('montagne'),
      lac: { rosalie, orgue: O('orgue'), fantome: () => FAIT('orgue') ? revelation() : (E.bruitage('fantome'), E.dire('Le fantôme murmure : « Ma mélodie est dans tes mains. L’orgue attend. »')), barque: () => aller('coulisses'), 'c-lune': curio('lune'), 'c-garnier': curio('garnier') }
    },
    chapitres: [ch(9, 'Angles'), ch(10, 'Calculer avec des fractions'), ch(11, 'Proportionnalité'), ch(12, 'Divisibilité et nombres premiers')],
    rangs: [
      { si: b => b.reste > 420 && b.err <= 8 && !b.sol, nom: 'Étoiles de l’opéra', mot: 'un triomphe ! Séraphine Valmore est enfin célèbre.' },
      { si: b => b.reste > 0 && b.sol <= 2, nom: 'Troupe acclamée', mot: 'le public réclame déjà un deuxième gala.' },
      { si: b => b.reste > 0, nom: 'Jeunes premiers', mot: 'le gala est sauvé, avec un peu d’aide du souffleur.' },
      { si: () => true, nom: 'Troupe de la dernière minute', mot: 'il a fallu faire patienter la salle, mais quel final !' }
    ]
  });
})(window.MJ);
