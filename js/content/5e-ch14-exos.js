/* Exercices (type A) du chapitre 14 de 5e « Représenter l'espace » : un par grande partie de la leçon de David,
   avec ses situations, sa fiche d'exercices et ses questions flash. Calculs faisables de tête.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, aide?, taille?, pourquoi }
   Toute question qui parle d'un solide ou d'un patron montre sa figure, avec ses lettres, ses longueurs et l'unité.
   Toutes les écritures correctes sont acceptées : [AD] = AD = DA ; 31,4 = 31.4 cm ; majuscules, accents et articles ignorés ; oui/non = vrai/faux. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { ent, ouiNon } = MJ.Arith;
  const { mot, vraiFaux } = MJ.Dec;
  const { nb, approx, fmt } = MJ.Aire;
  const B = MJ.Bati, { compte, NOMS, ADJ, segments } = B;
  const C = MJ.CONTENT['5e/ch14'];

  const serie = (gens, n) => shuffle(gens).slice(0, n).map(g => g());
  const figs = (...l) => `<div class="bt-figs">${l.join('')}</div>`, F = { px: 170, py: 140 };
  const cm = (x, msgs) => nb(x, msgs, { genre: 'L' });
  const AIDE_CM = 'Tape la longueur en cm (l’unité n’est pas obligatoire).';
  const MOTS = {
    cube: mot(['cube'], { 'pavé droit': 'C’est vrai, mais il y a un nom plus précis : toutes ses faces sont des carrés.', pavé: 'C’est vrai, mais il y a un nom plus précis.' }),
    pave: mot(['pavé droit', 'pavé', 'parallélépipède rectangle', 'parallélépipède'], { cube: 'Ses faces ne sont pas toutes des carrés.', 'prisme droit': 'C’est vrai, mais il y a un nom plus précis.' }),
    prisme: mot(['prisme droit', 'prisme'], { 'pavé droit': 'Ses bases ne sont pas des rectangles.' }),
    cylindre: mot(['cylindre', 'cylindre de révolution']), boule: mot(['boule'])
  };
  const NOMS_ET = ['pavé droit', 'cube', 'prisme droit', 'cylindre', 'boule'];

  /* ================= Partie I : les solides usuels ================= */
  const P1 = [
    ...[0, 1].map(() => () => { // objets du quotidien
      const [t, k, why] = pick([['une boîte de mouchoirs', 'pave', 'Ses 6 faces sont des rectangles.'], ['un Rubik’s cube', 'cube', 'Ses 6 faces sont des carrés.'], ['une canette de soda', 'cylindre', 'Elle a deux disques et une surface courbe.'], ['une tente canadienne', 'prisme', 'Ses deux bases sont des triangles.'],
        ['un ballon de foot', 'boule', 'Il est rond de partout.'], ['un crayon hexagonal (sans la mine)', 'prisme', 'Ses deux bases sont des hexagones.'], ['une boîte de camembert', 'cylindre', 'Un cylindre peut être plat !'], ['une boîte à chaussures', 'pave', 'Ses 6 faces sont des rectangles.']]);
      return { consigne: 'Quel solide reconnais-tu ?', html: `Le solide qui ressemble à ${t} : {0}`, trous: [MOTS[k]], etiquettes: NOMS_ET, pourquoi: why, taille: 13 };
    }),
    () => { // nommer un dessin
      const [svg, k] = pick([[B.pave(3, 1.6, 2.4, F), 'pave'], [B.pave(2, 2, 2, F), 'cube'], [B.prisme(3, 'long', F), 'prisme'], [B.prisme(5, 'debout', F), 'prisme'], [B.cylindreFace({ px: 130 }), 'cylindre'], [B.cylindre({ px: 130, r: 1.3, h: 1.4 }), 'cylindre']]);
      return { consigne: 'Nomme ce solide le plus précisément possible.', html: `${figs(svg)}C’est un {0}.`, trous: [MOTS[k]], etiquettes: NOMS_ET.slice(0, 4), pourquoi: C.triExplain({ cat: k === 'cube' ? 'pave' : k }) + (k === 'cube' ? ' Comme toutes ses faces sont des carrés, c’est même un cube.' : ''), taille: 13 };
    },
    () => { // vocabulaire
      const [o, m] = pick([[{ face: 0 }, 'face'], [{ arete: [1, 2] }, 'arête'], [{ sommet: 2 }, 'sommet']]);
      return { consigne: 'Le vocabulaire des solides.', html: `${figs(B.pave(3, 1.8, 2, { ...F, ...o }))}Sur ce pavé droit, on a coloré une ou un {0}.`, trous: [mot([m], { bord: 'Le mot exact est « arête ».', coin: 'Le mot exact est « sommet ».' })], etiquettes: ['face', 'arête', 'sommet'], pourquoi: 'Faces : les côtés plats. Arêtes : les bords. Sommets : les coins.', taille: 8 };
    },
    () => { // compter un pavé, un cube
      const cube = Math.random() < .5;
      return { consigne: 'Compte aussi ce qui est caché.', html: `${figs(cube ? B.pave(2, 2, 2, F) : B.pave(3, 1.6, 2.4, F))}Ce ${cube ? 'cube' : 'pavé droit'} a {0} faces, {1} arêtes et {2} sommets.`, trous: [ent(6, { 3: 'Tu as compté seulement les faces visibles.' }), ent(12, { 9: 'Ajoute les 3 arêtes en pointillés.' }), ent(8, { 7: 'Il reste un sommet caché.' })], pourquoi: '6 faces, 12 arêtes (4 + 4 + 4) et 8 sommets (4 + 4).', taille: 3 };
    },
    ...[3, 5, 6].map(n => () => { // compter un prisme
      const c = compte(n);
      return { consigne: 'Compte aussi ce qui est caché.', html: `${figs(B.prisme(n, pick(['debout', 'face']), F))}Ce prisme droit a pour base un ${NOMS[n]}. Il a {0} faces, {1} arêtes et {2} sommets.`,
        trous: [ent(c.f, { [n]: 'N’oublie pas les deux bases.', [n + 1]: 'Il y a deux bases.' }), ent(c.a, { [2 * n]: 'Ajoute les arêtes latérales.' }), ent(c.s, { [n]: 'Il y a deux bases.' })],
        pourquoi: `Faces : ${n} + 2 = ${c.f}. Arêtes : 3 × ${n} = ${c.a}. Sommets : 2 × ${n} = ${c.s}.`, taille: 3 };
    }),
    () => { // compléter la définition
      const [t, tr, e, why] = pick([
        ['Un prisme droit a deux {0} superposables et parallèles, reliées par des faces latérales qui sont des {1}.', [mot(['bases', 'base']), mot(['rectangles', 'rectangle'])], ['bases', 'arêtes', 'rectangles', 'disques'], 'Les bases sont des polygones : triangle, pentagone, hexagone…'],
        ['Les deux bases d’un cylindre sont des {0} superposables, reliés par une surface {1}.', [mot(['disques', 'disque'], { cercles: 'Presque : une base est une surface pleine, un disque.' }), mot(['courbe'])], ['disques', 'carrés', 'courbe', 'plate'], 'C’est la forme d’une boîte de conserve.'],
        ['Un cube est un {0} dont toutes les faces sont des {1}.', [mot(['pavé droit', 'pavé']), mot(['carrés', 'carré'])], ['pavé droit', 'cylindre', 'carrés', 'triangles'], 'Le cube est un pavé droit particulier.']]);
      return { consigne: 'Complète la définition.', html: t, trous: tr, etiquettes: e, pourquoi: why, taille: 11 };
    },
    () => { // retrouver la base (questions flash)
      const n = pick([3, 5, 6, 8]), [t, x, calc] = pick([['sommets', 2 * n, `${2 * n} ÷ 2`], ['arêtes', 3 * n, `${3 * n} ÷ 3`]]);
      return { consigne: 'Devine la base.', html: `Un prisme droit a ${x} ${t}. Sa base est un {0}.`, trous: [mot([NOMS[n]])], etiquettes: ['triangle', 'pentagone', 'hexagone', 'octogone'], pourquoi: `${calc} = ${n} : la base a ${n} côtés.`, taille: 11 };
    },
    () => { // relation d'Euler
      const n = pick([3, 5, 6, 4]), c = compte(n);
      return { consigne: 'Une surprise.', html: `${n === 4 ? 'Un pavé droit' : `Un prisme à base ${ADJ[n]}`} a ${c.f} faces, ${c.s} sommets et ${c.a} arêtes.<br>faces + sommets − arêtes = {0}`, trous: [ent(2)], pourquoi: `${c.f} + ${c.s} − ${c.a} = 2. On trouve toujours 2 pour ces solides : c’est la relation d’Euler.`, taille: 3 };
    },
    () => { // vrai ou faux
      const [t, ok, why] = pick([['Un cube est un pavé droit', true, 'Un carré est un rectangle particulier.'], ['Un pavé droit est un prisme droit', true, 'Ses bases sont deux rectangles superposables.'], ['Une boule est un cylindre', false, 'Une boule n’a pas de base.'], ['Tous les prismes droits ont 6 faces', false, 'À base triangulaire, il y en a 5.'], ['Les faces latérales d’un prisme droit sont des rectangles', true, 'C’est dans la définition.'], ['Un cylindre a 8 sommets', false, 'Un cylindre n’a aucun sommet.']]);
      return { consigne: 'Vrai ou faux ?', html: `${t} : {0}`, trous: [vraiFaux(ok)], etiquettes: ['vrai', 'faux'], pourquoi: why, taille: 5 };
    }
  ];

  /* ================= Partie II : la perspective cavalière ================= */
  const abc = () => figs(B.pave(4, 2, 3, { px: 220, lettres: B.LETTRES }));
  const PAR = { AB: ['DC', 'EF', 'HG'], AE: ['BF', 'CG', 'DH'], BC: ['AD', 'EH', 'FG'] };
  const P2 = [
    () => { // les règles
      const [t, tr, e, why] = pick([
        ['Les arêtes cachées sont dessinées en {0}.', [mot(['pointillés', 'pointillé', 'tirets'])], ['pointillés', 'couleur', 'trait plein'], 'On voit ainsi la forme complète du solide.'],
        ['La face avant est dessinée en {0}.', [mot(['vraie grandeur', 'grandeur réelle', 'taille réelle'])], ['vraie grandeur', 'pointillés', 'réduction'], 'La face arrière aussi.'],
        ['Deux arêtes parallèles dans la réalité sont {0} sur le dessin.', [mot(['parallèles', 'parallèle'])], ['parallèles', 'sécantes', 'perpendiculaires'], 'La perspective cavalière garde le parallélisme.'],
        ['Les arêtes qui partent vers l’arrière s’appellent les {0}.', [mot(['fuyantes', 'arêtes fuyantes', 'fuyante'])], ['fuyantes', 'cachées', 'latérales'], 'On les dessine en oblique, souvent à 45°.']]);
      return { consigne: 'Complète la règle.', html: t, trous: tr, etiquettes: e, pourquoi: why, taille: 14 };
    },
    () => ({ consigne: 'Complète les règles.', html: 'Les fuyantes sont souvent dessinées à {0}° et réduites de {1}.', trous: [ent(45, { 90: 'Elles sont en oblique.' }), mot(['moitié', 'la moitié'])], etiquettes: ['45', '90', 'moitié', 'dix'], pourquoi: 'Une arête fuyante de 3 cm est dessinée avec 1,5 cm.', taille: 8 }),
    () => { // longueur des fuyantes
      const p = pick([4, 6, 8, 10, 3, 5]);
      return { consigne: 'Les fuyantes sont réduites de moitié.', html: `Un pavé droit a une profondeur de ${p} cm. Sur le dessin, une fuyante mesure {0} cm.`, trous: [cm(p / 2, { [p]: 'La fuyante est réduite de moitié.', [2 * p]: 'On divise par 2.' })], aide: AIDE_CM, pourquoi: `${p} ÷ 2 = ${fmt(p / 2)} cm.` };
    },
    () => { // retrouver la profondeur
      const p = pick([2, 3, 4, 5, 1.5, 2.5]);
      return { consigne: 'Les fuyantes sont réduites de moitié.', html: `Sur le dessin d’un pavé droit, une fuyante mesure ${fmt(p)} cm. En réalité, cette arête mesure {0} cm.`, trous: [cm(2 * p, { [p]: 'Le dessin est réduit de moitié : la vraie arête est plus longue.', [p / 2]: 'On multiplie par 2.' })], aide: AIDE_CM, pourquoi: `${fmt(p)} × 2 = ${fmt(2 * p)} cm.` };
    },
    () => { // dimensions du dessin
      const [l, h, p] = pick([[6, 3, 4], [5, 2, 4], [7, 4, 6], [4, 2, 3]]);
      return { consigne: 'On dessine ce pavé en perspective cavalière, fuyantes réduites de moitié.', html: `Pavé droit : longueur ${l} cm, hauteur ${h} cm, profondeur ${p} cm.<br>La face avant est un rectangle de {0} cm sur {1} cm. Les fuyantes mesurent {2} cm.`,
        verifier: vals => { const a = [l, h], x = vals.slice(0, 2).map(s => a.find(y => cm(y).check(s).ok)); const ok = x[0] != null && x[1] != null && x[0] !== x[1]; return [{ ok: x[0] != null && (ok || x[0] === l) }, { ok: x[1] != null && (ok || x[1] === h) }, cm(p / 2, { [p]: 'Réduis la fuyante de moitié.' }).check(vals[2])].map(r => (r.ok ? r : { msg: 'La face avant est en vraie grandeur.', ...r })); },
        trous: [cm(l), cm(h), cm(p / 2)], aide: AIDE_CM, pourquoi: `Face avant en vraie grandeur : ${l} cm sur ${h} cm. Fuyantes : ${p} ÷ 2 = ${fmt(p / 2)} cm.`, taille: 4 };
    },
    () => ({ consigne: 'Le pavé ABCDEFGH.', html: `${abc()}Les trois arêtes cachées : {0}`, trous: [segments(['AD', 'DC', 'DH'])], aide: 'Tape les arêtes comme ceci : [AB] ; [BC].', pourquoi: 'Elles partent toutes du sommet caché D : [AD], [DC] et [DH].', taille: 18 }),
    () => { // arêtes de même longueur
      const k = pick(Object.keys(PAR));
      return { consigne: 'Le pavé ABCDEFGH.', html: `${abc()}Les trois autres arêtes de même longueur que [${k}] : {0}`, trous: [segments(PAR[k])], aide: 'Tape les arêtes comme ceci : [AB] ; [BC].', pourquoi: `Ce sont les arêtes parallèles à [${k}] : ${PAR[k].map(s => `[${s}]`).join(', ')}.`, taille: 18 };
    },
    () => { // une arête parallèle
      const k = pick(Object.keys(PAR));
      return { consigne: 'Le pavé ABCDEFGH.', html: `${abc()}Une arête parallèle à [${k}] : {0}`, trous: [segments(PAR[k], { une: true })], aide: 'Une seule suffit, avec ou sans crochets.', pourquoi: `Il y en a trois : ${PAR[k].map(s => `[${s}]`).join(', ')}.`, taille: 7 };
    },
    () => { // nature d'une face
      const [f, vg] = pick([['BCGF', false], ['ABFE', true], ['EFGH', false], ['DCGH', true]]);
      return { consigne: 'La réalité et le dessin.', html: `${abc()}En réalité, la face ${f} est un {0}. Est-elle dessinée en vraie grandeur ? {1}`, trous: [mot(['rectangle'], { parallélogramme: 'C’est ce qu’on voit sur le dessin. Et en réalité ?' }), ouiNon(vg, vg ? 'Regarde : elle est face à nous.' : 'Seules les faces avant et arrière sont en vraie grandeur.')], etiquettes: ['rectangle', 'parallélogramme', 'oui', 'non'], pourquoi: vg ? 'C’est la face avant ou la face arrière : elle garde sa forme et ses dimensions.' : 'Toutes les faces d’un pavé droit sont des rectangles, mais celle-ci est dessinée comme un parallélogramme.', taille: 14 };
    },
    () => { // quel dessin est correct ?
      const l = shuffle([undefined, 'plein', 'inverse', 'sans']).filter((x, i, t) => x === undefined || t.filter(y => y !== undefined).indexOf(x) < 2), k = l.indexOf(undefined);
      return { consigne: 'Un seul dessin respecte toutes les règles et montre les arêtes cachées.', html: `${figs(...l.map((f, i) => `<figure>${B.pave(3, 1.8, 2.4, { px: 140, faux: f })}<figcaption>${'ABC'[i]}</figcaption></figure>`))}Le bon dessin est le {0}.`, trous: [mot(['ABC'[k]])], etiquettes: ['A', 'B', 'C'], pourquoi: 'Les trois arêtes qui partent du sommet caché, en bas à gauche derrière, sont en pointillés ; toutes les autres sont en trait plein.', taille: 4 };
    },
    () => { // combien de blocs ?
      const z = B.tirePile(4, 9, 4, 1, 3);
      return { consigne: 'Des blocs identiques, sur une seule rangée : rien n’est caché derrière.', html: `${figs(B.blocs(z.haut, { px: 210, py: 150 }))}Il y a {0} blocs.`, trous: [ent(z.n)], pourquoi: `Étage par étage : ${z.etages.join(' + ')} = ${z.n}.`, taille: 3 };
    }
  ];

  /* ================= Partie III : patrons ================= */
  const P3 = [
    () => { // définition
      const [t, tr, e, why] = pick([
        ['Le patron d’un solide est une figure plane qui permet, après {0}, de fabriquer ce solide.', [mot(['pliage', 'le pliage'])], ['pliage', 'coloriage', 'agrandissement'], 'Les faces ne doivent pas se chevaucher.'],
        ['Le patron d’un cylindre est formé de deux {0} et d’un {1}.', [mot(['disques', 'disque']), mot(['rectangle'])], ['disques', 'triangles', 'rectangle', 'losange'], 'La surface courbe se déroule en rectangle.'],
        ['Un patron de cube est formé de {0} {1} identiques.', [ent(6), mot(['carrés', 'carré'])], ['6', '4', 'carrés', 'triangles'], 'Un carré par face.']]);
      return { consigne: 'Complète.', html: t, trous: tr, etiquettes: e, pourquoi: why, taille: 11 };
    },
    ...[0, 1].map(() => () => { // patron du cube ?
      const z = B.tireCube(Math.random() < .5);
      return { consigne: 'Plie dans ta tête !', html: `${figs(B.aplat(z.N, { px: 190, py: 150 }))}Est-ce un patron d’un cube ? {0}`, trous: [ouiNon(z.bon)], etiquettes: ['oui', 'non'], pourquoi: z.why, taille: 5 };
    }),
    ...[0, 1].map(() => () => { // le dé
      const z = B.tireCube(true), i = rand(0, 5), j = B.opposee(z.N, i), n = rand(1, 6), txt = (t, c) => `<text y="10" text-anchor="middle" font-size="28" fill="${c}" class="bt-pt">${t}</text>`;
      return { consigne: 'Sur un dé, la somme de deux faces opposées vaut toujours 7.', html: `${figs(B.aplat(z.N, { px: 210, py: 160, dessus: k => (k === i ? txt(n, '#33261d') : k === j ? txt('?', '#c4320a') : '') }))}Les faces ${n} et <strong>?</strong> seront opposées. La face <strong>?</strong> porte le nombre {0}.`, trous: [ent(7 - n)], pourquoi: `7 − ${n} = ${7 - n}.`, taille: 3 };
    }),
    () => { // nombre de rectangles d'un patron
      const n = pick([3, 5, 6]);
      return { consigne: 'De quoi est fait ce patron ?', html: `${figs(B.prisme(n, 'debout', F))}Le patron de ce prisme droit est formé de {0} rectangles et de 2 {1}.`, trous: [ent(n, { [n + 2]: 'C’est le nombre total de faces.' }), mot([NOMS[n] + 's', NOMS[n]])], etiquettes: ['3', '5', '6', '8', ...new Set([NOMS[n] + 's', 'disques'])], pourquoi: `Un rectangle par côté de la base (${n}) et deux bases.`, taille: 11 };
    },
    () => { // reconnaître le solide
      const [svg, tr, why] = pick([[B.aplat(B.patronRegulier(3, 1.4, 2.6), F), MOTS.prisme, 'Deux triangles et trois rectangles : un prisme droit à base triangulaire.'], [B.patronCylindre({ px: 210, py: 180, r: 1, h: 2 }), MOTS.cylindre, 'Deux disques et un rectangle : un cylindre.'], [B.aplat(B.patronPave(3, 2, 1.4), { px: 210, py: 170 }), MOTS.pave, 'Six rectangles : un pavé droit.'], [B.aplat(B.patronRegulier(6, 1, 1.8, 2), { px: 210, py: 170 }), MOTS.prisme, 'Deux hexagones et six rectangles : un prisme droit à base hexagonale.']]);
      return { consigne: 'Quel solide obtient-on en pliant ce patron ?', html: `${figs(svg)}On obtient un {0}.`, trous: [tr], etiquettes: NOMS_ET.slice(0, 4), pourquoi: why, taille: 13 };
    },
    ...[0, 1].map(k => () => { // longueur du rectangle d'un cylindre
      const R = k === 1, d = R ? 2 * pick([1, 2, 5, 10]) : pick([1, 2, 10, 20]), h = pick([5, 8, 11, 12]);
      return { consigne: 'Le patron d’un cylindre (π ≈ 3,14).', html: `${figs(B.patronCylindre({ px: 220, py: 170, r: 1, h: 2, [R ? 'R' : 'D']: `${R ? d / 2 : d} cm`, H: `${h} cm`, L: '?' }))}Le disque a pour ${R ? 'rayon' : 'diamètre'} ${R ? d / 2 : d} cm. La longueur <strong>?</strong> du rectangle est environ {0} cm.`,
        trous: [approx(d, { [d]: 'C’est le diamètre : il faut le périmètre du disque.', [h]: 'C’est la hauteur du cylindre.', ...(R ? { [d / 2 * 3.14]: 'Le diamètre est le double du rayon.' } : {}) }, { genre: 'L' })], aide: AIDE_CM,
        pourquoi: `C’est le périmètre du disque : ${R ? `2 × 3,14 × ${d / 2}` : `3,14 × ${d}`} = ${fmt(3.14 * d)} cm.`, taille: 6 };
    }),
    () => { // la bande d'un prisme
      const m = pick([1, 2, 3]), [a, b, c] = [3 * m, 4 * m, 5 * m], h = pick([6, 8, 10]);
      return { consigne: 'La bande des faces latérales.', html: `${figs(B.aplat(B.patron345(1, 3.2), { px: 230, marge: 24, cotes: [{ x: 1.5, y: 1.4, t: `${a} cm` }, { x: 5, y: 1.4, t: `${b} cm` }, { x: 9.5, y: 1.4, t: `${c} cm` }] }))}La base est un triangle de côtés ${a} cm, ${b} cm et ${c} cm ; la hauteur du prisme est ${h} cm.<br>Les trois rectangles forment un grand rectangle de ${h} cm sur {0} cm.`, trous: [cm(a + b + c)], aide: AIDE_CM, pourquoi: `C’est le périmètre de la base : ${a} + ${b} + ${c} = ${a + b + c} cm.`, taille: 4 };
    },
    () => { // le Toblerone
      const faux = Math.random() < .6;
      return { consigne: 'La boîte de Toblerone.', html: `${figs(B.aplat(B.patronRegulier(3, 1.5, 2.6, faux ? 0 : 1, faux), { px: 200, py: 180 }))}Ce patron est-il correct ? {0}`, trous: [ouiNon(!faux, faux ? 'Imagine le pliage des deux triangles.' : 'Imagine le pliage : un triangle à chaque bout.')], etiquettes: ['oui', 'non'], pourquoi: faux ? 'Non : les deux triangles sont du même côté, ils se superposent au pliage.' : 'Oui : trois rectangles et un triangle à chaque bout.', taille: 5 };
    },
    () => { // questions flash
      const [t, x, why] = pick([['Il existe {0} patrons différents du cube.', 11, 'Les 11 patrons du cube !'], ['Le patron d’un pavé droit est formé de {0} rectangles.', 6, 'Un rectangle par face.'], ['La somme des nombres de toutes les faces d’un dé est {0}.', 21, '3 paires de faces opposées : 3 × 7 = 21.'], ['Avec des cubes de 1 cm, il en faut {0} pour faire un cube de 2 cm d’arête.', 8, '2 × 2 × 2 = 8.']]);
      return { consigne: 'Question flash.', html: t, trous: [ent(x)], pourquoi: why, taille: 4 };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8) };
  C.exosGens = { p1: P1, p2: P2, p3: P3 };   // pour les vérifications automatiques
  C.aideSaisie = 'Tape ta réponse : un nombre ou un mot.';
})(window.MJ);
