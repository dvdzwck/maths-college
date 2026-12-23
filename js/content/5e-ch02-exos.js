/* Exercices (type A) du chapitre 2 de 5e « Utiliser les triangles ».
   Un exercice par grande partie de la leçon de David (I. Construire, II. Somme des angles, III. Droites remarquables),
   avec ses exemples, ses questions flash et son interrogation. Les calculs restent faisables de tête.
   Chaque question montre sa figure, avec les lettres, les mesures utiles et l'unité.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Écritures acceptées : 35 = 35° ; 4 = 4 cm ; 12 = 12 cm² ; AB = BA = [AB] ; EDF = FDE ; majuscules et accents ignorés. */
(function (MJ) {
  const { pick, shuffle } = MJ.U;
  const { fmt, v, ang, mes, mot, vraiFaux, nomAngle } = MJ.Angl;
  const { fig, deAngles, deCotes, noms, pose, remarquable, REM, WHY_REM, WHY_IMP, troisCotes, pourquoi3, baguettes, figAire, figMediane, figCirconscrit, num, seg } = MJ.Tri;
  const C = MJ.CONTENT['5e/ch02'];
  const serie = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  const nom = N => v(N.join(''));
  const de = t => (/^[aeiouhéè]/i.test(t) ? 'd’' : 'de ') + t;
  /* Côtés « jolis » d'un triangle bien proportionné : [01, 12, 20] */
  const COTES = [[5, 3.5, 4], [6, 4, 5], [7, 5, 6], [6, 5, 4], [8, 5, 6], [7, 6, 4], [6, 4.5, 5.5]];

  /* ================= Partie I : construire un triangle ================= */
  const inegalite = type => () => {
    const T = troisCotes(type), L = shuffle([T.a, T.b, T.c]), S = T.a + T.b;
    return { consigne: 'Peut-on construire ce triangle ?', html: `${baguettes(L)}Le plus grand côté mesure {0} cm. Somme des deux autres : {1} cm.<br>Le triangle est {2}.`,
      trous: [num(T.c), num(S, 'L', { [T.a + T.b + T.c]: 'Additionne seulement les deux plus petits côtés.' }), mot([{ possible: 'constructible', aplati: 'aplati', impossible: 'impossible' }[type]], { constructible: 'Compare le plus grand côté à la somme.', impossible: 'Compare le plus grand côté à la somme.', aplati: 'Aplati : seulement quand les deux nombres sont égaux.' })],
      etiquettes: [...new Set([T.c, S, T.a + T.c].map(fmt)), 'constructible', 'aplati', 'impossible'], pourquoi: pourquoi3(T), taille: 13 };
  };
  const P1 = [
    inegalite('possible'), inegalite('impossible'), inegalite('aplati'),
    () => { // trois longueurs : compas et rayons
      const [c01, c12, c20] = pick(COTES), N = noms(), [a, b, c] = N;
      return { consigne: `On veut construire ${nom(N)}. Le côté [${a}${b}] est déjà tracé.`, html: `${fig({ pts: deCotes(c01, c20, c12), noms: N, cotes: [`${fmt(c01)} cm`, `${fmt(c12)} cm`, `${fmt(c20)} cm`] })}Arc de centre ${v(a)} : rayon {0} cm.<br>Arc de centre ${v(b)} : rayon {1} cm.`,
        trous: [num(c20, 'L', { [c12]: `Depuis ${a}, on reporte la longueur ${a}${c}.`, [c01]: `[${a}${b}] est déjà tracé.` }), num(c12, 'L', { [c20]: `Depuis ${b}, on reporte la longueur ${b}${c}.`, [c01]: `[${a}${b}] est déjà tracé.` })],
        pourquoi: `${c} est à ${fmt(c20)} cm de ${a} et à ${fmt(c12)} cm de ${b} : il est à l’intersection des deux arcs.` };
    },
    () => { // quel instrument ?
      const N = noms(), k = pick([0, 1, 2]);
      const f = [() => { const [x, y, z] = pick(COTES); return fig({ pts: deCotes(x, z, y), noms: N, cotes: [x, y, z].map(t => `${fmt(t)} cm`) }); },
        () => fig({ pts: deCotes(6, 5, 5.2), noms: N, cotes: ['6 cm', null, '5 cm'], angles: ['55°'] }),
        () => fig({ pts: deAngles(40, 65), noms: N, cotes: ['7 cm'], angles: ['40°', '65°'] })][k]();
      return { consigne: 'La règle graduée, et quoi d’autre ?', html: `${f}On connaît ${['les trois longueurs', 'deux longueurs et l’angle compris entre elles', 'une longueur et les deux angles adjacents'][k]}. Après avoir tracé un côté à la règle, on utilise le {0}.`,
        trous: [mot(k ? ['rapporteur'] : ['compas'], { compas: 'Il faut d’abord tracer un angle.', rapporteur: 'On ne connaît aucun angle.', équerre: 'Il n’y a pas d’angle droit à tracer.' })], etiquettes: shuffle(['compas', 'rapporteur', 'équerre']),
        pourquoi: k ? 'Un angle se trace au rapporteur.' : 'On reporte les deux autres longueurs au compas.', taille: 12 };
    },
    () => { // l'inégalité triangulaire
      const f = baguettes([6, 4, 3]);
      return { consigne: 'Complète la propriété.', html: `${f}On peut construire un triangle si la longueur du plus grand côté est {0} à la {1} des longueurs des deux autres.`,
        trous: [mot(['inférieure', 'inférieur', 'plus petite'], { supérieure: 'Regarde les baguettes : 6 et 4 + 3.' }), mot(['somme'])], etiquettes: shuffle(['inférieure', 'supérieure', 'somme', 'différence']), pourquoi: '6 < 4 + 3 = 7 : les deux petites baguettes sont assez longues pour se rejoindre.', taille: 12 };
    },
    () => { // l'angle compris
      const N = noms(), [a, b, c] = N;
      return { consigne: 'Nomme l’angle avec trois lettres.', html: `${fig({ pts: deAngles(pick([50, 60, 70]), 50, pose()), noms: N, cotes: ['6 cm', null, '5 cm'], angles: [{ txt: ' ' }] })}Pour construire ${nom(N)} avec ${a}${b} = 6 cm et ${a}${c} = 5 cm, il faut aussi connaître l’angle compris entre ces deux côtés : l’angle {0}.`,
        trous: [nomAngle(b + a + c)], pourquoi: `Le sommet commun aux deux côtés est ${a} : c’est l’angle ${ang(b + a + c)}.` };
    },
    () => { // le plus grand côté
      const N = noms(), L = pick(COTES), i = L.indexOf(Math.max(...L)), S = [N[0] + N[1], N[1] + N[2], N[2] + N[0]], s = L.reduce((x, y) => x + y, 0) - L[i];
      return { consigne: 'Vérifie l’inégalité triangulaire.', html: `${fig({ pts: deCotes(L[0], L[2], L[1], pose()), noms: N, cotes: L.map(t => `${fmt(t)} cm`) })}Le plus grand côté est {0}. La somme des deux autres longueurs vaut {1} cm.`,
        trous: [seg(S[i], 'Compare les trois longueurs.'), num(s, 'L', { [s + L[i]]: 'N’ajoute pas le plus grand côté.' })], pourquoi: `${fmt(L[i])} < ${fmt(s)} : le triangle est constructible.` };
    },
    () => { // points alignés : quelle longueur ?
      const a = pick([3, 4, 5, 2.5, 5.2]), b = a === 5.2 ? 2.8 : a === 2.5 ? pick([4.5, 3.5]) : pick([2, 6, 4.5]), N = noms(), [x, y, z] = N, F = MJ.Angl.dessin(), k = 220 / (a + b), Z = [a * k, 0];
      F.ligne([0, 0], 0, 0, 220).texte([a * k / 2, 16], `${fmt(a)} cm`).texte([(a + b / 2) * k, 16], `${fmt(b)} cm`).point([0, 0], x, 235).point([220, 0], y, 305).point(Z, z, 270);
      return { consigne: 'Un triangle aplati.', html: `${F.svg({ classe: 'ru-fig', aria: 'Trois points alignés' })}${x}${z} = ${fmt(a)} cm et ${z}${y} = ${fmt(b)} cm. Le triangle ${nom(N)} est aplati quand ${x}${y} = {0} cm : les trois points sont alors {1}.`,
        trous: [num(a + b), mot(['alignés'], { confondus: 'Ils sont à des endroits différents.' })], etiquettes: shuffle([...new Set([a + b, Math.abs(a - b) || 1].map(fmt)), 'alignés', 'confondus']), pourquoi: `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)} : le point ${z} est sur le segment [${x}${y}].`, taille: 10 };
    }
  ];

  /* ================= Partie II : la somme des angles ================= */
  const P2 = [
    () => { // la propriété
      return { consigne: 'Complète la propriété.', html: `${fig({ pts: deAngles(65, 50, pose()), noms: noms(), angles: [{ txt: ' ' }, { txt: ' ', c: MJ.Angl.BLEU }, { txt: ' ', c: MJ.Angl.VERT }] })}Dans un triangle, la {0} des mesures des trois angles est égale à {1}°.`,
        trous: [mot(['somme']), mes(180)], etiquettes: shuffle(['somme', 'différence', '180', '90', '360']), pourquoi: 'Mis côte à côte, les trois coins d’un triangle forment un angle plat : 180°.', taille: 12 };
    },
    ...[0, 1].map(() => () => { // le troisième angle
      const [a, b] = pick([[50, 60], [38, 97], [45, 70], [48, 75], [30, 110], [80, 55], [65, 45], [40, 85], [100, 35], [72, 58]]), c = 180 - a - b, N = noms();
      return { consigne: 'Calcule le troisième angle.', html: `${fig({ pts: deAngles(a, b, pose()), noms: N, angles: [`${a}°`, `${b}°`, '?'] })}${ang(N[0])} + ${ang(N[1])} = {0}° &nbsp; donc ${ang(N[2])} = {1}°`,
        trous: [mes(a + b), mes(c, { [a + b]: 'Enlève cette somme de 180°.', [c + 10]: 'Attention à la retenue.' })], pourquoi: `180 − (${a} + ${b}) = 180 − ${a + b} = ${c}°.` };
    }),
    () => { // triangle rectangle
      const a = pick([27, 35, 40, 25, 30, 55, 60, 48]), N = noms();
      return { consigne: `${nom(N)} est rectangle en ${v(N[0])}.`, html: `${fig({ pts: deAngles(90, a, pose()), noms: N, angles: ['droit', `${a}°`, '?'] })}Les deux angles aigus sont {0}, donc ${ang(N[2])} = {1}°.`,
        trous: [mot(['complémentaires', 'complémentaire'], { supplémentaires: 'Supplémentaires : la somme vaut 180°. Ici elle vaut 90°.' }), mes(90 - a, { [180 - a]: 'N’oublie pas l’angle droit : 90°.' })], etiquettes: shuffle(['complémentaires', 'supplémentaires', String(90 - a), String(180 - a)]), pourquoi: `90 − ${a} = ${90 - a}°.`, taille: 16 };
    },
    () => { // isocèle : du sommet à la base
      const s = pick([40, 80, 20, 100, 50, 70, 120, 30]), b = (180 - s) / 2, N = noms();
      return { consigne: `${nom(N)} est isocèle en ${v(N[2])}.`, html: `${fig({ pts: deAngles(b, b, 0, 190), noms: N, angles: ['?', '?', `${s}°`], ticks: [0, 1, 1] })}180 − ${s} = {0} &nbsp; donc ${ang(N[0])} = ${ang(N[1])} = {1}°`,
        trous: [mes(180 - s), mes(b, { [180 - s]: 'C’est la somme des deux angles à la base : partage-la en deux.' })], pourquoi: `Les angles à la base sont égaux : ${180 - s} ÷ 2 = ${fmt(b)}°.` };
    },
    () => { // isocèle : de la base au sommet
      const b = pick([30, 40, 45, 50, 52, 64, 65, 70, 75]), s = 180 - 2 * b, N = noms();
      return { consigne: `${nom(N)} est isocèle en ${v(N[2])}.`, html: `${fig({ pts: deAngles(b, b, 0, 190), noms: N, angles: [`${b}°`, null, '?'], ticks: [0, 1, 1] })}${ang(N[1])} = {0}° &nbsp; et ${ang(N[2])} = {1}°`,
        trous: [mes(b, { [180 - b]: 'Les angles à la base ont la même mesure.' }), mes(s, { [180 - b]: 'Il y a deux angles à la base : enlève-les tous les deux.', [b]: 'Les deux angles égaux sont ceux de la base.' })], pourquoi: `Angles à la base égaux : ${b}°. Au sommet : 180 − 2 × ${b} = ${s}°.` };
    },
    () => { // équilatéral
      const N = noms();
      return { consigne: `${nom(N)} est équilatéral.`, html: `${fig({ pts: deAngles(60, 60, pose()), noms: N, ticks: [1, 1, 1], angles: ['?', '?', '?'] })}Ses trois angles sont égaux : 180 ÷ {0} = {1}°`,
        trous: [mes(3), mes(60)], pourquoi: '180 ÷ 3 = 60 : chaque angle mesure 60°.', taille: 4 };
    },
    () => { // rectangle isocèle
      const N = noms();
      return { consigne: `${nom(N)} est rectangle et isocèle en ${v(N[0])}.`, html: `${fig({ pts: deAngles(90, 45, pose()), noms: N, angles: ['droit', '?', '?'], ticks: [1, 0, 1] })}${ang(N[1])} + ${ang(N[2])} = {0}° &nbsp; donc ${ang(N[1])} = ${ang(N[2])} = {1}°`,
        trous: [mes(90, { 180: 'L’angle droit compte déjà pour 90°.' }), mes(45, { 90: 'Partage 90° en deux angles égaux.' })], pourquoi: 'Les angles aigus sont égaux et leur somme vaut 90° : 90 ÷ 2 = 45°.' };
    },
    () => { // la démonstration
      const pts = deAngles(62, 40), H = MJ.Tri.pied(pts[2], pts[0], pts[1]);
      const f = fig({ pts, noms: ['A', 'B', 'C'], avant: F => { MJ.Tri.poly(F, [pts[0], H, pts[2]], '#ffd54f'); MJ.Tri.poly(F, [H, pts[1], pts[2]], '#9ccc65'); }, plus: F => { MJ.Tri.segment(F, pts[2], H, { c: MJ.Angl.BLEU }); MJ.Tri.droit(F, H, 0, MJ.Angl.BLEU); MJ.Tri.droit(F, H, 90, MJ.Angl.BLEU); F.point(H, 'H', 270); } });
      return { consigne: 'Complète la démonstration.', html: `${f}Les angles des deux triangles rectangles font en tout 180 + 180 = {0}°. On enlève les deux angles {1} en H : il reste {2}°.`,
        trous: [mes(360), mot(['droits', 'droit']), mes(180, { 270: 'Il y a deux angles droits à enlever.' })], etiquettes: shuffle(['360', '180', '270', 'droits', 'aigus']), pourquoi: '360 − 90 − 90 = 180° : c’est la somme des angles de ABC.', taille: 8 };
    },
    () => { // possible ou pas ?
      const [t, ok, why, f] = pick([
        ['Un triangle peut avoir deux angles obtus', false, 'Deux angles obtus font déjà plus de 180°.', [120, 35]], ['Un triangle peut avoir deux angles droits', false, 'Deux angles droits font déjà 180° : il ne reste rien pour le troisième.', [90, 40]],
        ['Un triangle peut avoir trois angles aigus', true, 'Par exemple 60°, 60° et 60°.', [70, 60]], ['Un triangle rectangle peut être isocèle', true, 'Avec des angles de 90°, 45° et 45°.', [90, 45]], ['Un triangle peut avoir un angle de 120° et un angle de 70°', false, '120 + 70 = 190 : c’est plus que 180°.', [120, 30]]]);
      return { consigne: 'Vrai ou faux ? Pense à la somme des angles.', html: `${fig({ pts: deAngles(f[0], f[1]), noms: ['A', 'B', 'C'], angles: [f[0] === 90 ? 'droit' : `${f[0]}°`, `${f[1]}°`, `${180 - f[0] - f[1]}°`] })}<small>Dans le triangle dessiné, la somme fait bien 180°.</small><br>${t} : {0}`,
        trous: [vraiFaux(ok)], etiquettes: ['vrai', 'faux'], pourquoi: why, taille: 5 };
    },
    () => { // rectangle avec un angle double de l'autre (interrogation)
      return { consigne: `${v('GHI')} est rectangle en ${v('H')} et l’angle ${ang('G')} est le double de l’angle ${ang('I')}.`, html: `${fig({ pts: deAngles(90, 30), noms: ['H', 'I', 'G'], angles: ['droit', '?', { txt: '2 × ?' }] })}3 fois l’angle ${ang('I')} font 90°, donc ${ang('I')} = {0}° et ${ang('G')} = {1}°`,
        trous: [mes(30, { 45: 'Les deux angles ne sont pas égaux.' }), mes(60, { 45: 'Les deux angles ne sont pas égaux.' })], pourquoi: '90 ÷ 3 = 30° et 2 × 30 = 60°. On vérifie : 30 + 60 = 90.' };
    }
  ];

  /* ================= Partie III : les droites remarquables ================= */
  const reconnaitre = type => () => {
    const R = remarquable(type, { obtus: type === 'hauteur' && Math.random() < .4 }), [a, b, c] = R.N;
    const suite = type === 'mediatrice' ? `du segment [${a}${b}]` : `issue ${de(c)}`;
    const msgs = Object.fromEntries(Object.keys(REM).filter(k => k !== type).map(k => [REM[k], WHY_IMP[k]]));
    return { consigne: 'Reconnais la droite rouge.', html: `${R.svg}Dans le triangle ${nom(R.N)}, la droite rouge est la {0} ${suite}.`, trous: [mot([REM[type]], msgs)], etiquettes: ['médiatrice', 'hauteur', 'médiane'], pourquoi: WHY_REM[type], taille: 12 };
  };
  const P3 = [
    reconnaitre('mediatrice'), reconnaitre('hauteur'), reconnaitre('mediane'),
    () => { // définitions
      const type = pick(['mediatrice', 'hauteur', 'mediane']), R = remarquable(type);
      const [t, a, b] = { mediatrice: ['La médiatrice d’un segment est la droite {0} à ce segment en son {1}.', ['perpendiculaire', 'orthogonale'], ['milieu']], hauteur: ['Une hauteur passe par un {0} et est {1} au côté opposé.', ['sommet'], ['perpendiculaire', 'orthogonale']], mediane: ['Une médiane passe par un {0} et par le {1} du côté opposé.', ['sommet'], ['milieu']] }[type];
      return { consigne: 'Complète la définition.', html: `${R.svg}${t}`, trous: [mot(a), mot(b)], etiquettes: shuffle(['perpendiculaire', 'parallèle', 'milieu', 'sommet']), pourquoi: WHY_REM[type], taille: 16 };
    },
    () => { // cercle circonscrit
      const N = pick([['A', 'B', 'C'], ['R', 'S', 'T'], ['K', 'L', 'M']]);
      return { consigne: 'Complète la propriété.', html: `${figCirconscrit({ noms: N, droites: 3 })}Les trois {0} (en bleu) se coupent en O. O est le centre du cercle {1} au triangle.`,
        trous: [mot(['médiatrices', 'médiatrice'], { hauteurs: 'Regarde le codage : milieux et angles droits.', médianes: 'Regarde le codage : milieux et angles droits.' }), mot(['circonscrit'])], etiquettes: shuffle(['médiatrices', 'hauteurs', 'médianes', 'circonscrit', 'aplati']), pourquoi: 'O est à égale distance des trois sommets : le cercle de centre O passe par les trois.', taille: 13 };
    },
    () => { // OA = OB = OC
      const r = pick([3, 4, 5, 6, 2.5, 4.5]);
      return { consigne: 'O est le centre du cercle circonscrit au triangle ABC.', html: `${figCirconscrit({ noms: ['A', 'B', 'C'], rayons: [`${fmt(r)} cm`, '', ''] })}OA = ${fmt(r)} cm, donc OB = {0} cm et OC = {1} cm.`,
        trous: [num(r, 'L', { [2 * r]: 'OB est un rayon, comme OA.' }), num(r, 'L', { [2 * r]: 'OC est un rayon, comme OA.' })], pourquoi: `OA, OB et OC sont trois rayons du même cercle : ${fmt(r)} cm.` };
    },
    () => { // triangle rectangle
      const c = pick([6, 8, 10, 12, 7, 9]);
      return { consigne: 'ABC est rectangle en C. O est le centre de son cercle circonscrit.', html: `${figCirconscrit({ noms: ['A', 'B', 'C'], rect: true, cotes: `${c} cm` })}O est le {0} de l’hypoténuse [AB]. Le rayon du cercle mesure {1} cm.`,
        trous: [mot(['milieu', 'centre']), num(c / 2, 'L', { [c]: 'C’est le diamètre.' })], etiquettes: shuffle(['milieu', 'sommet', fmt(c / 2), String(c)]), pourquoi: `${c} ÷ 2 = ${fmt(c / 2)} cm.`, taille: 8 };
    },
    ...[0, 1].map(() => () => { // aire
      const [B, h, piege] = pick([[6, 4, 5], [10, 2.5, 4], [8, 5, 6], [6, 3.5, 4], [10, 6, 7], [8.4, 5, 6], [7, 4, 5], [12, 5, 6], [9, 4, 5]]), A = B * h / 2, N = noms();
      return { consigne: 'Calcule l’aire du triangle.', html: `${figAire(B, h, { noms: N, pied: N.includes('H') ? 'J' : 'H', piege })}Aire = {0} × {1} ÷ 2 = {2} cm²`,
        trous: [num(B), num(h, 'L', { [piege]: 'Ce côté n’est pas perpendiculaire à la base : prends la hauteur, en rouge.' }), num(A, 'A', { [B * h]: 'N’oublie pas de diviser par 2.' })],
        verifier: s => { const ok = (x, y) => num(x).check(s[0]).ok && num(y).check(s[1]).ok, inv = ok(h, B); return [num(inv ? h : B, 'L', { [piege]: 'Utilise la base et la hauteur, en rouge.' }).check(s[0]), num(inv ? B : h, 'L', { [piege]: 'Ce côté n’est pas perpendiculaire à la base : prends la hauteur, en rouge.' }).check(s[1]), num(A, 'A', { [B * h]: 'N’oublie pas de diviser par 2.' }).check(s[2])]; },
        pourquoi: `Base × hauteur ÷ 2 = ${fmt(B)} × ${fmt(h)} ÷ 2 = ${fmt(B * h)} ÷ 2 = ${fmt(A)} cm².`, taille: 4 };
    }),
    () => { // la médiane partage l'aire
      const A = pick([12, 18, 20, 24, 30, 36, 50, 15]);
      return { consigne: 'I est le milieu de [AB].', html: `${figMediane({ noms: ['A', 'B', 'C'], pied: 'I' })}L’aire du triangle ABC est ${A} cm². La {0} (CI) le partage en deux triangles de même aire : {1} cm² chacun.`,
        trous: [mot(['médiane'], { médiatrice: 'Elle passe par un sommet et par un milieu.', hauteur: 'Elle passe par un sommet et par un milieu.' }), num(A / 2, 'A', { [A]: 'C’est l’aire du triangle entier.' })], etiquettes: shuffle(['médiane', 'médiatrice', 'hauteur', fmt(A / 2), String(A)]), pourquoi: `Même base et même hauteur : ${A} ÷ 2 = ${fmt(A / 2)} cm².`, taille: 11 };
    },
    () => { // combien de médiatrices suffisent ?
      return { consigne: 'La fontaine du jardin doit être à égale distance des fleurs A, B et C.', html: `${figCirconscrit({ noms: ['A', 'B', 'C'], droites: 2 })}Pour placer O, il suffit de tracer {0} médiatrices. Les trois hauteurs, elles, se coupent en un autre point : l’{1}.`,
        trous: [num(2, 'L', { 3: 'La troisième passe forcément par le même point.' }), mot(['orthocentre'])], etiquettes: shuffle(['1', '2', '3', 'orthocentre', 'hypoténuse']), pourquoi: 'Deux droites sécantes suffisent pour trouver un point ; la troisième médiatrice passe aussi par O.', taille: 12 };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8) };
  C.aideSaisie = 'Tape un nombre (l’unité est facultative), un segment (AB) ou un angle avec trois lettres (BAC).';
  C.exosTous = { p1: P1, p2: P2, p3: P3 };   // pour les vérifications
})(window.MJ);
