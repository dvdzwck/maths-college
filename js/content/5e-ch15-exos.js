/* Exercices (type A) du chapitre 15 de 5e « Calculer des volumes » : un par grande partie de la leçon de David,
   avec ses situations, sa fiche d'exercices et ses questions flash. Calculs faisables de tête.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, aide?, taille?, pourquoi }
   Toutes les écritures correctes sont acceptées : 3500 = 3 500 = 3500 cm³ = 3500 mL ; 0,5 = 1/2 ; 90π = 90 pi = 90 × π. */
(function (MJ) {
  const { pick, shuffle } = MJ.U;
  const { mot } = MJ.Dec;
  const { m, fmt, pi, v, convertir, vol, aire, long, volPi, volApprox, pave, cube, cubes, cylindre, prisme, PAVES, PRISMES, labPave, figPrisme } = MJ.Vol;
  const C = MJ.CONTENT['5e/ch15'];

  const serie = (gens, n) => shuffle(gens).slice(0, n).map(g => g());
  const AIDE_PI = 'Tape la valeur exacte avec π, par exemple 10π ou 10 pi.';
  const ouiNon = (ok, msg) => mot(ok ? ['oui', 'vrai'] : ['non', 'faux'], { [ok ? 'non' : 'oui']: msg });
  const V = v('V');

  /* Une conversion à trou, avec les erreurs classiques expliquées */
  const conv = (x, de, vers, why) => {
    const r = convertir(x, de, vers), n = r > x;
    const conseil = `D’une unité de volume à la suivante, on ${n ? 'multiplie' : 'divise'} par 1 000.`;
    return { html: `${m(x, de)} = {0} ${vers}`, trous: [vol(r, vers, { [r * 10]: conseil, [r / 10]: conseil, [r * 100]: conseil, [r / 100]: conseil })], pourquoi: why || `${m(x, de)} = ${m(r, vers)}.`, taille: 8 };
  };

  /* ================= Partie I : unités ================= */
  const P1 = [
    () => ({ consigne: 'Convertis.', ...conv(pick([4, 5, 2, 7, 1.5]), 'm³', 'dm³', '1 m³ = 1 000 dm³ : on multiplie par 1 000.') }),
    () => ({ consigne: 'Convertis.', ...conv(pick([2.4, 3.2, 6.5, 0.8, 9]), 'dm³', 'cm³', '1 dm³ = 1 000 cm³ : on multiplie par 1 000.') }),
    () => ({ consigne: 'Convertis.', ...conv(pick([7500, 8000, 250, 600, 12000]), 'cm³', 'dm³', '1 000 cm³ = 1 dm³ : on divise par 1 000.') }),
    () => ({ consigne: 'Convertis en unité de volume.', ...conv(pick([2.5, 3, 0.5, 4]), 'L', 'cm³', '1 L = 1 dm³ = 1 000 cm³.') }),
    () => ({ consigne: 'Convertis en litres.', ...conv(pick([1.2, 2, 50, 0.4]), 'm³', 'L', '1 m³ = 1 000 dm³ = 1 000 L.') }),
    () => ({ consigne: 'La canette.', ...conv(pick([33, 45, 25, 50, 75]), 'cL', 'cm³', '1 cL = 10 mL = 10 cm³.') }),
    () => ({ consigne: 'Convertis en litres.', ...conv(pick([500, 750, 250, 125, 1500]), 'mL', 'L', '1 000 mL = 1 L : on divise par 1 000.') }),
    () => { // unité adaptée
      const [t, u, why] = pick([['Une piscine : 500 {0}', 'm³', 'Une piscine se mesure en mètres cubes.'], ['Une goutte d’eau : 50 {0}', 'mm³', 'Une goutte est minuscule : 50 mm³ = 0,05 cm³.'], ['Une bouteille de soda : 1,5 {0}', 'L', 'Une contenance courante s’exprime en litres.'], ['Un dé à jouer : 3,4 {0}', 'cm³', 'Un dé a une arête d’environ 1,5 cm.']]);
      const formes = { 'm³': ['m³', 'm3', 'm^3', 'mètres cubes', 'mètre cube'], 'mm³': ['mm³', 'mm3', 'mm^3', 'millimètres cubes'], 'cm³': ['cm³', 'cm3', 'cm^3', 'centimètres cubes', 'mL'], L: ['L', 'litres', 'litre', 'dm³', 'dm3', 'dm^3'] }[u];
      const lis = s => String(s).toLowerCase().normalize('NFC').replace(/³|\^3/g, '3').replace(/\s+/g, ' ').trim();
      return { consigne: 'Choisis l’unité qui convient.', html: t, trous: [{ rep: u, check: s => ({ ok: formes.some(f => lis(f) === lis(s)), msg: 'Imagine la taille de l’objet à côté d’un cube de 1 cm, puis de 1 m d’arête.' }) }], etiquettes: ['mm³', 'cm³', 'L', 'm³'], pourquoi: why, taille: 6 };
    },
    () => ({ consigne: 'Complète la propriété.', html: 'Pour passer d’une unité de volume à l’unité immédiatement inférieure, on multiplie par {0}.', trous: [vol(1000, '', { 10: '10, c’est pour les longueurs.', 100: '100, c’est pour les aires.' })], pourquoi: 'Un cube de 1 dm d’arête contient 10 × 10 × 10 = 1 000 cubes de 1 cm.', taille: 6 }),
    () => { // litre et dm3
      const [t, bon, why] = pick([['1 L = 1 {0}', 'dm³', 'Un litre, c’est un cube de 10 cm d’arête.'], ['1 mL = 1 {0}', 'cm³', 'Un millilitre, c’est un cube de 1 cm d’arête.']]);
      const lis = s => String(s).toLowerCase().replace(/\s|\^/g, '').replace('³', '3');
      return { consigne: 'Litres et volumes.', html: t, trous: [{ rep: bon, check: s => ({ ok: lis(s) === lis(bon), msg: /²|2$/.test(s) ? 'C’est une unité d’aire !' : '1 L est le volume d’un cube de 10 cm d’arête.' }) }], etiquettes: ['mm³', 'cm³', 'dm³', 'm³'], pourquoi: why, taille: 6 };
    },
    () => { // ranger, comparer
      const [a, ua, b, ub] = pick([[2, 'dm³', 200, 'cm³'], [50, 'cL', 5, 'dm³'], [3, 'L', 3000, 'cm³'], [1, 'm³', 100, 'L'], [900, 'mL', 1, 'dm³'], [33, 'cL', 330, 'cm³']]);
      const x = convertir(a, ua, 'cm³'), y = convertir(b, ub, 'cm³');
      return { consigne: 'Compare.', html: `${m(a, ua)} {0} ${m(b, ub)}`, trous: [MJ.Aire.signe(x, y, 'Convertis d’abord les deux volumes en cm³.')], etiquettes: ['<', '=', '>'], pourquoi: `${m(a, ua)} = ${m(x, 'cm³')} et ${m(b, ub)} = ${m(y, 'cm³')}.`, taille: 4 };
    }
  ];

  /* ================= Partie II : pavé droit et cube ================= */
  const P2 = [
    () => { // compter les cubes
      const [L, l, h] = pick([[4, 3, 2], [5, 2, 3], [3, 3, 4], [5, 4, 2], [4, 2, 4], [6, 3, 2]]);
      return { consigne: 'Chaque petit cube a un volume de 1 cm³.', html: `${cubes(L, l, h)}Une couche contient {0} cubes. Il y a ${h} couches : ${V} = {1} cm³.`, trous: [vol(L * l, 'cm³'), vol(L * l * h, 'cm³', { [L * l + h]: 'On multiplie par le nombre de couches.' })],
        pourquoi: `${L} × ${l} = ${L * l} cubes par couche, et ${L * l} × ${h} = ${L * l * h}.`, taille: 4 };
    },
    ...[0, 1].map(() => () => { // volume d'un pavé
      const p = pick(PAVES);
      return { consigne: 'Calcule le volume du pavé droit.', html: `${pave({ ...p, lab: labPave(p) })}${V} = {0} cm³`, trous: [vol(p.V, 'cm³', { [p.L + p.l + p.h]: 'On multiplie les trois longueurs, on ne les ajoute pas.', [p.L * p.l]: 'C’est l’aire d’une face : il reste à multiplier par la troisième longueur.' })],
        pourquoi: `${p.L} × ${p.l} × ${p.h} = ${m(p.V, 'cm³')}.`, taille: 6 };
    }),
    () => { // avec un décimal
      const [L, l, h] = pick([[8, 5, 2.5], [4, 2.5, 3], [2, 1.5, 10], [10, 4, 0.5], [6, 0.5, 5]]), x = L * l * h;
      return { consigne: 'Regroupe bien les facteurs !', html: `${pave({ L, l, h, lab: { L: m(L, 'cm'), l: m(l, 'cm'), h: m(h, 'cm') } })}${V} = {0} cm³`, trous: [vol(x, 'cm³')], pourquoi: `${fmt(L)} × ${fmt(l)} × ${fmt(h)} = ${m(x, 'cm³')}.`, taille: 6 };
    },
    () => { // cube
      const c = pick([2, 3, 4, 5, 6, 10]);
      return { consigne: 'Calcule le volume du cube.', html: `${cube(c, c + ' cm')}${V} = {0} cm³`, trous: [vol(c ** 3, 'cm³', { [3 * c]: `${c}³ veut dire ${c} × ${c} × ${c}, pas 3 × ${c}.`, [c * c]: 'C’est l’aire d’une face.' })], pourquoi: `${c} × ${c} × ${c} = ${m(c ** 3, 'cm³')}.`, taille: 6 };
    },
    () => { // même unité
      const [L, l, h, x, why] = pick([['2 m', '80 cm', '50 cm', .8, '2 × 0,8 × 0,5 = 0,8 m³.'], ['3 m', '50 cm', '20 cm', .3, '3 × 0,5 × 0,2 = 0,3 m³.'], ['1 m', '40 cm', '50 cm', .2, '1 × 0,4 × 0,5 = 0,2 m³.']]);
      return { consigne: 'Attention aux unités : on veut des m³.', html: `${pave({ L: 9, l: 5, h: 4, lab: { L, l, h } })}${V} = {0} m³`, trous: [vol(x, 'm³')], aide: 'Convertis d’abord toutes les longueurs en mètres.', pourquoi: why, taille: 6 };
    },
    () => { // en litres
      const [L, l, h] = pick([[20, 10, 10], [30, 20, 10], [50, 20, 10], [10, 10, 10], [40, 10, 5]]), x = L * l * h;
      return { consigne: 'La cuve du labo.', html: `${pave({ L, l, h, lab: { L: L + ' cm', l: l + ' cm', h: h + ' cm' }, eau: 1 })}${V} = {0} cm³ = {1} L`, trous: [vol(x, 'cm³'), vol(x / 1000, 'L', { [x / 100]: '1 L = 1 000 cm³.', [x / 10]: '1 L = 1 000 cm³.' })], pourquoi: `${L} × ${l} × ${h} = ${m(x, 'cm³')}, et 1 L = 1 000 cm³.`, taille: 7 };
    },
    () => { // hauteur manquante
      const [L, l, h] = pick([[5, 4, 3], [10, 5, 4], [6, 5, 2], [10, 10, 7], [5, 2, 8]]), x = L * l * h;
      return { consigne: 'La hauteur manquante.', html: `${pave({ L, l, h, lab: { L: L + ' cm', l: l + ' cm', h: '?' } })}${V} = ${m(x, 'cm³')} : la hauteur mesure {0} cm.`, trous: [long(h, 'cm', { [x / L]: `Divise encore par ${l}.`, [x / l]: `Divise encore par ${L}.` })], pourquoi: `Aire de la base : ${L} × ${l} = ${L * l} cm², et ${x} ÷ ${L * l} = ${h} cm.`, taille: 5 };
    },
    () => ({ consigne: 'On double tout !', html: `${cube(2, '2 cm')}On double toutes les arêtes de ce cube. Son volume passe de 8 cm³ à {0} cm³ : il est multiplié par {1}.`, trous: [vol(64, 'cm³', { 16: 'La nouvelle arête mesure 4 cm : calcule 4 × 4 × 4.' }), vol(8, '', { 2: 'Pas par 2 : la longueur, la largeur et la hauteur doublent.', 6: '2 × 2 × 2, ce n’est pas 6.' })], pourquoi: '4 × 4 × 4 = 64 et 64 = 8 × 8 : le volume est multiplié par 2 × 2 × 2 = 8.', taille: 4 }),
    () => { // la piscine
      const [L, l, h] = pick([[10, 5, 2], [12, 5, 2], [10, 4, 1.5]]), x = L * l * h;
      return { consigne: 'La piscine.', html: `${pave({ L, l, h, lab: { L: m(L, 'm'), l: m(l, 'm'), h: m(h, 'm') }, eau: 1 })}Cette piscine contient {0} m³ d’eau, soit {1} L.`, trous: [vol(x, 'm³'), vol(x * 1000, 'L')], pourquoi: `${L} × ${l} × ${fmt(h)} = ${m(x, 'm³')}, et 1 m³ = 1 000 L.`, taille: 8 };
    }
  ];

  /* ================= Partie III : prisme droit ================= */
  const parType = b => PRISMES.filter(q => q.base === b);
  const deuxTemps = b => () => {
    const q = pick(parType(b)), noms = { trirect: 'un triangle rectangle', tri: 'un triangle', para: 'un parallélogramme' };
    return { consigne: `La base de ce prisme droit est ${noms[b]}.`, html: `${figPrisme(q)}Aire de la base : {0} cm²<br>${V} = {1} cm³`,
      trous: [aire(q.A, 'cm²', q.deux ? { [q.deux]: 'Pour un triangle, on divise par 2.' } : { [q.A / 2]: 'Pour un parallélogramme, on ne divise pas par 2.' }), vol(q.V, 'cm³', q.deux ? { [q.deux * q.H]: 'Tu as oublié de diviser par 2 dans l’aire du triangle.' } : {})],
      pourquoi: `Base : ${q.calc} = ${q.A} cm². Volume : ${q.A} × ${q.H} = ${m(q.V, 'cm³')}.`, taille: 6 };
  };
  const P3 = [
    () => ({ consigne: 'Complète la formule.', html: `${prisme({ base: 'tri', d: { b: 8, h: 6 }, H: 9, lab: v('h') })}Volume d’un prisme droit = {0} de la base × {1} du prisme`, trous: [mot(['aire'], { périmètre: 'Un périmètre est une longueur.', volume: 'Le volume, c’est ce qu’on cherche.' }), mot(['hauteur', 'longueur'])], etiquettes: ['aire', 'périmètre', 'hauteur', 'volume'], pourquoi: `${V} = aire de la base × ${v('h')}.`, taille: 10 }),
    () => { // aire de base donnée
      const [A, H, forme] = pick([[35, 9, 'penta'], [12, 5, 'penta'], [20, 7, 'elle'], [40, 6, 'elle'], [25, 4, 'penta'], [15, 10, 'elle']]);
      return { consigne: 'On connaît déjà l’aire de la base.', html: `${prisme({ base: 'aire', d: { forme, t: A + ' cm²' }, H, lab: H + ' cm' })}${V} = {0} cm³`, trous: [vol(A * H, 'cm³', { [A + H]: 'On multiplie, on n’ajoute pas.', [A * H / 2]: 'L’aire de la base est déjà calculée : pas besoin de diviser par 2.' })], pourquoi: `${A} × ${H} = ${m(A * H, 'cm³')}.`, taille: 6 };
    },
    deuxTemps('trirect'), deuxTemps('trirect'), deuxTemps('tri'), deuxTemps('para'),
    () => { // hauteur manquante (questions flash)
      const [A, H] = pick([[20, 5], [12, 10], [30, 4], [15, 6], [25, 8]]);
      return { consigne: 'La hauteur manquante.', html: `${prisme({ base: 'aire', d: { forme: 'penta', t: A + ' cm²' }, H, lab: '?' })}${V} = ${m(A * H, 'cm³')} : la hauteur du prisme mesure {0} cm.`, trous: [long(H, 'cm')], pourquoi: `${A * H} ÷ ${A} = ${H} cm.`, taille: 5 };
    },
    () => { // demi-pavé (la part de gâteau)
      const [a, b, H] = pick([[10, 6, 5], [8, 5, 10], [20, 10, 4]]), x = a * b * H;
      return { consigne: 'La part de gâteau.', html: `${prisme({ base: 'trirect', d: { a, b, ta: a + ' cm', tb: b + ' cm' }, H, lab: H + ' cm' })}Le gâteau entier était un pavé de ${m(x, 'cm³')}. On l’a coupé en deux suivant une diagonale. Volume de cette part : {0} cm³.`, trous: [vol(x / 2, 'cm³', { [x]: 'C’est le volume du gâteau entier.' })], pourquoi: `La moitié du pavé : ${fmt(x)} ÷ 2 = ${m(x / 2, 'cm³')}.`, taille: 6 };
    },
    () => { // la tente
      const [b, h, H] = pick([[2, 1.5, 3], [2, 1, 2.5], [1.5, 2, 2]]), A = b * h / 2;
      return { consigne: 'La tente du labo de terrain.', html: `${prisme({ base: 'tri', d: { b, h, tb: m(b, 'm'), th: m(h, 'm') }, H, lab: m(H, 'm') })}Aire du triangle : {0} m²<br>Volume d’air dans la tente : {1} m³`, trous: [aire(A, 'm²', { [2 * A]: 'Pour un triangle, on divise par 2.' }), vol(A * H, 'm³', { [2 * A * H]: 'Tu as oublié de diviser par 2 dans l’aire du triangle.' })], pourquoi: `${fmt(b)} × ${fmt(h)} ÷ 2 = ${m(A, 'm²')}, puis ${fmt(A)} × ${fmt(H)} = ${m(A * H, 'm³')}.`, taille: 6 };
    },
    () => ({ consigne: 'La maison : un pavé et un toit en prisme.', html: `Le pavé a un volume de 240 m³. Le toit est un prisme droit : sa base est un triangle d’aire 10 m² et sa hauteur (la longueur du toit) est 10 m.<br>Volume du toit : {0} m³<br>Volume total : {1} m³`, trous: [vol(100, 'm³'), vol(340, 'm³')], pourquoi: '10 × 10 = 100 m³, puis 240 + 100 = 340 m³.', taille: 6 })
  ];

  /* ================= Partie IV : cylindre ================= */
  const CYL = [[1, 10], [2, 5], [3, 10], [2, 10], [5, 4], [5, 2], [10, 3], [4, 5], [3, 5], [4, 10]];
  const msgCyl = (r, h) => ({ [2 * r * h]: `r × r, c’est ${r} × ${r}, pas 2 × ${r}.`, [r * h]: `L’aire du disque est π × ${r} × ${r}.`, [r * r]: 'C’est l’aire de la base : multiplie par la hauteur.', [4 * r * r * h]: 'Attention à ne pas confondre rayon et diamètre.' });
  const P4 = [
    () => ({ consigne: 'Complète la formule.', html: `${cylindre({ r: 4, h: 6, lab: { r: v('r'), h: v('h') } })}Volume d’un cylindre = π × {0} × {1} × {2}`,
      verifier: vals => { const t = vals.map(x => x.trim().toLowerCase()), attendu = ['h', 'r', 'r'], ok = [...t].sort().join() === attendu.join(); return t.map(x => ({ ok: ok || (x === 'r' && t.filter(y => y === 'r').length <= 2) || (x === 'h' && t.filter(y => y === 'h').length === 1), msg: 'L’aire du disque de base est π × r × r.' })); },
      trous: ['r', 'r', 'h'].map(x => ({ rep: x, check: s => ({ ok: s.trim().toLowerCase() === x }) })), etiquettes: ['r', 'h', '2', 'd'], pourquoi: `Aire du disque de base (π × ${v('r')} × ${v('r')}) × hauteur ${v('h')}.`, taille: 4 }),
    ...[0, 1].map(() => () => { // volume exact
      const [r, h] = pick(CYL), k = r * r * h;
      return { consigne: 'Donne la valeur exacte du volume.', html: `${cylindre({ r, h, lab: { r: r + ' cm', h: h + ' cm' } })}${V} = {0} cm³`, trous: [volPi(k, 'cm³', msgCyl(r, h))], aide: AIDE_PI, pourquoi: `π × ${r} × ${r} × ${h} = ${pi(k)} cm³.`, taille: 8 };
    }),
    () => { // diamètre donné
      const [r, h] = pick([[5, 3], [3, 10], [1, 8], [2, 10], [4, 5], [5, 10]]), k = r * r * h;
      return { consigne: 'Attention, on donne le diamètre !', html: `${cylindre({ r, h, lab: { d: 2 * r + ' cm', h: h + ' cm' } })}Rayon : {0} cm<br>Volume exact : {1} cm³`, trous: [long(r, 'cm', { [2 * r]: 'C’est le diamètre : le rayon est sa moitié.' }), volPi(k, 'cm³', msgCyl(r, h))], aide: AIDE_PI, pourquoi: `Rayon : ${2 * r} ÷ 2 = ${r} cm. Volume : π × ${r} × ${r} × ${h} = ${pi(k)} cm³.`, taille: 8 };
    },
    () => { // aire de base connue
      const [A, h] = pick([[50, 4], [20, 6], [30, 5], [80, 10], [12, 5]]);
      return { consigne: 'On connaît l’aire du disque de base.', html: `${cylindre({ r: 4, h: 6, lab: { aire: `base : ${A} cm²`, h: h + ' cm' } })}${V} = {0} cm³`, trous: [vol(A * h, 'cm³')], pourquoi: `${A} × ${h} = ${m(A * h, 'cm³')}.`, taille: 6 };
    },
    () => { // valeur approchée
      const [r, h] = pick([[10, 1], [1, 10], [2, 5], [5, 4], [10, 10], [2, 25]]), k = r * r * h;
      return { consigne: 'Donne une valeur approchée à l’unité (π ≈ 3,14).', html: `${cylindre({ r, h, lab: { r: r + ' cm', h: h + ' cm' } })}${V} = ${pi(k)} ≈ {0} cm³`, trous: [volApprox(k, 'cm³')], aide: 'Tape un nombre, par exemple 31.', pourquoi: `${k} × 3,14 = ${fmt(k * 3.14)}, donc environ ${fmt(Math.round(k * Math.PI))} cm³.`, taille: 6 };
    },
    () => { // le verre et la canette
      const [d, h, k, app, c, ok] = pick([[6, 10, 90, 283, 33, false], [8, 10, 160, 502, 33, true], [10, 10, 250, 785, 75, true], [4, 10, 40, 126, 25, false]]);
      return { consigne: 'Le verre et la canette.', html: `${cylindre({ r: d / 2, h, lab: { d: d + ' cm', h: h + ' cm' } })}Ce verre a un volume de ${pi(k)} ≈ ${app} cm³. ${c} cL = {0} cm³.<br>Peut-on y verser ${c} cL ? {1}`, trous: [vol(c * 10, 'cm³', { [c]: '1 cL = 10 cm³.' }), ouiNon(ok, `Compare ${app} cm³ et ${c * 10} cm³.`)], etiquettes: ['oui', 'non', String(c * 10), String(c)], pourquoi: `${c} cL = ${c * 10} cm³ : c’est ${ok ? 'moins' : 'plus'} que ${app} cm³.`, taille: 6 };
    },
    () => { // hauteur manquante
      const [A, h] = pick([[20, 5], [50, 6], [10, 9], [25, 4], [30, 7]]);
      return { consigne: 'La hauteur manquante.', html: `${cylindre({ r: 4, h: 6, lab: { aire: `base : ${A} cm²`, h: '?' } })}${V} = ${m(A * h, 'cm³')} : la hauteur mesure {0} cm.`, trous: [long(h, 'cm')], aide: 'Tape un nombre.', pourquoi: `${A * h} ÷ ${A} = ${h} cm.`, taille: 5 };
    },
    () => { // doubler la hauteur, doubler le rayon
      const [t, x, why] = pick([['la hauteur', 2, 'La base ne change pas : le volume est multiplié par 2.'], ['le rayon', 4, 'r est compté deux fois dans π × r × r × h : 2 × 2 = 4.']]);
      return { consigne: 'On double !', html: `${cylindre({ r: 3, h: 6, lab: { r: v('r'), h: v('h') } })}On double <strong>${t}</strong> de ce cylindre, sans changer le reste. Son volume est multiplié par {0}.`, trous: [vol(x, '', x === 4 ? { 2: 'Le rayon est compté deux fois dans la formule.' } : { 4: 'Seule la hauteur double.', 8: 'Seule la hauteur double.' })], aide: 'Tape un nombre.', pourquoi: why, taille: 4 };
    },
    () => { // aire de base exacte
      const r = pick([2, 3, 4, 5, 6, 10]);
      return { consigne: 'D’abord la base.', html: `${cylindre({ r: 4, h: 5, lab: { r: r + ' cm' } })}Aire exacte du disque de base : {0} cm²`, trous: [MJ.Aire.exact(r * r, { [2 * r]: '2 × π × r, c’est la longueur du cercle.' }, { genre: 'A' })], aide: AIDE_PI, pourquoi: `π × ${r} × ${r} = ${pi(r * r)} cm².`, taille: 8 };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8), p4: () => serie(P4, 8) };
  C.exosGens = { p1: P1, p2: P2, p3: P3, p4: P4 };   // pour les vérifications automatiques
  C.aideSaisie = 'Tape un nombre, avec ou sans espace (3 500 ou 3500), avec une virgule si besoin (0,5).';
})(window.MJ);
