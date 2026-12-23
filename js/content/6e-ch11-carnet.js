/* Carnet de cours du chapitre 11 de 6e « La médiatrice d'un segment ». Un onglet par grande partie, sur le plan de la leçon de David
   (« [cours]La mediatrice d'un segment.tex ») : I. Définition, II. Équidistance, III. Construire, IV. Médiatrices d'un triangle. */
(function (MJ) {
  const { fig, croisee, equi, cercle3 } = MJ.Med, { T, sur, milieu, vers, dist } = MJ.Ciel;
  const C = MJ.CONTENT['6e/ch11'];
  const F = o => `<div class="ob-c-fig">${fig(Object.assign({ w: 280, h: 170 }, o))}</div>`;
  const avec = (o, txt) => `<div class="c-fig ob-cote">${F(o)}<div>${T(txt)}</div></div>`;
  const cas = (type, txt) => `<figure class="pom-cas">${fig(Object.assign(croisee(type, { w: 180, h: 130, L: 104, ang: 0 }), { fs: 19 }))}<figcaption>${txt}</figcaption></figure>`;

  /* Les arcs de compas de la méthode : A et B à 150 px, rayon 100 */
  const arc = (c, r, a0, a1) => { const p = a => `${(c[0] + r * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(c[1] - r * Math.sin(a * Math.PI / 180)).toFixed(1)}`; return `<path d="M${p(a0)} A${r} ${r} 0 0 0 ${p(a1)}" fill="none" stroke="#5c677d" stroke-width="2.6"/>`; };
  const A = [65, 110], B = [215, 110], R = 100, hE = Math.sqrt(R * R - 75 * 75);
  const compas = { h: 220, pts: { A, B, E: [140, 110 - hE], F: [140, 110 + hE] }, traits: [{ t: 's', p: ['A', 'B'] }, { t: 'd', p: ['E', 'F'], c: 'rouge' }], dessous: arc(A, R, 26, 58) + arc(A, R, -58, -26) + arc(B, R, 122, 154) + arc(B, R, 206, 238) };

  /* Le triangle, ses trois médiatrices et son cercle circonscrit */
  const TA = [60, 176], TB = [232, 176], TC = [112, 48], O = cercle3(TA, TB, TC);
  const med = (p, q) => { const m = milieu(p, q), u = vers(p, q); return { t: 's', p: [sur(m, [-u[1], u[0]], 125), sur(m, [-u[1], u[0]], -125)], c: 'rouge', w: 2.4 }; };
  const tri = { h: 240, pts: { A: TA, B: TB, C: TC, O }, traits: [{ t: 's', p: ['A', 'B'] }, { t: 's', p: ['B', 'C'] }, { t: 's', p: ['A', 'C'] }, med(TA, TB), med(TB, TC), med(TA, TC)], dessous: `<circle cx="${O[0].toFixed(1)}" cy="${O[1].toFixed(1)}" r="${dist(O, TA).toFixed(1)}" fill="none" stroke="#1c7ed6" stroke-width="3"/>` };

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Définition de la médiatrice', court: 'Définition',
      blocs: [
        { t: 'ex', titre: 'Le pliage', html: T(`<p>On trace un segment $[AB]$ sur du papier calque, puis on plie pour amener $A$ exactement sur $B$. On déplie : le pli est une droite qui coupe $[AB]$ en son <strong>milieu</strong> et qui lui est <strong>perpendiculaire</strong>.</p>`) },
        { t: 'def', titre: 'La médiatrice', html: avec(croisee('med', { w: 280, h: 170, L: 150, ang: -11, i: 'I', nom: 'd' }),
          `<p>La <strong>médiatrice</strong> d’un segment est la droite <strong>perpendiculaire</strong> à ce segment et qui passe par son <strong>milieu</strong>.</p>
           <p>Ici, $(d)$ est la médiatrice de $[AB]$. On <strong>code</strong> l’angle droit et les longueurs égales : $IA$ = $IB$.</p>`) },
        { t: 'att', titre: 'Il faut les deux conditions', html: `<div class="pom-trois">${cas('med', '✔ médiatrice')}${cas('perp', '✘ angle droit, mais pas au milieu')}${cas('mil', '✘ par le milieu, mais pas d’angle droit')}</div>` },
        { t: 'ret', titre: 'À retenir', html: '<p>La médiatrice est une <strong>droite</strong>, et un segment n’a qu’<strong>une seule</strong> médiatrice.</p>' }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'La propriété d’équidistance', court: 'Équidistance',
      blocs: [
        { t: 'prop', titre: 'Les points de la médiatrice', html: avec(Object.assign(equi({ M: 100 }, { w: 280, h: 180, L: 170, y: 140 }), { marques: [['A', [140, 140], 1], [[140, 140], 'B', 1], ['A', 'M'], ['M', 'B']] }),
          `<p>Si un point est sur la <strong>médiatrice</strong> d’un segment, alors il est <strong>à égale distance</strong> des extrémités de ce segment.</p>
           <p>$M ∈ (d)$, donc $MA$ = $MB$. On dit que $M$ est <strong>équidistant</strong> de $A$ et de $B$.</p>`) },
        { t: 'ex', titre: 'Les deux casernes', html: T('<p>Un incendie se déclare sur la médiatrice de $[AB]$, où $A$ et $B$ sont deux casernes. Il est à 6 km de $A$ : il est donc aussi à 6 km de $B$.</p>') },
        { t: 'prop', titre: 'La propriété réciproque', html: T(`<p>Si un point est <strong>à égale distance</strong> des extrémités d’un segment, alors il est sur la <strong>médiatrice</strong> de ce segment.</p>
           <p>La médiatrice de $[AB]$ est formée de <strong>tous</strong> les points équidistants de $A$ et de $B$.</p>`) },
        { t: 'ex', titre: 'Utiliser la réciproque', html: T('<p>$TA$ = $TB$ = 5 cm : $T$ est à égale distance de $A$ et de $B$, donc $T$ est sur la médiatrice de $[AB]$.</p><p>$LA$ = 5 cm et $LB$ = 4,8 cm : $L$ n’est pas sur la médiatrice.</p>') }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Construire la médiatrice d’un segment', court: 'Construire',
      blocs: [
        { t: 'meth', titre: 'À la règle et à l’équerre', html: avec(Object.assign(croisee('med', { w: 280, h: 160, L: 168, ang: 0, i: 'I' }), { mes: [[[56, 80], [140, 80], '3,5 cm', -1]] }),
          `<p>1. Je mesure le segment et je place son <strong>milieu</strong> $I$.<br>2. Avec l’<strong>équerre</strong>, je trace la perpendiculaire au segment qui passe par $I$.<br>3. Je <strong>code</strong> la figure.</p><p>Exemple : $AB$ = 7 cm, donc $I$ est à 3,5 cm de $A$.</p>`) },
        { t: 'meth', titre: 'À la règle et au compas', html: avec(compas,
          `<p>1. J’ouvre le compas d’un écart <strong>plus grand que la moitié</strong> de $AB$.<br>2. Je trace deux arcs de centre $A$, de part et d’autre de $[AB]$.<br>3. <strong>Sans changer l’écartement</strong>, je trace deux arcs de centre $B$ : ils coupent les premiers en $E$ et $F$.<br>4. Je trace la droite $(EF)$ : c’est la médiatrice de $[AB]$.</p>`) },
        { t: 'ret', titre: 'Pourquoi ça marche ?', html: T('<p>$EA$ = $EB$ et $FA$ = $FB$, car le compas garde le même écart. $E$ et $F$ sont donc sur la médiatrice : <strong>deux points suffisent</strong> pour tracer une droite.</p>') }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Les médiatrices d’un triangle', court: 'Triangle',
      blocs: [
        { t: 'ex', titre: 'Le puits', html: T('<p>Trois maisons $A$, $B$ et $C$ veulent un puits à la même distance de chacune. Il doit être sur la médiatrice de $[AB]$ et sur celle de $[BC]$ : il est à leur <strong>point d’intersection</strong>.</p>') },
        { t: 'prop', titre: 'Le cercle circonscrit', html: avec(tri,
          `<p>Les trois médiatrices d’un triangle sont <strong>concourantes</strong> : elles se coupent en un même point $O$.</p>
           <p>Ce point est à égale distance des trois sommets : $OA$ = $OB$ = $OC$.</p>
           <p>Le cercle de centre $O$ qui passe par $A$, $B$ et $C$ est le <strong>cercle circonscrit</strong> au triangle.</p>`) },
        { t: 'meth', titre: 'Tracer le cercle circonscrit', html: T('<p>1. Je construis <strong>deux</strong> médiatrices (la troisième passe toujours par leur point d’intersection).<br>2. Je note $O$ leur point d’intersection.<br>3. Je trace le cercle de centre $O$ qui passe par un sommet.</p>') }
      ]
    }
  ];
})(window.MJ);
