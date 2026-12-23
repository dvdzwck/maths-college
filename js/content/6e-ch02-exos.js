/* Exercices (type A) du chapitre 2 de 6e « Points et droites » : un exercice de 8 questions par grande partie du cours.
   { consigne, html (trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, touches?, verifier?, pourquoi } */
(function (MJ) {
  const { rand, pick, shuffle, dec } = MJ.U;
  const { fig, T, N, nota, app, mot, num, lettres, ligne, ecart, ciel, reseau, prolonge, NOM, ecrire, phrase, contient, canon } = MJ.Ciel;
  const C = MJ.CONTENT['6e/ch02'], TOUCHES = C.TOUCHES;
  const W = 380, H = 200, PETIT = { gap: 46, bord: 28, pente: 20 };
  const F = o => fig(Object.assign({ w: W, h: H, classe: 'ob-q' }, o)) + '<br>';
  const APP = ['∈', '∉'], VF = ['vrai', 'faux'];
  /* une question ; les textes passent par T (notations entre $) */
  const Q = q => Object.assign(q, { html: T(q.html), pourquoi: T(q.pourquoi) });
  /* une série de questions toutes différentes, qui commence par les questions avec figure ou calcul choisies en priorité */
  const serie = (gens, n = 8) => shuffle(gens).slice(0, n).map(g => Q(g()));
  /* n points sur une droite + un point à l'écart */
  function figLigne(n, hors = 1) {
    for (;;) {
      const L = ligne(W, H, n, PETIT), X = [];
      for (let i = 0; i < hors; i++) { const p = ecart(W, H, [[L[0], L[n - 1]]], [...L, ...X], { dmin: 42, gap: 50, bord: 28 }); if (p) X.push(p); }
      if (X.length < hors) continue;
      const nm = lettres(n + hors), pts = {};
      [...L, ...X].forEach((p, i) => { pts[nm[i]] = p; });
      return { pts, sur: nm.slice(0, n), hors: nm.slice(n) };
    }
  }
  const vraiFaux = (html, ok, pourquoi) => ({ consigne: 'Vrai ou faux ?', html: `${html} {0}`, trous: [mot(ok ? 'vrai' : 'faux')], etiquettes: VF, pourquoi });

  /* ================= Partie I : points et droites ================= */
  const P1 = [
    () => { const f = figLigne(2, 0), [a, b] = f.sur; return { consigne: 'Écris le nom de cette droite avec la bonne notation.', html: `${F({ pts: f.pts, traits: [{ t: 'd', p: [a, b] }] })}C’est la droite {0}.`, trous: [nota(`(${a}${b})`)], touches: TOUCHES, pourquoi: `La droite passant par $${a}$ et $${b}$ se note $(${a}${b})$ ou $(${b}${a})$.` }; },
    () => { const f = figLigne(2, 1), [a, b] = f.sur, m = f.hors[0], o = Math.random() < .5; return { consigne: 'Complète avec ∈ ou ∉.', html: `${F({ pts: f.pts, traits: [{ t: 'd', p: [a, b], nom: 'd' }] })}$${o ? a : m}$ {0} $(d)$ &nbsp; et &nbsp; $${o ? m : b}$ {1} $(d)$`, trous: [app(o), app(!o)], etiquettes: APP, pourquoi: `$${a}$ et $${b}$ sont sur la droite $(d)$, $${m}$ est en dehors.` }; },
    () => { const f = figLigne(3, 1), [a, b, c] = f.sur, m = f.hors[0]; return { consigne: 'Complète avec ∈ ou ∉.', html: `${F({ pts: f.pts, traits: [{ t: 'd', p: [a, c] }] })}$${c}$ {0} $(${a}${b})$ &nbsp; et &nbsp; $${m}$ {1} $(${b}${c})$`, trous: [app(true), app(false)], etiquettes: APP, pourquoi: `La droite est illimitée : elle passe par $${a}$, $${b}$ et $${c}$, mais pas par $${m}$.` }; },
    () => ({ consigne: 'Complète la propriété.', html: 'Par deux points distincts, il passe {0} droite.', trous: [mot(['une seule', '1', '1 seule', 'une', 'une unique', 'seule'])], etiquettes: ['une seule', 'aucune', 'une infinité de'], pourquoi: 'Avec deux points, on ne peut tracer qu’un seul trait droit à la règle.' }),
    () => ({ consigne: 'Complète la phrase.', html: 'Par un seul point, on peut tracer {0} droites.', trous: [mot(['une infinité de', 'infinité', 'une infinité', 'autant de', 'plein de', 'beaucoup de'])], etiquettes: ['une infinité de', 'deux', 'quatre'], pourquoi: 'On peut faire tourner la règle autour du point : il y a autant de droites que l’on veut.' }),
    () => ({ consigne: 'Complète la définition.', html: 'Une droite est {0} : on n’en dessine qu’une partie.', trous: [mot(['illimitée', 'infinie', 'sans fin'])], etiquettes: ['illimitée', 'mesurée', 'arrondie'], pourquoi: 'Une droite n’a ni début ni fin.' }),
    () => { const [m] = lettres(1), o = Math.random() < .5; return { consigne: 'Complète la phrase.', html: `$${m} ${o ? '∈' : '∉'} (d)$ se lit « le point $${m}$ {0} à la droite $(d)$ ».`, trous: [mot(o ? ['appartient'] : ['n’appartient pas'])], etiquettes: ['appartient', 'n’appartient pas'], pourquoi: `∈ se lit « appartient à » ; ∉ se lit « n’appartient pas à ».` }; },
    () => { const [a] = lettres(1); return { consigne: 'Tom s’est trompé. Corrige son écriture.', html: `Tom écrit : $(d) ∈ ${a}$.<br>On doit écrire : {0}`, trous: [nota(`${a} ∈ (d)`)], taille: 10, touches: TOUCHES, pourquoi: `C’est le point qui appartient à la droite : $${a} ∈ (d)$.` }; },
    () => { const [r, s] = lettres(2); return vraiFaux(`$(${r}${s})$ et $(${s}${r})$ désignent la même droite.`, true, `Pour une droite, l’ordre des deux points ne compte pas.`); },
    () => { const f = reseau(W, H, 3, { gap: 80, bord: 34 }), [a, b, c] = Object.keys(f.pts); return { consigne: 'Observe la figure et réponds.', html: `${F({ pts: f.pts })}$${a}$, $${b}$ et $${c}$ ne sont pas alignés. On trace toutes les droites passant par deux de ces points. Il y a {0} droites.`, trous: [num(3)], pourquoi: `Les droites $(${a}${b})$, $(${b}${c})$ et $(${a}${c})$ : cela fait 3 droites.` }; },
    () => { const [a, b] = lettres(2); return { consigne: 'Écris avec les symboles mathématiques.', html: `La droite passant par $${a}$ et $${b}$ : {0}`, trous: [nota(`(${a}${b})`)], touches: TOUCHES, pourquoi: `Une droite se note avec deux parenthèses : $(${a}${b})$.` }; }
  ];

  /* ================= Partie II : points alignés ================= */
  const trioTape = trio => vals => { const v = vals.map(canon); return v.map((x, i) => ({ ok: trio.includes(x) && v.indexOf(x) === i, msg: 'Pose ta règle sur deux points, puis regarde si elle passe par un troisième.' })); };
  const alignes = () => { const f = ciel(W, 230, pick([5, 6]), { gap: 52, bord: 28, net: 21 }), t = f.trio; return { consigne: 'Trouve les trois points alignés (aide-toi d’une règle posée sur l’écran).', html: `${fig({ w: W, h: 230, pts: f.pts, classe: 'ob-q' })}<br>Les points {0}, {1} et {2} sont alignés.`, trous: t.map(x => ({ rep: x, check: s => ({ ok: t.includes(canon(s)) }) })), verifier: trioTape(t), taille: 2, aide: 'Tape trois lettres, dans l’ordre que tu veux.', pourquoi: `$${t[0]}$, $${t[1]}$ et $${t[2]}$ sont sur une même droite.` }; };
  const P2 = [
    alignes, alignes,
    () => { const ok = Math.random() < .5, f = figLigne(ok ? 3 : 2, ok ? 0 : 1), [a, b, c] = Object.keys(f.pts); return { consigne: 'Observe la figure et complète.', html: `${F({ pts: f.pts, traits: [{ t: 'd', p: [a, b], c: '#9aa3c7', dash: true }] })}La droite $(${a}${b})$ est en pointillés. Les points $${a}$, $${b}$ et $${c}$ {0}.`, trous: [mot(ok ? 'sont alignés' : 'ne sont pas alignés')], etiquettes: ['sont alignés', 'ne sont pas alignés'], pourquoi: ok ? `$${c} ∈ (${a}${b})$ : les trois points sont sur la même droite.` : `$${c} ∉ (${a}${b})$ : la droite passant par $${a}$ et $${b}$ ne passe pas par $${c}$.` }; },
    () => ({ consigne: 'Complète la définition.', html: 'Des points sont alignés lorsqu’ils appartiennent à une {0} {1}.', trous: [mot(['même', 'meme', 'seule']), mot('droite')], etiquettes: ['même', 'autre', 'droite', 'longueur'], pourquoi: 'Des points alignés sont tous sur une même droite.' }),
    () => { const [a, b, c] = lettres(3); return { consigne: 'Complète la phrase.', html: `Si $${c} ∈ (${a}${b})$, alors les points $${a}$, $${b}$ et $${c}$ sont {0}.`, trous: [mot(['alignés', 'aligné'])], etiquettes: ['alignés', 'sécants', 'égaux'], pourquoi: `Les trois points sont sur la droite $(${a}${b})$.` }; },
    () => vraiFaux('Deux points sont toujours alignés.', true, 'Il passe toujours une droite par deux points. La question se pose à partir de trois points.'),
    () => vraiFaux('Trois points sont toujours alignés.', false, 'Le troisième point peut être en dehors de la droite qui passe par les deux premiers.'),
    () => ({ consigne: 'Complète la méthode.', html: 'Pour vérifier que trois points sont alignés, on trace à la {0} la {1} passant par deux points, puis on regarde si le troisième est dessus.', trous: [mot('règle'), mot('droite')], etiquettes: ['règle', 'gomme', 'droite', 'longueur'], pourquoi: 'On trace la droite passant par deux points et on regarde si elle passe par le troisième.' }),
    () => { const f = figLigne(3, 1), [a, b, c] = f.sur, d = f.hors[0], ok = Math.random() < .5; return vraiFaux(`${F({ pts: f.pts, traits: [{ t: 'd', p: [a, c] }] })}Les points $${a}$, $${b}$ et $${ok ? c : d}$ sont alignés.`, ok, ok ? `Les trois points sont sur la droite tracée.` : `$${d}$ n’est pas sur la droite $(${a}${b})$.`); },
    () => { const f = figLigne(3, 0), [a, b, c] = f.sur; return { consigne: 'Complète avec une notation.', html: `${F({ pts: f.pts, traits: [{ t: 'd', p: [a, c] }] })}$${a}$, $${b}$ et $${c}$ sont alignés : la droite $(${a}${b})$ passe aussi par le point {0}.`, trous: [nota(c)], etiquettes: shuffle([a, b, c]), pourquoi: `$${c} ∈ (${a}${b})$, car les trois points sont alignés.` }; }
  ];

  /* ================= Partie III : segments et demi-droites ================= */
  const nommer = t => () => { const f = figLigne(2, 0), [a, b] = shuffle(f.sur); return { consigne: 'Nomme ce tracé avec la bonne notation.', html: `${F({ pts: f.pts, traits: [{ t, p: [a, b] }] })}Ce tracé se note {0}.`, trous: [nota(ecrire(t, a, b))], touches: TOUCHES, pourquoi: `C’est ${phrase(t, a, b)} : $${ecrire(t, a, b)}$.` }; };
  const VIE = [['Le faisceau d’une lampe torche', 'dd', 'Il part de la lampe et va tout droit, sans fin.'], ['Un câble de tyrolienne entre deux arbres', 's', 'Il commence à un arbre et s’arrête à l’autre.'], ['Une corde à linge entre deux poteaux', 's', 'Elle s’arrête aux deux poteaux.'], ['Le rayon lumineux d’un phare', 'dd', 'Il part du phare et continue sans fin.']];
  const P3 = [
    nommer('s'), nommer('dd'), nommer('dd'),
    () => { const n = pick([4, 6, 8, 10, 12, 14, 16, 20, 5, 7, 9]), [a, b, m] = lettres(3); return { consigne: 'Utilise le codage de la figure pour calculer.', html: `${F({ h: 150, pts: { [a]: [50, 95], [m]: [190, 95], [b]: [330, 95] }, traits: [{ t: 's', p: [a, b] }], marques: [[a, m], [m, b]], cotes: [[a, b, `${n} cm`, 1, 46]] })}$${a}${m}$ = {0} cm`, trous: [num(n / 2, { [dec(2 * n)]: 'On cherche la moitié du segment, pas le double.' })], pourquoi: `$${m}$ est le milieu de $[${a}${b}]$ : ${n} ÷ 2 = ${dec(n / 2)} cm.` }; },
    () => { const n = pick([2, 3, 4, 5, 6, 7, 8, 2.5, 4.5]), [a, b, m] = lettres(3); return { consigne: 'Utilise le codage de la figure pour calculer.', html: `${F({ h: 150, pts: { [a]: [50, 95], [m]: [190, 95], [b]: [330, 95] }, traits: [{ t: 's', p: [a, b] }], marques: [[a, m], [m, b]], cotes: [[a, m, `${dec(n)} cm`, 1, 46]] })}$${a}${b}$ = {0} cm`, trous: [num(2 * n, { [dec(n / 2)]: 'On cherche le segment entier : c’est le double.' })], pourquoi: `$${m}$ est le milieu de $[${a}${b}]$ : 2 × ${dec(n)} = ${dec(2 * n)} cm.` }; },
    () => { const [k, l] = lettres(2); return { consigne: 'Complète.', html: `L’origine de la demi-droite $[${k}${l})$ est le point {0}.`, trous: [nota(k)], etiquettes: shuffle([k, l]), pourquoi: `Le crochet est du côté de l’origine : $[${k}${l})$ part de $${k}$.` }; },
    () => { const [a, b] = lettres(2); return { consigne: 'Complète la définition.', html: `Les points $${a}$ et $${b}$ sont les {0} du segment $[${a}${b}]$.`, trous: [mot(['extrémités', 'extrémité', 'bouts'])], etiquettes: ['extrémités', 'origines', 'milieux'], pourquoi: `Un segment est limité par ses deux extrémités.` }; },
    () => { const [a, b] = lettres(2), n = rand(3, 9); return { consigne: 'Tom s’est trompé. Corrige son écriture.', html: `Tom écrit : $[${a}${b}]$ = ${n} cm.<br>On doit écrire : {0} = ${n} cm`, trous: [{ rep: a + b, check: s => { const v = canon(s); return { ok: v === canon(a + b), msg: /[[\](]/.test(v) ? 'Une longueur s’écrit sans crochets ni parenthèses.' : '' }; } }], touches: TOUCHES, pourquoi: `$[${a}${b}]$ est un segment, un objet qu’on trace. Sa longueur, un nombre, se note $${a}${b}$.` }; },
    () => { const f = figLigne(3, 0), L = f.sur, t = pick(['s', 'dd']), i = rand(0, 2), [a, b] = shuffle([0, 1, 2].filter(x => x !== i)), ok = contient(t, i, a, b); return { consigne: 'Complète avec ∈ ou ∉.', html: `${F({ pts: f.pts, traits: [{ t: 'd', p: [L[0], L[2]] }] })}$${L[i]}$ {0} $${ecrire(t, L[a], L[b])}$`, trous: [app(ok)], etiquettes: APP, pourquoi: t === 's' ? `$[${L[a]}${L[b]}]$ s’arrête en $${L[a]}$ et en $${L[b]}$ : $${L[i]}$ est ${ok ? 'entre les deux' : 'en dehors'}.` : `$[${L[a]}${L[b]})$ part de $${L[a]}$ vers $${L[b]}$ : elle ${ok ? 'passe' : 'ne passe pas'} par $${L[i]}$.` }; },
    () => { const [s, t, why] = pick(VIE); return { consigne: 'Droite, demi-droite ou segment ?', html: `${s} fait penser à {0}.`, trous: [mot([`${t === 's' ? 'un' : 'une'} ${NOM[t]}`])], etiquettes: ['une droite', 'une demi-droite', 'un segment'], pourquoi: why }; },
    () => { const [a, b] = lettres(2); return vraiFaux(`$[${a}${b})$ et $[${b}${a})$ sont la même demi-droite.`, false, `Elles n’ont pas la même origine : $${a}$ pour l’une, $${b}$ pour l’autre.`); },
    () => { const [a, b] = lettres(2), n = rand(3, 6), ok = Math.random() < .5; return ok
      ? vraiFaux(`${F({ h: 150, pts: { [a]: [60, 95], I: [190, 95], [b]: [320, 95] }, traits: [{ t: 's', p: [a, b] }], cotes: [[a, 'I', `${n} cm`, 1, 46], ['I', b, `${n} cm`, 1, 46]] })}$I$ est le milieu de $[${a}${b}]$.`, true, `$I$ est sur le segment et $I${a}$ = $I${b}$ : c’est le milieu.`)
      : vraiFaux(`${F({ h: 190, pts: { [a]: [70, 150], I: [190, 60], [b]: [310, 150] }, traits: [{ t: 's', p: [a, b] }, { t: 's', p: [a, 'I'], c: '#9aa3c7' }, { t: 's', p: ['I', b], c: '#9aa3c7' }], cotes: [[a, 'I', `${n} cm`, 1, 24], ['I', b, `${n} cm`, 1, 24]] })}$I$ est le milieu de $[${a}${b}]$.`, false, `$I${a}$ = $I${b}$, mais $I$ n’est pas sur le segment $[${a}${b}]$ : ce n’est pas le milieu.`); }
  ];

  /* ================= Partie IV : droites sécantes ================= */
  const croix = () => { const f = reseau(W, H, 2, { bord: 60 }), I = Object.keys(f.pts)[0]; return { I, svg: F({ pts: f.pts, traits: f.traits }) }; };
  const quelPoint = () => { const f = reseau(W, 230, 3, { gap: 70, bord: 34 }), x = pick(f.inter); return { consigne: 'Observe la figure et complète.', html: `${fig({ w: W, h: 230, pts: f.pts, traits: f.traits, classe: 'ob-q' })}<br>Le point d’intersection de $(d${x.i + 1})$ et $(d${x.j + 1})$ est {0}.`, trous: [nota(x.nom)], etiquettes: shuffle(Object.keys(f.pts)), pourquoi: `$${x.nom} ∈ (d${x.i + 1})$ et $${x.nom} ∈ (d${x.j + 1})$ : c’est leur point commun.` }; };
  const P4 = [
    quelPoint, quelPoint,
    () => { const { I, svg } = croix(); return { consigne: 'Observe la figure et complète.', html: `${svg}Les droites $(d1)$ et $(d2)$ sont {0}. Le point $${I}$ est leur point d’{1}.`, trous: [mot(['sécantes', 'sécante']), mot('intersection')], etiquettes: ['sécantes', 'alignées', 'intersection', 'origine'], pourquoi: `Elles se coupent en $${I}$ : elles sont sécantes et $${I}$ est leur point d’intersection.` }; },
    () => ({ consigne: 'Complète la définition.', html: 'Deux droites sécantes ont {0} point commun.', trous: [mot(['un seul', '1 seul', '1', 'un', 'seul'])], etiquettes: ['un seul', 'aucun', 'deux'], pourquoi: 'Deux droites sécantes se coupent en un seul point : leur point d’intersection.' }),
    () => { const { I, svg } = croix(); return { consigne: 'Complète avec ∈ ou ∉.', html: `${svg}$${I}$ {0} $(d1)$ &nbsp; et &nbsp; $${I}$ {1} $(d2)$`, trous: [app(true), app(true)], etiquettes: APP, pourquoi: `Le point d’intersection $${I}$ appartient aux deux droites.` }; },
    () => { const f = reseau(W, H, 3, { gap: 90, bord: 34 }), [a, b, c] = shuffle(Object.keys(f.pts)); return { consigne: 'Observe la figure et complète.', html: `${F({ pts: f.pts, traits: [[a, b], [b, c], [a, c]].map(p => ({ t: 'd', p })) })}Les droites $(${a}${b})$ et $(${a}${c})$ sont sécantes en {0}.`, trous: [nota(a)], etiquettes: shuffle([a, b, c]), pourquoi: `$${a}$ est le seul point commun de $(${a}${b})$ et $(${a}${c})$.` }; },
    () => { const p = prolonge(W, 240, { k: .72, bord: 26 }); return { consigne: 'Écris deux droites avec la bonne notation.', html: `${fig({ w: W, h: 240, pts: { A: p.A, B: p.B, C: p.C, D: p.D, J: p.J }, traits: [{ t: 's', p: ['A', 'B'] }, { t: 's', p: ['C', 'D'], c: 'rouge' }, { t: 'dd', p: ['B', 'J'], dash: true }, { t: 'dd', p: ['D', 'J'], c: 'rouge', dash: true }], classe: 'ob-q' })}<br>$J$ est le point d’intersection des droites {0} et {1}.`, trous: [nota('(AB)', '(AJ)', '(BJ)'), nota('(CD)', '(CJ)', '(DJ)')],
      verifier: v => { const c = v.map(canon), d1 = ['(AB)', '(AJ)', '(BJ)'], d2 = ['(CD)', '(CJ)', '(DJ)'], sens = d2.includes(c[0]) || d1.includes(c[1]); return c.map((x, i) => ({ ok: ((i === 0) !== sens ? d1 : d2).includes(x), msg: 'Une droite se note avec deux parenthèses.' })); },
      touches: TOUCHES, pourquoi: `En prolongeant les tracés, on voit que $J ∈ (AB)$ et $J ∈ (CD)$.` }; },
    () => { const p = prolonge(W, 240, { k: .72, bord: 26 }); return vraiFaux(`${fig({ w: W, h: 240, pts: { A: p.A, B: p.B, C: p.C, D: p.D }, traits: [{ t: 's', p: ['A', 'B'] }, { t: 's', p: ['C', 'D'], c: 'rouge' }], classe: 'ob-q' })}<br>Les droites $(AB)$ et $(CD)$ sont sécantes.`, true, 'Les segments ne se touchent pas, mais une droite est illimitée : en prolongeant, elles se coupent.'); },
    () => { const n = pick([3, 3, 4]), f = reseau(W, 230, n, { gap: n === 4 ? 40 : 70, bord: 24 }), P = {}; Object.values(f.pts).forEach((p, i) => { P[`_${i}`] = p; }); return { consigne: 'Compte les croisements.', html: `${fig({ w: W, h: 230, pts: P, traits: f.traits, classe: 'ob-q' })}<br>Avec ces ${n} droites, il y a {0} points d’intersection.`, trous: [num(n === 3 ? 3 : 6)], pourquoi: n === 3 ? 'Chaque droite coupe les deux autres : 3 points d’intersection.' : 'La 4e droite coupe les trois autres : 1 + 2 + 3 = 6 points d’intersection.' }; },
    () => { const [k, e, f, g, h] = lettres(5); return { consigne: 'Complète avec ∈ ou ∉.', html: `$(${e}${f})$ et $(${g}${h})$ sont sécantes en $${k}$.<br>Donc $${k}$ {0} $(${e}${f})$ et $${k}$ {1} $(${g}${h})$.`, trous: [app(true), app(true)], etiquettes: APP, pourquoi: `Le point d’intersection appartient aux deux droites.` }; }
  ];

  C.exos = { p1: () => serie(P1), p2: () => serie(P2), p3: () => serie(P3), p4: () => serie(P4) };
  C.gens = { P1, P2, P3, P4, Q };   // pour les vérifications
})(window.MJ);
