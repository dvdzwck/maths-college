/* Carnet de cours du chapitre 11 de 4e « Translations et parallélogrammes ». Un onglet par grande partie, sur le plan de la leçon de David
   (« [cours]Translations et parallelogrammes.pdf ») : I. Translation, II. Translation et parallélogramme, III. Propriétés de la translation, IV. Frises et pavages. */
(function (MJ) {
  const { T, fig } = MJ.Ciel, { ang } = MJ.Angl, X = MJ.Glace, { glace, BLEU, ROUGE, VERT } = X;
  const C = MJ.CONTENT['4e/ch11'];
  const cote = (svg, txt) => `<div class="c-fig kt-cote"><div class="kt-c-fig">${svg}</div><div>${T(txt)}</div></div>`;

  /* Deux triangles et la translation : 5 carreaux vers la droite, 2 vers le bas */
  const P = [[1, 3], [4, 3], [2, 5]], v = [5, -2], I = X.deplace(P, v);
  const quadrillage = glace(10, 6, { K: 30 }).poly(P, { c: BLEU, noms: 'EFG' }).poly(I, { c: ROUGE, noms: ['E′', 'F′', 'G′'] }).fleche([4.5, 5.6], [9.5, 3.6], { c: VERT }).texte([4.1, 5.6], 'M', VERT, 'cf-nom').texte([9.7, 4.2], 'N', VERT, 'cf-nom').svg({ aria: 'Le triangle EFG et son image E′F′G′ : 5 carreaux vers la droite et 2 vers le bas' });
  /* Le parallélogramme AA′B′B */
  const A = { A: [70, 60], 'A′': [250, 30], 'B′': [290, 150], B: [110, 180] }, fleches = X.fl(A.A, A['A′'], ROUGE) + X.fl(A.B, A['B′'], ROUGE);
  const para = (o = {}) => fig(Object.assign({ w: 340, h: 215, fs: 22, pts: A, traits: [{ t: 's', p: ['A', 'B'], c: BLEU }, { t: 's', p: ['A′', 'B′'], c: BLEU }], plus: fleches, evite: [[A.A, A['A′']], [A.B, A['B′']]], aria: 'Le parallélogramme AA′B′B' }, o));
  const arcs = `<path d="M${270} 118 Q296 146 294 186 M262 172 Q292 158 316 134" fill="none" stroke="${VERT}" stroke-width="3" stroke-dasharray="6 5"/>`;
  const hexa = (() => { let K; do { K = X.config('hexa', { w: 340, h: 250, m: 38 }); } while (!K.P.A); const q = K.Q.find(z => z.u === 'A' && z.v === 'B' && z.x === 'F'); return X.figConfig(K, { q, reponse: true, fs: 21 }); })();
  const F = X.FRISES[3], plq = { g: X.BORDS[2], d: X.BORDS[2] };

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Translation', court: 'Translation',
      blocs: [
        { t: 'ex', titre: 'Le télésiège', html: T('<p>Un siège glisse le long d’un câble rectiligne. Le point $A$ du siège arrive en $A′$. Tous les autres points suivent le <strong>même mouvement</strong> : une flèche de $A$ vers $A′$ suffit pour décrire le déplacement.</p>') },
        { t: 'def', titre: 'Translation', html: T('<p>La <strong>translation qui transforme $A$ en $A′$</strong> fait glisser tous les points :</p><ul><li>dans la <strong>même direction</strong> : celle de la droite $(AA′)$ ;</li><li>dans le <strong>même sens</strong> : de $A$ vers $A′$ ;</li><li>de la <strong>même longueur</strong> : $AA′$.</li></ul><p>La figure obtenue s’appelle l’<strong>image</strong> de la figure de départ.</p>') },
        { t: 'meth', titre: 'Construire une image sur un quadrillage', html: cote(quadrillage, '<p>Pour aller de $M$ à $N$ : <strong>5 carreaux vers la droite et 2 vers le bas</strong>.</p><p>On applique ce même déplacement à <strong>chaque sommet</strong>, puis on relie les images : $E$ → $E′$, $F$ → $F′$, $G$ → $G′$.</p>') },
        { t: 'att', titre: 'Glisser, sans tourner', html: '<p>Une figure <strong>tournée</strong>, <strong>retournée</strong> (comme dans un miroir) ou de taille différente n’est pas l’image de la figure de départ par une translation.</p>' },
        { t: 'ret', titre: 'Plusieurs translations de suite', html: '<p>7 vers la droite, puis 4 vers la gauche : cela fait <strong>3 vers la droite</strong>. Une seule translation remplace les deux.</p><p>Pour revenir au départ : même direction, même longueur, mais <strong>sens contraire</strong>.</p>' }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Translation et parallélogramme', court: 'Parallélogramme',
      blocs: [
        { t: 'ex', titre: 'Construire sans quadrillage', html: T('<p>Quand $A$ glisse en $A′$ et $B$ en $B′$, les segments $[AA′]$ et $[BB′]$ sont <strong>parallèles et de même longueur</strong>, parcourus dans le même sens.</p>') },
        { t: 'prop', titre: 'Image d’un point et parallélogramme', html: cote(para(), '<p>$B$ est un point qui n’est pas sur la droite $(AA′)$.</p><p>$B′$ est l’image de $B$ par la translation qui transforme $A$ en $A′$ <strong>si et seulement si $AA′B′B$ est un parallélogramme</strong>.</p>') },
        { t: 'meth', titre: 'Construire B′ au compas', html: cote(para({ traits: [{ t: 's', p: ['A', 'B'], c: BLEU }], plus: X.fl(A.A, A['A′'], ROUGE) + arcs, evite: [[A.A, A['A′']], [[255, 170], [300, 130]]] }), '<ol class="kt-etapes"><li>Tracer un arc de cercle de centre $B$ et de rayon $AA′$.</li><li>Tracer un arc de cercle de centre $A′$ et de rayon $AB$.</li><li>$B′$ est le point d’intersection pour lequel $AA′B′B$ est un parallélogramme (non croisé).</li></ol>') },
        { t: 'att', titre: 'L’ordre des lettres', html: T('<p>On écrit $AA′B′B$, et non $AA′BB′$ : on fait le <strong>tour</strong> du quadrilatère.</p>') },
        { t: 'ex', titre: 'Dans un hexagone régulier', html: cote(hexa, '<p>La translation qui transforme $A$ en $B$ transforme $F$ en $O$, car $ABOF$ est un parallélogramme.</p><p>Elle transforme aussi $O$ en $C$ et $E$ en $D$.</p>') }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Propriétés de la translation', court: 'Propriétés',
      blocs: [
        { t: 'ex', titre: 'Le tampon encreur', html: '<p>On tamponne, on fait glisser le tampon sans le tourner, et on tamponne à nouveau : les deux dessins ont la même forme, la même taille et la même orientation.</p>' },
        { t: 'prop', titre: 'Conservation', html: '<p>La translation conserve les <strong>longueurs</strong>, les <strong>angles</strong>, les <strong>aires</strong>, l’<strong>alignement</strong> et le <strong>parallélisme</strong>.</p><p>Une figure et son image sont <strong>superposables</strong>.</p>' },
        { t: 'prop', titre: 'Image d’une droite', html: '<p>L’image d’une droite est une droite qui lui est <strong>parallèle</strong>.</p>' },
        { t: 'ex', titre: 'Utiliser les propriétés', html: `<div class="c-fig pat-c-large">${X.jumeaux([5, 4, 3], { mc: { 1: '4 cm', 2: '3 cm' } }, {}, { droits: [['A', 'B', 'C'], ['A′', 'B′', 'C′']] })}</div>${T(`<p>$ABC$ est rectangle en $A$, avec $AB$ = 3 cm et $AC$ = 4 cm. Son image est $A′B′C′$.</p><ul><li>$A′B′$ = $AB$ = 3 cm et $A′C′$ = $AC$ = 4 cm : la translation conserve les longueurs.</li><li>${ang('B′A′C′')} = ${ang('BAC')} = 90° : elle conserve les angles.</li><li>Les aires sont égales : 3 × 4 ÷ 2 = 6 cm².</li><li>$(B′C′)$ est parallèle à $(BC)$.</li></ul>`)}` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Frises et pavages', court: 'Frises, pavages',
      blocs: [
        { t: 'def', titre: 'Frise', html: `<p>Une <strong>frise</strong> est une bande dans laquelle un motif se répète régulièrement par une <strong>translation</strong>.</p><div class="c-fig pat-c-large">${X.frise(F, 16, { cadre: F.p, fleche: true, K: 26 })}</div><p>Ici, le motif encadré se répète tous les ${F.p} carreaux.</p>` },
        { t: 'def', titre: 'Pavage', html: cote(X.pavage(plq, 4, 3, { k: 11, w: 2 }), '<p>Un <strong>pavage</strong> recouvre le plan, <strong>sans trou ni superposition</strong>, en répétant un motif par des translations dans <strong>deux directions</strong>.</p>') },
        { t: 'ex', titre: 'Compter les motifs', html: '<p>Un motif mesure 3 cm de large et la frise 1,20 m, soit 120 cm : 120 ÷ 3 = <strong>40 motifs</strong>.</p><p>Du premier au dernier motif, il y a <strong>39 décalages</strong> : la translation mesure 39 × 3 = 117 cm.</p>' },
        { t: 'ex', titre: 'À la manière d’Escher', html: cote(X.pavage(plq, 1, 1, { k: 24 }), '<p>On part d’un carré de 4 cm de côté. Ce qu’on découpe sur le bord gauche, on le recolle <strong>par translation</strong> sur le bord droit.</p><p>L’aire ne change pas : 4 × 4 = <strong>16 cm²</strong>. Et les pièces s’emboîtent : on peut paver.</p>') }
      ]
    }
  ];
})(window.MJ);
