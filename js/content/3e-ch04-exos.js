/* Exercices (type A) du chapitre 4 de 3e « Algorithmique : Scratch, déplacements et boucles ».
   Un exercice par grande partie de la leçon de David (I. La scène, II. Les instructions de base, III. La boucle,
   IV. Les variables), avec les exemples de la leçon et les exercices de la fiche (où est le lutin ?, le trajet du livreur,
   quelle figure ?, compléter le script, l’erreur d’Inès, polygones et angles, la frise de créneaux, l’escalier, la tirelire).
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : (50 ; −30) = 50;-30 = 50 -30 ; orientation −90 = 270 ; 120 = 120° ;
   haut, bas, droite, gauche ; majuscules et accents ignorés dans les mots. Les nombres restent simples, pour le calcul de tête. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const S = MJ.Scr;
  const { fr, pttxt, xi, yi, DIR, script, scene, executer, figure, poly, coord, num, orient, mot, vraiFaux, nomCourt } = S;
  const C = MJ.CONTENT['3e/ch04'];

  const tirer = (gens, n) => { const out = []; let pool = []; while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); } return out; };
  const sc = (blocs, o) => `<div class="ro-q-script">${script(blocs, o)}</div>`;
  const DEP = 'Le lutin part de (0 ; 0), orienté à 90, stylo en position d’écriture.';
  const PRENOMS = ['Inès', 'Hugo', 'Léa', 'Nolan', 'Jade', 'Yanis', 'Chloé', 'Adam'];
  const DIRS = [0, 90, 180, -90];

  /* Trou « sens de rotation » : ↺, à gauche (les flèches seules ne passent pas par la comparaison de mots) */
  const sensGauche = { rep: '↺', check: s => (/↺|gauche/i.test(s) ? { ok: true } : { ok: false, msg: /↻|droite/i.test(s) ? 'En descendant, tourner ↻ (à droite) l’orienterait vers la gauche.' : 'Réponds ↺ ou ↻ (ou à gauche, à droite).' }) };

  /* ================= Partie I : se repérer sur la scène ================= */
  const P1 = [
    () => { // coins de la scène
      const [nom, x, y] = pick([['en haut à droite', 240, 180], ['en bas à gauche', -240, -180], ['en haut à gauche', -240, 180], ['en bas à droite', 240, -180]]);
      return { consigne: 'Les coins de la scène.', html: `${scene({ de: [-240, 240, -180, 180], pas: 60, grad: true, points: [{ x, y, nom: '?' }], classe: 'ro-scene-q' })}Coordonnées du coin ${nom} : {0}`,
        trous: [coord(x, y)], pourquoi: `${xi} va de −240 à 240 et ${yi} de −180 à 180 : le coin ${nom} est en ${pttxt(x, y)}.`, taille: 12 };
    },
    () => ({ // dimensions
      consigne: 'Complète.', html: 'La scène mesure {0} pas de large et {1} pas de haut. L’origine du repère est au {2} de la scène.',
      trous: [num(480, { 240: 'L’abscisse va de −240 à 240 : la largeur est 240 + 240.' }), num(360, { 180: 'L’ordonnée va de −180 à 180 : la hauteur est 180 + 180.' }), mot(['centre', 'milieu'])], etiquettes: ['480', '360', '240', '180', 'centre', 'coin'], pourquoi: 'x va de −240 à 240 (480 pas) et y de −180 à 180 (360 pas) ; l’origine (0 ; 0) est au centre.', taille: 7
    }),
    () => { // orientation -> direction
      const d = pick(DIRS);
      return { consigne: 'Vers où regarde le lutin ?', html: `Le lutin est orienté à ${fr(d)}. Il regarde vers le {0}.`, trous: [orient(d, { mots: true })], etiquettes: ['haut', 'bas', 'droite', 'gauche'], pourquoi: '0 : vers le haut ; 90 : vers la droite ; 180 : vers le bas ; −90 : vers la gauche.', taille: 8,
 };
    },
    () => { // direction -> orientation
      const d = pick(DIRS);
      return { consigne: 'Quelle orientation ?', html: `${scene({ de: [-100, 100, -60, 60], pas: 50, lutin: { x: 0, y: 0, d }, classe: 'ro-scene-q ro-scene-petite', nombres: false })}Le lutin regarde ${DIR[d]} : il est orienté à {0}.`,
        trous: [orient(d)], etiquettes: ['0', '90', '180', '−90'], pourquoi: `${DIR[d].replace('vers', 'Vers')} : ${fr(d)}.`, taille: 5 };
    },
    () => { // lire la position du lutin sur la scène
      const x = pick([-200, -150, -100, -50, 50, 100, 150, 200]), y = pick([-150, -100, -50, 50, 100, 150]);
      return { consigne: 'Où est le robot ? Un carreau = 50 pas.', html: `${scene({ de: [-240, 240, -180, 180], pas: 50, gradX: [-200, -100, 100, 200], gradY: [-100, 100], lutin: { x, y, d: 90 }, classe: 'ro-scene-q' })}Coordonnées du robot : {0}`,
        trous: [coord(x, y)], pourquoi: `Abscisse ${fr(x)} (horizontalement), ordonnée ${fr(y)} (verticalement) : ${pttxt(x, y)}.`, taille: 12 };
    },
    () => { // visible ou non
      const [x, y, ok] = pick([[300, 0, false], [0, 200, false], [-250, 100, false], [200, -150, true], [-230, 170, true], [100, -190, false], [240, 180, true]]);
      return { consigne: 'Vrai ou faux ?', html: `Le point ${pttxt(x, y)} est sur la scène. {0}`, trous: [vraiFaux(ok)], etiquettes: ['vrai', 'faux'], pourquoi: `Sur la scène, ${xi} est entre −240 et 240 et ${yi} entre −180 et 180${ok ? '' : ' : ' + (Math.abs(x) > 240 ? `l’abscisse ${fr(x)} est trop ${x > 0 ? 'grande' : 'petite'}` : `l’ordonnée ${fr(y)} est trop ${y > 0 ? 'grande' : 'petite'}`)}.`, taille: 5 };
    },
    () => ({ // algorithme / programme
      consigne: 'Complète les définitions.', html: 'Un {0} est une suite finie d’instructions permettant de résoudre un problème. Un {1} est un algorithme écrit dans un langage que comprend la machine.',
      trous: [mot(['algorithme']), mot(['programme'])], etiquettes: ['algorithme', 'programme', 'lutin', 'repère'], pourquoi: 'Le programme, c’est l’algorithme traduit dans un langage informatique, ici Scratch.', taille: 11
    }),
    () => { // un point et son symétrique
      const x = pick([60, 120, 180]), y = pick([40, 90, 150]), [nom, X, Y] = pick([['à droite du centre, en haut', x, y], ['à gauche du centre, en haut', -x, y], ['à gauche du centre, en bas', -x, -y], ['à droite du centre, en bas', x, -y]]);
      return { consigne: 'Place le trésor de Léa.', html: `Le trésor est ${nom}, à ${x} pas de l’axe vertical et ${y} pas de l’axe horizontal.<br>Coordonnées du trésor : {0}`,
        trous: [coord(X, Y)], pourquoi: `À gauche : abscisse négative ; en bas : ordonnée négative. Donc ${pttxt(X, Y)}.`, taille: 12 };
    }
  ];

  /* ================= Partie II : les instructions de base ================= */
  const P2 = [
    () => { // où est le lutin ? (exercice 1, script A ou B)
      const x = pick([-100, -50, 0, 20, 50]), y = pick([-40, 0, 30, 60]), d = pick(DIRS), n = pick([50, 80, 100, 120]);
      const bl = [{ op: 'aller', x, y }, { op: 'orienter', d }, { op: 'avancer', n }], E = executer(bl);
      return { consigne: 'Où est le lutin ?', html: `${sc(bl)}Coordonnées finales : {0} &nbsp; Orientation : {1}`,
        trous: [coord(E.x, E.y), orient(d)], pourquoi: `Orienté ${DIR[d]}, il avance de ${n} : il arrive en ${pttxt(E.x, E.y)}, toujours orienté à ${fr(d)}.`, taille: 12 };
    },
    () => { // ajouter à x et à y (script C)
      const x = pick([20, -30, 40, 10]), y = pick([-40, 25, 60]), a = pick([60, -50, 30, 80]), c = pick([-25, 40, -10, 50]);
      const bl = [{ op: 'aller', x, y }, { op: 'ajx', n: a }, { op: 'ajy', n: c }];
      return { consigne: 'Où est le lutin ?', html: `${sc(bl)}Coordonnées finales : {0}`,
        trous: [coord(x + a, y + c)], pourquoi: `${fr(x)} + ${a < 0 ? '(' + fr(a) + ')' : fr(a)} = ${fr(x + a)} et ${fr(y)} + ${c < 0 ? '(' + fr(c) + ')' : fr(c)} = ${fr(y + c)} : ${pttxt(x + a, y + c)}. L’orientation ne change pas.`, taille: 12 };
    },
    () => { // l'exemple de la leçon : deux segments
      const a = pick([60, 80, 100]), s = pick(['droite', 'gauche']), c = pick([40, 50, 30]);
      const bl = [{ op: 'avancer', n: a }, { op: s, a: 90 }, { op: 'avancer', n: c }], E = executer(bl);
      return { consigne: DEP, html: `${sc(bl)}Coordonnées finales : {0} &nbsp; Orientation finale : {1}`,
        trous: [coord(E.x, E.y), orient(E.d)], pourquoi: `Vers la droite de ${a}, puis il tourne ${s === 'droite' ? '↻ (vers le bas)' : '↺ (vers le haut)'} et avance de ${c} : ${pttxt(E.x, E.y)}, orienté à ${fr(E.d)}.`, taille: 12 };
    },
    () => { // le trajet du livreur (exercice 2)
      const x = pick([-100, -50]), y = pick([-50, -100]), m = pick([100, 150]), r = pick([100, 150]), dd = pick([50, 100]);
      const bl = [{ op: 'aller', x, y }, { op: 'orienter', d: 0 }, { op: 'stylo' }, { op: 'avancer', n: m }, { op: 'droite', a: 90 }, { op: 'avancer', n: r }, { op: 'droite', a: 90 }, { op: 'avancer', n: dd }], E = executer(bl, { stylo: false });
      return { consigne: 'Le trajet du drone livreur.', html: `${sc(bl)}Position finale : {0} &nbsp; Orientation finale : {1}`,
        trous: [coord(E.x, E.y), orient(E.d)], pourquoi: `Il monte de ${m}, va à droite de ${r}, redescend de ${dd} : ${pttxt(E.x, E.y)}, orienté vers le bas (180).`, taille: 12 };
    },
    () => ({ // rôle des blocs
      consigne: 'Complète avec les bons mots.', html: '« avancer » déplace le lutin dans sa {0}. « tourner » change sa direction {1} le déplacer. Le lutin ne trace que si le {2} est en position d’écriture.',
      trous: [mot(['direction', 'orientation']), mot(['sans']), mot(['stylo'])], etiquettes: ['direction', 'sans', 'en', 'stylo', 'drapeau'], pourquoi: 'Tourner ne déplace pas le lutin ; il ne trace qu’avec le stylo en position d’écriture.', taille: 9
    }),
    () => { // orientation après plusieurs virages
      const d = pick(DIRS), t = [pick(['droite', 'gauche']), pick(['droite', 'gauche'])], a = [pick([90, 180]), 90];
      const bl = [{ op: 'orienter', d }, { op: t[0], a: a[0] }, { op: t[1], a: a[1] }], E = executer(bl);
      return { consigne: 'Quelle orientation à la fin ?', html: `${sc(bl)}Orientation finale : {0}`,
        trous: [orient(E.d)], pourquoi: `${fr(d)} ${t[0] === 'droite' ? '+' : '−'} ${a[0]} ${t[1] === 'droite' ? '+' : '−'} ${a[1]} : le lutin regarde ${DIR[E.d]}, orientation ${fr(E.d)}.`, taille: 6 };
    },
    () => { // trace ou pas ? longueur tracée
      const a = pick([40, 60, 80]), c = pick([30, 50, 70]);
      const bl = [{ op: 'stylo' }, { op: 'avancer', n: a }, { op: 'lever' }, { op: 'avancer', n: 20 }, { op: 'stylo' }, { op: 'avancer', n: c }], E = executer(bl);
      return { consigne: DEP, html: `${sc(bl)}Longueur tracée : {0} pas &nbsp; Abscisse finale : {1}`,
        trous: [num(a + c, { [a + c + 20]: 'Pendant les 20 pas stylo relevé, le lutin ne trace rien.' }), num(E.x)], pourquoi: `Il trace ${a} + ${c} = ${a + c} pas (les 20 pas sont faits stylo relevé) et finit en x = ${a} + 20 + ${c} = ${E.x}.`, taille: 5 };
    },
    () => { // remettre dans l'ordre (exercice 3)
      return { consigne: 'Hugo veut tracer la lettre L en partant du haut : (0 ; 100), puis (0 ; 0), puis (60 ; 0).', html: `${figure([{ op: 'avancer', n: 100 }, { op: 'gauche', a: 90 }, { op: 'avancer', n: 60 }], { d: 180, classe: 'ro-fig-q', label: 'La lettre L' })}Après « aller à (0 ; 100) », « s’orienter à {0} », « stylo en position d’écriture », « avancer de 100 », le lutin doit tourner {1} de 90 degrés, puis avancer de {2}.`,
        trous: [orient(180), sensGauche, num(60)], etiquettes: ['180', '0', '↺', '↻', '60', '100'], pourquoi: 'Il descend (orientation 180), puis en allant vers le bas, tourner ↺ (à gauche) l’oriente vers la droite ; il avance de 60.', taille: 5 };
    }
  ];

  /* ================= Partie III : la boucle ================= */
  const P3 = [
    () => { // quelle figure ? (exercice 4)
      const [n, l] = pick([[3, 90], [4, 50], [6, 50], [5, 60], [8, 40], [3, 70], [4, 80], [6, 30]]), s = pick(['droite', 'gauche']);
      return { consigne: 'Quelle figure ?', html: `${sc(poly(n, l, s))}Figure tracée : {0} &nbsp; Périmètre : {1} pas`,
        trous: [mot([nomCourt(n), S.nomPoly(n), nomCourt(n).split(' ')[0]]), num(n * l)], etiquettes: ['triangle équilatéral', 'carré', 'pentagone', 'hexagone', 'octogone'], pourquoi: `${n} côtés égaux et un angle de 360 ÷ ${n} = ${360 / n}° : un ${nomCourt(n)} ; périmètre ${n} × ${l} = ${n * l} pas.`, taille: 13 };
    },
    () => { // compléter le script (exercice 5)
      const n = pick([3, 4, 5, 6, 8, 10]), l = pick([40, 50, 60]);
      const bl = [{ op: 'repeter', n: '{0}', corps: [{ op: 'avancer', n: '{1}' }, { op: 'droite', a: '{2}' }] }];
      return { consigne: `Complète pour que le lutin trace un ${S.nomPoly(n)} de côté ${l} pas.`, html: sc(bl),
        trous: [num(n), num(l), num(360 / n, { [180 - 360 / n]: 'C’est l’angle intérieur ! Le lutin tourne de l’angle extérieur : 360 ÷ n.' })], pourquoi: `${n} côtés, donc ${n} répétitions ; à chaque sommet, 360 ÷ ${n} = ${360 / n}°.`, taille: 3 };
    },
    () => { // l'angle pour n côtés
      const n = pick([3, 4, 5, 6, 8, 9, 10, 12]);
      return { consigne: 'L’angle du robot.', html: `Pour tracer un ${S.nomPoly(n)}, le lutin tourne à chaque sommet de {0} degrés. Au total, il tourne de {1} degrés.`,
        trous: [num(360 / n, { [180 - 360 / n]: 'C’est l’angle intérieur. Le lutin tourne de l’angle extérieur : 360 ÷ n.' }), num(360)], pourquoi: `360 ÷ ${n} = ${360 / n}° ; après les ${n} côtés, il a fait un tour complet : 360°.`, taille: 5 };
    },
    () => { // nombre de côtés à partir de l'angle (exercice 7)
      const a = pick([36, 40, 45, 60, 72, 30, 24, 20]);
      return { consigne: 'Polygones et angles.', html: `Le lutin tourne de ${a}° à chaque sommet. Le polygone régulier a {0} côtés.`, trous: [num(360 / a)], pourquoi: `360 ÷ ${a} = ${360 / a} côtés.`, taille: 5 };
    },
    () => { // possible ou non
      const [a, ok] = pick([[50, false], [24, true], [70, false], [40, true], [80, false], [12, true], [35, false], [90, true]]);
      return { consigne: 'Vrai ou faux ?', html: `En tournant de ${a}° à chaque sommet, on peut tracer un polygone régulier. {0}`, trous: [vraiFaux(ok)], etiquettes: ['vrai', 'faux'],
        pourquoi: ok ? `360 ÷ ${a} = ${360 / a} : oui, ${360 / a} côtés.` : `360 ÷ ${a} = ${MJ.U.dec(Math.round(360 / a * 100) / 100)} n’est pas un nombre entier : impossible.`, taille: 5 };
    },
    () => { // l'erreur d'Inès (exercice 6)
      const nom = pick(PRENOMS);
      return { consigne: `L’erreur de ${nom}.`, html: `${nom} veut un triangle équilatéral et écrit :${sc([{ op: 'repeter', n: 3, corps: [{ op: 'avancer', n: 80 }, { op: 'droite', a: 60 }] }])}La figure se referme-t-elle ? {0} Il faut tourner de {1} degrés.`,
        trous: [vraiFaux(false), num(120, { 60: '60°, c’est l’angle intérieur du triangle.' })], etiquettes: ['oui', 'non', '60', '120', '180'], pourquoi: 'Avec 60°, on obtient la moitié d’un hexagone. Le lutin tourne de l’angle extérieur : 180 − 60 = 120°.', taille: 5 };
    },
    () => { // angle intérieur -> angle tourné -> côtés (exercice 7.3)
      const [ai, n] = pick([[140, 9], [120, 6], [108, 5], [135, 8], [144, 10], [150, 12]]);
      return { consigne: 'De l’angle intérieur à l’angle du robot.', html: `Un polygone régulier a des angles intérieurs de ${ai}°.<br>Le lutin tourne de {0} degrés ; le polygone a {1} côtés.`,
        trous: [num(180 - ai), num(n)], pourquoi: `Angle tourné : 180 − ${ai} = ${180 - ai}° ; nombre de côtés : 360 ÷ ${180 - ai} = ${n}.`, taille: 5 };
    },
    () => { // la frise de créneaux (exercice 8)
      const k = pick([2, 3, 4, 5]), c = pick([20, 30]);
      const motif = [{ op: 'gauche', a: 90 }, { op: 'avancer', n: c }, { op: 'droite', a: 90 }, { op: 'avancer', n: c }, { op: 'droite', a: 90 }, { op: 'avancer', n: c }, { op: 'gauche', a: 90 }, { op: 'avancer', n: c }];
      const bl = [{ op: 'repeter', n: k, corps: motif }], E = executer(bl);
      return { consigne: `La frise de créneaux. ${DEP}`, html: `${sc(bl, { petit: true })}${figure(bl, { classe: 'ro-fig-q', label: 'La frise de créneaux' })}Longueur tracée : {0} pas &nbsp; Position finale : {1}`,
        trous: [num(E.longueur), coord(E.x, E.y)], pourquoi: `Un créneau = 4 segments de ${c} pas ; ${k} créneaux : ${k} × 4 × ${c} = ${E.longueur} pas. Le lutin avance de ${2 * c} en x par motif : ${pttxt(E.x, E.y)}.`, taille: 10 };
    }
  ];

  /* ================= Partie IV : les variables ================= */
  const P4 = [
    () => ({ // définition
      consigne: 'Complète la définition.', html: 'Une {0} est une « boîte » qui porte un {1} et contient une {2} pouvant changer pendant l’exécution du programme.',
      trous: [mot(['variable']), mot(['nom']), mot(['valeur', 'nombre'])], etiquettes: ['variable', 'boucle', 'nom', 'valeur', 'couleur'], pourquoi: 'Par exemple la variable « score » : son nom ne change pas, sa valeur oui.', taille: 9
    }),
    () => { // mettre / ajouter
      const a = pick([0, 5, 10, 20]), p = pick([2, 3, 5, 10]), k = pick([3, 4, 5, 6]), v = pick(['score', 'compteur', 'pièces']);
      const bl = [{ op: 'mettre', v, n: a }, { op: 'repeter', n: k, corps: [{ op: 'ajouter', v, n: p }] }];
      return { consigne: 'Que vaut la variable à la fin ?', html: `${sc(bl)}« ${v} » vaut {0}.`,
        trous: [num(a + k * p, { [k * p]: `N’oublie pas la valeur de départ : ${a}.`, [a + p]: `La boucle ajoute ${p} à chaque tour, ${k} fois.` })], pourquoi: `${a} + ${k} × ${p} = ${a + k * p}.`, taille: 5 };
    },
    () => { // la spirale carrée : valeur finale et longueur
      const k = pick([3, 4, 5, 6]), d0 = 10, p = 10;
      const bl = [{ op: 'mettre', v: 'côté', n: d0 }, { op: 'repeter', n: k, corps: [{ op: 'avancer', n: { v: 'côté' } }, { op: 'gauche', a: 90 }, { op: 'ajouter', v: 'côté', n: p }] }], E = executer(bl);
      return { consigne: 'La spirale carrée : prévoir sans exécuter.', html: `${sc(bl)}Valeur de « côté » à la fin : {0} &nbsp; Longueur tracée : {1} pas`,
        trous: [num(E.vars['côté'], { [d0 + (k - 1) * p]: 'Après le dernier côté tracé, la boucle ajoute encore 10.' }), num(E.longueur, { [E.longueur + E.vars['côté']]: 'Le dernier ajout n’est pas tracé.' })],
        pourquoi: `« côté » vaut ${Array.from({ length: k }, (_, i) => d0 + i * p).join(', ')} pendant les ${k} tours, puis ${E.vars['côté']} à la fin. Longueur : ${Array.from({ length: k }, (_, i) => d0 + i * p).join(' + ')} = ${E.longueur} pas.`, taille: 5 };
    },
    () => { // l'escalier qui grandit (exercice 9)
      const k = pick([3, 4, 5]), d0 = 10, p = 10;
      const bl = [{ op: 'mettre', v: 'marche', n: d0 }, { op: 'repeter', n: k, corps: [{ op: 'orienter', d: 0 }, { op: 'avancer', n: { v: 'marche' } }, { op: 'orienter', d: 90 }, { op: 'avancer', n: { v: 'marche' } }, { op: 'ajouter', v: 'marche', n: p }] }], E = executer(bl);
      const marches = Array.from({ length: k }, (_, i) => d0 + i * p);
      return { consigne: 'L’escalier qui grandit. Le lutin part de (0 ; 0).', html: `${sc(bl, { petit: true })}« marche » à la fin : {0} &nbsp; Coordonnées finales : {1} &nbsp; Hauteur de la dernière marche : {2}`,
        trous: [num(E.vars.marche), coord(E.x, E.y), num(marches[k - 1], { [E.vars.marche]: 'La variable a déjà augmenté après la dernière marche.' })],
        pourquoi: `On ajoute 10 ${k} fois : ${d0} + ${k} × 10 = ${E.vars.marche}. Le lutin monte et avance de ${marches.join(' + ')} = ${E.x} : ${pttxt(E.x, E.y)}. La dernière marche mesure ${marches[k - 1]}.`, taille: 9 };
    },
    () => { // la tirelire (exercice 10), en petit
      const d0 = pick([1, 2, 3]), k = pick([4, 5]);
      const dons = Array.from({ length: k }, (_, i) => d0 + i), tot = dons.reduce((a, b) => a + b, 0);
      const bl = [{ op: 'mettre', v: 'don', n: d0 }, { op: 'mettre', v: 'total', n: 0 }, { op: 'repeter', n: k, corps: [{ op: 'ajouter', v: 'total', n: { v: 'don' } }, { op: 'ajouter', v: 'don', n: 1 }] }, { op: 'dire', n: { v: 'total' } }];
      return { consigne: `Le défi de la tirelire : ${d0} € la première semaine, puis 1 € de plus chaque semaine.`, html: `${sc(bl)}Le robot dit {0} € ; à la fin, « don » vaut {1}.`,
        trous: [num(tot), num(d0 + k)], pourquoi: `${dons.join(' + ')} = ${tot} € ; « don » a augmenté de 1 à chacun des ${k} tours : ${d0} + ${k} = ${d0 + k}.`, taille: 5 };
    },
    () => { // demander : réponse
      const n = pick([5, 6, 8, 9, 10, 12]);
      const bl = [{ op: 'drapeau' }, { op: 'demander', q: 'Combien de côtés ?' }, { op: 'repeter', n: { rep: true }, corps: [{ op: 'avancer', n: 50 }, { op: 'droite', a: { div: [360, { rep: true }] } }] }];
      return { consigne: 'Interagir avec l’utilisateur.', html: `${sc(bl)}On répond ${n}. Le lutin trace un {0} ; il tourne de {1} degrés à chaque sommet.`,
        trous: [mot([nomCourt(n), S.nomPoly(n), nomCourt(n).split(' ')[0]]), num(360 / n)], etiquettes: ['pentagone', 'hexagone', 'octogone', 'ennéagone', 'décagone', 'dodécagone'], pourquoi: `« réponse » vaut ${n} : ${n} côtés et 360 ÷ ${n} = ${360 / n}°.`, taille: 11 };
    },
    () => { // valeur après des instructions mélangées
      const a = pick([3, 4, 5]), b = pick([2, 5, 6]);
      const bl = [{ op: 'mettre', v: 'n', n: a }, { op: 'ajouter', v: 'n', n: b }, { op: 'mettre', v: 'n', n: a + b + 10 }, { op: 'ajouter', v: 'n', n: -a }];
      return { consigne: 'Suis la variable pas à pas.', html: `${sc(bl)}« n » vaut {0} à la fin.`,
        trous: [num(b + 10, { [a + b - a]: '« mettre » remplace la valeur : on repart de ' + (a + b + 10) + '.', [a + b + a + b + 10 - a]: '« mettre » remplace la valeur, il n’ajoute pas.' })], pourquoi: `${a}, puis ${a} + ${b} = ${a + b}, puis « mettre » remplace par ${a + b + 10}, puis ${a + b + 10} − ${a} = ${b + 10}.`, taille: 5 };
    },
    () => pick([ // vrai ou faux
      { consigne: 'Vrai ou faux ?', html: '« mettre score à 10 » ajoute 10 à la valeur de score. {0}', trous: [vraiFaux(false)], etiquettes: ['vrai', 'faux'], pourquoi: '« mettre » remplace la valeur : score vaut 10, quelle que soit sa valeur avant. C’est « ajouter » qui augmente.', taille: 5 },
      { consigne: 'Vrai ou faux ?', html: 'La valeur d’une variable peut changer pendant l’exécution du programme. {0}', trous: [vraiFaux(true)], etiquettes: ['vrai', 'faux'], pourquoi: 'C’est tout l’intérêt d’une variable.', taille: 5 },
      { consigne: 'Vrai ou faux ?', html: '« ajouter −5 à score » diminue score de 5. {0}', trous: [vraiFaux(true)], etiquettes: ['vrai', 'faux'], pourquoi: 'Ajouter un nombre négatif revient à soustraire.', taille: 5 }
    ])
  ];

  C.exos = { p1: () => tirer(P1, 8), p2: () => tirer(P2, 8), p3: () => tirer(P3, 8), p4: () => tirer(P4, 8) };
  C.aideSaisie = 'Tape ta réponse : des coordonnées (50 ; −30) ou 50;-30, une orientation (90, −90), un nombre ou un mot.';
})(window.MJ);
