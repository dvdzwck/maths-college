/* Exercices (type A) du chapitre 9 de 5e « Utiliser les angles ».
   Un exercice par grande partie de la leçon de David (I. Angles particuliers, II. Angles formés par deux droites et une sécante),
   avec ses exemples, ses exercices et ses questions flash. Les calculs restent faisables de tête.
   Chaque question montre sa figure, avec les lettres et les mesures utiles.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Écritures acceptées : 35 = 35° = 35 degrés ; xOy = yOx ; alternes-internes = alterne interne ; majuscules et accents ignorés. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { fmt, ang, D1, D2, DELTA, PARA, BLEU, VERT, dessin, noms3, figComp, figSup, figOpp, secante, mesure, partenaire, relation, REL, pose, mesT, mes, nomAngle, mot, vraiFaux, rel } = MJ.Angl;
  const C = MJ.CONTENT['5e/ch09'];
  const P = [0, 0];
  const serie = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  const OUI = (b, msg) => vraiFaux(b, msg);
  const SOMMETS = ['O', 'A', 'M', 'S'];

  /* ================= Partie I : angles particuliers ================= */
  const figAdj = (a1, a2, [x, y, z], S) => {
    const F = dessin();
    F.secteur(P, 0, a1, { r: 32 }).secteur(P, a1, a1 + a2, { r: 42, c: BLEU }).rayon(P, 0, 125, { nom: x }).rayon(P, a1, 125, { nom: y }).rayon(P, a1 + a2, 118, { nom: z }).point(P, S, 180 + (a1 + a2) / 2);
    return F.svg({ aria: `Les angles ${x}${S}${y} et ${y}${S}${z}` });
  };
  /* Les cas « adjacents ou pas ? » : [figure, adjacents ?, explication] */
  const CAS_ADJ = [
    () => [figAdj(rand(35, 60), rand(35, 70), noms3(), 'O'), true, 'Même sommet, un côté commun, de part et d’autre de ce côté : ils sont adjacents.'],
    () => { const F = dessin(); F.secteur(P, 0, 70, { r: 52, c: BLEU }).secteur(P, 0, 35, { r: 32 }).rayon(P, 0, 125, { nom: 'x' }).rayon(P, 35, 125, { nom: 'y' }).rayon(P, 70, 120, { nom: 'z' }).point(P, 'O', 215); return [F.svg({ aria: 'Deux angles qui se chevauchent' }), false, 'Ils ont un côté commun, mais ils se chevauchent : ils ne sont pas de part et d’autre de ce côté.']; },
    () => { const F = dessin(), B = [95, 0]; F.secteur(P, 0, 50, { r: 32 }).secteur(B, 0, 65, { r: 32, c: BLEU }).rayon(P, 0, 210, { nom: 'x' }).rayon(P, 50, 120).rayon(B, 65, 120).point(P, 'A', 235).point(B, 'B', 270); return [F.svg({ aria: 'Deux angles de sommets différents A et B' }), false, 'Ils n’ont pas le même sommet : A pour l’un, B pour l’autre.']; },
    () => { const F = dessin(); F.secteur(P, 0, 40, { r: 34 }).secteur(P, 75, 125, { r: 34, c: BLEU }); [[0, 'x'], [40, 'y'], [75, 'z'], [125, 't']].forEach(([a, n]) => F.rayon(P, a, 118, { nom: n })); F.point(P, 'O', 240); return [F.svg({ aria: 'Deux angles de même sommet sans côté commun' }), false, 'Même sommet, mais aucun côté commun : ils ne sont pas adjacents.']; }
  ];

  const P1 = [
    () => { // définition des angles adjacents
      const N = noms3(), S = pick(SOMMETS);
      return { consigne: `Pourquoi ${ang(N[0] + S + N[1])} et ${ang(N[1] + S + N[2])} sont-ils adjacents ?`, html: `${figAdj(45, 55, N, S)}Ils ont le même {0}, un {1} commun, et ils sont {2} de ce côté commun.`,
        trous: [mot(['sommet']), mot(['côté']), mot(['de part et d’autre', 'part et d’autre'])], etiquettes: shuffle(['sommet', 'côté', 'de part et d’autre', 'mesure']), pourquoi: 'Adjacents : même sommet, un côté commun, de part et d’autre de ce côté.', taille: 14 };
    },
    () => { // adjacents ou pas ?
      const [fig, ok, why] = pick(Math.random() < .3 ? [CAS_ADJ[0]] : CAS_ADJ.slice(1))();
      return { consigne: 'Adjacents ou pas ?', html: `${fig}L’angle rouge et l’angle bleu sont adjacents : {0}`, trous: [OUI(ok)], etiquettes: ['vrai', 'faux'], pourquoi: why, taille: 5 };
    },
    () => { // reconnaître complémentaires / supplémentaires
      const comp = Math.random() < .5, a = comp ? pick([20, 25, 35, 40, 50, 65, 70]) : pick([40, 50, 65, 110, 125, 130, 145]), s = comp ? 90 : 180;
      const fig = (comp ? figComp : figSup)({ a, t1: `${a}°`, t2: `${s - a}°` });
      return { consigne: 'Complète.', html: `${fig}${a} + ${s - a} = {0}, donc ces deux angles sont {1}.`,
        trous: [mes(s), rel(comp ? 'comp' : 'sup', { [comp ? 'supplémentaires' : 'complémentaires']: 'Complémentaires : 90°. Supplémentaires : 180°.' })], etiquettes: ['90', '180', 'complémentaires', 'supplémentaires'], pourquoi: `La somme vaut ${s}° : ils sont ${comp ? 'complémentaires' : 'supplémentaires'}.`, taille: 15 };
    },
    () => { // complémentaire
      const a = pick([20, 25, 28, 30, 35, 40, 55, 62, 70, 65.5, 63.5]), N = noms3(), S = pick(SOMMETS);
      return { consigne: 'Calcule le complémentaire.', html: `${figComp({ a, t1: `${fmt(a)}°`, t2: '?', noms: N, O: S, rot: pick([0, 0, 90]) })}${ang(N[0] + S + N[2])} est un angle droit et ${ang(N[0] + S + N[1])} = ${fmt(a)}°.<br>${ang(N[1] + S + N[2])} = {0}°`,
        trous: [mes(90 - a, { [180 - a]: 'Un angle droit mesure 90°, pas 180°.', [100 - a]: 'Attention : 90, pas 100.' })], pourquoi: `Ils sont complémentaires : 90 − ${fmt(a)} = ${fmt(90 - a)}°.` };
    },
    () => { // supplémentaire
      const a = pick([30, 45, 60, 72, 89, 90, 115, 120, 125, 135, 140, 163]), N = noms3(), S = pick(SOMMETS);
      return { consigne: 'Calcule le supplémentaire.', html: `${figSup({ a, t1: `${a}°`, t2: '?', noms: N, O: S })}${ang(N[0] + S + N[2])} est un angle plat et ${ang(N[0] + S + N[1])} = ${a}°.<br>${ang(N[1] + S + N[2])} = {0}°`,
        trous: [mes(180 - a, { [90 - a]: 'Un angle plat mesure 180°, pas 90°.', [200 - a]: 'Attention : 180, pas 200.' })], pourquoi: `Ils sont supplémentaires : 180 − ${a} = ${180 - a}°.` };
    },
    () => { // trois angles sur une droite
      const a = pick([30, 40, 50, 60]), c = pick([30, 40, 50, 70]), F = dessin();
      F.secteur(P, 0, a, { txt: `${a}°`, r: 36 }).secteur(P, 180 - c, 180, { txt: `${c}°`, r: 36, c: BLEU }).secteur(P, a, 180 - c, { txt: '?', r: 26, c: VERT }).rayon(P, 0, 125).rayon(P, 180, 125).rayon(P, a, 115).rayon(P, 180 - c, 115).point(P, 'O', 270);
      return { consigne: 'Trois angles sur une ligne droite.', html: `${F.svg({ aria: 'Un angle plat partagé en trois angles' })}Les trois angles forment un angle plat. L’angle « ? » mesure {0}°.`,
        trous: [mes(180 - a - c, { [180 - a]: 'Enlève aussi l’angle bleu.', [180 - c]: 'Enlève aussi l’angle rouge.', [a + c]: 'C’est la somme des deux angles connus : enlève-la de 180.' })], pourquoi: `180 − ${a} − ${c} = ${180 - a - c}°.` };
    },
    () => { // opposés par le sommet : définition et propriété
      const a = pick([50, 65, 115, 130]);
      return { consigne: 'Complète la propriété.', html: `${figOpp({ a, rot: pick([0, 15, 25]), noms: [], marques: { 0: {}, 2: {} } })}Les deux angles rouges sont {0} par le sommet : ils ont la même {1}.`,
        trous: [mot(['opposés', 'opposé']), mot(['mesure', 'ouverture'])], etiquettes: shuffle(['opposés', 'mesure', 'adjacents', 'longueur']), pourquoi: 'Deux angles opposés par le sommet ont la même mesure.', taille: 11 };
    },
    () => { // nommer l'angle opposé
      const N = pick([['x', 'y', 'z', 't'], ['r', 's', 'u', 'v']]), S = pick(SOMMETS), a = pick([55, 70, 115, 125]), i = pick([0, 1]);
      return { consigne: 'Nomme l’angle avec trois lettres.', html: `${figOpp({ a, rot: 12, noms: N, O: S, marques: { [i]: {} } })}L’angle opposé par le sommet à ${ang(N[i] + S + N[i + 1])} est l’angle {0}.`,
        trous: [nomAngle(N[i + 2] + S + N[(i + 3) % 4])], pourquoi: `Les côtés sont dans le prolongement : c’est ${ang(N[i + 2] + S + N[(i + 3) % 4])}.`, taille: 5 };
    },
    () => { // les ciseaux / les épées : trois angles
      const a = pick([34, 40, 50, 60, 72, 65, 110, 120, 135]);
      return { consigne: 'Deux épées se croisent.', html: `${figOpp({ a, rot: a > 90 ? 20 : 8, marques: { 0: { txt: `${a}°` }, 1: { txt: 'a', c: BLEU }, 2: { txt: 'b', c: VERT }, 3: { txt: 'c', c: '#9c36b5' } } })}${ang('a')} = {0}° &nbsp; ${ang('b')} = {1}° &nbsp; ${ang('c')} = {2}°`,
        trous: [mes(180 - a, { [a]: 'Cet angle forme un angle plat avec l’angle rouge.', [90 - a]: 'Angle plat : 180°.' }), mes(a, { [180 - a]: 'Cet angle est opposé par le sommet à l’angle rouge.' }), mes(180 - a, { [a]: 'Cet angle forme un angle plat avec l’angle rouge.' })],
        pourquoi: `${ang('b')} est opposé par le sommet à l’angle rouge : ${a}°. ${ang('a')} et ${ang('c')} en sont supplémentaires : 180 − ${a} = ${180 - a}°.`, taille: 4 };
    }
  ];

  /* ================= Partie II : deux droites et une sécante ================= */
  const ETIQ_REL = ['alternes-internes', 'correspondants', 'opposés par le sommet'];
  const P2 = [
    () => { // reconnaître la relation
      const r = pick(['alt', 'alt', 'cor', 'cor', 'opp']), n = r === 'alt' ? pick([1, 2]) : rand(1, 4), m = partenaire(n, r);
      return { consigne: 'Reconnais les angles.', html: `${secante({ t: mesT(), rot: pose(), tilt: pick([0, 6]), marques: { [n]: { r: 36 }, [m]: { c: BLEU, r: 36 } } })}L’angle rouge et l’angle bleu sont {0}.`,
        trous: [rel(r)], etiquettes: ETIQ_REL, pourquoi: { alt: 'Entre les deux droites, de part et d’autre de la sécante : alternes-internes.', cor: 'Même côté de la sécante, à la même place : correspondants.', opp: 'Même sommet, face à face : opposés par le sommet.' }[r], taille: 21 };
    },
    () => { // définition alternes-internes
      const n = pick([1, 2]);
      return { consigne: 'Complète la définition.', html: `${secante({ t: 60, marques: { [n]: {}, [partenaire(n, 'alt')]: {} } })}Ces angles alternes-internes sont {0} les deux droites, {1} de la sécante ${DELTA}.`,
        trous: [mot(['entre'], { 'à l’extérieur': '« Internes » veut dire à l’intérieur, entre les droites.' }), mot(['de part et d’autre', 'part et d’autre'], { 'du même côté': '« Alternes » veut dire un de chaque côté.' })], etiquettes: shuffle(['entre', 'à l’extérieur', 'de part et d’autre', 'du même côté']), pourquoi: 'Alternes : de part et d’autre de la sécante. Internes : entre les deux droites.', taille: 15 };
    },
    () => { // définition correspondants
      const n = rand(1, 4);
      return { consigne: 'Complète la définition.', html: `${secante({ t: 65, marques: { [n]: { c: BLEU }, [n + 4]: { c: BLEU } } })}Ces angles correspondants sont {0} de la sécante ${DELTA}, « à la même {1} ».`,
        trous: [mot(['du même côté', 'même côté']), mot(['place', 'position'])], etiquettes: shuffle(['du même côté', 'de part et d’autre', 'place', 'mesure']), pourquoi: 'Correspondants : du même côté de la sécante, à la même place, l’un entre les droites et l’autre à l’extérieur.', taille: 15 };
    },
    () => { // angles numérotés
      const r = pick(['alt', 'cor', 'cor', 'opp']), n = r === 'alt' ? pick([1, 2, 7, 8]) : rand(1, 8), m = partenaire(n, r);
      const msgs = {};
      [1, 2, 3, 4, 5, 6, 7, 8].forEach(k => { const q = relation(n, k); if (k !== n && k !== m && REL[q]) msgs[k] = `Les angles ${n} et ${k} sont ${REL[q]}.`; });
      return { consigne: 'Les huit angles sont numérotés.', html: `${secante({ t: pick([60, 65, 115, 120]), rot: pose(), nums: true })}${{ alt: `L’angle alterne-interne avec l’angle ${n} est l’angle`, cor: `L’angle correspondant à l’angle ${n} est l’angle`, opp: `L’angle opposé par le sommet à l’angle ${n} est l’angle` }[r]} {0}.`,
        trous: [mes(m, msgs)], pourquoi: `Les angles ${n} et ${m} sont ${REL[r]}.`, taille: 3 };
    },
    () => { // propriété
      const r = pick(['alt', 'cor']), n = pick([1, 2]);
      return { consigne: 'Complète la propriété.', html: `${secante({ t: 60, marques: { [n]: {}, [partenaire(n, r)]: { c: BLEU } } })}Si ${PARA}, alors ces angles {0} sont {1}.`,
        trous: [rel(r), rel('egaux')], etiquettes: shuffle(['alternes-internes', 'correspondants', 'égaux', 'supplémentaires']), pourquoi: 'Avec deux droites parallèles, les angles alternes-internes sont égaux et les angles correspondants sont égaux.', taille: 17 };
    },
    () => { // calculer un angle, avec la raison
      const t = mesT(), r = pick(['alt', 'cor']), n = r === 'alt' ? pick([1, 2, 7, 8]) : rand(1, 8), m = partenaire(n, r), x = mesure(n, t);
      return { consigne: `Sur la figure, ${PARA}.`, html: `${secante({ t, rot: pose(), marques: { [n]: { txt: `${x}°` }, [m]: { txt: '?', c: BLEU } } })}Les deux angles sont {0}, donc l’angle « ? » mesure {1}°.`,
        trous: [rel(r), mes(x, { [180 - x]: 'Des angles de ce type sont égaux quand les droites sont parallèles.' })], etiquettes: [...ETIQ_REL.slice(0, 2), ...[...new Set([x, 180 - x])].map(String)], pourquoi: `Droites parallèles et angles ${REL[r]} : ils sont égaux, ${x}°.`, taille: 17 };
    },
    () => { // exercice 6 de la fiche : a, b, c
      const t = pick([55, 60, 63, 65, 70, 75, 110, 120]);
      return { consigne: `Sur la figure, ${PARA}.`, html: `${secante({ t, marques: { 1: { txt: `${t}°` }, 5: { txt: 'a', c: BLEU }, 7: { txt: 'b', c: VERT }, 6: { txt: 'c', c: '#9c36b5' } } })}${ang('a')} = {0}° &nbsp; ${ang('b')} = {1}° &nbsp; ${ang('c')} = {2}°`,
        trous: [mes(t, { [180 - t]: 'Il est correspondant à l’angle rouge.' }), mes(t, { [180 - t]: 'Il est alterne-interne avec l’angle rouge.' }), mes(180 - t, { [t]: 'Il est supplémentaire de l’angle a.' })],
        pourquoi: `${ang('a')} : correspondant, ${t}°. ${ang('b')} : alterne-interne, ${t}°. ${ang('c')} : supplémentaire de ${ang('a')}, 180 − ${t} = ${180 - t}°.`, taille: 4 };
    },
    () => { // les huit angles
      const t = pick([47, 50, 55, 60, 70, 80]);
      return { consigne: `Les huit angles, avec ${PARA}.`, html: `${secante({ t, marques: { 1: { txt: `${t}°` } } })}Quatre angles mesurent ${t}°. Les quatre autres mesurent {0}°.`,
        trous: [mes(180 - t, { [90 - t]: 'Deux angles voisins forment un angle plat : 180°.' })], pourquoi: `Les autres sont supplémentaires de ${t}° : 180 − ${t} = ${180 - t}°.` };
    },
    () => { // réciproque : parallèles ou pas ?
      const t = pick([52, 64, 74, 80, 108, 115]), ok = Math.random() < .5, tilt = ok ? 0 : pick([1, 2, -2, 5]), r = pick(['alt', 'cor']), n = pick([1, 2]), m = partenaire(n, r);
      return { consigne: 'Parallèles ou pas ? Ne te fie pas à l’œil !', html: `${secante({ t, tilt, marques: { [n]: { txt: `${mesure(n, t)}°` }, [m]: { txt: `${mesure(m, t, tilt)}°`, c: BLEU } } })}Ces angles sont {0}. Les droites ${D1} et ${D2} sont parallèles : {1}`,
        trous: [rel(r), OUI(ok)], etiquettes: [...ETIQ_REL.slice(0, 2), 'vrai', 'faux'], pourquoi: ok ? `Angles ${REL[r]} égaux : les droites sont parallèles.` : `Angles ${REL[r]} différents : les droites ne sont pas parallèles, sinon ils seraient égaux.`, taille: 17 };
    },
    () => { // propriété réciproque
      const n = pick([1, 2]), r = pick(['alt', 'cor']), t = pick([60, 70, 110]);
      return { consigne: 'Complète la démonstration.', html: `${secante({ t, marques: { [n]: { txt: `${mesure(n, t)}°` }, [partenaire(n, r)]: { txt: `${mesure(n, t)}°`, c: BLEU } } })}Deux angles ${REL[r]} sont {0}, donc les droites ${D1} et ${D2} sont {1}.`,
        trous: [rel('egaux'), rel('par')], etiquettes: shuffle(['égaux', 'parallèles', 'perpendiculaires', 'complémentaires']), pourquoi: `Deux angles ${REL[r]} égaux suffisent pour démontrer que les droites sont parallèles.`, taille: 16 };
    },
    () => { // l'escalier de la tour
      const a = pick([30, 32, 35, 40]), F = dessin(), l = 62, hh = l * Math.tan(a * Math.PI / 180);
      for (let i = 0; i < 4; i++) { const p = [i * l, i * hh]; F.ligne(p, 0, 0, l, { w: 4 }); F.ligne([p[0] + l, p[1]], 90, 0, hh, { w: 4 }); }
      F.secteur(P, 0, a, { txt: `${a}°`, r: 24 }).secteur([3 * l, 3 * hh], 0, a, { txt: '?', r: 24, c: BLEU });
      F.ligne(P, a, 25, 4 * l / Math.cos(a * Math.PI / 180) + 20, { c: '#a0522d', w: 5 });
      return { consigne: 'L’escalier de la tour : la rampe (en marron) coupe les marches, parallèles entre elles.', html: `${F.svg({ aria: 'Un escalier et sa rampe' })}La rampe fait un angle de ${a}° avec la première marche. Avec la quatrième marche, elle fait un angle de {0}°, car ces angles sont {1}.`,
        trous: [mes(a, { [90 - a]: 'Compare les deux angles : ils sont à la même place.' }), rel('cor')], etiquettes: shuffle([String(a), String(90 - a), 'correspondants', 'alternes-internes']), pourquoi: `Les marches sont parallèles : les angles correspondants sont égaux, ${a}°.`, taille: 15 };
    },
    () => { // somme des angles d'un triangle (exercice 9 de la fiche)
      const [b, c] = pick([[50, 60], [60, 70], [55, 65], [70, 50], [65, 45]]), F = dessin(), BC = 210, k = Math.PI / 180;
      const AB = BC * Math.sin(c * k) / Math.sin((b + c) * k), A = F.vers(P, b, AB), Cc = [BC, 0];
      F.secteur(P, 0, b, { txt: `${b}°`, r: 26 }).secteur(Cc, 180 - c, 180, { txt: `${c}°`, r: 26, c: VERT })
        .secteur(A, 180, 180 + b, { txt: '1', r: 26 }).secteur(A, 360 - c, 360, { txt: '2', r: 26, c: VERT }).secteur(A, 180 + b, 360 - c, { txt: '?', r: 20, c: BLEU })
        .ligne(P, 0, 0, BC).ligne(P, b, 0, AB).ligne(Cc, 180 - c, 0, AB * Math.sin(b * k) / Math.sin(c * k)).ligne(A, 0, 130, 130, { nom: '(d)', c: '#5f3dc4' })
        .point(P, 'B', 215).point(Cc, 'C', 325).point(A, 'A', 90);
      return { consigne: `Dans le triangle ABC, la droite (<span class="cf-v">d</span>) est parallèle à (BC).`, html: `${F.svg({ aria: 'Un triangle ABC et la parallèle à (BC) passant par A' })}${ang('1')} = {0}° &nbsp; ${ang('2')} = {1}° (alternes-internes).<br>Les trois angles en A forment un angle plat : « ? » = {2}°`,
        trous: [mes(b, { [c]: 'L’angle 1 est alterne-interne avec l’angle B.' }), mes(c, { [b]: 'L’angle 2 est alterne-interne avec l’angle C.' }), mes(180 - b - c, { [b + c]: 'Enlève cette somme de 180°.' })], pourquoi: `180 − ${b} − ${c} = ${180 - b - c}°. La somme des angles d’un triangle vaut donc 180°.`, taille: 4 };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8) };
  C.aideSaisie = 'Tape un nombre (le ° est facultatif), un mot, ou un nom d’angle avec trois lettres (xOy ou yOx).';
})(window.MJ);
