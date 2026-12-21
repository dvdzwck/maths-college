/* Exercices (type A) du chapitre 6 de 3e « Trigonométrie ».
   Un exercice par grande partie de la leçon de David (I. Vocabulaire, II. Cosinus, sinus et tangente,
   III. Calculer une longueur, IV. Calculer un angle), avec ses exemples, ses exercices et ses questions flash.
   Les calculs restent faisables de tête : les valeurs de cos, sin et tan sont données au centième (sin 37° ≈ 0,6),
   les longueurs sont simples (10, 20, 100…). La calculatrice du chapitre reste disponible.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : [AB] = AB = BA ; 0,8 = 0.8 = 4/5 ; 30 = 30° = 30 degrés ;
   6,6 = 6,6 cm ; cosinus = cos ; majuscules et accents ignorés. Un résultat arrondi est accepté s'il est calculé
   avec la valeur donnée ou avec la calculatrice. */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const { fmt, arr, v, ang, seg, rap, val, vrai, arc, NOMF, triangle, nb, cote, mot, MOTS, vraiFaux, fig, pose } = MJ.Trigo;
  const C = MJ.CONTENT['3e/ch06'];
  const PYTHA = C.PYTHA;

  const serie = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  /* Un triangle avec un angle aigu choisi, et sa figure */
  const situ = (o = {}) => {
    const t = triangle(), X = pick([t.E, t.F]), A = t.angle(X);
    const cle = r => (r === 'hyp' ? 'h' : A.cle[r]);
    return { t, X, A, cle, f: (opts = {}) => fig({ t, ...pose(), a: o.a || rand(3, 6), b: o.b || rand(2, 6), angle: X, ...opts }) };
  };
  /* Trou « fonction » : cos / sin / tan */
  const fonction = (f, msgs = {}) => mot(MOTS[f], msgs);
  const MSG_F = {
    cos: { sinus: 'Le sinus utilise le côté opposé.', sin: 'Le sinus utilise le côté opposé.', tangente: 'La tangente n’utilise pas l’hypoténuse.', tan: 'La tangente n’utilise pas l’hypoténuse.' },
    sin: { cosinus: 'Le cosinus utilise le côté adjacent.', cos: 'Le cosinus utilise le côté adjacent.', tangente: 'La tangente n’utilise pas l’hypoténuse.', tan: 'La tangente n’utilise pas l’hypoténuse.' },
    tan: { cosinus: 'Le cosinus utilise l’hypoténuse.', cos: 'Le cosinus utilise l’hypoténuse.', sinus: 'Le sinus utilise l’hypoténuse.', sin: 'Le sinus utilise l’hypoténuse.' }
  };
  /* Une fraction dont le numérateur et le dénominateur sont des trous */
  const fracTrous = (a, b) => frac(`{${a}}`, `{${b}}`);
  /* Les trois valeurs d'un angle, données au centième */
  const donnees = a => `On donne : cos ${a}° ≈ ${fmt(val('cos', a))} ; sin ${a}° ≈ ${fmt(val('sin', a))} ; tan ${a}° ≈ ${fmt(val('tan', a))}.`;
  /* Trou « touche » : cos⁻¹ = cos-1 = arccos = acos */
  const touche = f => ({
    rep: `${f}⁻¹`,
    check: s => {
      const t = String(s || '').toLowerCase().replace(/\s+/g, '').replace(/⁻¹|\^\(-1\)|\^-1/g, '-1');
      if ([`${f}-1`, `arc${f}`, `a${f}`, `arc${NOMF[f]}`].includes(t)) return { ok: true };
      return { ok: false, msg: t === f ? `La touche ${f} donne le ${NOMF[f]} d’un angle ; pour retrouver l’angle, c’est la touche inverse ${f}⁻¹.` : '' };
    }
  });
  /* Longueur calculée avec la valeur donnée, ou avec la calculatrice (arrondi au dixième) */
  const long = (calcDonnee, calcVraie, msgs = {}) => nb(arr(calcDonnee, 4), msgs, { alt: [calcVraie], tol: .051 });
  /* Formule tapée : « 5 ÷ cos 40° » = « 5/cos(40) » */
  const normF = s => String(s || '').toLowerCase().replace(/\s+/g, '').replace(/[×*·x]/g, '×').replace(/÷|:/g, '/').replace(/[()°]/g, '').replace(/,/g, '.');
  const formule = (oks, msgs = {}) => ({
    rep: oks[0],
    check: s => {
      const t = normF(s);
      if (oks.some(o => normF(o) === t)) return { ok: true };
      const k = Object.keys(msgs).find(m => normF(m) === t);
      return { ok: false, msg: k ? msgs[k] : '' };
    }
  });

  /* ================= Partie I : vocabulaire du triangle rectangle ================= */
  const P1 = [
    () => ({ // définition
      consigne: 'Complète la définition.', html: 'Dans un triangle rectangle, l’{0} est le côté opposé à l’angle droit. C’est le plus {1} côté du triangle.',
      trous: [mot(MOTS.hyp, { adjacent: 'Le côté adjacent touche l’angle aigu, pas l’angle droit.', 'opposé': 'On parle ici du côté opposé à l’angle droit : il a un nom spécial.' }), mot(['grand'], { petit: 'L’hypoténuse est le plus grand côté.' })],
      etiquettes: ['hypoténuse', 'adjacent', 'opposé', 'grand', 'petit'], pourquoi: 'L’hypoténuse est en face de l’angle droit : c’est le plus grand côté.', taille: 11
    }),
    () => { // l'hypoténuse
      const S = situ();
      return { consigne: 'Nomme l’hypoténuse.', html: `${S.f({ angleTxt: '' , angle: null })}${v(S.t.D + S.t.E + S.t.F)} est rectangle en ${v(S.t.D)}. Son hypoténuse est {0}.`,
        trous: [cote(S.A.hyp, { [S.A.adj]: 'L’hypoténuse est en face de l’angle droit.', [S.A.opp]: 'L’hypoténuse est en face de l’angle droit.' })], pourquoi: `L’angle droit est en ${S.t.D} : le côté opposé est [${S.A.hyp}].`, taille: 5 };
    },
    () => { // le côté adjacent
      const S = situ();
      return { consigne: 'Le côté adjacent.', html: `${S.f()}${v(S.t.D + S.t.E + S.t.F)} est rectangle en ${v(S.t.D)}. Le côté adjacent à l’angle ${ang(S.A.nom)} est {0}.`,
        trous: [cote(S.A.adj, { [S.A.hyp]: 'L’hypoténuse touche aussi l’angle, mais elle a son propre nom : prends l’autre côté de l’angle.', [S.A.opp]: `Ce côté ne touche pas le sommet ${S.X} : c’est le côté opposé.` })], pourquoi: `Le côté adjacent touche le sommet ${S.X} et n’est pas l’hypoténuse : [${S.A.adj}].`, taille: 5 };
    },
    () => { // le côté opposé
      const S = situ();
      return { consigne: 'Le côté opposé.', html: `${S.f()}${v(S.t.D + S.t.E + S.t.F)} est rectangle en ${v(S.t.D)}. Le côté opposé à l’angle ${ang(S.A.nom)} est {0}.`,
        trous: [cote(S.A.opp, { [S.A.adj]: `Ce côté touche le sommet ${S.X} : c’est le côté adjacent.`, [S.A.hyp]: 'L’hypoténuse est en face de l’angle droit, pas de l’angle marqué.' })], pourquoi: `Le côté opposé est en face de l’angle : il ne touche pas le sommet ${S.X}. C’est [${S.A.opp}].`, taille: 5 };
    },
    () => { // les trois d'un coup
      const S = situ();
      return { consigne: 'Nomme les trois côtés.', html: `${S.f()}Pour l’angle ${ang(S.A.nom)} :<br>hypoténuse {0}, côté adjacent {1}, côté opposé {2}.`,
        trous: [cote(S.A.hyp), cote(S.A.adj, { [S.A.opp]: 'Adjacent et opposé sont inversés.' }), cote(S.A.opp, { [S.A.adj]: 'Adjacent et opposé sont inversés.' })], pourquoi: `Hypoténuse [${S.A.hyp}], adjacent [${S.A.adj}] (il touche ${S.X}), opposé [${S.A.opp}] (en face de ${S.X}).`, taille: 5 };
    },
    () => { // l'autre angle
      const t = triangle(), A = t.angle(t.E), B = t.angle(t.F);
      return { consigne: 'Attention : ça dépend de l’angle !', html: `${fig({ t, ...pose(), a: rand(3, 6), b: rand(2, 6) })}${v(t.D + t.E + t.F)} est rectangle en ${v(t.D)}.<br>Pour l’angle ${ang(A.nom)}, le côté adjacent est {0}.<br>Pour l’angle ${ang(B.nom)}, le côté adjacent est {1}.`,
        trous: [cote(A.adj, { [A.opp]: `Pour ${ang(A.nom)}, c’est le côté qui touche ${t.E}.` }), cote(B.adj, { [B.opp]: `Pour ${ang(B.nom)}, c’est le côté qui touche ${t.F}.` })], pourquoi: `Le côté adjacent dépend de l’angle : [${A.adj}] pour ${t.E}, [${B.adj}] pour ${t.F}. L’hypoténuse [${A.hyp}] ne change pas.`, taille: 5 };
    },
    () => { // adjacent ou opposé (mot)
      const S = situ(), r = pick(['adj', 'opp']), s = r === 'adj' ? S.A.adj : S.A.opp;
      return { consigne: 'Adjacent ou opposé ?', html: `${S.f()}${seg(s)} est le côté {0} à l’angle ${ang(S.A.nom)}.`,
        trous: [mot(MOTS[r], r === 'adj' ? { 'opposé': `[${s}] touche le sommet ${S.X}.`, oppose: `[${s}] touche le sommet ${S.X}.` } : { adjacent: `[${s}] ne touche pas le sommet ${S.X}.` })], etiquettes: ['adjacent', 'opposé', 'hypoténuse'],
        pourquoi: r === 'adj' ? `[${s}] touche le sommet ${S.X} et n’est pas l’hypoténuse : il est adjacent.` : `[${s}] est en face du sommet ${S.X} : il est opposé.`, taille: 10 };
    },
    () => { // vrai ou faux
      const [txt, b, why] = pick([
        ['L’hypoténuse change quand on regarde l’autre angle aigu.', false, 'L’hypoténuse est toujours en face de l’angle droit : elle ne change pas.'],
        ['Le côté opposé à un angle ne touche pas son sommet.', true, 'Il est « en face » de l’angle.'],
        ['L’hypoténuse est le plus grand côté d’un triangle rectangle.', true, 'Elle est en face du plus grand angle, l’angle droit.'],
        ['Le côté adjacent à un angle aigu peut être l’hypoténuse.', false, 'Par définition, le côté adjacent est le côté de l’angle qui n’est pas l’hypoténuse.'],
        ['Le côté adjacent à l’un des angles aigus est le côté opposé à l’autre.', true, 'Les deux côtés de l’angle droit échangent leurs rôles.'],
        ['Pythagore relie les angles d’un triangle rectangle.', false, 'Pythagore relie trois longueurs. La trigonométrie relie les angles et les longueurs.']
      ]);
      return { consigne: 'Vrai ou faux ?', html: `${txt} {0}`, trous: [vraiFaux(b)], etiquettes: ['vrai', 'faux'], pourquoi: why, taille: 5 };
    },
    () => { // l'échelle contre le mur
      return { consigne: 'L’échelle contre le mur.', html: 'Une échelle est posée contre un mur. Pour l’angle au pied de l’échelle, le sol est le côté {0}, le mur est le côté {1} et l’échelle est l’{2}.',
        trous: [mot(MOTS.adj), mot(MOTS.opp), mot(MOTS.hyp)], etiquettes: ['adjacent', 'opposé', 'hypoténuse'], pourquoi: 'Le sol est « à côté » de l’angle, le mur est « en face », l’échelle est le plus grand côté.', taille: 11 };
    }
  ];

  /* ================= Partie II : cosinus, sinus et tangente ================= */
  const P2 = [
    () => { // la définition en mots
      const f = pick(['cos', 'sin', 'tan']);
      const [n, d] = { cos: ['adj', 'hyp'], sin: ['opp', 'hyp'], tan: ['opp', 'adj'] }[f];
      return { consigne: 'Complète la définition.', html: `Dans un triangle rectangle, pour un angle aigu ${ang('B')} :<br><span class="c-big">${f} ${ang('B')} = ${fracTrous(0, 1)}</span>`,
        trous: [mot(MOTS[n], { [MOTS[d][0]]: 'Le numérateur et le dénominateur sont inversés.' }), mot(MOTS[d])], etiquettes: ['adjacent', 'opposé', 'hypoténuse'], pourquoi: `${f} = ${C.ROLES[f].map(r => ({ adj: 'adjacent', opp: 'opposé', hyp: 'hypoténuse' })[r]).join(' / ')} (CAH – SOH – TOA).`, taille: 10 };
    },
    () => ({ // le moyen mnémotechnique
      consigne: 'Le moyen mnémotechnique.', html: 'C A H – S O H – {0}', trous: [mot(['TOA', 't o a', 'toa'])], etiquettes: ['TOA', 'TAO', 'TOH'], pourquoi: 'Tan = Opposé / Adjacent : TOA.', taille: 5
    }),
    () => { // rapport avec les lettres
      const S = situ(), f = pick(['cos', 'sin', 'tan']);
      const r = { cos: [S.A.adj, S.A.hyp], sin: [S.A.opp, S.A.hyp], tan: [S.A.opp, S.A.adj] }[f];
      return { consigne: `Écris ${f} ${ang(S.A.nom)} avec les longueurs.`, html: `${S.f()}<span class="c-big">${f} ${ang(S.A.nom)} = ${fracTrous(0, 1)}</span>`,
        verifier: vals => {
          const ok = [MJ.Trigo.memeCote(vals[0], r[0]), MJ.Trigo.memeCote(vals[1], r[1])];
          return ok.map(o => ({ ok: o, msg: o ? '' : `${f} = ${MJ.Trigo.FORM[f].join(' / ')}.` }));
        },
        trous: [cote(r[0]), cote(r[1])], pourquoi: `${f} ${ang(S.A.nom)} = ${MJ.Trigo.FORM[f].join(' / ')} = ${r[0]} / ${r[1]}.`, taille: 4 };
    },
    () => { // rapport avec des nombres (exercice RST)
      const [p, q, h] = pick(PYTHA), f = pick(['cos', 'sin', 'tan']);
      const t = triangle(), X = pick([t.E, t.F]), A = t.angle(X);
      // le côté adjacent mesure p, l'opposé q
      const cotes = { h: String(h), [A.cle.adj]: String(p), [A.cle.opp]: String(q) };
      const [a, b] = A.cle.adj === 'e' ? [p, q] : [q, p];
      const x = { cos: [p, h], sin: [q, h], tan: [q, p] }[f];
      const msgs = { [p / h]: 'Ça, c’est le cosinus (adjacent / hypoténuse).', [q / h]: 'Ça, c’est le sinus (opposé / hypoténuse).', [q / p]: 'Ça, c’est la tangente (opposé / adjacent).', [x[1] / x[0]]: 'Le quotient est à l’envers.' };
      delete msgs[x[0] / x[1]];
      return { consigne: `Calcule ${f} ${ang(A.nom)}.`, html: `${fig({ t, ...pose(), a, b, angle: X, cotes })}${f} ${ang(A.nom)} = {0} <small>(fraction ou écriture décimale)</small>`,
        trous: [nb(x[0] / x[1], msgs, { rep: `${x[0]}/${x[1]}` })], pourquoi: `${f} ${ang(A.nom)} = ${MJ.Trigo.FORM[f].join(' / ')} = ${x[0]}/${x[1]}${Number.isInteger(x[0] / x[1] * 100) ? ' = ' + fmt(x[0] / x[1]) : ''}.`, taille: 6 };
    },
    () => { // l'exercice RST de la leçon
      const f = pick(['cos', 'sin', 'tan']), x = { cos: [8, 10, 0.8], sin: [6, 10, 0.6], tan: [6, 8, 0.75] }[f];
      return { consigne: 'L’exercice du cours.', html: `${v('RST')} est rectangle en ${v('S')}, ${v('RS')} = 8, ${v('ST')} = 6 et ${v('RT')} = 10.<br>${f} ${ang('SRT')} = ${frac(x[0], x[1])} = {0}`,
        trous: [nb(x[2], { 0.8: 'Ça, c’est le cosinus.', 0.6: 'Ça, c’est le sinus.', 0.75: 'Ça, c’est la tangente.' })], pourquoi: `${x[0]} ÷ ${x[1]} = ${fmt(x[2])}.`, taille: 5 };
    },
    () => ({ // les trois échelles
      consigne: 'Trois échelles, un même angle.', html: `Les échelles de 2 m, 4 m et 5 m ont leurs pieds à 0,6 m, 1,2 m et 1,5 m du mur :<br>${frac('0,6', 2)} = {0} ; ${frac('1,2', 4)} = {1} ; ${frac('1,5', 5)} = {2}. Ce quotient s’appelle le {3} de l’angle.`,
      trous: [nb(0.3), nb(0.3), nb(0.3), mot(MOTS.cos, { sinus: 'Le pied de l’échelle est le côté adjacent à l’angle au sol.' })], pourquoi: 'Le quotient adjacent / hypoténuse vaut 0,3 pour les trois échelles : il ne dépend que de l’angle. C’est son cosinus.', taille: 5
    }),
    () => ({ // valeurs remarquables
      consigne: 'Les valeurs à connaître.', html: 'cos 60° = {0} &nbsp; sin 30° = {1} &nbsp; tan 45° = {2}',
      trous: [nb(0.5), nb(0.5), nb(1)], pourquoi: 'cos 60° = 0,5 ; sin 30° = 0,5 ; tan 45° = 1 (vérifie avec la calculatrice en mode degrés).', taille: 4
    }),
    () => { // propriétés
      return pick([
        { consigne: 'Complète la propriété.', html: 'Le cosinus et le sinus d’un angle aigu sont compris entre {0} et {1}.', trous: [nb(0), nb(1)], pourquoi: 'L’hypoténuse est le plus grand côté : le quotient est plus petit que 1.', taille: 3 },
        { consigne: 'Vrai ou faux ?', html: 'Un angle aigu peut avoir un cosinus égal à 1,2. {0}', trous: [vraiFaux(false)], etiquettes: ['vrai', 'faux'], pourquoi: 'Non : un cosinus est compris entre 0 et 1.', taille: 5 },
        { consigne: 'Vrai ou faux ?', html: 'La tangente d’un angle aigu peut être supérieure à 1. {0}', trous: [vraiFaux(true)], etiquettes: ['vrai', 'faux'], pourquoi: 'Oui : si le côté opposé est plus long que le côté adjacent (par exemple tan 60° ≈ 1,73).', taille: 5 },
        { consigne: 'Vrai ou faux ?', html: 'Si on agrandit le triangle, le cosinus de l’angle change. {0}', trous: [vraiFaux(false)], etiquettes: ['vrai', 'faux'], pourquoi: 'Non : il ne dépend que de l’angle (trois échelles, un même angle).', taille: 5 },
        { consigne: 'La calculatrice.', html: 'Pour la trigonométrie, la calculatrice doit être en mode {0}.', trous: [mot(['degrés', 'degres', 'degré', 'deg', 'd'], { radians: 'Au collège, les angles sont en degrés.', radian: 'Au collège, les angles sont en degrés.' })], etiquettes: ['degrés', 'radians'], pourquoi: 'Mode degrés (D ou DEG). Vérification : cos(60) = 0,5.', taille: 8 }
      ]);
    },
    () => { // quel rapport ?
      const S = situ(), f = pick(['cos', 'sin', 'tan']);
      const r = { cos: [S.A.adj, S.A.hyp], sin: [S.A.opp, S.A.hyp], tan: [S.A.opp, S.A.adj] }[f];
      return { consigne: 'Cosinus, sinus ou tangente ?', html: `${S.f()}${rap(r[0], r[1])} est le {0} de l’angle ${ang(S.A.nom)}.`,
        trous: [fonction(f, MSG_F[f])], etiquettes: ['cosinus', 'sinus', 'tangente'], pourquoi: `[${r[0]}] est ${r[0] === S.A.adj ? 'adjacent' : 'opposé'} et [${r[1]}] ${r[1] === S.A.hyp ? 'est l’hypoténuse' : 'est adjacent'} : c’est le ${NOMF[f]}.`, taille: 9 };
    }
  ];

  /* ================= Partie III : calculer une longueur ================= */
  const P3 = [
    () => { // numérateur : côté = hypoténuse × cos ou sin
      const f = pick(['cos', 'sin']), a = pick([30, 35, 40, 50, 55, 60, 37, 53, 20, 70]), h = pick([10, 100, 20]);
      const S = situ(), r = f === 'cos' ? 'adj' : 'opp', autre = f === 'cos' ? 'opp' : 'adj';
      const vv = val(f, a);
      return { consigne: 'Calcule la longueur cherchée.', html: `${S.f({ angleTxt: a + '°', cotes: { h: `${h} m`, [S.cle(r)]: '?' }, couleurs: { [S.cle(r)]: '#e63946' } })}${donnees(a)}<br>On utilise le {0}, donc ${v(f === 'cos' ? S.A.adj : S.A.opp)} = {1} m.`,
        trous: [fonction(f, MSG_F[f]), long(h * vv, h * vrai(f, a), { [h * val(autre === 'adj' ? 'cos' : 'sin', a)]: 'Tu as pris l’autre côté de l’angle droit.', [h * val('tan', a)]: 'La tangente n’utilise pas l’hypoténuse.', [arr(h / vv, 2)]: 'Le côté cherché est au numérateur : on multiplie.' })],
        pourquoi: `${f} ${a}° = ${f === 'cos' ? S.A.adj : S.A.opp} ÷ ${h}, donc ${f === 'cos' ? S.A.adj : S.A.opp} = ${h} × ${fmt(vv)} = ${fmt(h * vv)} m.`, taille: 9 };
    },
    () => { // tangente : opposé = adjacent × tan
      const a = pick([30, 35, 40, 45, 20, 27, 37, 50]), ad = pick([10, 100, 20]), S = situ();
      const vv = val('tan', a);
      return { consigne: 'Calcule la longueur cherchée.', html: `${S.f({ angleTxt: a + '°', cotes: { [S.A.cle.adj]: `${ad} m`, [S.A.cle.opp]: '?' }, couleurs: { [S.A.cle.opp]: '#e63946' } })}${donnees(a)}<br>On utilise la {0}, donc ${v(S.A.opp)} = {1} m.`,
        trous: [fonction('tan', MSG_F.tan), long(ad * vv, ad * vrai('tan', a), { [ad * val('sin', a)]: 'Le côté connu est adjacent, pas l’hypoténuse : c’est la tangente.', [ad * val('cos', a)]: 'Le côté connu est adjacent et le côté cherché opposé : c’est la tangente.' })],
        pourquoi: `tan ${a}° = ${S.A.opp} ÷ ${ad}, donc ${S.A.opp} = ${ad} × ${fmt(vv)} = ${fmt(ad * vv)} m.`, taille: 9 };
    },
    () => { // dénominateur : hypoténuse = côté ÷ cos
      const [ad, k, a] = pick([[6, 0.5, 60], [4, 0.5, 60], [3, 0.5, 60], [8, 0.8, 37], [6, 0.6, 53], [12, 0.6, 53], [4, 0.8, 37], [16, 0.8, 37], [9, 0.9, 26], [7, 0.7, 46]]);
      const S = situ();
      return { consigne: 'Le côté cherché est au dénominateur.', html: `${S.f({ angleTxt: a + '°', cotes: { [S.A.cle.adj]: `${ad} cm`, h: '?' }, couleurs: { h: '#e63946' } })}On donne cos ${a}° ${a === 60 ? '=' : '≈'} ${fmt(k)}.<br>cos ${a}° = ${frac(ad, v(S.A.hyp))}, donc ${v(S.A.hyp)} = {0} cm.`,
        trous: [long(ad / k, ad / vrai('cos', a), { [arr(ad * k, 3)]: 'Le côté cherché est au dénominateur : on divise par le cosinus.' })], pourquoi: `${S.A.hyp} = ${ad} ÷ ${fmt(k)} = ${fmt(arr(ad / k, 3))} cm. L’hypoténuse est bien le plus grand côté.`, taille: 6 };
    },
    () => { // questions flash : produit en croix
      return pick([
        () => { const h = pick([12, 20, 8, 40]), k = pick([0.25, 0.5, 0.75]); return { consigne: 'Calcul de tête.', html: `sin ${ang('B')} = ${frac('AC', h)} et sin ${ang('B')} = ${fmt(k)}, donc AC = {0}.`, trous: [nb(h * k, { [h / k]: 'AC est au numérateur : on multiplie.' })], pourquoi: `AC = ${h} × ${fmt(k)} = ${fmt(h * k)}.` }; },
        () => { const [a, k] = pick([[6, 0.4], [3, 0.5], [8, 0.8], [6, 0.6], [2, 0.4], [9, 0.3]]); return { consigne: 'Calcul de tête.', html: `cos ${ang('B')} = ${frac(a, 'BC')} et cos ${ang('B')} = ${fmt(k)}, donc BC = {0}.`, trous: [nb(a / k, { [arr(a * k, 3)]: 'BC est au dénominateur : on divise.' })], pourquoi: `BC = ${a} ÷ ${fmt(k)} = ${fmt(a / k)}.` }; },
        () => { const h = pick([10, 6, 20, 14, 100]); return { consigne: 'Calcul de tête.', html: `${v('ABC')} est rectangle en ${v('A')}, BC = ${h} et ${ang('ABC')} = 60°. Avec cos 60° = 0,5 : AB = {0}.`, trous: [nb(h / 2, { [h * 2]: 'AB = BC × cos 60°.' })], pourquoi: `AB = ${h} × 0,5 = ${fmt(h / 2)}.` }; }
      ])();
    },
    () => { // isoler la longueur (formule)
      const [cote, f, ang0] = pick([['RT', 'cos', 40], ['EF', 'sin', 25], ['KM', 'cos', 50]]), c = pick([5, 6, 8]);
      if (Math.random() < .5) return { consigne: 'Isole la longueur cherchée.', html: `${f} ${ang0}° = ${frac(c, v(cote))} &nbsp; donc &nbsp; ${v(cote)} = {0}`,
        trous: [formule([`${c} ÷ ${f} ${ang0}°`, `${c}/${f}${ang0}`, `${c}/${f}(${ang0})`], { [`${c} × ${f} ${ang0}°`]: `${cote} est au dénominateur : on divise.`, [`${f} ${ang0}° ÷ ${c}`]: 'Le quotient est à l’envers.' })],
        etiquettes: shuffle([`${c} × ${f} ${ang0}°`, `${c} ÷ ${f} ${ang0}°`, `${f} ${ang0}° ÷ ${c}`]), pourquoi: `Produit en croix : ${cote} × ${f} ${ang0}° = ${c}, donc ${cote} = ${c} ÷ ${f} ${ang0}°.`, taille: 12 };
      return { consigne: 'Isole la longueur cherchée.', html: `${f} ${ang0}° = ${frac(v(cote), c)} &nbsp; donc &nbsp; ${v(cote)} = {0}`,
        trous: [formule([`${c} × ${f} ${ang0}°`, `${f} ${ang0}° × ${c}`, `${c}${f}${ang0}`], { [`${c} ÷ ${f} ${ang0}°`]: `${cote} est au numérateur : on multiplie.`, [`${f} ${ang0}° ÷ ${c}`]: `${cote} est au numérateur : on multiplie par ${c}.` })],
        etiquettes: shuffle([`${c} × ${f} ${ang0}°`, `${c} ÷ ${f} ${ang0}°`, `${f} ${ang0}° ÷ ${c}`]), pourquoi: `${cote} = ${c} × ${f} ${ang0}°.`, taille: 12 };
    },
    () => { // le cerf-volant
      const [fil, a] = pick([[40, 30], [20, 30], [100, 35], [50, 30], [10, 37], [100, 25]]);
      const vv = val('sin', a);
      return { consigne: 'La hauteur du cerf-volant.', html: `Le fil d’un cerf-volant mesure ${fil} m et fait un angle de ${a}° avec le sol. ${donnees(a)}<br>Le cerf-volant vole à {0} m de haut.`,
        trous: [long(fil * vv, fil * vrai('sin', a), { [fil * val('cos', a)]: 'La hauteur est en face de l’angle au sol : c’est le sinus.', [fil * val('tan', a)]: 'Le fil est l’hypoténuse : pas de tangente.' })], pourquoi: `sin ${a}° = h ÷ ${fil}, donc h = ${fil} × ${fmt(vv)} = ${fmt(fil * vv)} m.`, taille: 6 };
    },
    () => { // l'échelle
      const [ech, a] = pick([[4, 60], [5, 60], [6, 60], [10, 70], [3, 60], [10, 66]]);
      const vv = val('cos', a);
      return { consigne: 'L’échelle contre le mur.', html: `Une échelle de ${ech} m fait un angle de ${a}° avec le sol. ${donnees(a)}<br>Son pied est à {0} m du mur.`,
        trous: [long(ech * vv, ech * vrai('cos', a), { [arr(ech * val('sin', a), 4)]: 'La distance au mur est à côté de l’angle au sol : c’est le cosinus.' })], pourquoi: `cos ${a}° = d ÷ ${ech}, donc d = ${ech} × ${fmt(vv)} = ${fmt(ech * vv)} m.`, taille: 6 };
    },
    () => { // tan 45°
      const ad = pick([7, 12, 25, 3.5, 40]), S = situ();
      return { consigne: 'Un angle de 45°.', html: `${S.f({ a: 4, b: 4, angleTxt: '45°', cotes: { [S.A.cle.adj]: `${fmt(ad)} cm`, [S.A.cle.opp]: '?' }, couleurs: { [S.A.cle.opp]: '#e63946' } })}Avec tan 45° = 1, ${v(S.A.opp)} = {0} cm.`,
        trous: [nb(ad)], pourquoi: `${S.A.opp} = ${fmt(ad)} × tan 45° = ${fmt(ad)} × 1 = ${fmt(ad)} cm : le triangle est isocèle.`, taille: 5 };
    }
  ];

  /* ================= Partie IV : calculer un angle ================= */
  const P4 = [
    () => { // valeurs remarquables
      const [f, n, d, a] = pick([['sin', 2, 4, 30], ['sin', 3, 6, 30], ['sin', 5, 10, 30], ['cos', 3, 6, 60], ['cos', 4, 8, 60], ['cos', 7, 14, 60], ['tan', 5, 5, 45], ['tan', 9, 9, 45]]);
      return { consigne: 'Trouve l’angle.', html: `${f} α = ${frac(n, d)} = {0}, donc α = {1}°.`,
        trous: [nb(n / d), nb(a, { 60: 'Le sinus de 60° n’est pas 0,5 : c’est cos 60° = 0,5.', 30: 'cos 30° ≠ 0,5 : c’est sin 30° = 0,5.' })], pourquoi: `${f} ${a}° = ${fmt(n / d)}, donc α = ${a}° (touche ${f}⁻¹).`, taille: 4 };
    },
    () => { // le toboggan
      const [h, L] = pick([[2, 4], [1.5, 3], [3, 6], [2.5, 5]]);
      return { consigne: 'Le toboggan.', html: `Un toboggan descend de ${fmt(h)} m de haut sur une glisse de ${L} m. sin α = ${frac(fmt(h), L)} = {0}, donc α = {1}°. Inférieur à 40° : le toboggan est-il sûr ? {2}`,
        trous: [nb(0.5), nb(30), vraiFaux(true)], etiquettes: ['oui', 'non'], pourquoi: `sin α = 0,5 donc α = 30° < 40° : le toboggan est sûr.`, taille: 4 };
    },
    () => { // choisir la fonction pour l'angle
      const S = situ(), f = pick(['cos', 'sin', 'tan']), [r1, r2] = C.ROLES[f];
      const cotes = { [S.cle(r1)]: String(rand(3, 9)), [S.cle(r2)]: String(rand(10, 15)) };
      return { consigne: 'Quelle formule pour trouver l’angle ?', html: `${S.f({ angleTxt: '?', cotes })}On connaît ces deux longueurs : on calcule le {0} de l’angle ${ang(S.A.nom)}.`,
        trous: [fonction(f, MSG_F[f])], etiquettes: ['cosinus', 'sinus', 'tangente'], pourquoi: `Les côtés connus sont ${C.ROLES[f].map(r => ({ adj: 'l’adjacent', opp: 'l’opposé', hyp: 'l’hypoténuse' })[r]).join(' et ')} : c’est le ${NOMF[f]}.`, taille: 9 };
    },
    () => { // la touche
      const f = pick(['cos', 'sin', 'tan']);
      return { consigne: 'La calculatrice.', html: `Pour trouver l’angle dont le ${NOMF[f]} vaut 0,4, on utilise la touche {0}.`,
        trous: [touche(f)],
        etiquettes: [`${f}⁻¹`, f, 'x²', '√'], pourquoi: `La touche ${f}⁻¹ (Arc${f}) donne l’angle : ${f}⁻¹(0,4) ≈ ${fmt(Math.round(arc(f, .4)))}°.`, taille: 6 };
    },
    () => { // pente de la route, avec un tableau de valeurs (tangente)
      const [opp, adj] = pick([[10, 100], [60, 100], [5, 10], [20, 100], [3, 4], [1, 2], [40, 100], [30, 100]]);
      const r = opp / adj, a = Math.round(arc('tan', r));
      const autres = shuffle([6, 11, 22, 27, 31, 37, 17, 45, 63].filter(x => x !== a)).slice(0, 3);
      const table = shuffle([a, ...autres]).map(x => `tan ${x}° ≈ ${fmt(val('tan', x))}`).join(' ; ');
      return { consigne: 'La pente de la route.', html: `Une route monte de ${opp} m pour ${adj} m à l’horizontale.<br>tan α = ${frac(opp, adj)} = {0}. On donne : ${table}. Donc α ≈ {1}°.`,
        trous: [nb(r), nb(a, {}, { tol: 0.6, alt: [arc('tan', r)] })], pourquoi: `tan α = ${fmt(r)}, donc α ≈ ${a}° (tan⁻¹(${fmt(r)}) ≈ ${fmt(arr(arc('tan', r), 1))}°).`, taille: 5 };
    },
    () => { // sinus ou cosinus avec tableau piège
      const f = pick(['sin', 'cos']), [n, d] = pick([[6, 10], [3, 5], [8, 10], [4, 5], [2, 5], [4, 10], [9, 10], [3, 10]]);
      const r = n / d, a = Math.round(arc(f, r)), g = f === 'sin' ? 'cos' : 'sin';
      const piege = Math.round(arc(g, r));
      const table = shuffle([`${f} ${a}° ≈ ${fmt(r)}`, `${g} ${piege}° ≈ ${fmt(r)}`, `${f} ${piege}° ≈ ${fmt(val(f, piege))}`]).join(' ; ');
      const S = situ(), roles = f === 'sin' ? ['opp', 'hyp'] : ['adj', 'hyp'];
      return { consigne: 'Attention au tableau !', html: `${S.f({ angleTxt: 'α', cotes: { [S.cle(roles[0])]: String(n), h: String(d) } })}On donne : ${table}.<br>${f} α = {0}, donc α ≈ {1}°.`,
        trous: [nb(r, { [d / n]: 'Le quotient est à l’envers : l’hypoténuse est au dénominateur.' }), nb(a, { [piege]: `${piege}°, c’est l’angle dont le ${NOMF[g]} vaut ${fmt(r)}. Ici on calcule un ${NOMF[f]}.` }, { tol: 0.6, alt: [arc(f, r)] })],
        pourquoi: `${f} α = ${n} ÷ ${d} = ${fmt(r)}, donc α ≈ ${a}°.`, taille: 5 };
    },
    () => { // la rampe d'accès
      const [h, L, ok] = pick([[0.5, 6, true], [0.5, 10, true], [1, 10, false], [0.4, 8, true], [1, 8, false]]);
      const a = arc('tan', h / L);
      return { consigne: 'La rampe d’accès.', html: `Une rampe monte de ${fmt(h)} m sur ${L} m à l’horizontale. On calcule tan α = ${frac(fmt(h), L)}, puis α ≈ ${fmt(arr(a, 1))}° avec la touche {0}. La pente doit être inférieure à 5° : la rampe est-elle conforme ? {1}`,
        trous: [touche('tan'), vraiFaux(ok)], etiquettes: ['tan⁻¹', 'cos⁻¹', 'oui', 'non'], pourquoi: `α ≈ ${fmt(arr(a, 1))}° ${ok ? '<' : '>'} 5° : la rampe ${ok ? 'est' : 'n’est pas'} conforme.`, taille: 6 };
    },
    () => { // trois échelles : quel angle ?
      const [n, d, a] = pick([[1, 2, 60], [2, 4, 60], [3, 6, 60], [5, 10, 60]]);
      return { consigne: 'L’échelle et le sol.', html: `Une échelle de ${d} m a son pied à ${n} m du mur. cos α = {0}, donc l’échelle fait un angle de {1}° avec le sol.`,
        trous: [nb(n / d, { [d / n]: 'Hypoténuse au dénominateur.' }), nb(a, { 30: 'sin 30° = 0,5, mais ici c’est le cosinus : cos 60° = 0,5.' })], pourquoi: `cos α = ${n} ÷ ${d} = 0,5, donc α = 60°.`, taille: 4 };
    }
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8), p4: () => serie(P4, 8) };
  C.aideSaisie = 'Tape un côté ([AB] ou AB), un nombre (0,8 ou 4/5, avec ou sans unité), un angle (30 ou 30°) ou un mot (cosinus, adjacent…).';
})(window.MJ);
