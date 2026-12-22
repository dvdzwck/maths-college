/* Carnet de cours du chapitre 9 de 5e « Utiliser les angles ».
   Source : la leçon de David « [cours]Utiliser les angles.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan, ses situations et ses exemples : I. Angles particuliers, II. Angles formés par deux droites et une sécante.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['5e/ch09'];
  const { v, ang, D1, D2, DELTA, PARA, ROUGE, BLEU, VERT, dessin, figComp, figSup, figOpp, secante } = MJ.Angl;
  const cote = (fig, html) => `<div class="cf-cote">${fig}<div>${html}</div></div>`;
  const P = [0, 0];

  const adj = dessin();
  adj.secteur(P, 0, 45, { r: 32 }).secteur(P, 45, 100, { r: 42, c: BLEU })
    .rayon(P, 0, 125, { nom: 'x' }).rayon(P, 45, 125, { nom: 'y', c: ROUGE }).rayon(P, 100, 115, { nom: 'z' }).point(P, 'O', 225);

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Angles particuliers', court: 'Angles particuliers',
      blocs: [
        { t: 'ex', titre: 'Les parts de gâteau', html:
          '<p>Deux parts de gâteau voisines ont la même pointe au centre et un bord commun ; elles ne se chevauchent pas.</p>' },
        { t: 'def', titre: 'Angles adjacents', html: cote(adj.svg({ aria: 'Les angles xOy et yOz sont adjacents' }),
          `<p>Deux angles sont <strong>adjacents</strong> lorsque :</p>
           <ul><li>ils ont le <strong>même sommet</strong> ;</li><li>ils ont un <strong>côté commun</strong> ;</li><li>ils sont situés <strong>de part et d’autre</strong> de ce côté commun.</li></ul>
           <p>Ici, ${ang('xOy')} et ${ang('yOz')} sont adjacents.</p>`) },
        { t: 'ex', titre: 'L’équerre et la règle', html:
          '<p>Le coin d’une équerre mesure 90° ; le bord d’une règle forme un angle plat de 180°. Deux angles qui « complètent » l’équerre ou la règle sont particuliers.</p>' },
        { t: 'def', titre: 'Complémentaires et supplémentaires', html:
          `<ul><li>Deux angles sont <strong>complémentaires</strong> si la somme de leurs mesures vaut <strong>90°</strong>.</li>
           <li>Deux angles sont <strong>supplémentaires</strong> si la somme de leurs mesures vaut <strong>180°</strong>.</li></ul>` },
        { t: 'ex', titre: 'Exemples', html:
          `<div class="cf-deux"><div>${figComp({ a: 35, t1: '35°', t2: '55°' })}<p>35 + 55 = 90 : <strong>complémentaires</strong>.</p></div>
           <div>${figSup({ a: 130, t1: '130°', t2: '50°' })}<p>130 + 50 = 180 : <strong>supplémentaires</strong>.</p></div></div>` },
        { t: 'meth', titre: 'Calculer', html:
          '<ul><li>Complémentaire d’un angle de 28° : 90 − 28 = <strong>62°</strong>.</li><li>Supplémentaire d’un angle de 115° : 180 − 115 = <strong>65°</strong>.</li></ul>' },
        { t: 'ex', titre: 'Les ciseaux', html:
          '<p>Quand on ouvre une paire de ciseaux, les deux lames forment un angle, et les deux poignées forment un angle de même ouverture, à l’opposé.</p>' },
        { t: 'prop', titre: 'Angles opposés par le sommet', html: cote(figOpp({ a: 115, rot: 25, noms: [], marques: { 0: {}, 2: {} } }),
          `<p>Deux angles sont <strong>opposés par le sommet</strong> s’ils ont le même sommet et si leurs côtés sont dans le prolongement l’un de l’autre (deux droites sécantes).</p>
           <p><strong>Propriété :</strong> deux angles opposés par le sommet ont la <strong>même mesure</strong>.</p>`) },
        { t: 'ex', titre: 'Pourquoi ?', html:
          '<p class="cf-q">Chacun des deux angles rouges forme un angle plat avec le même angle non marqué. Ils sont donc égaux tous les deux à 180° moins ce même angle.</p>' }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Angles formés par deux droites et une sécante', court: 'Deux droites et une sécante',
      blocs: [
        { t: 'ex', titre: 'Les rails et la route', html:
          '<p>Une route coupe une voie ferrée (deux rails parallèles). Elle forme <strong>huit angles</strong> avec les rails. Certains se ressemblent beaucoup…</p>' },
        { t: 'def', titre: 'Angles alternes-internes', html: cote(secante({ t: 57, marques: { 1: {}, 7: {} } }),
          `<p>Les droites ${D1} et ${D2} sont coupées par une sécante ${DELTA}.</p>
           <p>Deux angles sont <strong>alternes-internes</strong> s’ils sont <strong>entre</strong> les deux droites, <strong>de part et d’autre</strong> de la sécante, et n’ont pas le même sommet.</p>`) },
        { t: 'def', titre: 'Angles correspondants', html: cote(secante({ t: 57, marques: { 1: { c: BLEU }, 5: { c: BLEU } } }),
          '<p>Deux angles sont <strong>correspondants</strong> s’ils sont <strong>du même côté</strong> de la sécante, l’un entre les droites et l’autre à l’extérieur, « à la même place ».</p>') },
        { t: 'prop', titre: 'Si les droites sont parallèles', html:
          `<p>Si deux droites <strong>parallèles</strong> sont coupées par une sécante, alors :</p>
           <ul><li>les angles <strong>alternes-internes</strong> qu’elles forment sont <strong>égaux</strong> ;</li><li>les angles <strong>correspondants</strong> qu’elles forment sont <strong>égaux</strong>.</li></ul>` },
        { t: 'meth', titre: 'Calculer un angle', html: cote(secante({ t: 58, marques: { 1: { txt: '58°' }, 5: { txt: 'a', c: BLEU }, 6: { txt: 'b', c: VERT } } }),
          `<p>On sait que ${PARA} et que l’angle rouge mesure 58°.</p>
           <p>L’angle rouge et l’angle ${ang('a')} sont correspondants et les droites sont parallèles, donc ${ang('a')} = <strong>58°</strong>.</p>
           <p>L’angle ${ang('b')} est supplémentaire de ${ang('a')} : ${ang('b')} = 180 − 58 = <strong>122°</strong>.</p>`) },
        { t: 'prop', titre: 'Démontrer que deux droites sont parallèles', html:
          `<p>Si deux droites coupées par une sécante forment :</p>
           <ul><li>deux angles <strong>alternes-internes égaux</strong>,</li><li>ou deux angles <strong>correspondants égaux</strong>,</li></ul>
           <p>alors ces deux droites sont <strong>parallèles</strong>.</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<div class="cf-deux"><div>${secante({ t: 74, marques: { 1: { txt: '74°' }, 7: { txt: '74°', c: BLEU } } })}<p>Alternes-internes égaux : les droites sont <strong>parallèles</strong>.</p></div>
           <div>${secante({ t: 81, tilt: 2, marques: { 1: { txt: '81°' }, 5: { txt: '79°', c: BLEU } } })}<p>Correspondants différents : elles ne sont <strong>pas parallèles</strong> (sinon ils seraient égaux).</p></div></div>` },
        { t: 'att', titre: 'Ne pas se fier à l’œil', html:
          '<p>Des droites qui « semblent » parallèles ne le sont pas toujours : il faut comparer deux angles alternes-internes ou correspondants. Deux angles <strong>opposés par le sommet</strong> sont toujours égaux : ils ne prouvent rien sur les droites.</p>' }
      ]
    }
  ];
})(window.MJ);
