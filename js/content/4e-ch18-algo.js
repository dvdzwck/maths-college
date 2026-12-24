/* Contenu du chapitre 18 de 4e « Algorithmique et programmation » (univers « Mission Mars : le rover Sillon »).
   Ce fichier contient :
   - MJ.Mars : la carte de Mars vue de dessus (scène quadrillée avec le rover, les cratères et le cristal),
     les scripts déclenchés par une touche, l'arrivée d'un programme sur la carte ;
   - le jeu de tri et les questions du jeu de bulles.
   Les blocs Scratch et leur exécution sont dans MJ.Scr (js/content/3e-ch04-scratch.js), les conditions dans MJ.Cond
   (js/content/3e-ch13-conditions.js), les raccourcis d'écriture des blocs dans MJ.Dnb (js/content/3e-ch20-brevet.js).
   Source : la leçon de David « [cours]Algorithmique et programmation.pdf » (Drive, Mes cours de collège, 4e, chapitre 18) :
   I. Algorithme et programme, II. Les boucles, III. Les variables, IV. Les instructions conditionnelles.
   Les nombres restent très simples : tout se calcule de tête. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const S = MJ.Scr, K = MJ.Cond, D = MJ.Dnb, fr = S.fr;
  const { v, inf, sup, eg } = K, { av, g, d, met, aj, rp, dire, rep, stylo, DRAP } = D;
  const typo = K.typo;
  if (MJ.Lit && MJ.Lit.themesItalique && !MJ.Lit.themesItalique.includes('mars')) MJ.Lit.themesItalique.push('mars');

  /* ================= Événements ================= */
  const touche = (t, ...corps) => [{ op: 'touche', t }, ...corps];
  const ajx = n => ({ op: 'ajx', n }), ajy = n => ({ op: 'ajy', n });
  const dem = q => ({ op: 'demander', q });

  /* ================= La carte de Mars =================
     carte({ de, pas, lutin, trous: [[x, y]…], cible: { x, y }, traits, … }) : les options de MJ.Scr.scene, plus
     trous (les cratères) et cible (le cristal), dessinés sous le rover. */
  function carte(o) {
    const A = MJ.ART.mars, k = o.pas / 50;
    const pose = (x, y, dessin, cl) => `<g class="${cl}" transform="translate(${x} ${-y}) scale(${k})">${dessin}</g>`;
    const sol = (o.trous || []).map(([x, y]) => pose(x, y, A.trou, 'rov-trou')).join('') + (o.cible ? pose(o.cible.x, o.cible.y, A.gemme, 'rov-gemme') : '');
    return S.scene({ axes: false, taille: k * .62, dessinLutin: A.ROVER, ...o, cible: null, classe: `rov-carte ${o.classe || ''}` }).replace('<g class="ro-traits">', sol + '<g class="ro-traits">');
  }

  MJ.Mars = { touche, ajx, ajy, dem, carte };

  /* ================= Données du chapitre ================= */
  const C = {};
  const sp = (...b) => S.script(b, { petit: true });

  /* ---------- Glisser-déposer : événement, boucle, variable ou condition ? ---------- */
  C.triCategories = [
    { id: 'evt', label: 'Événement', hint: 'il déclenche un programme' },
    { id: 'boucle', label: 'Boucle', hint: 'elle répète' },
    { id: 'var', label: 'Variable', hint: 'elle garde une valeur' },
    { id: 'cond', label: 'Condition', hint: 'elle teste : vrai ou faux' }
  ];
  const T = {
    evt: [
      () => [sp(DRAP), 'le clic sur le drapeau vert déclenche le programme'],
      () => [sp({ op: 'touche', t: pick(['espace', 'flèche droite', 'flèche haut']) }), 'appuyer sur la touche déclenche le programme'],
      () => [sp({ op: 'recu', m: pick(['décollage', 'alerte']) }), 'le message reçu déclenche le programme'],
      () => ['La Terre envoie un signal, et le rover démarre.', 'le signal reçu déclenche l’action']
    ],
    boucle: [
      () => [sp(rp(pick([4, 6, 10]), av(pick([20, 50])))), 'le bloc « répéter » recommence les mêmes instructions'],
      () => [sp({ op: 'jusqua', c: eg(v('énergie'), 0), corps: [av(10)] }), '« répéter jusqu’à » recommence jusqu’à ce que la condition soit vraie'],
      () => [`Le rover fait ${pick([5, 8])} fois le tour du même cratère.`, 'les mêmes instructions sont répétées'],
      () => ['Creuser encore et encore, jusqu’à trouver de la glace.', 'on recommence jusqu’à ce qu’une condition soit remplie']
    ],
    var: [
      () => [sp(met('score', 0)), '« mettre » remplace le contenu de la variable'],
      () => [sp(aj('cristaux', pick([1, 5]))), '« ajouter » augmente le contenu de la variable'],
      () => ['Une boîte étiquetée « énergie » qui contient 80.', 'une variable ressemble à une boîte qui porte un nom'],
      () => ['Le nombre de cristaux ramassés, gardé en mémoire.', 'c’est une valeur gardée en mémoire, qui peut changer']
    ],
    cond: [
      () => [sp({ op: 'si', c: inf(v('énergie'), 20), corps: [dire('Recharge !')] }), 'les instructions sont exécutées seulement si le test est vrai'],
      () => [`<span class="sb-script">${S.condition(sup(rep, pick([10, 14])))}</span>`, 'ce test donne vrai ou faux'],
      () => ['S’il fait nuit, allumer les phares. Sinon, les éteindre.', 'l’action dépend du résultat d’un test'],
      () => ['Plus de 120 cm ? Tu peux monter. Sinon, non.', 'l’action dépend du résultat d’un test']
    ]
  };
  const NOM = { evt: 'Événement', boucle: 'Boucle', var: 'Variable', cond: 'Condition' };
  C.triItems = (count = 12) => shuffle(Object.entries(T).flatMap(([cat, l]) => shuffle(l).slice(0, 3).map(f => { const [html, why] = f(); return { cat, html: `<span class="rov-carte-tri">${typo(html)}</span>`, why: typo(`${NOM[cat]} : ${why}.`) }; }))).slice(0, count);
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Capsules prêtes au décollage !', parfait: 'Aucune erreur : tu connais les quatre familles de blocs !', reste: 'Cartes', unite: 'carte',
    consigne: 'Glisse chaque bloc ou chaque phrase dans la bonne capsule.',
    choisir: 'Choisis maintenant une capsule.', rate: typo('Pas cette capsule !'), nomCible: 'Capsule'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const b = t => `<span class="rov-bul">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([String(bon)]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(String(f))) { vus.add(String(f)); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const p = t => `<small>${t}</small>`, i = t => `<i class="ro-var">${t}</i>`;
  const POLY = [[3, 'Triangle équilatéral'], [4, 'Carré'], [5, 'Pentagone régulier'], [6, 'Hexagone régulier'], [8, 'Octogone régulier']];
  const QB = [
    () => { const [n, nom] = pick(POLY); return { q: `${nom} :<br>${p('à chaque sommet, on tourne de…')}`, why: `360 ÷ ${n} = ${360 / n}°.`, choices: choix(`${360 / n}°`, [`${180 - 360 / n}°`, `${n * 10}°`, `${180 / n}°`, '100°']) }; },
    () => { const [n, nom] = pick(POLY); return { q: `répéter ${n} fois : avancer,<br>tourner de ${360 / n}°. ${p('Figure ?')}`, why: `${n} côtés égaux, et ${n} × ${360 / n} = 360°.`, choices: choix(nom.split(' ')[0], POLY.map(x => x[1].split(' ')[0])) }; },
    () => { const a = rand(4, 9), c = rand(1, 3); return { q: `→ : ajouter 10 à ${i('x')}<br>← : ajouter −10 à ${i('x')}<br>${p(`${a} fois →, ${c} fois ←, départ 0 :`)} ${i('x')} = ?`, why: `${a} × 10 − ${c} × 10 = ${10 * (a - c)}.`, choices: choix(10 * (a - c), [10 * (a + c), a - c, 10 * a, 10 * (a - c) + 10]) }; },
    () => { const a = rand(2, 9), k = rand(2, 5); return { q: `mettre ${i('n')} à ${a}<br>ajouter ${k} à ${i('n')}<br>${i('n')} = ?`, why: `${a} + ${k} = ${a + k}.`, choices: choix(a + k, [k, a, a * k, a + k + 1]) }; },
    () => { const a = rand(2, 9), k = rand(2, 9); return { q: `mettre ${i('n')} à ${a}<br>mettre ${i('n')} à ${k === a ? k + 1 : k}<br>${i('n')} = ?`, why: '« mettre » remplace l’ancienne valeur.', choices: choix(k === a ? k + 1 : k, [a, a + k, 0, a * k]) }; },
    () => { const a = rand(2, 5), k = rand(2, 4), c = rand(1, 5); return { q: `mettre ${i('x')} à ${a}<br>mettre ${i('x')} à ${i('x')} * ${k}<br>ajouter −${c} à ${i('x')}. ${i('x')} = ?`, why: `${a} × ${k} = ${a * k}, puis ${a * k} − ${c} = ${a * k - c}.`, choices: choix(a * k - c, [a * k, a * k + c, a + k - c, a * k - c + 2]) }; },
    () => { const k = pick([3, 4, 5]), q = pick([2, 5, 10]); return { q: `${i('n')} = 0<br>répéter ${k} fois : ajouter ${q} à ${i('n')}<br>${i('n')} = ?`, why: `${k} × ${q} = ${k * q}.`, choices: choix(k * q, [k + q, q, (k - 1) * q, k * q + 1]) }; },
    () => { const k = pick([2, 3]); return { q: `${i('n')} = 1<br>répéter ${k} fois : ${i('n')} * 3<br>${i('n')} = ?`, why: k === 2 ? '1 × 3 = 3, puis 3 × 3 = 9.' : '3, puis 9, puis 27.', choices: choix(3 ** k, [3 * k, 3 ** (k - 1), 3 * k + 1, 3 ** (k + 1)]) }; },
    () => { const k = rand(3, 6), a = pick([20, 50, 100]); return { q: `répéter ${k} fois :<br>avancer de ${a} pas<br>${p('distance ?')}`, why: `${k} × ${a} = ${k * a} pas.`, choices: choix(`${k * a} pas`, [`${k + a} pas`, `${a} pas`, `${(k - 1) * a} pas`]) }; },
    () => { const m = pick([2, 5, 7, 10]), a = m * rand(1, 5) + rand(0, m - 1), r = a % m; return { q: `${a} modulo ${m} = ?`, why: `${a} = ${m} × ${(a - r) / m} + ${r} : le reste est ${r}.`, choices: choix(r, [(a - r) / m, a - m, m, r + 1]) }; },
    () => { const s = 14, a = pick([12, 13, 14, 15]); return { q: `Si âge &lt; 14 alors 6 €, sinon 9 €.<br>${p(`Prix à ${a} ans ?`)}`, why: `${a} &lt; ${s} est ${K.mot(a < s)}.`, choices: choix(a < s ? '6 €' : '9 €', ['6 €', '9 €', '15 €']) }; },
    () => { const s = rand(5, 12), a = s + pick([-1, 0, 1]), ok = a < s; return { q: `${i('x')} = ${a}<br>« ${i('x')} &lt; ${s} » est…`, why: a === s ? `${a} &lt; ${s} est fausse : les nombres sont égaux.` : `${a} est plus ${ok ? 'petit' : 'grand'} que ${s}.`, choices: choix(K.mot(ok), ['vraie', 'fausse']) }; },
    () => pick([
      { q: 'Répéter des instructions :<br>c’est une…', why: 'Une boucle répète un bloc d’instructions.', choices: choix('boucle', ['variable', 'condition', 'touche']) },
      { q: 'Une case mémoire<br>qui porte un nom ?', why: 'C’est une variable.', choices: choix('variable', ['boucle', 'événement', 'lutin']) },
      { q: 'Il déclenche un programme :', why: 'Un clic, une touche, un message : un événement.', choices: choix('événement', ['variable', 'boucle', 'angle']) },
      { q: 'Une suite d’instructions<br>dans l’ordre ?', why: 'C’est un algorithme.', choices: choix('algorithme', ['variable', 'lutin', 'condition']) },
      { q: `Pour monter, on ajoute 10 à…`, why: 'L’ordonnée y augmente quand on monte.', choices: choix(i('y'), [i('x'), 'l’angle']) },
      { q: 'Test « pair » :<br>réponse modulo 2 = ?', why: 'Un nombre pair a pour reste 0.', choices: choix('0', ['1', '2']) },
      { q: `Angle du triangle : 60°.<br>${p('On tourne de…')}`, why: '180 − 60 = 120° : l’angle extérieur.', choices: choix('120°', ['60°', '90°', '30°']) },
      { q: `Tour complet<br>${p('d’un polygone régulier ?')}`, why: 'Les virages font 360° en tout.', choices: choix('360°', ['180°', '90°', '100°']) }
    ])
  ];
  let sacQB = [];
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); const Q = sacQB.pop()(); return { ...Q, q: typo(Q.q), why: typo(Q.why) }; };
  C.QB = QB;
  C.bullesTextes = {
    titre: 'Les météorites', intro: 'Des météorites passent au-dessus de la base ! Une question s’affiche en haut : vise avec le rayon celle qui porte la bonne réponse.',
    feu: '☄️ Protéger la base', perdu: typo('Le bouclier est vide !'), fini: typo('La base est sauvée !')
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['4e/ch18'] = C;
})(window.MJ);
