/* Carnet de cours du chapitre 2 de 3e « Théorème de Thalès ».
   Source : la leçon de David « [cours]Theoreme de Thales.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan, ses situations et ses exemples : I. Les configurations de Thalès, II. Le théorème de Thalès,
   III. Résoudre des problèmes.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['3e/ch02'];
  const { fig, ombre, charpente, egalite, rap } = MJ.Th;
  const AMNBC = { S: 'A', M: 'M', N: 'N', B: 'B', C: 'C' };

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Les configurations de Thalès', court: 'Configurations',
      blocs: [
        { t: 'ex', titre: 'Comment Thalès a mesuré la pyramide', html:
          `${ombre({ grand: 'pyramide', petit: 'baton', dP: 3, dG: 12, hP: 1.2, noms: { O: 'O', P: 'B', Q: 'C', G: 'H', H: 'S' }, classe: 'eg-fig-carnet', aria: 'La pyramide, le bâton et leurs ombres au même instant' })}
           <p>Vers 600 avant J.-C., le savant grec Thalès de Milet aurait mesuré la hauteur de la grande pyramide de Khéops sans y monter : il a planté un bâton verticalement et comparé son ombre à celle de la pyramide, au même instant.</p>
           <p class="eg-q">→ Les rayons du soleil étant parallèles, le bâton et son ombre forment un « petit » triangle qui est une réduction du « grand » triangle formé par la pyramide et son ombre. C’est le cœur de ce chapitre.</p>` },
        { t: 'ex', titre: 'La charpente du toit', html:
          `${charpente({ classe: 'eg-fig-carnet' })}
           <p>Voici le toit d’une maison vu de face. A est le sommet du toit, [AB] et [AC] sont ses deux pentes. Une poutre horizontale [MN] relie les deux pentes ; le plancher [BC] est horizontal lui aussi.</p>
           <p class="eg-q">→ On obtient deux triangles AMN et ABC de même sommet A, avec deux côtés parallèles : (MN) // (BC). Cette figure s’appelle une <strong>configuration de Thalès</strong>.</p>` },
        { t: 'def', titre: 'Configuration de Thalès', html:
          `<p>On dit que deux triangles AMN et ABC forment une <strong>configuration de Thalès</strong> lorsque :</p>
           <ul><li>les droites (BM) et (CN) sont <strong>sécantes</strong> en A ;</li><li>les droites (MN) et (BC) sont <strong>parallèles</strong>.</li></ul>
           <p>Il existe deux configurations possibles :</p>
           <div class="eg-deux">
             <figure>${fig({ type: 'emb', n: AMNBC, k: .45, rot: 0, sym: false, g1: -.5, g2: .6, classe: 'eg-fig-carnet' })}<figcaption>Configuration <strong>emboîtée</strong></figcaption></figure>
             <figure>${fig({ type: 'pap', n: AMNBC, k: .6, rot: 0, sym: false, g1: -.5, g2: .6, classe: 'eg-fig-carnet' })}<figcaption>Configuration <strong>papillon</strong></figcaption></figure>
           </div>` },
        { t: 'att', titre: '', html:
          `<p>Dans les deux configurations, les points A, M, B sont alignés <strong>dans cet ordre ou non</strong>, de même que A, N, C. Le point A est toujours le <strong>sommet commun</strong> aux deux triangles.</p>` },
        { t: 'ex', titre: 'Exercice', html:
          `<ol>
             <li>A, M, B sont alignés, ainsi que A, N, C, avec M ∈ [AB], N ∈ [AC] et (MN) // (BC). <span class="eg-q">→ Configuration emboîtée.</span></li>
             <li>(EF) et (GH) se coupent en O, avec O entre E et F, et (EG) // (FH). <span class="eg-q">→ Configuration papillon.</span></li>
             <li>A, M, B sont alignés, ainsi que A, N, C, mais (MN) et (BC) se coupent. <span class="eg-q">→ Ce n’est pas une configuration de Thalès.</span></li>
           </ol>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Le théorème de Thalès', court: 'Le théorème',
      blocs: [
        { t: 'ex', titre: 'Mesurer pour conjecturer', html:
          `<p>Dans une configuration emboîtée, on a mesuré : AM = 2 cm, AB = 6 cm, AN = 1,5 cm, AC = 4,5 cm, MN = 1,8 cm et BC = 5,4 cm.</p>
           <p class="c-big">${rap('AM', 'AB')} = ${rap(2, 6)} = ${rap(1, 3)} &nbsp;&nbsp; ${rap('AN', 'AC')} = ${rap('1,5', '4,5')} = ${rap(1, 3)} &nbsp;&nbsp; ${rap('MN', 'BC')} = ${rap('1,8', '5,4')} = ${rap(1, 3)}</p>
           <p class="eg-q">→ Les trois rapports sont égaux : le petit triangle est une <strong>réduction</strong> du grand, de rapport ${rap(1, 3)}. Ce n’est pas un hasard : c’est le théorème de Thalès.</p>` },
        { t: 'prop', titre: 'Théorème de Thalès', html:
          `<p>Si les droites (BM) et (CN) sont sécantes en A<br>et si les droites (MN) et (BC) sont parallèles,<br>alors les longueurs des côtés des triangles AMN et ABC sont <strong>proportionnelles</strong> :</p>
           <p class="c-big">${egalite([['AM', 'AB'], ['AN', 'AC'], ['MN', 'BC']])}</p>` },
        { t: 'ret', titre: 'Écrire les rapports sans se tromper', html:
          `<p>On écrit en haut les côtés du <strong>petit</strong> triangle AMN et en bas les côtés <strong>correspondants</strong> du <strong>grand</strong> triangle ABC, en partant toujours du sommet commun A :</p>
           <table class="eg-tab"><tr><th>Petit triangle AMN</th><td>AM</td><td>AN</td><td>MN</td></tr><tr><th>Grand triangle ABC</th><td>AB</td><td>AC</td><td>BC</td></tr></table>
           <p class="eg-q">→ C’est un tableau de proportionnalité : on peut utiliser le produit en croix.</p>` },
        { t: 'meth', titre: 'Rédiger le calcul d’une longueur', html:
          `<ol>
             <li><strong>On sait que</strong> : les droites … et … sont sécantes en … et les droites … et … sont parallèles.</li>
             <li><strong>Or, d’après le théorème de Thalès</strong> : on écrit l’égalité des trois rapports.</li>
             <li>On remplace par les longueurs connues, on choisit l’égalité utile et on calcule avec le <strong>produit en croix</strong>.</li>
             <li><strong>Donc</strong> : on conclut avec l’unité (et l’arrondi demandé).</li>
           </ol>` },
        { t: 'ex', titre: 'Exemple 1 : configuration emboîtée', html:
          `<div class="eg-duo">${fig({ type: 'emb', n: AMNBC, k: .4, rot: 0, sym: false, g1: -.6, g2: .7, classe: 'eg-fig-carnet eg-fig-petite', cotes: { SM: '4', SN: '3', BC: '7,5', SB: '10' } })}
           <div><p>(MN) // (BC), AM = 4 cm, AB = 10 cm, AN = 3 cm et BC = 7,5 cm. Calculer AC et MN.</p>
           <p>Les droites (BM) et (CN) sont sécantes en A et (MN) // (BC). D’après le théorème de Thalès :</p>
           <p class="c-big">${egalite([['AM', 'AB'], ['AN', 'AC'], ['MN', 'BC']])} &nbsp; soit &nbsp; ${egalite([[4, 10], [3, 'AC'], ['MN', '7,5']])}</p>
           <p>AC = ${rap('3 × 10', 4)} = <strong>7,5 cm</strong> &nbsp; et &nbsp; MN = ${rap('4 × 7,5', 10)} = <strong>3 cm</strong>.</p>
           <p class="eg-q">→ Vérification : le petit triangle est une réduction de rapport ${rap(4, 10)} = 0,4.</p></div></div>` },
        { t: 'ex', titre: 'Exemple 2 : configuration papillon', html:
          `<div class="eg-duo">${fig({ type: 'pap', n: { S: 'K', M: 'R', N: 'C', B: 'F', C: 'T' }, k: .67, rot: 180, sym: false, g1: -.55, g2: .5, classe: 'eg-fig-carnet eg-fig-petite', cotes: { SM: '2,8', SB: '4,2', MN: '3', BC: '?' } })}
           <div><p>Les droites (RF) et (CT) se coupent en K et (RC) // (TF). KR = 2,8 cm, KF = 4,2 cm et RC = 3 cm. Calculer TF.</p>
           <p>D’après le théorème de Thalès : ${egalite([['KR', 'KF'], ['KC', 'KT'], ['RC', 'TF']])}, soit ${egalite([['2,8', '4,2'], ['KC', 'KT'], [3, 'TF']])}.</p>
           <p>Donc TF = ${rap('3 × 4,2', '2,8')} = <strong>4,5 cm</strong>.</p></div></div>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Résoudre des problèmes', court: 'Problèmes',
      blocs: [
        { t: 'ex', titre: 'Retour sur la pyramide', html:
          `<p>Thalès ne pouvait pas mesurer la hauteur de la pyramide, mais il pouvait mesurer des longueurs au sol : son bâton, l’ombre du bâton, l’ombre de la pyramide. Le bâton et la pyramide sont verticaux, donc parallèles.</p>
           <p class="eg-q">→ Dans un problème concret, il faut <strong>faire apparaître</strong> la configuration de Thalès : un sommet commun et deux droites parallèles.</p>` },
        { t: 'meth', titre: 'Face à un problème concret', html:
          `<ol>
             <li>Faire un <strong>schéma</strong> à main levée et y reporter les longueurs connues.</li>
             <li>Repérer le <strong>sommet commun</strong> et les <strong>deux droites parallèles</strong> (souvent deux verticales : un poteau, un mur, un arbre…).</li>
             <li>Appliquer le théorème en convertissant toutes les longueurs dans la <strong>même unité</strong>.</li>
           </ol>` },
        { t: 'ex', titre: 'La hauteur d’un arbre', html:
          `${ombre({ grand: 'arbre', petit: 'perso', dP: 2, dG: 9, hP: 1.6, labels: { hP: '1,6 m', dP: '2 m', dG: '9 m', hG: '?' }, noms: { O: 'O', P: 'L', Q: 'T', G: 'A', H: 'S' }, classe: 'eg-fig-carnet' })}
           <p>Lina (1,60 m) se place de sorte que le haut de sa tête soit aligné avec le sommet de l’arbre et le bout de l’ombre. Son ombre mesure 2 m et l’ombre de l’arbre 9 m.</p>
           <p>L’arbre et Lina sont verticaux, donc (LT) // (AS). Les droites (OA) et (OS) sont sécantes en O. D’après le théorème de Thalès : ${rap('OL', 'OA')} = ${rap('LT', 'AS')}, soit ${rap(2, 9)} = ${rap('1,6', 'AS')}.</p>
           <p>AS = ${rap('9 × 1,6', 2)} = 7,2 m. <span class="eg-q">→ L’arbre mesure 7,20 m.</span></p>` },
        { t: 'att', titre: 'Les unités', html:
          `<p>Le panneau de basket : un plot de <strong>40 cm</strong> est à <strong>1,5 m</strong> du ballon, le panneau à 11,25 m. On convertit d’abord : 40 cm = 0,4 m.</p>
           <p>Hauteur du panneau = ${rap('0,4 × 11,25', '1,5')} = <strong>3 m</strong>.</p>` }
      ]
    }
  ];
})(window.MJ);
