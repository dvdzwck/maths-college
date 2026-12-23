/* Exercices (type A) du chapitre 16 de 6e « Aires et périmètres » : un par grande partie de la leçon de David,
   avec ses situations, sa fiche d'exercices et ses questions flash. Calculs faisables de tête, π ≈ 3,14.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, aide?, taille?, pourquoi }
   Toutes les écritures correctes sont acceptées : 13,5 = 13.5 = 13,5 cm ; une unité d'aire est refusée pour une longueur, et inversement. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { fmt, arr, v, nb, approx, formule } = MJ.Aire;
  const { mot, vraiFaux } = MJ.Dec;
  const { fig, rect, elle, escalier, piste, perimetre, UN, convertir } = MJ.Cab;
  const C = MJ.CONTENT['6e/ch16'];

  const serie = (gens, n) => shuffle(gens).slice(0, n).map(g => g());
  const long = (x, msgs) => nb(x, msgs, { genre: 'L' }), surf = (x, msgs) => nb(x, msgs, { genre: 'A' });
  const tour = (d, r) => approx(d, { ...(r ? { [3.14 * r]: 'Attention, on donne le rayon : le diamètre est deux fois plus grand.' } : {}), [3.14 * 2 * d]: r ? 'Tu as doublé une fois de trop.' : 'On donne déjà le diamètre : pas besoin de le doubler.' }, { genre: 'L', prec: 2 });
  const lab = (t, u) => t.map(x => (x === '' ? '' : `${fmt(x)} ${u}`));
  const VF = ['vrai', 'faux'], AP = ['aire', 'périmètre'];
  const c = v('c'), L = v('L'), l = v('ℓ'), d = v('d'), r = v('r');

  /* ================= Partie I : périmètres ================= */
  const P1 = [
    () => { // polygone quelconque (exercice 1)
      const [t, pts] = pick([[[5, 3.5, 5.5, 4.5], [[0, 0], [50, 8], [62, 42], [6, 46]]], [[4, 4, 6.5, 4.5], [[14, 0], [56, 6], [66, 44], [0, 44]]], [[6, 7, 5], [[20, 0], [70, 40], [0, 44]]], [[10, 8, 6], [[0, 0], [80, 60], [0, 60]]]]);
      const p = arr(t.reduce((a, b) => a + b, 0));
      return { consigne: 'Le tour du polygone.', html: `${fig(pts, { labels: lab(t, 'cm'), w: 170, h: 120 })}Périmètre = {0} cm`, trous: [long(p)], pourquoi: `On additionne tous les côtés : ${t.map(fmt).join(' + ')} = ${fmt(p)} cm.`, taille: 5 };
    },
    () => {
      const k = pick([5, 7, 2.5, 7.5, 1.5, 12, 9]);
      return { consigne: 'Périmètre d’un carré.', html: `${fig(rect(1, 1), { labels: ['', '', `${fmt(k)} cm`, ''], w: 100, h: 100 })}Périmètre de ce carré = {0} cm`, trous: [long(4 * k, { [k * k]: 'Ça, c’est l’aire. Le périmètre, c’est la longueur du contour.', [2 * k]: 'Un carré a 4 côtés.' })], pourquoi: `4 × ${fmt(k)} = ${fmt(4 * k)} cm.`, taille: 5 };
    },
    () => {
      const [a, b] = pick([[6, 4], [12, 8], [7, 3], [4.5, 2.5], [10, 6.5], [15, 5]]);
      return { consigne: 'Périmètre d’un rectangle.', html: `${fig(rect(a, b), { labels: lab(['', b, a, ''], 'm'), w: 170, h: 110 })}Périmètre de ce rectangle = {0} m`, trous: [long(2 * (a + b), { [a + b]: 'Tu as fait seulement la moitié du tour.', [a * b]: 'Ça, c’est l’aire. Le périmètre, c’est la longueur du contour.' })], pourquoi: `2 × (${fmt(a)} + ${fmt(b)}) = 2 × ${fmt(a + b)} = ${fmt(2 * (a + b))} m.`, taille: 5 };
    },
    () => { const k = pick([5, 6, 7, 8, 9, 11, 12]); return { consigne: 'À l’envers.', html: `Un carré a un périmètre de ${4 * k} cm.<br>Son côté mesure {0} cm.`, trous: [long(k, { [2 * k]: 'Un carré a 4 côtés égaux, pas 2.' })], pourquoi: `${4 * k} ÷ 4 = ${k} cm.`, taille: 5 }; },
    () => { const [a, b] = pick([[6, 4], [7, 3], [8, 5], [10, 2]]); return { consigne: 'À l’envers.', html: `Un rectangle a un périmètre de ${2 * (a + b)} m et une longueur de ${a} m.<br>Sa largeur mesure {0} m.`, trous: [long(b, { [a + 2 * b]: 'N’oublie pas qu’il y a deux longueurs.', [a + b]: 'C’est une longueur et une largeur ensemble.' })], pourquoi: `La moitié du tour vaut ${a + b} m, et ${a + b} − ${a} = ${b} m.`, taille: 5 }; },
    () => { const k = pick([10, 2, 3, 5, 100, 20]); return { consigne: 'Périmètre d’un cercle (π ≈ 3,14).', html: `Un cercle a un <strong>diamètre</strong> de ${k} cm.<br>Son périmètre mesure environ {0} cm.`, trous: [tour(k)], pourquoi: `π × ${k} ≈ 3,14 × ${k} = ${fmt(3.14 * k)} cm.`, taille: 6 }; },
    () => { const k = pick([5, 1, 10, 50]); return { consigne: 'Attention, c’est le rayon ! (π ≈ 3,14)', html: `Un cercle a un <strong>rayon</strong> de ${k} m.<br>Son diamètre mesure {0} m et son périmètre environ {1} m.`, trous: [long(2 * k, { [k / 2]: 'Le diamètre est plus grand que le rayon.' }), tour(2 * k, k)], pourquoi: `Diamètre : 2 × ${k} = ${2 * k} m. Périmètre : 3,14 × ${2 * k} = ${fmt(6.28 * k)} m.`, taille: 6 }; },
    () => pick([
      () => ({ consigne: 'Complète la définition.', html: 'Le périmètre d’une figure est la {0} de son {1}.', trous: [mot(['longueur']), mot(['contour', 'tour', 'bord'])], etiquettes: shuffle(['longueur', 'surface', 'contour', 'centre']), pourquoi: 'Il s’exprime en m, cm, km…', taille: 9 }),
      () => ({ consigne: 'Le nombre π.', html: 'Le périmètre d’un cercle est {0} à son diamètre. Le coefficient est π, qui vaut environ {1}.', trous: [mot(['proportionnel']), nb(3.14)], etiquettes: shuffle(['proportionnel', 'égal', '3,14', '4,13']), pourquoi: 'Le périmètre est toujours un peu plus de 3 fois le diamètre.', taille: 13 })
    ])(),
    () => { const [t, ok, e] = pick([[`Périmètre d’un carré de côté ${c}`, `4 × c`, ['4 × c', 'c × c', '2 × c']], [`Périmètre d’un cercle de diamètre ${d}`, 'π × d', ['π × d', '2 × π × d', '4 × d']], [`Périmètre d’un cercle de rayon ${r}`, '2 × π × r', ['2 × π × r', 'π × r', '4 × r']]]); return { consigne: 'La bonne formule.', html: `${t} : {0}`, trous: [formule([ok])], etiquettes: shuffle(e), pourquoi: `C’est la formule du cours : ${ok.replace(/[cdr]$/, x => v(x))}.`, taille: 12 }; },
    () => { // la clôture et le portail (exercice 3)
      const [a, b] = pick([[10, 6], [12, 8], [9, 6], [15, 5]]), p = 2 * (a + b), o = pick([2, 3]);
      return { consigne: 'La clôture du jardin.', html: `Un jardin rectangulaire mesure ${a} m sur ${b} m.<br>Son périmètre est {0} m. On laisse un portail de ${o} m : il faut {1} m de grillage.`, trous: [long(p, { [a + b]: 'Il y a deux longueurs et deux largeurs.' }), long(p - o, { [p + o]: 'Il n’y a pas de grillage devant le portail : on l’enlève.' })], pourquoi: `2 × (${a} + ${b}) = ${p} m, puis ${p} − ${o} = ${p - o} m.`, taille: 4 };
    },
    () => { // figure en L : deux côtés à retrouver
      const [LL, H, a, b] = pick([[5, 5, 3, 2], [6, 4, 2, 2], [7, 5, 3, 2], [8, 6, 5, 3]]), pts = elle(LL, H, a, b), p = perimetre(pts);
      return { consigne: 'Tous les angles sont droits.', html: `${fig(pts, { labels: lab([LL - a, b, a, H - b, LL, H], 'cm'), w: 170, h: 130 })}Périmètre = {0} cm`, trous: [long(p, { [LL * H - a * b]: 'Ça, c’est l’aire. Additionne les six côtés.' })], pourquoi: `${[LL - a, b, a, H - b, LL, H].join(' + ')} = ${p} cm.`, taille: 4 };
    },
    () => { const [a, k] = pick([[20, 10], [50, 10], [100, 100], [30, 10]]); return { consigne: 'La piste (π ≈ 3,14).', html: `${piste(a, k, 'm', { guirlande: false })}Les deux demi-cercles forment un cercle de {0} m environ.<br>Le tour de la piste mesure environ {1} m.`, trous: [tour(k), long(arr(2 * a + 3.14 * k), { [arr(a + 3.14 * k)]: 'Il y a deux lignes droites.', [arr(2 * a + 2 * k + 3.14 * k)]: 'Les traits en pointillés ne font pas partie du contour.' })], pourquoi: `3,14 × ${k} = ${fmt(3.14 * k)} m, puis ${a} + ${a} + ${fmt(3.14 * k)} = ${fmt(arr(2 * a + 3.14 * k))} m.`, taille: 6 }; }
  ];

  /* ================= Partie II : aires ================= */
  const conv = (x, i, j) => {
    const y = convertir(x, i, j), k = Math.abs(j - i) > 1 ? 10000 : 100, descend = j > i;
    return { consigne: 'Convertis.', html: `${fmt(x)} ${UN[i]} = {0} ${UN[j]}`, trous: [nb(y, { [arr(descend ? x * 10 : x / 10)]: `Pour les aires, on passe d’une unité à la suivante avec 100, pas avec 10.`, [arr(descend ? x / k : x * k)]: `Regarde bien : ${UN[Math.min(i, j)]} est plus grand que ${UN[Math.max(i, j)]}.` })],
      pourquoi: `1 ${UN[Math.min(i, j)]} = ${fmt(k)} ${UN[Math.max(i, j)]}, donc on ${descend ? 'multiplie' : 'divise'} par ${fmt(k)}.`, taille: 7 };
  };
  const P2 = [
    () => { // compter les carreaux (exercice 6)
      const [pts, ent, dem] = pick([[[[0, 0], [4, 0], [4, 3], [0, 3]], 12, 0], [[[0, 0], [2, 0], [2, 2], [5, 2], [5, 3], [0, 3]], 9, 0], [[[1, 0], [3, 0], [3, 3], [0, 3], [0, 1]], 8, 1], [[[0, 0], [1, 1], [5, 1], [5, 3], [4, 4], [0, 4]], 14, 2], [[[1, 0], [4, 0], [5, 1], [5, 3], [0, 3], [0, 1]], 13, 2]]), a = ent + dem / 2;
      return { consigne: 'Compte les carreaux (1 carreau = 1 cm²).', html: `${fig(pts, { grille: true, w: 190, h: 140 })}Aire = {0} cm²`, trous: [surf(a, { [ent + dem]: 'Deux demi-carreaux font un seul carreau.', [ent]: 'N’oublie pas les demi-carreaux.' })], pourquoi: dem ? `${ent} carreaux entiers et ${dem} demi-carreau${dem > 1 ? 'x' : ''} : ${fmt(a)} cm².` : `Il y a ${ent} carreaux : ${ent} cm².`, taille: 5 };
    },
    () => { const k = pick([4, 5, 6, 7, 8, 9, 10]); return { consigne: 'Aire d’un carré.', html: `${fig(rect(1, 1), { labels: ['', '', `${k} cm`, ''], w: 100, h: 100 })}Aire de ce carré = {0} cm²`, trous: [surf(k * k, { [4 * k]: 'Ça, c’est le périmètre.', [2 * k]: `${k} × ${k}, ce n’est pas ${k} × 2.` })], pourquoi: `${k} × ${k} = ${k * k} cm².`, taille: 5 }; },
    () => { const [a, b] = pick([[7, 3], [8, 5], [9, 4], [10, 6], [2.5, 2], [7.5, 4], [6, 5]]); return { consigne: 'Aire d’un rectangle.', html: `${fig(rect(a, b), { labels: lab(['', b, a, ''], 'm'), w: 170, h: 110 })}Aire de ce rectangle = {0} m²`, trous: [surf(a * b, { [2 * (a + b)]: 'Ça, c’est le périmètre.', [a + b]: 'Pour une aire, on multiplie la longueur par la largeur.' })], pourquoi: `${fmt(a)} × ${fmt(b)} = ${fmt(a * b)} m².`, taille: 5 }; },
    () => { const k = pick([5, 6, 7, 8, 9, 10]); return { consigne: 'À l’envers.', html: `Un carré a une aire de ${k * k} m².<br>Son côté mesure {0} m.`, trous: [long(k, { [k * k / 4]: 'Diviser par 4, c’est pour le périmètre. Cherche un nombre multiplié par lui-même.', [k * k / 2]: 'Cherche un nombre multiplié par lui-même.' })], pourquoi: `${k} × ${k} = ${k * k}.`, taille: 5 }; },
    () => { // même unité (exercice 8)
      const [a, b, bm] = pick([[2, '50 cm', .5], [4, '80 cm', .8], [3, '20 cm', .2], [5, '40 cm', .4]]);
      return { consigne: 'D’abord la même unité !', html: `Une planche mesure ${a} m sur ${b}.<br>${b} = {0} m, donc son aire est {1} m².`, trous: [long(bm), surf(arr(a * bm), { [a * bm * 100]: 'Les deux longueurs doivent être en mètres.' })], pourquoi: `${b} = ${fmt(bm)} m et ${a} × ${fmt(bm)} = ${fmt(arr(a * bm))} m².`, taille: 5 };
    },
    () => { const i = pick([0, 1, 2]); return conv(rand(2, 9), i, i + 1); },
    () => { const i = pick([1, 2, 3]); return conv(rand(2, 9) * 100, i, i - 1); },
    () => conv(...pick([[1.5, 1, 2], [2.4, 1, 2], [0.4, 0, 1], [3.5, 0, 1], [250, 2, 1], [80, 1, 0], [45, 1, 0], [650, 3, 2]])),
    () => pick([
      () => ({ consigne: 'Complète la définition.', html: 'L’aire d’une figure est la mesure de la {0} qu’elle occupe.', trous: [mot(['surface'], { longueur: 'La longueur du contour, c’est le périmètre.' })], etiquettes: shuffle(['surface', 'longueur', 'masse']), pourquoi: 'Elle s’exprime en m², cm²…', taille: 9 }),
      () => ({ consigne: 'Le centimètre carré.', html: '1 cm² est l’aire d’un {0} de 1 cm de {1}.', trous: [mot(['carré']), mot(['côté'])], etiquettes: shuffle(['carré', 'cercle', 'côté', 'périmètre']), pourquoi: 'De même, 1 m² est l’aire d’un carré de 1 m de côté.', taille: 10 }),
      () => ({ consigne: 'Le découpage.', html: 'Si on découpe une figure et qu’on recolle les morceaux autrement, l’aire {0}.', trous: [mot(['ne change pas', 'reste la même', 'est la même'])], etiquettes: shuffle(['ne change pas', 'augmente', 'diminue']), pourquoi: 'C’est le principe du tangram.', taille: 15 })
    ])(),
    () => { const [t, ok] = pick([[`Aire d’un carré de côté ${c}`, 'c × c'], [`Aire d’un rectangle de longueur ${L} et de largeur ${l}`, 'L × ℓ']]); return { consigne: 'La bonne formule.', html: `${t} : {0}`, trous: [formule([ok])], etiquettes: shuffle(ok === 'c × c' ? ['c × c', '4 × c', '2 × c'] : ['L × ℓ', 'L + ℓ', '2 × (L + ℓ)']), pourquoi: 'Toutes les longueurs doivent être dans la même unité.', taille: 13 }; },
    () => { // la chambre en L
      const [LL, H, a, b] = pick([[5, 5, 3, 2], [6, 5, 4, 3], [7, 4, 5, 2], [8, 5, 5, 2]]), A1 = LL * (H - b), A2 = (LL - a) * b;
      return { consigne: 'On découpe la figure en deux rectangles.', html: `${fig(elle(LL, H, a, b), { labels: lab([LL - a, b, '', H - b, LL, ''], 'm'), w: 170, h: 130, pieces: [{ pts: [[0, b], [LL, b], [LL, H], [0, H]], c: '#8ec5e8', n: 1 }, { pts: [[0, 0], [LL - a, 0], [LL - a, b], [0, b]], c: '#f7c948', n: 2 }] })}Rectangle 1 : {0} m² &nbsp; Rectangle 2 : {1} m²<br>Aire totale : {2} m²`, trous: [surf(A1), surf(A2), surf(A1 + A2)], pourquoi: `${LL} × ${H - b} = ${A1}, ${LL - a} × ${b} = ${A2} et ${A1} + ${A2} = ${A1 + A2} m².`, taille: 4 };
    },
    () => { const [a, b, x, y] = pick([[30, 20, 8, 5], [20, 10, 5, 4], [10, 8, 5, 2], [10, 6, 3, 3]]); return { consigne: 'La pelouse.', html: `Un terrain de ${a} m sur ${b} m contient une piscine de ${x} m sur ${y} m.<br>Il reste {0} m² de pelouse.`, trous: [surf(a * b - x * y, { [a * b]: 'Enlève l’aire de la piscine.', [a * b + x * y]: 'La piscine prend de la place : on enlève son aire.', [x * y]: 'Ça, c’est l’aire de la piscine.' })], pourquoi: `${a} × ${b} = ${a * b}, ${x} × ${y} = ${x * y} et ${a * b} − ${x * y} = ${a * b - x * y} m².`, taille: 5 }; }
  ];

  /* ================= Partie III : aire ou périmètre ? ================= */
  const situ = (n) => {
    const S = C.triBanque, un = pick(['aire', 'per']), l = shuffle([...shuffle(S[un].sit).slice(0, n - 1).map(s => [s, un]), [pick(S[un === 'aire' ? 'per' : 'aire'].sit), un === 'aire' ? 'per' : 'aire']]);
    return { consigne: 'Que faut-il calculer ?', html: l.map(([s], i) => `${s[0]} : {${i}}`).join('<br>'), trous: l.map(([s, k]) => (k === 'aire' ? mot(['aire'], { 'périmètre': `${s[1]}.` }) : mot(['périmètre'], { aire: `${s[1]}.` }))), etiquettes: AP, pourquoi: l.map(([s]) => `${s[1]}.`).join(' '), taille: 9 };
  };
  const P3 = [
    () => situ(2),
    () => situ(3),
    () => { const [a, b] = pick([[5, 3], [6, 2], [4, 3], [5, 2]]); return { consigne: 'Les deux à la fois (1 carreau = 1 cm de côté).', html: `${fig(rect(a, b), { grille: true, w: 170, h: 110 })}Aire : {0} cm² &nbsp; Périmètre : {1} cm`, trous: [surf(a * b, { [2 * (a + b)]: 'Tu as inversé les deux.' }), long(2 * (a + b), { [a * b]: 'Tu as inversé les deux.', [a + b]: 'Fais le tour complet.' })], pourquoi: `${a} × ${b} = ${a * b} cm² et 2 × (${a} + ${b}) = ${2 * (a + b)} cm.`, taille: 4 }; },
    () => { const [t, ok, why] = pick([
      ['Si on double le côté d’un carré, son périmètre double', true, '4 × (2 × 3) = 24, c’est bien le double de 4 × 3 = 12.'], ['Si on double le côté d’un carré, son aire double', false, 'Côté 1 : aire 1. Côté 2 : aire 4. L’aire est multipliée par 4.'],
      ['Deux figures qui ont le même périmètre ont la même aire', false, 'Un carré de côté 4 et un rectangle de 6 sur 2 ont le même périmètre (16), mais leurs aires sont 16 et 12.']]); return { consigne: 'Vrai ou faux ?', html: `${t} : {0}`, trous: [vraiFaux(ok)], etiquettes: VF, pourquoi: why, taille: 5 }; },
    () => { const [t, ok, why] = pick([
      ['1 m² = 10 dm²', false, '1 m² = 100 dm².'], ['Un carré de côté 1 dm a une aire de 100 cm²', true, '10 × 10 = 100.'], ['Un périmètre peut se mesurer en cm²', false, 'cm² est une unité d’aire. Un périmètre se mesure en cm, en m…'],
      ['Un rectangle de 9 cm sur 4 cm et un carré de côté 6 cm ont la même aire', true, '9 × 4 = 36 et 6 × 6 = 36.'], ['Un rectangle de 9 cm sur 4 cm et un carré de côté 6 cm ont le même périmètre', false, '2 × (9 + 4) = 26 cm et 4 × 6 = 24 cm.']]); return { consigne: 'Vrai ou faux ?', html: `${t} : {0}`, trous: [vraiFaux(ok)], etiquettes: VF, pourquoi: why, taille: 5 }; },
    () => ({ consigne: 'Même aire, mais…', html: `${fig(rect(4, 3), { grille: true, w: 100, h: 80, classe: 'cb-enligne' })} ${fig(rect(6, 2), { grille: true, w: 150, h: 80, classe: 'cb-enligne' })}<br>Ces deux planchers ont une aire de {0} carreaux.<br>Leurs périmètres sont {1} et {2} côtés de carreau.`, verifier: vals => {
      const n = vals.map(x => { const y = MJ.Aire.lire(x); return y ? y.v : NaN; }), ok = (n[1] === 14 && n[2] === 16) || (n[1] === 16 && n[2] === 14);
      return [{ ok: n[0] === 12, msg: 'Compte les carreaux.' }, { ok, msg: 'Pour le périmètre, compte les côtés de carreau sur le contour.' }, { ok }];
    }, trous: [nb(12), nb(14), nb(16)], pourquoi: '4 × 3 = 6 × 2 = 12, mais 2 × (4 + 3) = 14 et 2 × (6 + 2) = 16.', taille: 4 }),
    () => { const [t, k, x, why] = pick([
      ['On pose une barrière autour d’une terrasse carrée de côté 5 m. Il faut {0} m de barrière.', 'L', 20, 'C’est un périmètre : 4 × 5 = 20 m.'], ['On vernit une terrasse carrée de côté 5 m. Il faut vernir {0} m².', 'A', 25, 'C’est une aire : 5 × 5 = 25 m².'],
      ['On pose de la moquette dans une cabane de 4 m sur 3 m. Il faut {0} m² de moquette.', 'A', 12, 'C’est une aire : 4 × 3 = 12 m².'], ['On met une plinthe tout autour d’une cabane de 4 m sur 3 m. Il faut {0} m de plinthe.', 'L', 14, 'C’est un périmètre : 2 × (4 + 3) = 14 m.']]);
      return { consigne: 'Aire ou périmètre ? À toi de choisir !', html: t, trous: [nb(x, { 25: 'Ça, c’est l’aire : une barrière suit le bord.', 20: 'Ça, c’est le périmètre : ici, on recouvre la surface.', 14: 'Ça, c’est le périmètre : ici, on recouvre la surface.', 12: 'Ça, c’est l’aire : la plinthe suit le bord.' }, { genre: k })], pourquoi: why, taille: 5 }; },
    () => { const [x, y] = pick([[['m²', 'aire'], ['km', 'périmètre']], [['cm', 'périmètre'], ['dm²', 'aire']], [['mm²', 'aire'], ['m', 'périmètre']]]); return { consigne: 'L’unité te renseigne.', html: `Un résultat en ${x[0]} est {0} ; un résultat en ${y[0]} est {1}.`, trous: [x, y].map(z => mot([z[1] === 'aire' ? 'une aire' : 'un périmètre'], { aire: 'Une aire a une unité « carré ».', 'périmètre': 'Un périmètre est une longueur.' })), etiquettes: ['une aire', 'un périmètre'], pourquoi: 'Aire : m², cm²… Périmètre : m, cm…', taille: 13 }; },
    () => { // l'escalier (exercice 10)
      const p = pick([1, 2]), pts = escalier(3, p);
      return { consigne: 'La figure en escalier (angles droits, longueurs en cm).', html: `${fig(pts, { labels: [...pts.slice(0, -2).map(() => String(p)), String(3 * p), String(3 * p)], w: 130, h: 130 })}Aire : {0} cm² &nbsp; Périmètre : {1} cm`, trous: [surf(6 * p * p, { [9 * p * p]: 'Ça, c’est l’aire du grand carré : il manque des morceaux.' }), long(12 * p)], pourquoi: `Il y a 6 carrés de ${p * p} cm² : ${6 * p * p} cm². Le tour mesure 4 × ${3 * p} = ${12 * p} cm, comme celui du carré de côté ${3 * p} cm.`, taille: 4 }; },
    () => { const [a, b] = pick([[4, 3], [6, 2], [5, 4], [8, 3]]), A = a * b, k = a - 1 > b && A % (a - 1) === 0 ? a - 1 : A; return { consigne: 'À toi de construire !', html: `Donne un autre rectangle de même aire que celui de ${a} cm sur ${b} cm, avec des côtés entiers :<br>{0} cm sur {1} cm`, verifier: vals => {
      const [x, y] = vals.map(t => { const n = MJ.Aire.lire(t); return n ? n.v : NaN; }), meme = Math.max(x, y) === a && Math.min(x, y) === b, ok = x * y === A && Number.isInteger(x) && Number.isInteger(y) && !meme;
      return [{ ok, msg: meme ? 'C’est le même rectangle : trouves-en un autre.' : `Il faut deux nombres entiers dont le produit est ${A}.` }, { ok }];
    }, trous: [nb(k), nb(A / k)], pourquoi: `Par exemple ${k} × ${A / k} = ${A}. Son périmètre n’est pas le même !`, taille: 4 }; }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8) };
  C.exosGens = { p1: P1, p2: P2, p3: P3 };   // pour les vérifications automatiques
  C.aideSaisie = 'Tape un nombre (13,5 ou 13.5). L’unité est facultative.';
})(window.MJ);
