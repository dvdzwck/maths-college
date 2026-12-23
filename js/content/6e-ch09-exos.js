/* Exercices (type A) du chapitre 9 de 6e « Les angles » : un exercice de 8 questions par grande partie du cours.
   { consigne, html (trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, verifier?, pourquoi }
   Écritures acceptées : 35 = 35° = 35 degrés ; xOy = yOx ; « aigu » = « un angle aigu » ; majuscules et accents ignorés. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { mes, nomAngle } = MJ.Angl;
  const mot = (bons, msgs) => MJ.Angl.mot([].concat(bons), msgs);
  const { it, dd, ang, nature, dire, nat, figAngle, figPoly, tirePoly, envers, lettres, planches, figBis, figRap, dirRap, NOMECH, horloge, MESH, ecarts } = MJ.Skate;
  const C = MJ.CONTENT['6e/ch09'];
  const NATS = ['aigu', 'droit', 'obtus', 'plat'], VF = ['vrai', 'faux'];
  const vraiFaux = (html, ok, pourquoi) => ({ consigne: 'Vrai ou faux ?', html: `${html} {0}`, trous: [mot(ok ? ['vrai', 'v', 'oui'] : ['faux', 'f', 'non'])], etiquettes: VF, pourquoi });
  /* 8 questions toutes différentes, dans un ordre au hasard */
  const serie = (gens, n = 8) => shuffle(gens).slice(0, n).map(g => g());
  /* demi-droite tapée : [Ox), « demi-droite [Ox) » */
  const net = s => String(s || '').toLowerCase().replace(/demi-droite/g, '').replace(/\s/g, '');
  const mesA = (a, msgs = {}) => mes(a, Object.assign({ [180 - a]: 'Tu as lu l’autre échelle : pars du 0 qui est sur le côté de l’angle.' }, msgs));

  /* ================= Partie I : la notion d'angle ================= */
  const marque = type => { const f = tirePoly(type), t = pick(f.angles); return { t, svg: figPoly({ pts: f.pts, plus: f.plus, centre: f.centre, marques: [{ t }] }) }; };
  const nommer = type => () => { const { t, svg } = marque(type); return { consigne: 'Nomme l’angle marqué en rouge.', html: `${svg}C’est l’angle {0}.`, trous: [nomAngle(t)], aide: 'Tape les trois lettres, par exemple ABC. Le chapeau n’est pas nécessaire.', pourquoi: `Son sommet est ${it(t[1])}, au milieu : ${ang(t)} ou ${ang(envers(t))}.` }; };
  const P1 = [
    nommer('triangle'), nommer('quadri'), nommer('diagonale'),
    () => { const [a, b, c] = lettres(3); return { consigne: 'Complète sans figure.', html: `Le sommet de l’angle ${ang(a + b + c)} est le point {0}.`, trous: [mot([b, `le point ${b}`])], etiquettes: shuffle([a, b, c]), pourquoi: `La lettre du sommet est toujours au milieu : ${it(b)}.` }; },
    () => { const bons = ['[ox)', '[oy)']; return { consigne: 'Complète avec les bonnes notations.', html: `${figAngle({ a: rand(35, 70), noms: ['x', 'O', 'y'] })}Les côtés de l’angle ${ang('xOy')} sont les demi-droites {0} et {1}.`, trous: [{ rep: '[Ox)', check: s => ({ ok: net(s) === '[ox)' }) }, { rep: '[Oy)', check: s => ({ ok: net(s) === '[oy)' }) }],
      verifier: v => { const n = v.map(net); return n.map((x, i) => ({ ok: bons.includes(x) && n.indexOf(x) === i, msg: 'Une demi-droite se note avec son origine en premier, du côté du crochet.' })); }, etiquettes: shuffle(['[Ox)', '[Oy)', '[xO)', '[xy)']), pourquoi: `Les côtés partent du sommet ${it('O')} : ${dd('O', 'x')} et ${dd('O', 'y')}.` }; },
    () => ({ consigne: 'Complète la définition.', html: 'Un angle est formé par deux {0} de même {1}.', trous: [mot(['demi-droites', 'demi-droite', 'demi droites']), mot('origine')], etiquettes: shuffle(['demi-droites', 'segments', 'origine', 'longueur']), pourquoi: 'Un angle est formé par deux demi-droites de même origine. Cette origine est le sommet.' }),
    () => { const [a, b, c] = lettres(3); return { consigne: 'Donne l’autre nom du même angle.', html: `L’angle ${ang(a + b + c)} se note aussi {0}.`, trous: [{ rep: c + b + a, check: s => { const v = net(s).replace(/angle/, ''), ok = v === (c + b + a).toLowerCase(); return { ok, msg: v === (a + b + c).toLowerCase() ? 'C’est le même nom : cherche l’autre écriture.' : `Le sommet ${b} reste au milieu.` }; } }], etiquettes: shuffle([c + b + a, b + a + c, a + c + b]), pourquoi: `Le sommet ${it(b)} reste au milieu : ${ang(c + b + a)}.` }; },
    () => { const [a, b] = lettres(2); return { consigne: 'Observe la figure et complète.', html: `${figAngle({ a: rand(35, 60), noms: ['x', 'O', 'y'], pts: [a, b], L: 150 })}${it(a)} est sur ${dd('O', 'x')} et ${it(b)} est sur ${dd('O', 'y')}. Avec les points ${it(a)} et ${it(b)}, l’angle ${ang('xOy')} se note aussi {0}.`, trous: [nomAngle(`${a}O${b}`)], pourquoi: `Le sommet ${it('O')} s’écrit au milieu : ${ang(`${a}O${b}`)} ou ${ang(`${b}O${a}`)}.` }; },
    () => { const a = pick([30, 35, 40]), b = a + pick([25, 30, 40]), g = pick([1, 2]), A = [planches({ a: g === 1 ? b : a, L: g === 1 ? 70 : 140 }), planches({ a: g === 2 ? b : a, L: g === 2 ? 70 : 140 })]; return { consigne: 'Compare les deux angles.', html: `<div class="cf-deux sk-deux"><div>angle 1${A[0]}</div><div>angle 2${A[1]}</div></div>Le plus grand angle est {0}.`, trous: [mot([`l’angle ${g}`, `angle ${g}`, `${g}`, `le ${g}`])], etiquettes: ['l’angle 1', 'l’angle 2'], pourquoi: `L’angle ${g} est plus ouvert (${b}° contre ${a}°), même si ses côtés sont plus courts.` }; },
    () => vraiFaux('Un angle dont les côtés sont plus longs est toujours plus grand.', false, 'La grandeur d’un angle dépend seulement de l’écartement de ses côtés, pas de leur longueur.'),
    () => ({ consigne: 'Complète la phrase.', html: 'On ouvre plus grand une paire de ciseaux : l’angle entre les lames {0} et la longueur des lames {1}.', trous: [mot(['augmente', 'grandit', 'est plus grand']), mot(['ne change pas', 'reste la même'])], etiquettes: ['augmente', 'diminue', 'ne change pas'], pourquoi: 'L’angle mesure l’ouverture, pas la longueur des côtés.' }),
    () => { const [a, b, c] = lettres(3); return { consigne: 'Tom s’est trompé. Corrige le nom de l’angle.', html: `L’angle a pour sommet ${it(a)} et pour côtés ${dd(a, b)} et ${dd(a, c)}. Tom écrit ${ang(a + b + c)}.<br>On doit écrire {0}.`, trous: [nomAngle(b + a + c)], pourquoi: `Le sommet ${it(a)} s’écrit au milieu : ${ang(b + a + c)} ou ${ang(c + a + b)}.` }; }
  ];

  /* ================= Partie II : mesurer un angle ================= */
  const MESURES = [20, 30, 40, 50, 60, 70, 80, 100, 110, 120, 130, 140, 150, 160];
  const lire = sens => () => { const a = pick(MESURES); return { consigne: 'Lis la mesure de l’angle sur le rapporteur.', html: `${figRap({ a, sens })}${ang('xOy')} = {0}°`, trous: [mesA(a)], pourquoi: `${dd('O', 'x')} passe par le 0 de l’échelle ${NOMECH[sens]} : on lit ${a}°. ${dire(a)}` }; };
  const P2 = [
    lire('d'), lire('g'), lire(pick(['d', 'g'])),
    () => { const a = pick([8, 25, 47, 72, 89]), b = pick([91, 95, 120, 135, 150]), [u, v] = shuffle([a, b]); return { consigne: 'Aigu, droit, obtus ou plat ?', html: `Un angle de ${u}° est {0}. Un angle de ${v}° est {1}.`, trous: [nat(nature(u)), nat(nature(v))], etiquettes: NATS, pourquoi: `${dire(u)} ${dire(v)}` }; },
    () => ({ consigne: 'Complète avec les mesures.', html: 'Un angle droit mesure {0}° et un angle plat mesure {1}°.', trous: [mes(90), mes(180)], pourquoi: 'Droit : 90°. Plat : 180°, soit deux angles droits.' }),
    () => ({ consigne: 'Complète la méthode.', html: 'Je place le {0} du rapporteur sur le {1} de l’angle, puis la graduation 0 sur un {2}.', trous: [mot('centre'), mot('sommet'), mot('côté')], etiquettes: shuffle(['centre', 'sommet', 'côté', 'bord']), pourquoi: 'Centre sur le sommet, 0 sur un côté, puis on lit la mesure sur l’autre côté.' }),
    () => { const m = pick([110, 120, 130, 145, 150, 160]); return { consigne: 'Trouve l’erreur de Lucas.', html: `Lucas mesure un angle <strong>aigu</strong> et trouve ${m}°. Il a lu la mauvaise échelle du rapporteur. La bonne mesure est {0}°.`, trous: [mes(180 - m, { [m]: 'Un angle aigu mesure moins de 90°.' })], pourquoi: `Les deux échelles vont en sens contraires : 180 − ${m} = ${180 - m}°.` }; },
    () => { const h = pick([1, 2, 3, 4, 5, 6]), a = MESH(h); return { consigne: 'Entre deux heures qui se suivent, il y a 30°.', html: `${horloge(h, { arc: true, classe: 'sk-horl-q' })}À ${h} h, les aiguilles forment un angle de {0}°. C’est un angle {1}.`, trous: [mes(a), nat(nature(a))], pourquoi: `${ecarts(h)} Angle ${nature(a)}.` }; },
    () => { const a = pick([30, 40, 50, 130, 140, 150]); return { consigne: 'Sans rapporteur, choisis la mesure possible.', html: `${figAngle({ a, rot: pick([0, 15, 160]) })}Cet angle mesure {0}.`, trous: [{ rep: `${a}°`, check: mes(a).check }], etiquettes: shuffle([`${a}°`, `${180 - a}°`, '90°']), pourquoi: `Il est plus ${a < 90 ? 'fermé' : 'ouvert'} qu’un angle droit : ${a}°.` }; },
    () => ({ consigne: 'Complète.', html: 'Un rapporteur est un demi-disque partagé en {0} parts égales. Chaque part correspond à un angle de 1 {1}.', trous: [mes(180), mot(['degré', 'degrés', '°'])], pourquoi: 'De 0 à 180 : il y a 180 parts de 1 degré.' }),
    () => { const a = pick([25, 60, 90, 90, 125, 180]); return { consigne: 'Quelle est la nature de cet angle ?', html: `${figAngle({ a, rot: pick([0, 20, 45]) })}C’est un angle {0}.`, trous: [nat(nature(a))], etiquettes: NATS, pourquoi: a === 90 ? 'Le petit carré code un angle droit.' : a === 180 ? 'Ses côtés forment une ligne droite : il est plat.' : `Il est plus ${a < 90 ? 'fermé' : 'ouvert'} qu’un angle droit : il est ${nature(a)}.` }; },
    () => { const ok = Math.random() < .5; return ok ? vraiFaux('Un angle de 89° est un angle aigu.', true, dire(89)) : vraiFaux('Un angle de 91° est un angle droit.', false, dire(91)); }
  ];

  /* ================= Partie III : construire un angle ================= */
  /* quatre repères au bord du rapporteur : le bon, son faux jumeau (autre échelle) et deux voisins */
  const repere = sens => () => {
    const a = pick([30, 35, 40, 50, 55, 60, 65, 120, 130, 145, 150]), N = lettres(4), v = a < 90 ? [a + 20, 180 - a - 20] : [a - 20, 180 - a + 20];
    const L = [a, 180 - a, ...v].sort((x, y) => x - y), pts = L.map((x, i) => ({ a: dirRap(x, sens), nom: N[i] })), bon = N[L.indexOf(a)], jumeau = N[L.indexOf(180 - a)];
    return { consigne: `Construis un angle de ${a}°.`, html: `${figRap({ a: null, sens, reps: pts })}Pour avoir ${ang('xOy')} = ${a}°, on trace la demi-droite d’origine ${it('O')} qui passe par le repère {0}.`,
      trous: [{ rep: bon, check: s => { const x = String(s).trim().toUpperCase(); return { ok: x === bon, msg: x === jumeau ? `Avec ${jumeau}, l’angle mesure ${180 - a}° : tu es parti du mauvais 0.` : '' }; } }], etiquettes: N,
      pourquoi: `${dd('O', 'x')} passe par le 0 de l’échelle ${NOMECH[sens]} : on cherche ${a} sur cette échelle, c’est le repère ${it(bon)}.` };
  };
  const verif = () => { const a = pick([40, 60, 70, 110, 130]), ok = Math.random() < .5, sens = pick(['d', 'g']), vu = ok ? a : 180 - a; return vraiFaux(`${figRap({ a: vu, sens })}Léa devait construire un angle ${ang('xOy')} de ${a}°. Elle a réussi.`, ok, ok ? `Sur l’échelle ${NOMECH[sens]}, qui part de ${dd('O', 'x')}, on lit bien ${a}°.` : `Sur l’échelle ${NOMECH[sens]}, qui part de ${dd('O', 'x')}, on lit ${vu}° et non ${a}°.`); };
  const P3 = [
    repere('d'), repere('g'), repere('d'), verif,
    () => ({ consigne: 'Remets les étapes dans l’ordre (écris 1, 2 et 3).', html: `Je fais un repère à la graduation voulue : étape {0}<br>Je trace une demi-droite ${dd('O', 'x')} : étape {1}<br>Je place le centre du rapporteur sur ${it('O')} et le 0 sur ${dd('O', 'x')} : étape {2}`, trous: [mes(3), mes(1), mes(2)], etiquettes: ['1', '2', '3'], pourquoi: `On trace ${dd('O', 'x')}, on pose le rapporteur, puis on fait le repère. Il reste à tracer ${dd('O', 'y')}.` }),
    () => ({ consigne: 'Complète la méthode.', html: `Pour construire un angle ${ang('xOy')} de 35°, je place le {0} du rapporteur sur ${it('O')} et la graduation {1} sur ${dd('O', 'x')}. Je fais un repère à la graduation {2}.`, trous: [mot('centre'), mes(0), mes(35)], etiquettes: shuffle(['centre', 'bord', '0', '35', '90']), pourquoi: 'Centre sur le sommet, 0 sur le premier côté, repère à la mesure voulue.' }),
    () => ({ consigne: 'Complète.', html: 'Pour construire un angle de mesure donnée, il faut une {0} et un {1}.', trous: [mot('règle'), mot('rapporteur')], etiquettes: shuffle(['règle', 'rapporteur', 'compas']), pourquoi: 'La règle sert à tracer les côtés, le rapporteur à placer le repère.' }),
    () => { const a = pick([18, 35, 70, 125, 145, 165]); return { consigne: 'Avant de construire, imagine l’angle.', html: `Un angle de ${a}° est {0} : je dois le dessiner plus {1} qu’un angle droit.`, trous: [nat(nature(a)), mot(a < 90 ? ['fermé', 'petit'] : ['ouvert', 'grand'])], etiquettes: ['aigu', 'obtus', 'fermé', 'ouvert'], pourquoi: dire(a) }; },
    () => { const [n, a] = pick([[3, 30], [2, 45], [6, 30], [3, 60], [2, 60], [3, 40], [4, 20]]), t = n * a; return { consigne: 'Des angles côte à côte.', html: `Noé construit ${n} angles de ${a}° côte à côte, autour du même sommet. Il obtient un angle de {0}°.`, trous: [mes(t)], pourquoi: `${n} × ${a} = ${t}°.${t === 90 ? ' C’est un angle droit.' : t === 180 ? ' C’est un angle plat.' : ''}` }; },
    () => ({ consigne: 'Suis le programme de construction.', html: `Autour d’un point ${it('O')}, on construit des angles de 30° côte à côte jusqu’à faire un tour complet, soit 360°. On construit {0} angles.`, trous: [mes(12, { 6: 'Avec 6 angles, on fait un demi-tour (180°).' })], pourquoi: '360 ÷ 30 = 12, comme les 12 heures d’une horloge.' }),
    () => { const m = pick([25, 35, 40]); return { consigne: 'Aide Noé.', html: `Noé voulait une rampe de ${m}°. Il a lu la mauvaise échelle du rapporteur : son angle mesure {0}°.`, trous: [mes(180 - m, { [m]: 'C’est la mesure qu’il voulait, pas celle qu’il a obtenue.' })], pourquoi: `L’autre échelle va en sens contraire : 180 − ${m} = ${180 - m}°. La rampe serait bien trop ouverte !` }; }
  ];

  /* ================= Partie IV : la bissectrice ================= */
  const NOMS = [['x', 'z', 'y'], ['u', 'w', 'v'], ['r', 't', 's']];
  const P4 = [
    () => { const a = pick([40, 60, 80, 100, 120, 140]), N = pick(NOMS); return { consigne: 'Calcule avec la bissectrice.', html: `${figBis({ a1: a / 2, noms: N })}${dd('O', N[1])} est la bissectrice de ${ang(`${N[0]}O${N[2]}`)} et ${ang(`${N[0]}O${N[2]}`)} = ${a}°.<br>${ang(`${N[0]}O${N[1]}`)} = {0}°`, trous: [mes(a / 2, { [2 * a]: 'On cherche la moitié, pas le double.' })], pourquoi: `La moitié : ${a} ÷ 2 = ${a / 2}°.` }; },
    () => { const m = pick([20, 25, 30, 32, 35, 40, 45]), N = pick(NOMS); return { consigne: 'Calcule avec la bissectrice.', html: `${figBis({ a1: m, t1: `${m}°`, noms: N })}${dd('O', N[1])} est la bissectrice de ${ang(`${N[0]}O${N[2]}`)}.<br>${ang(`${N[0]}O${N[2]}`)} = {0}°`, trous: [mes(2 * m, { [m]: 'C’est un seul des deux angles égaux. On cherche l’angle entier.' })], pourquoi: `Le double : 2 × ${m} = ${2 * m}°.` }; },
    () => { const m = pick([24, 28, 33, 37, 42]), N = pick(NOMS); return { consigne: 'Lis le codage de la figure.', html: `${figBis({ a1: m, t1: `${m}°`, noms: N })}${ang(`${N[1]}O${N[2]}`)} = {0}°`, trous: [mes(m, { [2 * m]: 'On cherche un seul des deux angles.' })], pourquoi: `Les deux angles portent le même symbole : ils ont la même mesure, ${m}°.` }; },
    () => { const a = pick([30, 35, 40, 45]), ok = Math.random() < .5, b = ok ? a : a + pick([10, 15, 20]), N = pick(NOMS); return { consigne: 'Bissectrice ou pas ?', html: `${figBis({ a1: a, a2: b, t1: `${a}°`, t2: `${b}°`, noms: N, code: false })}${dd('O', N[1])} {0} la bissectrice de ${ang(`${N[0]}O${N[2]}`)}.`, trous: [mot(ok ? ['est'] : ['n’est pas'])], etiquettes: ['est', 'n’est pas'], pourquoi: ok ? `Les deux angles mesurent ${a}° : c’est la bissectrice.` : `${a}° et ${b}° : les deux angles ne sont pas égaux.` }; },
    () => ({ consigne: 'Complète la définition.', html: 'La bissectrice d’un angle est la {0} qui partage cet angle en deux angles de même {1}.', trous: [mot('demi-droite'), mot(['mesure', 'grandeur'])], etiquettes: shuffle(['demi-droite', 'longueur', 'mesure', 'règle']), pourquoi: 'C’est une demi-droite, et les deux angles obtenus ont la même mesure.' }),
    () => ({ consigne: 'Complète.', html: 'La bissectrice d’un angle droit le partage en deux angles de {0}°.', trous: [mes(45)], pourquoi: '90 ÷ 2 = 45°.' }),
    () => ({ consigne: 'Complète.', html: 'La bissectrice d’un angle plat le partage en deux angles de {0}°. Ce sont des angles {1}.', trous: [mes(90), nat('droit')], pourquoi: '180 ÷ 2 = 90° : deux angles droits.' }),
    () => ({ consigne: 'Le partage de la pizza.', html: 'Deux amis partagent équitablement une part de pizza de 60°. Chacun reçoit une part de {0}°. Ils ont tracé la {1} de l’angle.', trous: [mes(30), mot('bissectrice')], pourquoi: '60 ÷ 2 = 30° : couper en deux angles égaux, c’est tracer la bissectrice.' }),
    () => { const a = pick([50, 70, 90, 110]); return { consigne: 'Complète la méthode.', html: `Pour tracer la bissectrice d’un angle de ${a}°, je calcule ${a} ÷ 2 = {0}, puis je construis un angle de {1}°.`, trous: [mes(a / 2), mes(a / 2)], pourquoi: `La moitié de ${a} est ${a / 2} : la bissectrice fait un angle de ${a / 2}° avec chaque côté.` }; },
    () => vraiFaux('La bissectrice d’un angle obtus le partage en deux angles aigus.', true, 'Un angle obtus mesure moins de 180° : sa moitié mesure moins de 90°.'),
    () => vraiFaux('La bissectrice d’un angle coupe un segment en son milieu.', false, 'La bissectrice partage un angle en deux angles de même mesure. Elle ne parle pas de longueurs.')
  ];

  C.exos = { p1: () => serie(P1), p2: () => serie(P2), p3: () => serie(P3), p4: () => serie(P4) };
  C.gens = { P1, P2, P3, P4 };   // pour les vérifications
})(window.MJ);
