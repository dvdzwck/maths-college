/* CE1 · chapitre 4 « Problèmes : le tout et les parties » : banque d'histoires, carnet de cours et applications directes.
   Reprend le cours « [cours]Problemes - le tout et les parties.tex » (Drive, dossier CE1).
   Les soustractions se font de tête (on retire des dizaines entières, ou les unités) : la soustraction posée arrive en période 3. */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick, shuffle } = MJ.U;
  const L = J.lireHtml, { barre } = J;

  /* Nombres : a + b sans retenue ; pour chercher une partie, celle que l'on connaît est faite de dizaines entières. */
  const nbPlus = () => { const d1 = rand(1, 5), d2 = rand(1, 8 - d1), u1 = rand(0, 6), u2 = rand(1, 9 - u1); const a = d1 * 10 + u1, b = d2 * 10 + u2; return a === b ? [a + 10, b] : [a, b]; };
  const nbMoins = () => { const connue = rand(1, 5) * 10, autre = rand(1, 4) * 10 + rand(1, 9); return [connue, autre]; };

  /* Chaque histoire : type, image, texte(a, b, t), phrase(rep). a et b : les deux parties, t : le tout.
     a est toujours la partie connue ; cherche : 'tout' ou 'partie'. noms : [tout, partie a, partie b] pour le schéma. */
  const H = [
    { type: 'tout', img: 'perroquet', noms: ['perroquets', 'verts', 'bleus'], txt: (a, b) => `Dans un arbre, il y a <b>${a}</b> perroquets verts et <b>${b}</b> perroquets bleus. Combien y a-t-il de perroquets en tout ?`, rep: r => `Il y a ${r} perroquets en tout.` },
    { type: 'tout', img: 'banane', noms: ['bananes', 'Zoé', 'Malo'], txt: (a, b) => `Zoé a cueilli <b>${a}</b> bananes. Malo a cueilli <b>${b}</b> bananes. Combien ont-ils de bananes ensemble ?`, rep: r => `Ils ont ${r} bananes ensemble.` },
    { type: 'tout', img: 'piece', noms: ['pièces', 'coffre vert', 'coffre rouge'], txt: (a, b) => `Le coffre vert contient <b>${a}</b> pièces d’or. Le coffre rouge en contient <b>${b}</b>. Combien y a-t-il de pièces dans les deux coffres ?`, rep: r => `Il y a ${r} pièces dans les deux coffres.` },
    { type: 'partie', img: 'mangue', noms: ['fruits', 'mangues', 'bananes'], txt: (a, b, t) => `Un panier contient <b>${t}</b> fruits. Il y a <b>${a}</b> mangues. Les autres fruits sont des bananes. Combien y a-t-il de bananes ?`, rep: r => `Il y a ${r} bananes.` },
    { type: 'partie', img: 'lezard', noms: ['animaux', 'singes', 'lézards'], txt: (a, b, t) => `Zoé a photographié <b>${t}</b> animaux : <b>${a}</b> singes, et tous les autres sont des lézards. Combien de lézards a-t-elle photographiés ?`, rep: r => `Elle a photographié ${r} lézards.` },
    { type: 'partie', img: 'pirogue', noms: ['sacs', 'rouges', 'verts'], txt: (a, b, t) => `Dans la pirogue, il y a <b>${t}</b> sacs. <b>${a}</b> sacs sont rouges, les autres sont verts. Combien de sacs sont verts ?`, rep: r => `${r} sacs sont verts.` },
    { type: 'ajoute', img: 'buche', noms: ['à la fin', 'au début', 'apportées'], txt: (a, b) => `Il y a <b>${a}</b> bûches près du feu. Malo en apporte <b>${b}</b>. Combien y a-t-il de bûches maintenant ?`, rep: r => `Il y a maintenant ${r} bûches.` },
    { type: 'ajoute', img: 'plume', noms: ['à la fin', 'au début', 'trouvées'], txt: (a, b) => `Zoé avait <b>${a}</b> plumes. Elle en trouve <b>${b}</b>. Combien en a-t-elle maintenant ?`, rep: r => `Elle a maintenant ${r} plumes.` },
    { type: 'retire', img: 'biscuit', noms: ['au début', 'mangés', 'qui restent'], txt: (a, b, t) => `Il y avait <b>${t}</b> biscuits. Les explorateurs en mangent <b>${a}</b>. Combien reste-t-il de biscuits ?`, rep: r => `Il reste ${r} biscuits.` },
    { type: 'retire', img: 'coco', noms: ['au début', 'données', 'qui restent'], txt: (a, b, t) => `Malo avait <b>${t}</b> noix de coco. Il en donne <b>${a}</b> au singe. Combien lui en reste-t-il ?`, rep: r => `Il lui reste ${r} noix de coco.` },
    { type: 'debut+', img: 'photo', noms: ['au début', 'données', 'qui restent'], txt: (a, b) => `Malo avait des photos. Il en a donné <b>${a}</b>. Il lui en reste <b>${b}</b>. Combien en avait-il au début ?`, rep: r => `Il avait ${r} photos au début.`, piege: 'Au début, il avait les photos données et celles qui restent.' },
    { type: 'debut+', img: 'diamant', noms: ['au début', 'vendus', 'qui restent'], txt: (a, b) => `Un marchand a vendu <b>${a}</b> diamants. Il lui en reste <b>${b}</b>. Combien en avait-il au début ?`, rep: r => `Il avait ${r} diamants au début.`, piege: 'Au début, il avait les diamants vendus et ceux qui restent.' },
    { type: 'debut-', img: 'papillon', noms: ['maintenant', 'arrivés', 'avant'], txt: (a, b, t) => `Des papillons sont sur une fleur. <b>${a}</b> papillons arrivent. Maintenant, il y en a <b>${t}</b>. Combien y en avait-il avant ?`, rep: r => `Il y avait ${r} papillons avant.`, piege: 'Les papillons d’avant et ceux qui arrivent font le tout.' },
    { type: 'debut-', img: 'piece', noms: ['maintenant', 'gagnées', 'avant'], txt: (a, b, t) => `Zoé a gagné <b>${a}</b> pièces. Maintenant, elle en a <b>${t}</b>. Combien en avait-elle avant ?`, rep: r => `Elle avait ${r} pièces avant.`, piege: 'Les pièces d’avant et les pièces gagnées font le tout.' }
  ];
  const PLUS = ['tout', 'ajoute', 'debut+'];
  /* J.histoire('partie') → une histoire tirée au hasard, avec ses nombres. « sauf » évite de reprendre une histoire déjà vue. */
  J.histoire = function (type, sauf = []) {
    const pool = H.filter(x => x.type === type), h0 = pick(pool.filter(x => !sauf.includes(x)).length ? pool.filter(x => !sauf.includes(x)) : pool);
    sauf.push(h0);
    const plus = PLUS.includes(type), [a, b] = J.tirer(`histoire/${H.indexOf(h0)}`, 8, plus ? nbPlus : nbMoins), t = a + b, rep = plus ? t : b;
    return {
      type, plus, a, b, t, rep, img: h0.img, noms: h0.noms, txt: h0.txt(a, b, t), phrase: h0.rep(rep), piege: h0.piege || '',
      calcul: plus ? `${a} + ${b}` : `${t} − ${a}`, connus: plus ? [a, b] : [t, a],
      cases: plus ? ['?', a, b] : [t, a, '?'], part: Math.max(26, Math.min(74, Math.round(100 * a / t))),
      pourquoi: plus ? `On cherche le tout : on additionne les parties. ${a} + ${b} = <strong>${t}</strong>. ${h0.rep(t)}` : `On cherche une partie : on enlève la partie connue. ${t} − ${a} = <strong>${b}</strong>. ${h0.rep(b)}`
    };
  };
  J.schemaDe = (x, mots = true) => { const m = i => mots ? `<small>${x.noms[i]}</small>` : ''; return barre(`<span>${x.cases[0]} ${m(0)}</span>`, `<span>${x.cases[1]} ${m(1)}</span>`, `<span>${x.cases[2]} ${m(2)}</span>`, x.part); };
  J.carteHistoire = x => `<div class="jg-histoire"><img src="${J.src(x.img)}" alt=""><div>${x.txt}</div></div>`;

  J.histoireAvecLecture = x => { const e = MJ.U.h('div', { html: J.carteHistoire(x) }).firstChild, b = J.boutonLire(() => e); if (b) e.append(b); return e; };

  const carnet = [
    { id: 'p1', num: 'I', titre: 'Comprendre l’histoire et faire un schéma', court: 'Le schéma', blocs: [
      { t: 'ex', titre: 'La cueillette', html: `${L}<p>Zoé a cueilli 25 bananes. Malo a cueilli 13 bananes. Combien ont-ils de bananes en tout ?</p>${barre('? bananes en tout', 'Zoé : 25', 'Malo : 13', 64)}<p>Les deux parties ensemble font le tout : 25 + 13 = <strong>38</strong>.</p>` },
      { t: 'ret', titre: 'Le schéma en barre', html: `${L}${barre('le tout', 'une partie', 'une partie')}<p>La barre du haut, c’est <strong>le tout</strong>. Les barres du bas, ce sont <strong>les parties</strong>. Je mets un point d’interrogation à la place de ce que je cherche.</p>` },
      { t: 'meth', titre: 'Résoudre un problème', html: `${L}<ol><li>Je lis et je raconte l’histoire.</li><li>Je cherche ce qu’on me demande.</li><li>Je dessine un schéma en barre.</li><li>Je calcule.</li><li>Je réponds par une phrase.</li></ol>` }] },
    { id: 'p2', num: 'II', titre: 'Chercher le tout ou une partie', court: 'Tout ou partie', blocs: [
      { t: 'ret', titre: 'Je cherche le tout', html: `${L}${barre('?', '124', '52', 66)}<p>Quand je cherche <strong>le tout</strong>, j’additionne les parties : 124 + 52 = <strong>176</strong>.</p>` },
      { t: 'ret', titre: 'Je cherche une partie', html: `${L}${barre('67', '30', '?', 45)}<p>Quand je cherche <strong>une partie</strong>, je fais une soustraction : 67 − 30 = <strong>37</strong>.</p><p>Je vérifie : 30 + 37 = 67.</p>` }] },
    { id: 'p3', num: 'III', titre: 'Ajouter, retirer, retrouver le début', court: 'Ajouter, retirer', blocs: [
      { t: 'ex', titre: 'On ajoute', html: `${L}<p>Malo avait 42 graines. Il en trouve 16. Le tout, c’est ce qu’il y a <strong>à la fin</strong> : 42 + 16 = <strong>58</strong>.</p>` },
      { t: 'ex', titre: 'On retire', html: `${L}<p>Zoé avait 58 graines. Elle en donne 20. Le tout, c’est ce qu’il y avait <strong>au début</strong> : 58 − 20 = <strong>38</strong>.</p>` },
      { t: 'att', titre: 'Les mots pièges', html: `${L}<p>Malo avait des images. Il en a donné 24. Il lui en reste 35. Combien en avait-il au début ?</p>${barre('? au début', '24 données', '35 qui restent', 42)}<p>Malo <strong>donne</strong> des images, mais je fais une <strong>addition</strong> : 24 + 35 = <strong>59</strong>. Je dessine le schéma pour voir ce que je cherche.</p>` }] }
  ];

  /* Trois sortes de questions tirées d'une histoire */
  const qSchema = x => {
    const [n1, n2] = [Math.max(...x.connus), Math.min(...x.connus)];
    const bon = J.barre(x.cases[0], x.cases[1], x.cases[2], x.part), autre = x.plus ? J.barre(n1, n2, '?', 40) : J.barre('?', n1, n2, 62);
    const l = shuffle([[bon, 1], [autre, 0]]);
    return { consigne: 'Quel schéma va avec l’histoire ?', gauche: true, html: x.txt, choix: l.map(v => v[0]), bon: l.findIndex(v => v[1]), indice: 'Est-ce qu’on connaît le tout ? Le tout est toujours en haut.', pourquoi: x.plus ? 'On cherche le tout : le point d’interrogation est en haut.' : `On connaît le tout, ${x.t}. On cherche une partie.` };
  };
  const qCherche = x => ({ consigne: 'Qu’est-ce qu’on cherche ?', gauche: true, html: x.txt, choix: ['Le tout', 'Une partie'], bon: x.plus ? 0 : 1, indice: x.piege || 'Est-ce que le nombre cherché est le plus grand ?', pourquoi: x.pourquoi });
  const qCalcule = (x, schema = true) => ({ consigne: 'Lis l’histoire, puis réponds.', gauche: true, fig: schema ? J.schemaDe(x, false) : '', html: `${x.txt}<br><span class="jg-rep">${x.calcul} = {0}</span>`, rep: [x.rep], indice: x.plus ? 'Ajoute les unités, puis les dizaines.' : 'Enlève les dizaines.', pourquoi: x.phrase });
  const qTout = x => ({ ...qCalcule(x), html: `${x.txt}<br><span class="jg-rep">Réponse : {0}</span>`, indice: x.piege || (x.plus ? 'On cherche le tout : additionne les parties.' : 'On cherche une partie : enlève la partie connue.'), pourquoi: x.pourquoi });
  const serie = liste => { const vus = []; return liste.map(([f, t]) => f(J.histoire(t, vus))); };
  const exos = {
    p1: () => serie([[qSchema, 'tout'], [qSchema, 'partie'], [qCherche, 'tout'], [qSchema, 'partie'], [qCherche, 'partie'], [qSchema, 'tout']]),
    p2: () => serie([[qCalcule, 'tout'], [qCalcule, 'partie'], [qCherche, 'partie'], [qTout, 'tout'], [qTout, 'partie'], [qTout, 'partie']]),
    p3: () => serie([[qCalcule, 'ajoute'], [qCalcule, 'retire'], [qSchema, 'debut+'], [qTout, 'debut+'], [qSchema, 'debut-'], [qTout, 'debut-']])
  };
  J.CONTENU('ce1/ch04', { carnet, exos });
})(window.MJ);
