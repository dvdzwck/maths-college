/* Carnet de cours du chapitre 2 de 6e « Points et droites ». Un onglet par grande partie, sur le plan de la leçon de David
   (« [cours]Points et droites.tex ») : I. Points et droites, II. Points alignés, III. Segments et demi-droites, IV. Droites sécantes. */
(function (MJ) {
  const { fig, T, N } = MJ.Ciel;
  const C = MJ.CONTENT['6e/ch02'];
  const F = o => `<div class="ob-c-fig">${fig(Object.assign({ w: 280, h: 160 }, o))}</div>`;
  const avec = (o, txt) => `<div class="c-fig ob-cote">${F(o)}<div>${T(txt)}</div></div>`;
  const ligneTab = (t, nom, fin) => `<tr><td>${N(t === 'd' ? '(AB)' : t === 's' ? '[AB]' : '[AB)')}</td><td>${nom}</td><td>${fig({ w: 170, h: 52, fs: 17, fond: false, pts: { A: [40, 34], B: [122, 34] }, traits: [{ t, p: ['A', 'B'] }], classe: 'ob-tab-fig' })}</td><td>${T(fin)}</td></tr>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Points et droites', court: 'Points et droites',
      blocs: [
        { t: 'def', titre: 'Le point et la droite', html: avec({ pts: { A: [75, 108], B: [190, 62] }, traits: [{ t: 'd', p: ['A', 'B'], nom: 'd' }] },
          `<p>Un <strong>point</strong> indique un emplacement précis. On le marque par une croix et on le nomme par une <strong>lettre majuscule</strong>.</p>
           <p>Une <strong>droite</strong> est une ligne droite <strong>illimitée</strong> des deux côtés : on n’en dessine qu’une partie.</p>
           <p>Ici, la droite se note $(AB)$, $(BA)$ ou $(d)$.</p>`) },
        { t: 'prop', titre: 'Une seule droite par deux points', html:
          `<p>Par <strong>deux points distincts</strong>, il passe <strong>une seule droite</strong>. Par un seul point, on peut en tracer autant que l’on veut.</p>` },
        { t: 'def', titre: 'Appartenir ou ne pas appartenir', html: avec({ pts: { M: [120, 92], N: [185, 38] }, traits: [{ t: 'd', p: [[20, 74], [260, 118]], nom: 'd' }] },
          `<p>$M ∈ (d)$ se lit « le point $M$ <strong>appartient</strong> à la droite $(d)$ ».</p>
           <p>$N ∉ (d)$ se lit « le point $N$ <strong>n’appartient pas</strong> à la droite $(d)$ ».</p>`) },
        { t: 'att', titre: 'Le point s’écrit en premier', html: T(`<p>Le symbole ∈ se place toujours entre un <strong>point</strong> et une <strong>ligne</strong>. On écrit $A ∈ (d)$, jamais $(d) ∈ A$.</p>`) },
        { t: 'ex', titre: 'Lire une figure', html: avec({ w: 300, h: 170, pts: { E: [50, 128], F: [140, 110], G: [230, 92], H: [110, 38] }, traits: [{ t: 'd', p: ['E', 'G'] }, { t: 'd', p: ['H', 'G'], nom: 'd', c: 'rouge' }] },
          `<p>$E ∈ (FG)$ &nbsp; $F ∈ (EG)$<br>$H ∉ (FG)$ &nbsp; $H ∈ (d)$<br>$G ∈ (FG)$ et $G ∈ (d)$</p>`) }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Points alignés', court: 'Points alignés',
      blocs: [
        { t: 'def', titre: 'Des points alignés', html: avec({ pts: { A: [45, 120], B: [130, 87], C: [230, 48] }, traits: [{ t: 'd', p: ['A', 'C'] }] },
          `<p>Des points sont <strong>alignés</strong> lorsqu’ils appartiennent à une <strong>même droite</strong>.</p><p>Ici, $A$, $B$ et $C$ sont alignés.</p>`) },
        { t: 'ex', titre: 'Des points qui ne sont pas alignés', html: avec({ pts: { A: [45, 120], B: [130, 48], C: [230, 98] }, traits: [{ t: 'd', p: ['A', 'B'], c: '#9aa3c7', dash: true }] },
          `<p>La droite $(AB)$ ne passe pas par $C$ : $C ∉ (AB)$.</p><p>$A$, $B$ et $C$ <strong>ne sont pas alignés</strong>.</p>`) },
        { t: 'meth', titre: 'Vérifier que trois points sont alignés', html: T(
          `<p>1. On trace à la <strong>règle</strong> la droite passant par deux des points, par exemple $(AB)$.<br>
           2. On regarde si le troisième point $C$ est sur cette droite.<br>
           3. Si $C ∈ (AB)$, alors $A$, $B$ et $C$ sont alignés.</p>`) },
        { t: 'att', titre: 'À partir de trois points', html: `<p>Deux points sont <strong>toujours</strong> alignés, car il passe toujours une droite par deux points. La question se pose à partir de trois points.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Segments et demi-droites', court: 'Segments et demi-droites',
      blocs: [
        { t: 'def', titre: 'Le segment', html: avec({ pts: { A: [50, 112], B: [230, 88] }, traits: [{ t: 's', p: ['A', 'B'] }], cotes: [['A', 'B', '4 cm', 1, 36]] },
          `<p>Le <strong>segment</strong> $[AB]$ est la partie de la droite $(AB)$ comprise entre $A$ et $B$. Les points $A$ et $B$ sont ses <strong>extrémités</strong>.</p>
           <p>Sa <strong>longueur</strong> se note $AB$, sans crochets : $AB$ = 4 cm.</p>`) },
        { t: 'def', titre: 'Le milieu d’un segment', html: avec({ h: 130, pts: { A: [40, 65], I: [140, 65], B: [240, 65] }, traits: [{ t: 's', p: ['A', 'B'] }], marques: [['A', 'I'], ['I', 'B']] },
          `<p>Le <strong>milieu</strong> d’un segment est le point de ce segment situé <strong>à égale distance</strong> de ses deux extrémités.</p>
           <p>$I$ est le milieu de $[AB]$ : $I ∈ [AB]$ et $IA$ = $IB$. On <strong>code</strong> les longueurs égales par le même symbole.</p>`) },
        { t: 'ex', titre: 'Calculer avec le milieu', html: T(`<p>$[EF]$ mesure 7 cm et $M$ est son milieu : $EM$ = $MF$ = 7 ÷ 2 = 3,5 cm.</p>`) },
        { t: 'def', titre: 'La demi-droite', html: avec({ pts: { A: [45, 118], B: [150, 80] }, traits: [{ t: 'dd', p: ['A', 'B'] }] },
          `<p>La <strong>demi-droite</strong> $[AB)$ commence au point $A$, passe par $B$ et continue sans fin. $A$ est son <strong>origine</strong>.</p>`) },
        { t: 'att', titre: 'L’ordre des lettres compte', html: T(`<p>$[AB)$ et $[BA)$ ne sont pas la même demi-droite : elles n’ont pas la même origine.</p>`) },
        { t: 'ret', titre: 'Crochet ou parenthèse ?', html:
          `<div class="ob-tab"><table><tr><th>Notation</th><th>Nom</th><th>Figure</th><th>S’arrête ?</th></tr>
           ${ligneTab('d', 'droite', 'ni en $A$, ni en $B$')}${ligneTab('s', 'segment', 'en $A$ et en $B$')}${ligneTab('dd', 'demi-droite', 'seulement en $A$')}</table></div>
           <p>Le <strong>crochet</strong> dit « on s’arrête à ce point » ; la <strong>parenthèse</strong> dit « on continue ».</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Droites sécantes et point d’intersection', court: 'Droites sécantes',
      blocs: [
        { t: 'def', titre: 'Droites sécantes', html: avec({ pts: { I: [140, 80] }, traits: [{ t: 'd', p: [[140, 80], [260, 38]], nom: 'd1' }, { t: 'd', p: [[140, 80], [200, 140]], nom: 'd2', c: 'rouge' }] },
          `<p>Deux droites qui ont <strong>un seul point commun</strong> sont <strong>sécantes</strong>. Ce point est leur <strong>point d’intersection</strong>.</p>
           <p>$(d1)$ et $(d2)$ sont sécantes en $I$ : $I ∈ (d1)$ et $I ∈ (d2)$.</p>`) },
        { t: 'meth', titre: 'Prolonger les tracés', html: avec({ w: 300, h: 170, pts: { A: [30, 140], B: [120, 118], C: [60, 28], D: [125, 60], J: [218, 94] }, traits: [{ t: 's', p: ['A', 'B'] }, { t: 's', p: ['C', 'D'], c: 'rouge' }, { t: 'dd', p: [[120, 118], [218, 94]], dash: true }, { t: 'dd', p: [[125, 60], [218, 94]], c: 'rouge', dash: true }] },
          `<p>Les segments $[AB]$ et $[CD]$ ne se touchent pas. Pourtant, les droites $(AB)$ et $(CD)$ sont sécantes : en <strong>prolongeant</strong> les tracés, on trouve leur point d’intersection $J$.</p>`) },
        { t: 'ret', titre: 'L’essentiel', html: T(
          `<p>$(AB)$ : droite &nbsp;·&nbsp; $[AB]$ : segment &nbsp;·&nbsp; $[AB)$ : demi-droite d’origine $A$ &nbsp;·&nbsp; $AB$ : longueur.<br>
           Deux droites sécantes ont un seul point commun : leur point d’intersection.</p>`) }
      ]
    }
  ];
})(window.MJ);
