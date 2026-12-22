/* Carnet de cours du chapitre 11 de 3e « Réciproque et contraposée du théorème de Thalès ».
   Source : la leçon de David « [cours]Reciproque de Thales.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan, ses situations et ses exemples : I. Rappel, II. La réciproque, III. La contraposée.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['3e/ch11'];
  const { ombre, egalite, rap } = MJ.Th, { fig } = MJ.Rec;
  const AMNBC = { S: 'A', M: 'M', N: 'N', B: 'B', C: 'C' };
  const droit = { rot: 0, sym: false, g1: -.5, g2: .6, classe: 'eg-fig-carnet' };
  const OR = '#d9480f';

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Rappel : le théorème de Thalès', court: 'Rappel',
      blocs: [
        { t: 'ex', titre: 'L’ombre du lampadaire', html:
          `${ombre({ grand: 'poteau', petit: 'perso', dP: 2, dG: 5, hP: 1.2, labels: { hP: '1,2 m', dP: '2 m', dG: '5 m', hG: 'h = ?' }, classe: 'eg-fig-carnet', aria: 'Un enfant et un lampadaire verticaux, et le rayon de lumière qui passe par leurs sommets' })}
           <p>Un enfant de 1,2 m se tient à 3 m d’un lampadaire ; son ombre mesure 2 m. La lampe, la tête de l’enfant et le bout de l’ombre sont alignés. L’enfant et le lampadaire sont verticaux, donc parallèles.</p>
           <p class="eg-q">→ Quand on <strong>sait</strong> que deux droites sont parallèles, le théorème de Thalès permet de <strong>calculer</strong> une longueur : ${rap(2, 5)} = ${rap('1,2', 'h')}, donc h = 3 m.</p>` },
        { t: 'prop', titre: 'Théorème de Thalès', html:
          `<p>Soient (d) et (d′) deux droites sécantes en A. B et M sont deux points de (d), C et N deux points de (d′), distincts de A.</p>
           <p><strong>Si</strong> les droites (BC) et (MN) sont parallèles, <strong>alors</strong> :</p>
           <p class="c-big">${egalite([['AM', 'AB'], ['AN', 'AC'], ['MN', 'BC']])}</p>
           <p class="eg-q">Le théorème sert à <strong>calculer des longueurs</strong> quand on sait que deux droites sont parallèles.</p>` },
        { t: 'ex', titre: 'Exercice', html:
          `<div class="eg-duo">${fig({ type: 'emb', n: AMNBC, k: .4, ...droit, classe: 'eg-fig-carnet eg-fig-petite', cotes: { SM: '4', SB: '10', BC: '7,5', MN: '?' } })}
           <div><p>M ∈ [AB], N ∈ [AC] et (MN) // (BC). AM = 4 cm, AB = 10 cm et BC = 7,5 cm. Calculer MN.</p>
           <p>${rap('AM', 'AB')} = ${rap('MN', 'BC')}, soit ${rap(4, 10)} = ${rap('MN', '7,5')}, donc MN = ${rap('4 × 7,5', 10)} = <strong>3 cm</strong>.</p></div></div>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'La réciproque : prouver que deux droites sont parallèles', court: 'La réciproque',
      blocs: [
        { t: 'ex', titre: 'L’étagère est-elle bien horizontale ?', html:
          `<div class="eg-duo">${fig({ type: 'emb', n: AMNBC, k: .375, ...droit, couleurs: '#a0522d', classe: 'eg-fig-carnet eg-fig-petite', cotes: { SM: '45', SN: '36', SB: '120', SC: '96' } })}
           <div><p>Un menuisier fixe une étagère [MN] entre les deux montants d’un meuble en forme de triangle ABC, dont la base [BC] est posée au sol. Il mesure AM = 45 cm, AB = 120 cm, AN = 36 cm et AC = 96 cm.</p>
           <p>Il ne peut pas « voir » si l’étagère est parallèle au sol : il ne peut que <strong>mesurer des longueurs</strong>.</p></div></div>
           <p class="eg-q">→ On part des longueurs pour prouver le parallélisme : c’est le chemin inverse du théorème, d’où le nom de <strong>réciproque</strong>.</p>` },
        { t: 'prop', titre: 'Réciproque du théorème de Thalès', html:
          `<p>Soient (d) et (d′) deux droites sécantes en A. B et M sont deux points de (d), C et N deux points de (d′), distincts de A.</p>
           <p><strong>Si</strong> ${rap('AM', 'AB')} = ${rap('AN', 'AC')} <strong>et si</strong> les points A, M, B et A, N, C sont <strong>dans le même ordre</strong>,<br><strong>alors</strong> les droites (BC) et (MN) sont <strong>parallèles</strong>.</p>
           <div class="eg-deux">
             <figure>${fig({ type: 'emb', n: AMNBC, k: .5, ...droit })}<figcaption>A, M, B et A, N, C : même ordre</figcaption></figure>
             <figure>${fig({ type: 'pap', n: AMNBC, k: .6, ...droit })}<figcaption>M, A, B et N, A, C : même ordre</figcaption></figure>
           </div>` },
        { t: 'meth', titre: 'Comparer deux quotients', html:
          `<p>On calcule <strong>séparément</strong> les deux quotients ${rap('AM', 'AB')} et ${rap('AN', 'AC')} :</p>
           <ul><li>soit en valeur décimale <strong>exacte</strong> (jamais d’arrondi !) ;</li>
           <li>soit en simplifiant les fractions ;</li>
           <li>soit en comparant les <strong>produits en croix</strong> : AM × AC et AN × AB.</li></ul>` },
        { t: 'ex', titre: 'Exemple rédigé : l’étagère', html:
          `<p>Les points A, M, B d’une part et A, N, C d’autre part sont alignés dans le même ordre.</p>
           <p>D’une part ${rap('AM', 'AB')} = ${rap(45, 120)} = 0,375 ; d’autre part ${rap('AN', 'AC')} = ${rap(36, 96)} = 0,375.</p>
           <p>Donc ${rap('AM', 'AB')} = ${rap('AN', 'AC')}. D’après la <strong>réciproque</strong> du théorème de Thalès, les droites (MN) et (BC) sont parallèles : l’étagère est horizontale.</p>` },
        { t: 'att', titre: 'L’ordre des points', html:
          `<div class="eg-duo">${fig({ type: 'emb', n: AMNBC, k: .4, kN: -.4, couleurs: OR, ...droit, classe: 'eg-fig-carnet eg-fig-petite' })}
           <div><p>L’égalité des rapports ne suffit pas : ici ${rap('AM', 'AB')} = ${rap('AN', 'AC')}, mais M est sur [AB] alors que N est sur le prolongement de [CA] au-delà de A.</p>
           <p>Les points ne sont pas dans le même ordre : les droites ne sont <strong>pas</strong> parallèles.</p></div></div>` },
        { t: 'ex', titre: 'Exercice', html:
          `<div class="eg-duo">${fig({ type: 'emb', n: { S: 'O', M: 'A', N: 'C', B: 'B', C: 'D' }, k: .4, ...droit, couleurs: OR, classe: 'eg-fig-carnet eg-fig-petite', cotes: { SM: '2,4', SB: '6', SN: '3', SC: '7,5' } })}
           <div><p>O, A, B sont alignés dans cet ordre, ainsi que O, C, D. OA = 2,4 cm, OB = 6 cm, OC = 3 cm et OD = 7,5 cm.</p>
           <p>${rap('OA', 'OB')} = ${rap('2,4', 6)} = 0,4 et ${rap('OC', 'OD')} = ${rap(3, '7,5')} = 0,4. <span class="eg-q">→ Rapports égaux et même ordre : (AC) // (BD).</span></p></div></div>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'La contraposée : prouver que deux droites ne sont pas parallèles', court: 'La contraposée',
      blocs: [
        { t: 'ex', titre: 'Le cadre de vélo', html:
          `<p>Un ingénieur contrôle un cadre de vélo : la barre du haut doit être parallèle au sol. Il calcule deux rapports et trouve 0,6 et 0,58.</p>
           <p class="eg-q">→ Si les droites étaient parallèles, Thalès dirait que les rapports sont égaux. Ils ne le sont pas : les droites <strong>ne peuvent pas</strong> être parallèles. C’est la <strong>contraposée</strong>.</p>` },
        { t: 'prop', titre: 'Contraposée du théorème de Thalès', html:
          `<p>Dans la même configuration :</p>
           <p><strong>Si</strong> ${rap('AM', 'AB')} ≠ ${rap('AN', 'AC')}, <strong>alors</strong> les droites (BC) et (MN) <strong>ne sont pas parallèles</strong>.</p>` },
        { t: 'ex', titre: 'Le pont est-il bien construit ?', html:
          `<div class="eg-duo">${fig({ type: 'pap', n: { S: 'O', M: 'A', N: 'B', B: 'D', C: 'E' }, k: .667, kN: .72, rot: 0, sym: false, g1: -.5, g2: .6, couleurs: OR, classe: 'eg-fig-carnet eg-fig-petite', cotes: { SM: '6', SB: '9', SN: '5', SC: '7,2' } })}
           <div><p>O est le point d’intersection de (AD) et (BE), avec OA = 6 m, OD = 9 m, OB = 5 m et OE = 7,2 m.</p>
           <p>${rap('OA', 'OD')} = ${rap(6, 9)} = ${rap(2, 3)} et ${rap('OB', 'OE')} = ${rap(5, '7,2')} = ${rap(25, 36)}.</p>
           <p>Produits en croix : 2 × 36 = 72 et 3 × 25 = 75 : différents.</p></div></div>
           <p>Donc ${rap('OA', 'OD')} ≠ ${rap('OB', 'OE')}. D’après la <strong>contraposée</strong> du théorème de Thalès, (AB) et (DE) ne sont pas parallèles.</p>` },
        { t: 'ret', titre: 'Quel outil choisir ?', html:
          `<div class="ct-defile"><table class="eg-tab"><tr><th>Je sais…</th><th>Je cherche…</th><th>J’utilise…</th></tr>
           <tr><td>que les droites sont parallèles</td><td>une longueur</td><td>le théorème de Thalès</td></tr>
           <tr><td>des longueurs, les rapports sont égaux</td><td>si les droites sont parallèles</td><td>la réciproque</td></tr>
           <tr><td>des longueurs, les rapports sont différents</td><td>si les droites sont parallèles</td><td>la contraposée</td></tr></table></div>` },
        { t: 'ex', titre: 'À vous !', html:
          `<div class="eg-duo">${fig({ type: 'emb', n: { S: 'R', M: 'U', N: 'V', B: 'S', C: 'T' }, k: .4, ...droit, couleurs: OR, classe: 'eg-fig-carnet eg-fig-petite', cotes: { SM: '3,2', SB: '8', SN: '4', SC: '10' } })}
           <div><p>RST est un triangle, U ∈ [RS] et V ∈ [RT]. RU = 3,2 cm, RS = 8 cm, RV = 4 cm et RT = 10 cm.</p>
           <p>${rap('RU', 'RS')} = 0,4 et ${rap('RV', 'RT')} = 0,4. <span class="eg-q">→ Rapports égaux et même ordre : (UV) // (ST), d’après la réciproque.</span></p></div></div>` }
      ]
    }
  ];
})(window.MJ);
