/* Exercices (type A) du chapitre 12 de 3e « Homothéties ».
   Un exercice par grande partie de la leçon de David (I. Définition, II. Propriétés, III. Triangles semblables),
   avec ses situations, ses exemples, ses questions flash et ses exercices. Les calculs se font de tête.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : 1,5 = 1.5 = 3/2 = « k = 1,5 » ; 12 = 12 cm ; k² = k^2 ; majuscules et accents ignorés. */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const { fmt, K, ligne, droite, image, grille, lampe, triangle, rectangle, cube, ombres, duo, rapport, mesure, nombre, expr, mot, vraiFaux, BLEU, ROUGE } = MJ.Hom;
  const C = MJ.CONTENT['3e/ch12'];

  const serie = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  const leg = t => `<p class="ci-leg">${t}</p>`;
  const EFFETS = { agr: ['agrandissement', 'un agrandissement'], red: ['réduction', 'reduction'], sym: ['symétrie centrale', 'symetrie centrale'], rien: ['ne bouge pas'] };
  const COTE = k => mot(k > 0 ? ['du même côté', 'même côté', 'meme cote'] : ['de l’autre côté', 'de l autre cote', 'autre côté', 'l autre cote'], k > 0 ? { 'de l’autre côté': 'Le rapport est positif.' } : { 'du même côté': 'Le rapport est négatif.' });

  const PART = k => mot(k > 0 ? ['du même côté', 'même côté'] : ['de part et d’autre', 'part et d’autre'], k > 0 ? { 'de part et d’autre': 'Le rapport est positif.' } : { 'du même côté': 'Le rapport est négatif.' });

  const ouiNon = (v, msg) => ({ ...vraiFaux(v, msg), rep: v ? 'oui' : 'non' });

  /* ================= Partie I : définition ================= */
  const P1 = [
    () => ({
      consigne: 'Complète la définition (rapport positif).', html: `${ligne({ k: 2.5 })}L’homothétie de centre O et de rapport ${K} (positif) transforme M en un point M′ de la {0} [OM) tel que OM′ = {1}.`,
      trous: [mot(['demi-droite', 'demi droite', 'demidroite'], { 'droite': 'Si k est positif, M′ est du même côté que M : c’est plus précis qu’une droite.', 'segment': 'Si k > 1, M′ est plus loin que M : il n’est pas sur le segment.' }),
        { rep: 'k × OM', check: s => { const t = String(s).toLowerCase().replace(/[\s×*x.()]/g, ''); return t === 'kom' || t === 'omk' ? { ok: true } : { ok: false, msg: 'On multiplie la distance OM par le rapport.' }; } }],
      etiquettes: ['demi-droite', 'segment', 'k × OM', 'k + OM'], pourquoi: 'M′ est sur la demi-droite [OM) et OM′ = k × OM.', taille: 12
    }),
    () => { // OM′ = |k| × OM
      const [om, k] = pick([[3, 4], [2, 3], [5, 2], [4, 1.5], [6, .5], [6, -.5], [2, -3], [4, -2], [3, -2], [10, -.5]]);
      return { consigne: 'Calcule la distance OM′.', html: `${ligne({ k, om: `${om} cm`, om2: '?' })}${leg(`M′ est l’image de M par l’homothétie de centre O et de rapport ${K} = ${fmt(k)}.`)}OM′ = {0} cm`,
        trous: [mesure(Math.abs(k) * om, 'L', { [k * om]: k < 0 ? 'Une distance est toujours positive : OM′ = (−k) × OM.' : '', [om + k]: 'On multiplie par k, on n’ajoute pas.', [om / Math.abs(k)]: 'On multiplie par le rapport, on ne divise pas.' })],
        pourquoi: `OM′ = ${fmt(Math.abs(k))} × ${om} = ${fmt(Math.abs(k) * om)} cm${k < 0 ? ', de l’autre côté de O' : ''}.` };
    },
    () => { // même côté ou autre côté
      const [om, k] = pick([[3, 2], [6, -.5], [2, -3], [4, .5], [5, -2]]);
      return { consigne: 'Où est M′ ?', html: `${ligne({ k: 1.6, om: `${om} cm`, image: false })}${leg(`Homothétie de centre O et de rapport ${K} = ${fmt(k)}. M′ n’est pas encore placé.`)}OM′ = {0} cm. Les points M et M′ sont {1} de O.`,
        trous: [mesure(Math.abs(k) * om, 'L', { [k * om]: 'Une distance est positive.' }), PART(k)], etiquettes: [...shuffle([...new Set([fmt(Math.abs(k) * om), fmt(om + 1)])]), 'du même côté', 'de part et d’autre'],
        pourquoi: `OM′ = ${fmt(Math.abs(k))} × ${om} = ${fmt(Math.abs(k) * om)} cm et k est ${k > 0 ? 'positif : même côté' : 'négatif : de part et d’autre de O'}.`, taille: 15 };
    },
    () => { // droite graduée
      const [a, k] = pick([[2, 3], [2, -2], [-3, 2], [-2, -3], [4, .5], [-4, .5], [4, -.5], [-3, -1], [2, 2.5], [-4, -1.5]]), x = a * k;
      return { consigne: 'Sur la droite graduée.', html: `${droite(-7, 7, [{ x: 0, l: 'O' }, { x: a, l: 'A', c: BLEU }])}${leg('O a pour abscisse 0 et une graduation vaut 1 unité.')}A′ est l’image de A par l’homothétie de centre O et de rapport ${fmt(k)}. L’abscisse de A′ est {0}.`,
        trous: [rapport(x, { [-x]: 'Regarde bien de quel côté de O se trouve A′.' })], pourquoi: `A a pour abscisse ${fmt(a)} : ${fmt(k)} × ${a < 0 ? `(${fmt(a)})` : fmt(a)} = ${fmt(x)}.` };
    },
    () => { // effet du rapport
      const [k, t] = pick([[3, 'agr'], [2.5, 'agr'], [-2, 'agr'], [1.4, 'agr'], [.4, 'red'], [-.5, 'red'], [-.4, 'red'], [.3, 'red'], [-1, 'sym']]);
      return { consigne: 'Quel est l’effet de l’homothétie ?', html: `Une homothétie de rapport ${K} = ${fmt(k)} est un(e) {0}.`, trous: [mot(EFFETS[t], t === 'red' ? { 'agrandissement': 'k est entre −1 et 1.' } : t === 'agr' ? { 'réduction': 'k n’est pas entre −1 et 1.' } : { 'réduction': 'La figure garde sa taille.', 'agrandissement': 'La figure garde sa taille.' })],
        etiquettes: ['agrandissement', 'réduction', 'symétrie centrale'], pourquoi: t === 'agr' ? `${fmt(k)} est ${k > 0 ? 'plus grand que 1' : 'plus petit que −1'} : agrandissement.` : t === 'red' ? `${fmt(k)} est entre −1 et 1 : réduction.` : 'k = −1 : c’est la symétrie centrale de centre O.' };
    },
    () => { // retrouver k
      const [a, b, s] = pick([[2, 5, 1], [2, 7, 1], [2, 6, -1], [4, 2, 1], [6, 3, -1], [3, 6, -1], [4, 6, 1], [5, 10, 1], [2, 3, -1]]), k = s * b / a;
      return { consigne: 'Retrouve le rapport.', html: `${ligne({ k, noms: ['O', 'A', 'A′'], om: `${a} cm`, om2: `${b} cm` })}A′ est l’image de A par une homothétie de centre O.<br>${K} = {0}`,
        trous: [rapport(k, { [a / b * s]: 'Le rapport est OA′ ÷ OA, pas l’inverse.', [b - a]: 'On divise OA′ par OA, on ne soustrait pas.' })], pourquoi: `OA′ ÷ OA = ${b} ÷ ${a} = ${fmt(b / a)} ; A et A′ sont ${s > 0 ? 'du même côté' : 'de part et d’autre'} de O : k = ${fmt(k)}.` };
    },
    () => { // quadrillage
      const [A, B, D, k] = pick([[[2, 1], [3, 1], [2, 2], 2], [[2, 1], [3, 1], [2, 2], -2], [[1, 1], [2, 1], [1, 2], 3], [[-2, 1], [-1, 1], [-2, 2], 2], [[2, 2], [4, 2], [2, 4], -.5], [[-2, -1], [-1, -1], [-2, 1], -2], [[-2, 2], [-4, 2], [-2, 4], .5]]);
      return { consigne: 'Sur le quadrillage : on multiplie les coordonnées par k car O est l’origine.', html: `${grille({ x0: -6, x1: 6, y0: -4, y1: 4, axes: true, O: [0, 0], polys: [{ p: [A, B, D], n: ['A', 'B', 'C'] }] })}${leg(`A(${fmt(A[0])} ; ${fmt(A[1])}). Homothétie de centre O et de rapport ${K} = ${fmt(k)}.`)}A′( {0} ; {1} )`,
        trous: [rapport(A[0] * k, { [A[0] + k]: 'On multiplie par k.' }), rapport(A[1] * k, { [A[1] + k]: 'On multiplie par k.' })], pourquoi: `A′(${fmt(A[0] * k)} ; ${fmt(A[1] * k)}) : ${fmt(k)} × ${A[0] < 0 ? `(${fmt(A[0])})` : A[0]} et ${fmt(k)} × ${A[1] < 0 ? `(${fmt(A[1])})` : A[1]}.` };
    },
    () => { // lampe
      const [d, D] = pick([[1, 3], [2, 8], [2, 5], [1, 4], [2, 6]]);
      return { consigne: 'L’ombre chinoise.', html: `${lampe({ d, D, labels: { d: d + ' m', D: D + ' m' } })}L’ombre est l’image de la silhouette par l’homothétie de centre {0} et de rapport {1}.`,
        trous: [{ rep: 'L', check: s => ({ ok: /^(l|la lampe|lampe|le point l)$/i.test(s.trim()), msg: 'Tous les rayons partent de la lampe.' }) }, rapport(D / d, { [d / D]: 'L’ombre est plus grande : le rapport est plus grand que 1.', [D - d]: 'On divise les distances à la lampe.' })], pourquoi: `Centre L, rapport ${D} ÷ ${d} = ${fmt(D / d)}.` };
    },
    () => { // retrouver le centre
      const k = pick([2, 2.5]);
      return { consigne: 'Où est le centre ?', html: `${image({ k, centre: false })}Le triangle rouge est l’image du bleu par une homothétie. Pour trouver son centre, on trace les droites (AA′), (BB′) et {0} : elles se {1} au centre O.`,
        trous: [{ rep: '(CC′)', check: s => ({ ok: String(s).toUpperCase().replace(/[^A-Z]/g, '') === 'CC', msg: 'On relie chaque point à son image.' }) }, mot(['coupent', 'croisent', 'rencontrent'])], etiquettes: ['(CC′)', '(BC)', 'coupent', 'suivent'], pourquoi: 'O, A et A′ sont alignés, comme O, B, B′ et O, C, C′.', taille: 9 };
    },
    () => { // k négatif, définition
      return { consigne: 'Complète la définition (rapport négatif).', html: `${ligne({ k: -1.5 })}Si ${K} est négatif, M′ est sur la {0} (OM), {1} de O par rapport à M.`, trous: [mot(['droite'], { 'demi-droite': 'La demi-droite [OM) ne contient que le côté de M.' }), COTE(-1)], etiquettes: ['droite', 'demi-droite', 'du même côté', 'de l’autre côté'], pourquoi: 'Rapport négatif : M′ passe de l’autre côté du centre.', taille: 14 };
    }
  ];

  /* ================= Partie II : propriétés ================= */
  const P2 = [
    () => ({
      consigne: 'Complète la propriété.', html: `Une homothétie conserve l’{0} des points, les mesures des {1} et le {2}.`,
      trous: [mot(['alignement']), mot(['angles'], { 'longueurs': 'Les longueurs sont multipliées par |k|.', 'aires': 'Les aires sont multipliées par k².' }), mot(['parallélisme', 'parallelisme'])],
      etiquettes: ['alignement', 'angles', 'parallélisme', 'longueurs', 'aires'], pourquoi: 'Alignement, angles et parallélisme sont conservés ; pas les longueurs.', taille: 13
    }),
    () => ({
      consigne: `Dans une homothétie de rapport k…`, html: `Les longueurs sont multipliées par {0}, les aires par {1} et les volumes par {2}.`,
      trous: [expr('|k|'), expr('k²', { '|k|': 'Une aire, c’est longueur × largeur : k intervient deux fois.' }), expr('|k|³', { 'k²': 'Un volume a trois dimensions.' })],
      etiquettes: ['|k|', 'k²', '|k|³', '2k'], pourquoi: 'Longueurs × |k|, aires × k², volumes × |k|³.', taille: 6
    }),
    () => { // image d'un segment
      const [l, k] = pick([[5, 3], [8, -.25], [6, 1.5], [4, -2], [10, .5], [3, -4], [12, -.5]]), s = k > 0 ? 1 : -1;
      return { consigne: 'Une longueur.', html: `${image({ k: s * Math.max(.45, Math.min(2.4, Math.abs(k))) })}${leg(`AB = ${l} cm et ${K} = ${fmt(k)} (figure à main levée).`)}A′B′ = {0} cm`,
        trous: [mesure(l * Math.abs(k), 'L', { [l * k]: 'Une longueur est positive : on multiplie par |k|.', [l * k * k]: 'k², c’est pour les aires.' })], pourquoi: `A′B′ = |k| × AB = ${fmt(Math.abs(k))} × ${l} = ${fmt(l * Math.abs(k))} cm.` };
    },
    () => { // périmètre et aire (exercice 5)
      const [k] = pick([[3], [.5], [-2], [2], [10]]), a = Math.abs(k);
      return { consigne: 'Périmètre et aire.', html: `${triangle({ c: [7, 6, 5], n: ['A', 'B', 'C'], taille: 120 })}${leg('Triangle ABC : périmètre 18 cm, aire 12 cm².')}On lui applique une homothétie de rapport ${fmt(k)}.<br>Nouveau périmètre : {0} cm. Nouvelle aire : {1} cm².`,
        trous: [mesure(18 * a, 'L', { [18 * k * k]: 'Un périmètre est une longueur : × |k|.' }), mesure(12 * k * k, 'A', { [12 * a]: 'Les aires sont multipliées par k², pas par |k|.', [12 * k * 2]: 'k² = k × k, ce n’est pas 2 × k.' })], pourquoi: `Périmètre : 18 × ${fmt(a)} = ${fmt(18 * a)} cm. Aire : 12 × ${fmt(k * k)} = ${fmt(12 * k * k)} cm².` };
    },
    () => { // photo
      const [l, L, k] = pick([[10, 15, 2], [10, 20, 3], [40, 60, .5], [4, 5, 10], [20, 30, .1]]), A = l * L;
      return { consigne: 'L’affiche du film.', html: `${rectangle(l, L, { l: `${l} cm`, h: `${L} cm`, taille: 120 })}${leg(`Aire de l’affiche : ${fmt(A)} cm². Homothétie de rapport ${fmt(k)}.`)}L’aire est multipliée par {0}. Nouvelle aire : {1} cm².`,
        trous: [nombre(k * k, { [k]: 'Les aires sont multipliées par k².', [2 * k]: 'k² = k × k.' }), mesure(A * k * k, 'A', { [A * k]: 'On multiplie par k², pas par k.' })], pourquoi: `${fmt(k)}² = ${fmt(k * k)} et ${fmt(A)} × ${fmt(k * k)} = ${fmt(A * k * k)} cm² (soit ${fmt(l * k)} cm sur ${fmt(L * k)} cm).` };
    },
    () => { // cube
      const [a, k] = pick([[4, .5], [2, 2], [1, 3], [10, .5], [2, 5], [3, 2], [10, .1]]), t = k > 1 ? 45 : 90;
      return { consigne: 'Le cube du décor.', html: `${cube(`${a} cm`, { taille: t })}Ce cube de ${a} cm d’arête subit une homothétie de rapport ${fmt(k)}.<br>Nouvelle arête : {0} cm. Nouveau volume : {1} cm³.`,
        trous: [mesure(a * k, 'L'), mesure((a * k) ** 3, 'V', { [a ** 3 * k]: 'Les volumes sont multipliés par |k|³.', [a ** 3 * k * k]: 'Un volume a trois dimensions : |k|³.', [(a * k) ** 2]: 'Volume du cube : arête × arête × arête.' })], pourquoi: `Arête : ${a} × ${fmt(k)} = ${fmt(a * k)} cm. Volume : ${fmt(a * k)}³ = ${fmt((a * k) ** 3)} cm³.` };
    },
    () => { // volume direct
      const [V, k] = pick([[2, 2], [1000, .1], [5, 2], [2, 10], [1, 3], [3, 2]]);
      return { consigne: 'Un volume.', html: `${cube('', { taille: 60, dedans: fmt(V) + ' cm³' })}Un accessoire en forme de cube a un volume de ${fmt(V)} cm³. Après une homothétie de rapport ${fmt(k)}, son volume est de {0} cm³.`,
        trous: [mesure(V * k ** 3, 'V', { [V * k]: 'Les volumes sont multipliés par |k|³.', [V * k * k]: 'k², c’est pour les aires.', [V * k * 3]: 'k³ = k × k × k, ce n’est pas 3 × k.' })], pourquoi: `${fmt(k)}³ = ${fmt(k ** 3)} et ${fmt(V)} × ${fmt(k ** 3)} = ${fmt(V * k ** 3)} cm³.` };
    },
    () => { // retrouver les rapports avec les aires
      const [a, k] = pick([[5, 3], [2, 5], [3, 2], [4, 10], [1, 7], [2, 4]]), A = a * k * k;
      return { consigne: 'Retrouve les deux rapports possibles.', html: `${duo(triangle({ c: [6, 5, 6], taille: 60, rot: 0, ang: [null, null, null] }), triangle({ c: [6, 5, 6], taille: 130, rot: 0, col: ROUGE, ang: [null, null, null] }))}${leg(`Aire de la figure bleue : ${a} cm². Aire de son image rouge : ${A} cm².`)}${K} = {0} ou ${K} = {1}`,
        verifier: ([x, y]) => { const u = [x, y].map(z => rapport(k).check(z).ok ? 1 : rapport(-k).check(z).ok ? -1 : 0); const ok = u[0] * u[1] === -1; return u.map((z, i) => ({ ok: ok || (z !== 0 && (i === 0 || u[0] !== z)), msg: rapport(k * k).check([x, y][i]).ok ? 'C’est k² : cherche le nombre dont c’est le carré.' : 'Deux nombres opposés ont le même carré.' })); },
        trous: [rapport(k), rapport(-k)], pourquoi: `k² = ${A} ÷ ${a} = ${k * k}, donc k = ${k} ou k = −${k}.` };
    },
    () => { // maquette
      const [l, e] = pick([[60, 50], [20, 50], [30, 100], [8, 100], [25, 20], [40, 10]]), m = l * e / 100;
      return { consigne: 'La maquette du bateau.', html: `${rectangle(3, 1, { taille: 170, l: `${l} cm`, dedans: 'maquette' })}La maquette est une réduction de rapport ${frac(1, e)} du vrai bateau. Elle mesure ${l} cm de long.<br>Le vrai bateau mesure {0} cm, soit {1} m.`,
        trous: [mesure(l * e, 'L', { [l / e]: 'Le vrai bateau est plus grand que la maquette.' }), mesure(m, 'L', { [l * e / 10]: '1 m = 100 cm.' })], pourquoi: `${l} × ${e} = ${fmt(l * e)} cm = ${fmt(m)} m.` };
    },
    () => { // Thalès
      const [oa, k, ab] = pick([[2, 3, 4], [4, 2, 3], [2, 2.5, 4], [3, 2, 5], [4, 1.5, 6]]);
      return { consigne: 'Le lien avec Thalès.', html: `${image({ k })}${leg(`OA = ${oa} cm, OA′ = ${fmt(oa * k)} cm, AB = ${ab} cm.`)}${frac('OA′', 'OA')} = ${frac('A′B′', 'AB')} = {0} &nbsp; donc &nbsp; A′B′ = {1} cm`,
        trous: [rapport(k, { [1 / k]: 'Le rapport est OA′ ÷ OA.' }), mesure(k * ab, 'L')], pourquoi: `k = ${fmt(oa * k)} ÷ ${oa} = ${fmt(k)} et A′B′ = ${fmt(k)} × ${ab} = ${fmt(k * ab)} cm.` };
    },
    () => { // vrai ou faux
      const E = pick([['Une homothétie conserve les angles.', true, ''], ['L’image d’une droite par une homothétie est une droite parallèle.', true, ''], ['Si k = 2, l’aire est doublée.', false, 'Elle est multipliée par 2² = 4.'], ['Si k = 3, le volume est multiplié par 9.', false, 'Il est multiplié par 3³ = 27.'], ['Une homothétie conserve toujours les longueurs.', false, 'Les longueurs sont multipliées par |k|.'], ['La configuration papillon de Thalès correspond à un rapport négatif.', true, ''], ['Si k = −2, les longueurs sont multipliées par 2.', true, '']]);
      return { consigne: 'Vrai ou faux ?', html: `${E[0]}<br>Réponse : {0}`, trous: [vraiFaux(E[1], E[2])], etiquettes: ['vrai', 'faux'], pourquoi: E[2] || 'C’est bien ce que dit le cours.', taille: 6 };
    },
    () => { // ombre : hauteur et aire
      const [d, D, h, a] = pick([[30, 180, 10, 2], [20, 60, 12, 10], [50, 100, 15, 30], [20, 100, 10, 4], [30, 90, 20, 50]]), k = D / d;
      return { consigne: 'L’ombre de la silhouette.', html: `${lampe({ d, D, labels: { d: d + ' cm', D: D + ' cm', h: h + ' cm', H: '?' } })}La silhouette mesure ${h} cm de haut et a une aire de ${a} cm².<br>Hauteur de l’ombre : {0} cm. Aire de l’ombre : {1} cm².`,
        trous: [mesure(h * k, 'L', { [h + D - d]: 'On multiplie par le rapport des distances.' }), mesure(a * k * k, 'A', { [a * k]: 'Les aires sont multipliées par k².' })], pourquoi: `k = ${D} ÷ ${d} = ${k}. Hauteur : ${h} × ${k} = ${h * k} cm. Aire : ${a} × ${k * k} = ${fmt(a * k * k)} cm².` };
    }
  ];

  /* ================= Partie III : triangles semblables ================= */
  const TR = [[3, 4, 5], [2, 3, 4], [4, 5, 6], [2, 4, 5], [3, 5, 6], [4, 6, 7]];
  const deux = (t, u, lt, lu) => duo(triangle({ c: t, lab: lt, taille: 95 }), triangle({ c: u, lab: lu, taille: 135, col: ROUGE }), 'et');
  const angles = (A, l, taille, col, n) => { const s = A.map(x => Math.sin(x * Math.PI / 180)); return triangle({ c: [s[2], s[0], s[1]], ang: l, taille, col, n }); };
  const P3 = [
    () => ({
      consigne: 'Complète la définition.', html: 'Deux triangles sont semblables si les longueurs de leurs côtés sont {0}. Leurs angles sont alors {1} deux à deux.',
      trous: [mot(['proportionnelles'], { 'égales': 'Des triangles semblables n’ont pas forcément la même taille.' }), mot(['égaux', 'egaux'])], etiquettes: ['proportionnelles', 'égales', 'égaux', 'parallèles'], pourquoi: 'Même forme : côtés proportionnels et angles égaux.', taille: 15
    }),
    () => { // rapport et longueur manquante
      const t = pick(TR), k = pick([2, 3, 1.5, 2.5, 10]), u = t.map(x => x * k);
      return { consigne: 'Ces triangles sont semblables.', html: `${deux(t, u, t.map(x => fmt(x)), [fmt(u[0]), fmt(u[1]), '?'])}${leg('Longueurs en cm. Le triangle rouge est un agrandissement du bleu.')}Rapport d’agrandissement : {0}. Longueur manquante : {1} cm.`,
        trous: [rapport(k, { [1 / k]: 'Pour un agrandissement, on divise le grand côté par le petit.' }), mesure(u[2], 'L', { [t[2] + u[0] - t[0]]: 'On multiplie, on n’ajoute pas.' })], pourquoi: `${fmt(u[0])} ÷ ${t[0]} = ${fmt(k)} et ${t[2]} × ${fmt(k)} = ${fmt(u[2])} cm.` };
    },
    () => { // semblables ou pas : longueurs
      const E = pick([[[3, 5, 6], [4.5, 7.5, 9], 1.5], [[2, 3, 4], [4, 6, 9], 0], [[4, 6, 7], [10, 15, 17.5], 2.5], [[3, 4, 5], [6, 8, 10], 2], [[3, 4, 6], [6, 8, 9], 0], [[2, 4, 5], [6, 12, 15], 3], [[3, 3, 4], [6, 6, 9], 0]]), [t, u, k] = E;
      return { consigne: 'Semblables ou pas ?', html: `${deux(t, u, t.map(fmt), u.map(fmt))}${leg('Longueurs en cm.')}Les triangles sont-ils semblables ? {0}`, trous: [ouiNon(!!k, k ? 'Calcule les trois quotients : ils sont égaux.' : 'Calcule les trois quotients : l’un d’eux est différent.')], etiquettes: ['oui', 'non'],
        pourquoi: k ? `Les trois quotients valent ${fmt(k)} : semblables.` : `${fmt(u[0])} ÷ ${t[0]} = ${fmt(u[0] / t[0])} mais ${fmt(u[2])} ÷ ${t[2]} = ${fmt(u[2] / t[2])} : pas proportionnels.`, taille: 6 };
    },
    () => { // semblables ou pas : angles
      const [A, B] = pick([[[35, 85, 60], [60, 35, 85]], [[50, 70, 60], [70, 60, 50]], [[40, 60, 80], [60, 70, 50]], [[90, 30, 60], [90, 60, 30]], [[45, 75, 60], [75, 50, 55]], [[30, 100, 50], [100, 50, 30]]]), ok = [...A].sort().join() === [...B].sort().join();
      return { consigne: 'Semblables ou pas ? Pense au troisième angle.', html: `${duo(angles(A, [A[0] + '°', A[1] + '°', null], 105, BLEU), angles(B, [B[0] + '°', B[1] + '°', null], 135, ROUGE), 'et')}Troisième angle du triangle bleu : {0}°. Les triangles sont-ils semblables ? {1}`,
        trous: [{ rep: String(A[2]), check: s => nombre(A[2], { [A[0] + A[1]]: 'La somme des trois angles vaut 180°.' }).check(String(s).replace(/°|degr[ée]s?/i, '')) }, ouiNon(ok, 'Compare les angles des deux triangles deux à deux.')],
        pourquoi: `180 − ${A[0]} − ${A[1]} = ${A[2]}° et 180 − ${B[0]} − ${B[1]} = ${B[2]}° : les angles ${ok ? 'sont égaux deux à deux, triangles semblables' : 'ne sont pas égaux deux à deux, pas semblables'}.`, taille: 5 };
    },
    () => { // bâton et immeuble
      const [h, o, k] = pick([[1.5, 2, 12], [1.5, 2, 10], [2, 3, 10], [1.2, 2, 5], [1.5, 1, 8], [2, 1.5, 6]]);
      return { consigne: 'La hauteur de l’immeuble.', html: `${ombres({ h: fmt(h) + ' m', o: fmt(o) + ' m', O: fmt(o * k) + ' m', H: '?' })}${leg('Figure à main levée. Les deux triangles rectangles sont semblables.')}Rapport : {0}. Hauteur de l’immeuble : {1} m.`,
        trous: [rapport(k), mesure(h * k, 'L', { [h + o * k - o]: 'On multiplie par le rapport des ombres.' })], pourquoi: `${fmt(o * k)} ÷ ${fmt(o)} = ${k} et ${fmt(h)} × ${k} = ${fmt(h * k)} m.` };
    },
    () => { // miroir
      const [y, a, k] = pick([[1.5, 2, 4], [1.5, 1, 6], [1.6, 2, 5], [1.5, 1.2, 10], [1.8, 2, 5]]);
      return { consigne: 'Le miroir de Tom.', html: `${ombres({ miroir: true, arbre: true, h: fmt(y) + ' m', o: fmt(a) + ' m', O: fmt(a * k) + ' m', H: '?' })}${leg('Figure à main levée. Les yeux de Tom (en bleu) voient le haut de l’arbre dans le miroir : les deux triangles sont semblables.')}L’arbre mesure {0} m.`,
        trous: [mesure(y * k, 'L', { [y + a * k - a]: 'On multiplie par le rapport des distances.' })], pourquoi: `Rapport : ${fmt(a * k)} ÷ ${fmt(a)} = ${k}. Hauteur : ${fmt(y)} × ${k} = ${fmt(y * k)} m.` };
    },
    () => { // toit
      const [t, b, k] = pick([[4, 6, 1.5], [5, 6, 2], [5, 8, 1.5], [3, 4, 3], [6, 10, 1.5]]);
      return { consigne: 'Le toit du décor.', html: `${duo(triangle({ c: [b, t, t], lab: [`${b} m`, `${t} m`, `${t} m`], taille: 110, rot: 0 }), triangle({ c: [b, t, t], lab: [`${fmt(b * k)} m`, '?', '?'], taille: 140, rot: 0, col: ROUGE }), 'et')}Les deux toits sont semblables. Rapport d’agrandissement : {0}. Chaque côté marqué « ? » mesure {1} m.`,
        trous: [rapport(k, { [1 / k]: 'Grand côté ÷ petit côté.' }), mesure(t * k, 'L', { [t + b * k - b]: 'On multiplie, on n’ajoute pas.' })], pourquoi: `${fmt(b * k)} ÷ ${b} = ${fmt(k)} et ${t} × ${fmt(k)} = ${fmt(t * k)} m.` };
    },
    () => { // sommets homologues
      const A = pick([[50, 60, 70], [40, 60, 80], [30, 70, 80], [35, 65, 80]]), o = shuffle([0, 1, 2]), n = ['A', 'B', 'C'], m = ['D', 'E', 'F'], i = rand(0, 2), j = o.indexOf(i), B = o.map(z => A[z]);
      return { consigne: 'Les sommets homologues.', html: `${duo(angles(A, A.map(x => x + '°'), 125, BLEU, n), angles(B, B.map(x => x + '°'), 155, ROUGE, m), 'et')}Les triangles ABC et DEF sont semblables. Le sommet homologue de ${n[i]} est {0}.`,
        trous: [{ rep: m[j], check: s => ({ ok: String(s).trim().toUpperCase() === m[j], msg: `Cherche dans DEF l’angle de ${A[i]}°.` }) }], etiquettes: m, pourquoi: `Les angles en ${n[i]} et en ${m[j]} mesurent tous les deux ${A[i]}°.`, taille: 4 };
    },
    () => { // vrai ou faux
      const E = pick([['Il suffit de deux paires d’angles égaux pour que deux triangles soient semblables.', true, ''], ['L’image d’un triangle par une homothétie lui est semblable.', true, ''], ['Deux triangles semblables ont toujours les mêmes longueurs.', false, 'Leurs longueurs sont proportionnelles, pas forcément égales.'], ['Une configuration de Thalès donne deux triangles semblables.', true, ''], ['Deux triangles rectangles sont toujours semblables.', false, 'Il faut encore une paire d’angles égaux.'], ['Deux triangles équilatéraux sont toujours semblables.', true, '']]);
      return { consigne: 'Vrai ou faux ?', html: `${E[0]}<br>Réponse : {0}`, trous: [vraiFaux(E[1], E[2])], etiquettes: ['vrai', 'faux'], pourquoi: E[2] || 'C’est bien ce que dit le cours.', taille: 6 };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8) };
  /* Les générateurs de questions, pour les vérifier un par un */
  C.exosGens = { p1: P1, p2: P2, p3: P3 };
  C.aideSaisie = 'Tape un nombre (1,5 ou 1.5 ou 3/2, avec le signe − s’il le faut) ou un mot. L’unité est facultative.';
})(window.MJ);
