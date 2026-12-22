/* Exercices (type A) du chapitre 16 de 3e « Agrandissements, réductions et sections de solides ».
   Un exercice par grande partie de la leçon de David (I. Sections planes, II. Volume d'une boule, III. Agrandissements et réductions),
   avec ses situations, ses questions flash et ses exercices. Les calculs se font de tête.
   Chaque question sur un solide montre sa figure avec les lettres, les longueurs et l'unité.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], verifier?, pourquoi } */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const { fmt, pi, K, v, fr, frH, cone, pave, cube, cylindre, sphere, boule, cornet, dinos, pyramide, figCone, figPyr, CONES, PYR, SPH, COUPES, NOM, rapport, rap, mesure, nombre, volPi, nature, mot, vraiFaux } = MJ.Sol;
  const C = MJ.CONTENT['3e/ch16'];

  const serie = (gens, n) => { const out = []; let pool = []; while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); } return out; };
  const leg = t => `<p class="dn-leg">${t}</p>`;
  const L = (x, msgs) => mesure(x, 'L', msgs), A = (x, msgs) => mesure(x, 'A', msgs), V = (x, msgs) => mesure(x, 'V', msgs);
  /* Deux dimensions données dans n'importe quel ordre */
  const deuxDim = (a, b, msgs) => ({ trous: [L(a, msgs), L(b, msgs)], verifier: s => {
    const dir = [L(a, msgs).check(s[0]), L(b, msgs).check(s[1])], inv = [L(b, msgs).check(s[0]), L(a, msgs).check(s[1])];
    return inv.filter(z => z.ok).length > dir.filter(z => z.ok).length ? inv : dir;
  } });
  const vf = liste => { const E = pick(liste); return { consigne: 'Vrai ou faux ?', html: `${E[3] || ''}${E[0]}<br>Réponse : {0}`, trous: [vraiFaux(E[1], E[2])], etiquettes: ['vrai', 'faux'], pourquoi: E[2] || 'C’est bien ce que dit le cours.', taille: 6 }; };
  const puis = (bon, msgs = {}) => ({ rep: bon, check: s => {
    const n = t => String(t).toLowerCase().replace(/\s+/g, '').replace(/[×*x·]/g, '').replace(/\^/g, '').replace(/²/g, '2').replace(/³/g, '3').replace(/^(k|r)\1\1$/, '$13').replace(/^(k|r)\1$/, '$12');
    if (n(s) === n(bon)) return { ok: true };
    const m = Object.keys(msgs).find(z => n(z) === n(s)); return { ok: false, msg: m ? msgs[m] : '' };
  } });

  /* ================= Partie I : sections planes ================= */
  const P1 = [
    () => ({ consigne: 'Complète la définition.', html: `${cone({ H: 9, R: 5, h: 5 })}La figure rouge, obtenue en coupant le solide par un plan, s’appelle une {0}.`, trous: [mot(['section', 'section plane'])], etiquettes: ['section', 'base', 'arête', 'hauteur'], pourquoi: 'Couper un solide par un plan donne une section.', taille: 10 }),
    ...[0, 1].map(() => () => {
      const c = pick(COUPES), rond = c.n === 'disque';
      return { consigne: 'Quelle est la nature de la section (en rouge) ?', html: `${c.fig({})}${leg(c.nom + '.')}La section est un {0}.`,
        trous: [nature(c.n, c.n === 'carre' ? { rectangle: 'C’est vrai, mais sois plus précis : ses quatre côtés sont égaux.' } : rond ? {} : { losange: 'Attention à la perspective : en vrai, les angles sont droits.', parallelogramme: 'Attention à la perspective : en vrai, les angles sont droits.' })],
        etiquettes: ['disque', 'rectangle', 'carré', 'triangle'], pourquoi: c.why };
    }),
    () => { // pain de mie : plan parallèle à une face
      const [l, p, h] = pick([[30, 10, 12], [9, 4, 6], [12, 5, 7], [20, 8, 10], [10, 6, 4]]), [cp, a, b, face] = pick([['cote', p, h, 'BCGF'], ['devant', l, h, 'ABFE'], ['dessus', l, p, 'ABCD']]);
      return { consigne: 'Les dimensions de la section.', html: `${pave({ L: l, P: p, H: h, coupe: cp, lab: { L: `${l} cm`, P: `${p} cm`, H: `${h} cm` } })}${leg(`Pavé droit ABCDEFGH : AB = ${l} cm, BC = ${p} cm, BF = ${h} cm. Le plan est parallèle à la face ${face}.`)}La section est un rectangle de {0} cm sur {1} cm.`,
        ...deuxDim(a, b, {}), pourquoi: `La section est identique à la face ${face} : ${a} cm sur ${b} cm.` };
    },
    () => { // cube : nature et aire
      const a = pick([3, 4, 5, 6, 10]);
      return { consigne: 'Le cube coupé.', html: `${cube({ a, coupe: pick(['cote', 'dessus', 'devant']), lab: { L: `${a} cm` } })}${leg(`Cube d’arête ${a} cm coupé par un plan parallèle à une face.`)}La section est un {0} d’aire {1} cm².`,
        trous: [nature('carre', { rectangle: 'Sois plus précis : ses quatre côtés sont égaux.' }), A(a * a, { [4 * a]: 'C’est son périmètre : l’aire est côté × côté.', [a ** 3]: 'C’est le volume du cube.' })], pourquoi: `Un carré identique à la face : ${a} × ${a} = ${a * a} cm².`, taille: 9 };
    },
    () => { // cylindre perpendiculaire
      const [R, H] = pick([[3, 8], [5, 6], [2, 7], [10, 12], [4, 9]]);
      return { consigne: 'La rondelle.', html: `${cylindre({ R, H, coupe: 'perp', lab: { R: `${R} cm`, H: `${H} cm` } })}${leg('Plan perpendiculaire à l’axe du cylindre.')}La section est un disque de rayon {0} cm. Son aire exacte est {1} cm².`,
        trous: [L(R, { [2 * R]: 'C’est le diamètre.', [H]: 'C’est la hauteur du cylindre.' }), MJ.Aire.exact(R * R, { [2 * R]: 'C’est le périmètre du disque. Aire : π × rayon × rayon.', [R]: 'Aire : π × rayon × rayon.' }, { genre: 'A' })], pourquoi: `Même rayon que la base : ${R} cm. Aire : π × ${R}² = ${pi(R * R)} cm².`, aide: 'Écris l’aire avec π, par exemple 12π (ou 12 pi).' };
    },
    () => { // cylindre par l'axe
      const [R, H] = pick([[3, 8], [20, 10], [5, 6], [2, 7], [4, 9]]);
      return { consigne: 'La tranche dans la longueur.', html: `${cylindre({ R, H, coupe: 'axe', lab: { R: `${R} cm`, H: `${H} cm` } })}${leg('Le plan contient l’axe du cylindre (il passe par le centre O).')}La section est un rectangle de {0} cm sur {1} cm.`,
        ...deuxDim(2 * R, H, { [R]: 'Le rectangle a pour largeur le diamètre, pas le rayon.' }), pourquoi: `Largeur : le diamètre, 2 × ${R} = ${2 * R} cm. Hauteur : ${H} cm.` };
    },
    () => { // cône : rayon de la section
      const c = pick(CONES);
      return { consigne: 'Le cône coupé.', html: `${figCone(c, { R: `${c.R} cm`, r: '?' })}${leg(`SO = ${c.H} cm, SO′ = ${c.h} cm. Le plan est parallèle à la base, de rayon ${c.R} cm.`)}${K} = SO′ ÷ SO = {0}. Rayon de la section : {1} cm.`,
        trous: [rap(c.p, c.q), L(c.r, { [c.R]: 'La section est plus petite que la base.' })], pourquoi: `k = ${c.h} ÷ ${c.H} = ${fr(c.p, c.q)} et ${c.R} × ${fr(c.p, c.q)} = ${fmt(c.r)} cm.` };
    },
    () => { // pyramide : nature et côté
      const c = pick(PYR);
      return { consigne: 'La pyramide coupée.', html: `${figPyr(c, { R: `${c.c} cm` })}${leg(`Pyramide SABCD à base carrée : AB = ${c.c} cm, SO = ${c.H} cm, SO′ = ${c.h} cm. Le plan est parallèle à la base.`)}La section est un {0} de côté {1} cm.`,
        trous: [nature('carre', { rectangle: 'Sois plus précis : la section a la même forme que la base.' }), L(c.c2, { [c.c]: 'La section est une réduction de la base.', [c.c - (c.H - c.h)]: 'On multiplie par le rapport, on ne soustrait pas.' })], pourquoi: `k = ${c.h} ÷ ${c.H} = ${fr(c.p, c.q)} : un carré de côté ${c.c} × ${fr(c.p, c.q)} = ${fmt(c.c2)} cm.`, taille: 8 };
    },
    ...[0, 1].map(() => () => { // sphère
      const [R, d, r] = pick(SPH);
      return { consigne: 'La tranche d’orange : utilise Pythagore dans OHM, rectangle en H.', html: `${sphere({ R, d, lab: { R: `${R} cm`, d: `${d} cm`, r: '?' } })}${leg(`Boule de centre O et de rayon OM = ${R} cm, coupée à OH = ${d} cm du centre.`)}HM² = ${R}² − {0}² = {1}, donc HM = {2} cm.`,
        trous: [L(d, { [r]: 'On soustrait le carré de la distance OH.' }), nombre(r * r, { [R * R + d * d]: 'OM est l’hypoténuse : on soustrait.', [R - d]: 'On calcule d’abord les carrés.' }), L(r, { [R - d]: 'On soustrait les carrés, pas les longueurs.', [r * r / 2]: 'On cherche le nombre dont le carré vaut HM².' })], pourquoi: `HM² = ${R * R} − ${d * d} = ${r * r}, donc HM = ${r} cm.` };
    }),
    () => { // sphère ou boule, grand cercle
      const R = pick([4, 5, 7, 10]), s = pick([true, false]);
      return { consigne: 'Le plan passe par le centre.', html: `${sphere({ R, d: 0, lab: { R: `${R} cm` } })}${leg(`${s ? 'Sphère' : 'Boule'} de centre O et de rayon ${R} cm.`)}La section de cette ${s ? 'sphère (creuse)' : 'boule (pleine)'} est un {0} de rayon {1} cm.`,
        trous: [s ? mot(['cercle', 'grand cercle'], { disque: 'La sphère est creuse : on n’obtient que le bord.' }) : mot(['disque'], { cercle: 'La boule est pleine : l’intérieur fait partie de la section.' }), L(R, { 0: 'C’est la distance du plan au centre.', [2 * R]: 'C’est le diamètre.' })], etiquettes: shuffle(['cercle', 'disque', String(R), String(2 * R)]), pourquoi: `${s ? 'Sphère : un cercle' : 'Boule : un disque'} ; le plan passe par O, donc le rayon est ${R} cm.` };
    },
    () => vf([
      ['La section d’un cylindre par un plan parallèle à son axe est un disque.', false, 'C’est un rectangle.', cylindre({ R: 4, H: 8 })],
      ['Une section de pavé droit peut être un rectangle.', true, '', pave({ L: 9, P: 5, H: 6 })],
      ['La section d’un cône par un plan parallèle à sa base est un triangle.', false, 'C’est un disque, réduction de la base.', cone({ H: 9, R: 5 })],
      ['Plus le plan est loin du centre, plus la section d’une boule est petite.', true, 'r² = R² − d² : quand d augmente, r diminue.', sphere({ R: 5, d: 3 })]
    ])
  ];

  /* ================= Partie II : volume d'une boule ================= */
  /* rayon → coefficient de π du volume, avec son écriture */
  const BOULES = [[3, 36], [6, 288], [1.5, 4.5], [30, 36000], [9, 972]];
  const P2 = [
    () => ({ consigne: 'Complète la formule.', html: `${boule({ r: 'r' })}Le volume d’une boule de rayon ${v('r')} est V = {0} × π × {1}.`, trous: [rapport(4 / 3, { [3 / 4]: 'C’est l’inverse : quatre tiers.' }, '4/3'), puis('r³', { 'r²': 'Un volume a trois dimensions.', '3r': 'r³ = r × r × r, ce n’est pas 3 × r.' })], etiquettes: ['4/3', '3/4', 'r²', 'r³'], pourquoi: 'V = 4/3 × π × r³.', taille: 6 }),
    () => { // diamètre → rayon → r³
      const d = pick([2, 4, 6, 8, 10, 20]), r = d / 2;
      return { consigne: 'Attention, c’est le diamètre !', html: `${boule({ d: `${d} cm`, taches: true })}Rayon : ${v('r')} = {0} cm. Puis ${v('r')}³ = {1}.`, trous: [L(r, { [d]: 'C’est le diamètre : le rayon est la moitié.', [2 * d]: 'Le rayon est la moitié du diamètre.' }), nombre(r ** 3, { [3 * r]: 'r³ = r × r × r, ce n’est pas 3 × r.', [r * r]: 'C’est r² : multiplie encore par r.', [d ** 3]: 'Utilise le rayon.' })], pourquoi: `r = ${d} ÷ 2 = ${r} cm et ${r} × ${r} × ${r} = ${fmt(r ** 3)}.` };
    },
    ...[0, 1].map(i => () => { // volume exact
      const [r, k] = pick(BOULES), diam = i === 1, d = 2 * r;
      return { consigne: 'Le volume exact de l’œuf rond.', html: `${boule({ [diam ? 'd' : 'r']: `${fmt(diam ? d : r)} cm`, taches: true })}${leg(`Boule de ${diam ? 'diamètre' : 'rayon'} ${fmt(diam ? d : r)} cm. Aide : ${fmt(r)}³ = ${fmt(r ** 3)}.`)}V = {0} cm³ (avec π)`,
        trous: [volPi(k, { [r ** 3]: 'N’oublie pas de multiplier par 4/3.', [k * 8]: 'Tu as pris le diamètre : il faut le rayon.', [4 * r ** 3]: 'Il reste à diviser par 3.', [k / 4]: 'Il reste à multiplier par 4.', [r ** 3 * 3 / 4]: 'C’est 4/3, pas 3/4.' })], pourquoi: `${diam ? `Rayon : ${fmt(r)} cm. ` : ''}${fmt(r ** 3)} ÷ 3 × 4 = ${fmt(k)} : V = ${pi(k)} cm³.`, aide: 'Écris la réponse avec π, par exemple 12π (ou 12 pi). L’unité est facultative.', taille: 9 };
    }),
    () => { // fraction
      const [r, n] = pick([[1, 4], [2, 32], [5, 500]]);
      return { consigne: 'Le volume exact d’une bille.', html: `${boule({ r: `${r} cm` })}${leg(`Boule de rayon ${r} cm. On garde une fraction de dénominateur 3.`)}V = <span class="frac"><span>{0}</span><span>3</span></span> π cm³`, trous: [nombre(n, { [r ** 3]: 'Multiplie encore par 4.', [4 * r]: 'Calcule d’abord r³ = r × r × r.', [4 * r * r]: 'C’est r³, pas r².' })], pourquoi: `4 × ${r}³ = 4 × ${r ** 3} = ${n} : V = ${n}/3 × π cm³.` };
    },
    () => { // demi-boule
      const [r, k] = pick([[3, 18], [6, 144], [30, 18000]]);
      return { consigne: 'La demi-boule.', html: `${boule({ r: `${r} cm`, demi: true })}${leg(`Une boule entière de rayon ${r} cm a un volume de ${pi(2 * k)} cm³.`)}Volume de la demi-boule : {0} cm³ (avec π)`, trous: [volPi(k, { [2 * k]: 'C’est la boule entière : prends la moitié.', [k / 2]: 'On divise par 2 une seule fois.' })], pourquoi: `${pi(2 * k)} ÷ 2 = ${pi(k)} cm³.`, aide: 'Écris la réponse avec π, par exemple 12π (ou 12 pi).', taille: 9 };
    },
    () => { // cornet
      const [R, H] = pick([[3, 10], [3, 4], [3, 5], [6, 10], [3, 12]]), c = R * R * H / 3, b = 2 / 3 * R ** 3;
      return { consigne: 'Le cornet de glace : un cône et une demi-boule.', html: `${cornet({ R, H })}${leg(`Rayon ${R} cm, hauteur du cône ${H} cm.`)}Cône : ${pi(c)} cm³. Demi-boule : {0} cm³. Total : {1} cm³.`, trous: [volPi(b, { [2 * b]: 'C’est la boule entière.' }), volPi(c + b, { [c + 2 * b]: 'Il n’y a qu’une demi-boule.', [c]: 'Ajoute la demi-boule.' })], pourquoi: `Boule : 4/3 × π × ${R ** 3} = ${pi(2 * b)} ; demi-boule : ${pi(b)} ; total : ${pi(c)} + ${pi(b)} = ${pi(c + b)} cm³.`, aide: 'Écris les réponses avec π, par exemple 12π (ou 12 pi).', taille: 8 };
    },
    () => { // Archimède
      const T = pick([30, 54, 60, 150, 300, 90]), dir = pick([true, false]), B = T * 2 / 3;
      return { consigne: 'La découverte d’Archimède : la boule occupe les 2/3 de son cylindre.', html: `${boule({ r: 'r', tube: true })}${leg(dir ? `Volume du cylindre : ${T} cm³.` : `Volume de la boule : ${B} cm³.`)}${dir ? 'Volume de la boule' : 'Volume du cylindre'} : {0} cm³`, trous: [dir ? V(B, { [T / 3]: 'C’est le vide qui reste autour : il faut deux tiers.' }) : V(T, { [B * 2 / 3]: 'Le cylindre est plus grand que la boule.', [B * 2]: 'Un tiers du cylindre vaut la moitié de la boule.' })], pourquoi: dir ? `${T} ÷ 3 × 2 = ${B} cm³.` : `${B} cm³, c’est 2/3 : un tiers vaut ${B / 2}, et le cylindre ${T} cm³.` };
    },
    () => { // ordre de grandeur
      const [r, n] = pick([[1, 4], [2, 32], [5, 500], [10, 4000]]);
      return { consigne: 'Un ordre de grandeur, avec π ≈ 3.', html: `${boule({ r: `${r} m` })}${leg('Si π ≈ 3, alors 4/3 × π ≈ 4 : le volume est environ 4 × r³.')}V ≈ {0} m³`, trous: [V(n, { [r ** 3]: 'Multiplie encore par 4.', [4 * r]: 'C’est r³ = r × r × r.', [4 * r * r]: 'C’est r³, pas r².' })], pourquoi: `4 × ${r}³ = 4 × ${fmt(r ** 3)} = ${fmt(n)} m³.` };
    },
    () => { // le rayon double
      const [m, z] = pick([['double', 8], ['triple', 27]]);
      return { consigne: 'L’œuf grossit.', html: `<div class="dn-duo">${boule({ r: 'r', px: 34 })}<span class="dn-fleche">→</span>${boule({ r: m === 'double' ? '2r' : '3r', px: m === 'double' ? 68 : 90 })}</div>Si le rayon d’une boule ${m}, son volume est multiplié par {0}.`, trous: [nombre(z, { [m === 'double' ? 2 : 3]: 'Le rayon est au cube dans la formule.', [m === 'double' ? 4 : 9]: 'C’est pour les aires. Ici, r est au cube.', [m === 'double' ? 6 : 9]: 'Au cube : on multiplie trois fois par lui-même.' })], pourquoi: `${m === 'double' ? '2³ = 8' : '3³ = 27'} : le volume est multiplié par ${z}.` };
    },
    () => vf([
      ['Dans la formule du volume d’une boule, on utilise le diamètre.', false, 'On utilise le rayon.'], ['Le volume d’une boule de rayon 5 cm s’exprime en cm³.', true, ''],
      ['Le volume d’une boule de rayon 3 cm est exactement 36π cm³.', true, '4/3 × 27 = 36.', boule({ r: '3 cm' })], ['π × r² donne le volume d’une boule.', false, 'C’est l’aire d’un disque. Volume : 4/3 × π × r³.']
    ])
  ];

  /* ================= Partie III : agrandissements et réductions ================= */
  const P3 = [
    () => ({ consigne: 'Complète la propriété (rapport k).', html: 'Les longueurs sont multipliées par {0}, les aires par {1} et les volumes par {2}.', trous: [puis('k'), puis('k²', { k: 'Une aire, c’est longueur × largeur : k intervient deux fois.', '2k': 'k² = k × k.' }), puis('k³', { 'k²': 'Un volume a trois dimensions.', '3k': 'k³ = k × k × k.' })], etiquettes: ['k', 'k²', 'k³', '3k'], pourquoi: 'Longueurs × k, aires × k², volumes × k³.', taille: 5 }),
    () => { // tableau de l'exercice 5
      const [a, s, V0, p, q] = pick([[6, 20, 50, 2, 1], [6, 20, 40, 1, 2], [3, 9, 27, 1, 3], [4, 5, 2, 3, 1], [20, 300, 5000, 1, 10], [2, 7, 3, 10, 1]]), k = p / q, z = x => Math.round(x * 1e6) / 1e6;
      return { consigne: `Un solide est ${k > 1 ? 'agrandi' : 'réduit'} dans le rapport k = ${fr(p, q)}.`, html: `<table class="dn-tab dn-tab-exo"><tr><th></th><th>avant</th><th>après (${K} = ${frH(p, q)})</th></tr><tr><th>Arête</th><td>${a} cm</td><td>{0} cm</td></tr><tr><th>Aire d’une face</th><td>${s} cm²</td><td>{1} cm²</td></tr><tr><th>Volume</th><td>${fmt(V0)} cm³</td><td>{2} cm³</td></tr></table>`,
        trous: [L(z(a * k)), A(z(s * k * k), { [z(s * k)]: 'Les aires sont multipliées par k².' }), V(z(V0 * k ** 3), { [z(V0 * k)]: 'Les volumes sont multipliés par k³.', [z(V0 * k * k)]: 'k², c’est pour les aires.' })], pourquoi: `Longueur × ${fr(p, q)}, aire × ${fr(p * p, q * q)}, volume × ${fr(p ** 3, q ** 3)}.` };
    },
    () => { // rapport
      const c = pick([...CONES.map(x => [x, figCone]), ...PYR.map(x => [x, figPyr])]);
      return { consigne: 'Le coefficient de réduction.', html: `${c[1](c[0])}${leg(`SO = ${c[0].H} cm et SO′ = ${c[0].h} cm. Le plan est parallèle à la base.`)}Le petit solide de sommet S est une réduction du grand, de rapport ${K} = {0}.`, trous: [rap(c[0].p, c[0].q, { [c[0].H - c[0].h]: 'On divise les hauteurs, on ne les soustrait pas.' })], pourquoi: `k = SO′ ÷ SO = ${c[0].h} ÷ ${c[0].H} = ${fr(c[0].p, c[0].q)}.` };
    },
    () => { // volume du petit cône
      const c = pick(CONES);
      return { consigne: 'Le petit cône.', html: `${figCone(c)}${leg(`SO = ${c.H} cm, SO′ = ${c.h} cm. Le grand cône a un volume de ${pi(c.V)} cm³.`)}${K} = ${frH(c.p, c.q)}. Les volumes sont multipliés par {0}. Volume du petit cône : {1} cm³ (avec π).`,
        trous: [rapport((c.p / c.q) ** 3, { [(c.p / c.q) ** 2]: 'k², c’est pour les aires.', [c.p / c.q]: 'Pour les volumes, on multiplie par k³.', [3 * c.p / c.q]: 'k³ = k × k × k.' }, fr(c.p ** 3, c.q ** 3)), volPi(c.v, { [c.V * c.p / c.q]: 'Multiplie par k³, pas par k.', [c.V * (c.p / c.q) ** 2]: 'Multiplie par k³, pas par k².' })], pourquoi: `k³ = ${fr(c.p ** 3, c.q ** 3)} et ${pi(c.V)} × ${fr(c.p ** 3, c.q ** 3)} = ${pi(c.v)} cm³.`, aide: 'Le premier trou est une fraction (1/8) ou un décimal. Écris le volume avec π (12π ou 12 pi).', taille: 7 };
    },
    () => { // aire de la section
      const c = pick(PYR), B = c.c * c.c;
      return { consigne: 'L’aire de la section.', html: `${figPyr(c, { R: `${c.c} cm` })}${leg(`SO = ${c.H} cm, SO′ = ${c.h} cm. La base ABCD est un carré de ${c.c} cm de côté, d’aire ${B} cm².`)}${K} = ${frH(c.p, c.q)}. Aire de la section : {0} cm²`, trous: [A(c.c2 ** 2, { [B * c.p / c.q]: 'Les aires sont multipliées par k², pas par k.', [c.c2]: 'C’est le côté de la section.' })], pourquoi: `${B} × ${fr(c.p ** 2, c.q ** 2)} = ${fmt(c.c2 ** 2)} cm² (un carré de ${fmt(c.c2)} cm de côté).` };
    },
    () => { // tronc
      const c = pick(PYR);
      return { consigne: 'La pyramide tronquée.', html: `${figPyr(c, { R: `${c.c} cm` })}${leg(`SO = ${c.H} cm, SO′ = ${c.h} cm. La grande pyramide a un volume de ${fmt(c.V)} cm³ et ${K} = ${fr(c.p, c.q)}.`)}Petite pyramide : {0} cm³. Tronc de pyramide (ce qui reste) : {1} cm³.`, trous: [V(c.v, { [c.V * c.p / c.q]: 'Multiplie par k³, pas par k.', [Math.round(c.V * (c.p / c.q) ** 2 * 1e6) / 1e6]: 'k², c’est pour les aires.' }), V(c.reste, { [c.V + c.v]: 'On enlève la petite pyramide.' })], pourquoi: `${fmt(c.V)} × ${fr(c.p ** 3, c.q ** 3)} = ${fmt(c.v)} cm³ et ${fmt(c.V)} − ${fmt(c.v)} = ${fmt(c.reste)} cm³.` };
    },
    () => { // abreuvoir conique
      const [H, V0] = pick([[10, 80], [8, 160], [6, 40], [10, 240], [4, 800]]);
      return { consigne: 'L’abreuvoir conique est rempli à mi-hauteur.', html: `${cone({ H, R: H * .5, h: H / 2, bas: true, plein: '#9fd3f2', lab: { H: `${H} dm`, h: `${H / 2} dm` } })}${leg(`Plein, il contient ${V0} L. L’eau (en bleu) forme un petit cône de sommet S.`)}Coefficient de réduction : {0}. Il contient {1} L d’eau.`, trous: [rap(1, 2), V(V0 / 8, { [V0 / 2]: 'C’est le piège ! Les volumes sont multipliés par k³.', [V0 / 4]: 'k², c’est pour les aires.' })], pourquoi: `k = 1/2, k³ = 1/8 et ${V0} ÷ 8 = ${V0 / 8} L : un huitième seulement !` };
    },
    () => { // maquette
      const [H, P, V0] = pick([[12, 200, 5000], [8, 300, 2000], [20, 500, 7000], [15, 100, 3000]]);
      return { consigne: 'La maquette au 1/10 de la statue du T-rex.', html: `${dinos({ h: H, t: `${H} m` }, { h: H / 10, t: '?' })}${leg(`La statue mesure ${H} m, on l’a couverte avec ${P} L de peinture et ${fmt(V0)} L de béton la remplissent.`)}Maquette : hauteur {0} m, peinture {1} L, béton {2} L.`, trous: [L(H / 10), V(P / 100, { [P / 10]: 'La peinture dépend de l’aire : k² = 1/100.', [P / 1000]: 'La peinture dépend de l’aire, pas du volume.' }), V(V0 / 1000, { [V0 / 10]: 'Le béton dépend du volume : k³ = 1/1 000.', [V0 / 100]: 'Le béton dépend du volume : k³ = 1/1 000.' })], pourquoi: `Longueur ÷ 10 = ${fmt(H / 10)} m, aire ÷ 100 = ${fmt(P / 100)} L, volume ÷ 1 000 = ${fmt(V0 / 1000)} L.` };
    },
    () => { // retrouver k
      const vol = pick([true, false]), k = vol ? pick([2, 3, 10]) : pick([2, 3, 4, 5, 10]), n = vol ? k ** 3 : k * k;
      return { consigne: 'Retrouve le rapport d’agrandissement.', html: `Dans un agrandissement, ${vol ? 'les volumes' : 'les aires'} sont multipliés par ${fmt(n)}.<br>${K} = {0}`.replace('les aires sont multipliés', 'les aires sont multipliées'), trous: [rapport(k, { [n]: `C’est ${vol ? 'k³' : 'k²'} : cherche k.`, [n / 2]: `Cherche un nombre dont le ${vol ? 'cube' : 'carré'} vaut ${fmt(n)}.`, [n / 3]: `Cherche un nombre dont le ${vol ? 'cube' : 'carré'} vaut ${fmt(n)}.` })], pourquoi: `${k}${vol ? '³' : '²'} = ${fmt(n)}, donc k = ${k}.` };
    },
    () => { // bébé et adulte
      const [a, b, m] = pick([[2, 4, 50], [2, 6, 10], [1, 3, 20], [3, 6, 100], [1, 5, 8], [1, 2, 30]]), k = b / a;
      return { consigne: 'Le bébé devient grand, sans changer de forme.', html: `${dinos({ h: a, t: `${a} m` }, { h: b, t: `${b} m` })}${leg(`Le bébé pèse ${m} kg. La masse est proportionnelle au volume.`)}Coefficient d’agrandissement : {0}. Masse de l’adulte : {1} kg.`, trous: [rap(b, a, { [b - a]: 'On divise les hauteurs.' }), (t => ({ rep: t.rep, check: s => t.check(String(s).replace(/\s*kg$/i, '')) }))(nombre(m * k ** 3, { [m * k]: 'La masse suit le volume : × k³.', [m * k * k]: 'k², c’est pour les aires.' }))], pourquoi: `k = ${b} ÷ ${a} = ${k}, k³ = ${k ** 3} et ${m} × ${k ** 3} = ${fmt(m * k ** 3)} kg.` };
    },
    () => { // agrandissement ou réduction
      const [p, q] = pick([[1, 4], [2, 3], [5, 2], [7, 5], [3, 10], [4, 3]]), red = p < q;
      return { consigne: 'Agrandissement ou réduction ?', html: `Un solide est transformé dans le rapport ${K} = ${frH(p, q)}. C’est {0}.`, trous: [red ? mot(['une réduction', 'réduction'], { agrandissement: 'k est plus petit que 1.' }) : mot(['un agrandissement', 'agrandissement'], { reduction: 'k est plus grand que 1.' })], etiquettes: ['un agrandissement', 'une réduction'], pourquoi: red ? `${fr(p, q)} < 1 : réduction.` : `${fr(p, q)} > 1 : agrandissement.`, taille: 17 };
    },
    () => vf([
      ['Si les longueurs doublent, le volume double.', false, 'Le volume est multiplié par 2³ = 8.'], ['Si les longueurs sont divisées par 3, les aires sont divisées par 9.', true, '3² = 9.'],
      ['Un verre conique rempli à mi-hauteur est à moitié plein.', false, 'Il contient 1/8 de son volume.', cone({ H: 10, R: 5, h: 5, bas: true, plein: '#9fd3f2' })], ['Avec k = 0,1, les volumes sont divisés par 1 000.', true, '0,1³ = 0,001.'], ['Avec k = 2, les aires sont multipliées par 8.', false, 'Elles sont multipliées par 2² = 4.']
    ])
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8) };
  /* Les générateurs de questions, pour les vérifier un par un */
  C.exosGens = { p1: P1, p2: P2, p3: P3 };
  C.aideSaisie = 'Tape un nombre (1,5 ou 1.5 ou 3/2) ou un mot. L’unité est facultative.';
})(window.MJ);
