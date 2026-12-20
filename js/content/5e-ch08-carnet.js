/* Carnet de cours du chapitre 8 de 5e « Calculer des longueurs et des aires ».
   Source : la leçon de David « [cours]Calculer des longueurs et des aires.tex » (Drive, Mes cours de collège).
   Le carnet suit son plan, ses situations et ses exemples : I. Périmètres, II. Aires, III. Conversions d'unités d'aire.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const C = MJ.CONTENT['5e/ch08'];
  const { fig, v } = MJ.Aire;
  const { frac } = MJ.U;
  const P = v('P'), A = `<span class="fe-var">𝒜</span>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Périmètres', court: 'Périmètres',
      blocs: [
        { t: 'ex', titre: 'La clôture', html:
          `<div class="fe-cote">${fig({ type: 'polygone', cotes: [40, 25, 18, 18, 25], u: 'm', classe: 'fe-fig-carnet' })}
             <div><p>Pour clôturer un enclos, le fermier mesure le tour complet du terrain : c’est son <strong>périmètre</strong>.</p>
             <p class="fe-q">→ 40 + 25 + 18 + 18 + 25 = 126 m de clôture.</p></div></div>` },
        { t: 'def', titre: 'Périmètre d’un polygone', html:
          `<p>Le <strong>périmètre</strong> d’une figure est la <strong>longueur de son contour</strong>. Il s’exprime en unités de longueur (mm, cm, m, km…).</p>
           <ul>
             <li>Carré de côté ${v('c')} : &nbsp; ${P} = 4 × ${v('c')}</li>
             <li>Rectangle de longueur ${v('L')} et de largeur ${v('ℓ')} : &nbsp; ${P} = 2 × (${v('L')} + ${v('ℓ')})</li>
             <li>Polygone quelconque : on additionne les longueurs de tous les côtés.</li>
           </ul>` },
        { t: 'ex', titre: 'Exemple', html:
          `<p>Un rectangle de 7,5 m sur 4 m a pour périmètre 2 × (7,5 + 4) = 2 × 11,5 = <strong>23 m</strong>.</p>` },
        { t: 'att', titre: 'Les unités', html:
          `<p>Avant d’additionner, on vérifie que toutes les longueurs sont <strong>dans la même unité</strong>.</p>
           <p>Un rectangle de 1,2 m sur 85 cm : 1,2 m = 120 cm, donc ${P} = 2 × (120 + 85) = 410 cm.</p>` },
        { t: 'ex', titre: 'La roue de vélo', html:
          `<p>Quand une roue de diamètre 70 cm fait un tour, le vélo avance d’un peu plus de 3 fois 70 cm. Pour toutes les roues, le rapport entre la distance parcourue en un tour et le diamètre est le même.</p>` },
        { t: 'prop', titre: 'Longueur d’un cercle', html:
          `<div class="fe-cote">${fig({ type: 'disque', r: v('r'), classe: 'fe-fig-carnet fe-fig-petite' })}
           <div><p>La longueur (ou périmètre) d’un cercle est <strong>proportionnelle</strong> à son diamètre. Le coefficient est le nombre <strong>π</strong> (« pi »), qui vaut environ <strong>3,14</strong>.</p>
           <p class="c-big">${P} = π × ${v('d')} &nbsp; ou &nbsp; ${P} = 2 × π × ${v('r')}</p></div></div>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul>
             <li>Cercle de rayon 5 cm : ${P} = 2 × π × 5 = <strong>10π</strong> ≈ 31,4 cm.</li>
             <li>Roue de diamètre 70 cm : ${P} = π × 70 = <strong>70π</strong> ≈ 219,9 cm.</li>
           </ul>
           <p class="fe-q">Valeur exacte : 70π. Valeur approchée : avec la touche π de la calculatrice, ou en prenant π ≈ 3,14.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Aires', court: 'Aires',
      blocs: [
        { t: 'def', titre: 'Rappels', html:
          `<p>L’<strong>aire</strong> d’une figure mesure la <strong>surface</strong> qu’elle occupe. Elle s’exprime en unités d’aire (cm², m²…).</p>
           <ul>
             <li>Carré de côté ${v('c')} : &nbsp; ${A} = ${v('c')} × ${v('c')} = ${v('c')}²</li>
             <li>Rectangle de longueur ${v('L')} et de largeur ${v('ℓ')} : &nbsp; ${A} = ${v('L')} × ${v('ℓ')}</li>
             <li>Triangle rectangle de côtés de l’angle droit ${v('a')} et ${v('b')} : &nbsp; ${A} = ${frac(`${v('a')} × ${v('b')}`, 2)}</li>
           </ul>` },
        { t: 'ex', titre: 'La voile du bateau', html:
          `<p>La voile triangulaire est la moitié du rectangle qui l’entoure : en découpant et en déplaçant les deux morceaux de rectangle hors du triangle, on recouvre exactement le triangle.</p>` },
        { t: 'prop', titre: 'Aire d’un triangle', html:
          `<div class="fe-cote">${fig({ type: 'tri', b: v('b'), h: v('h'), t: 1.25, classe: 'fe-fig-carnet' })}
           <div><p>L’aire d’un triangle est égale à la moitié du produit d’un côté (la <strong>base</strong> ${v('b')}) par la <strong>hauteur</strong> ${v('h')} relative à ce côté :</p>
           <p class="c-big">${A} = ${frac(`${v('b')} × ${v('h')}`, 2)}</p>
           <p class="fe-q">La hauteur peut être à l’extérieur du triangle.</p></div></div>` },
        { t: 'ex', titre: 'Exemple', html:
          `<p>Triangle de base 8 cm et de hauteur 5,5 cm : ${A} = ${frac('8 × 5,5', 2)} = ${frac(44, 2)} = <strong>22 cm²</strong>.</p>` },
        { t: 'ex', titre: 'Le puzzle', html:
          `<p>On découpe un triangle d’un côté du parallélogramme et on le recolle de l’autre côté : on obtient un rectangle de même base et de même hauteur.</p>` },
        { t: 'prop', titre: 'Aire d’un parallélogramme', html:
          `<div class="fe-cote">${fig({ type: 'para', b: v('b'), h: v('h'), classe: 'fe-fig-carnet' })}
           <div><p>L’aire d’un parallélogramme est égale au produit d’un côté (la base ${v('b')}) par la hauteur ${v('h')} relative à ce côté :</p>
           <p class="c-big">${A} = ${v('b')} × ${v('h')}</p></div></div>` },
        { t: 'att', titre: 'La hauteur', html:
          `<p>Parallélogramme de base 7 cm et de hauteur 3,2 cm : ${A} = 7 × 3,2 = 22,4 cm².</p>
           <p><strong>La hauteur n’est pas le côté oblique !</strong> Elle est perpendiculaire à la base.</p>` },
        { t: 'ex', titre: 'La pizza', html:
          `<p>Une pizza de rayon 15 cm, est-ce deux fois moins qu’une pizza de rayon 30 cm ? Non : c’est <strong>quatre fois moins</strong> ! L’aire d’un disque n’est pas proportionnelle à son rayon.</p>` },
        { t: 'prop', titre: 'Aire d’un disque', html:
          `<p>L’aire d’un disque de rayon ${v('r')} est : </p><p class="c-big">${A} = π × ${v('r')} × ${v('r')} = π × ${v('r')}²</p>
           <ul>
             <li>Pizza de rayon 15 cm : ${A} = π × 15² = 225π ≈ 706,9 cm².</li>
             <li>Pizza de rayon 30 cm : ${A} = π × 30² = 900π ≈ 2 827,4 cm². C’est bien 4 fois plus.</li>
           </ul>` },
        { t: 'meth', titre: 'Figures composées', html:
          `<div class="fe-cote">${fig({ type: 'maison', L: 6, l: 4, t: 2, u: 'm', classe: 'fe-fig-carnet' })}
           <div><p>Pour calculer l’aire d’une figure complexe, on la <strong>découpe</strong> en figures usuelles et on <strong>additionne</strong> leurs aires, ou on <strong>soustrait</strong> l’aire d’une partie enlevée.</p>
           <p class="fe-q">La grange : 6 × 4 + 6 × 2 ÷ 2 = 24 + 6 = 30 m².</p></div></div>` },
        { t: 'ex', titre: 'La fenêtre', html:
          `<p>Une fenêtre est formée d’un rectangle de 1,2 m sur 1,5 m surmonté d’un demi-disque de diamètre 1,2 m (rayon 0,6 m) :</p>
           <p class="c-big">${A} = 1,2 × 1,5 + ${frac('π × 0,6²', 2)} ≈ 1,8 + 0,57 = 2,37 m²</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Conversions d’unités d’aire', court: 'Conversions',
      blocs: [
        { t: 'ex', titre: 'Le carrelage', html:
          `<div class="fe-cote"><svg class="fe-fig fe-fig-petite" viewBox="-4 -4 128 128" role="img" aria-label="Un carré de 1 m de côté partagé en 100 carreaux de 1 dm²">
             <rect width="120" height="120" fill="#ffe6b3"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${(i + 1) * 12} 0 V120 M0 ${(i + 1) * 12} H120" stroke="#b08a5a" stroke-width="1.2"/>`).join('')}
             <rect x="0" y="0" width="12" height="12" fill="#d94a38"/><rect width="120" height="120" fill="none" stroke="#3d2b1f" stroke-width="3"/></svg>
           <div><p>Un carré de 1 m de côté mesure 10 dm sur 10 dm : il contient 10 × 10 = <strong>100</strong> carreaux de 1 dm².</p>
           <p class="c-big">1 m² = 100 dm²</p></div></div>` },
        { t: 'prop', titre: 'Le tableau de conversion', html:
          `<p>Pour passer d’une unité d’aire à l’unité immédiatement inférieure, on <strong>multiplie par 100</strong>.</p>
           <table class="fe-tabconv"><tr><th>km²</th><th>hm²<br><small>(ha)</small></th><th>dam²<br><small>(a)</small></th><th>m²</th><th>dm²</th><th>cm²</th><th>mm²</th></tr>
           <tr>${Array.from({ length: 7 }, () => '<td><span></span><span></span></td>').join('')}</tr></table>
           <p>Chaque colonne a <strong>deux chiffres</strong>. Pour les terrains : 1 a (are) = 100 m² et 1 ha (hectare) = 10 000 m².</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul>
             <li>3,5 m² = 350 dm² = 35 000 cm²</li>
             <li>1 250 cm² = 12,5 dm² = 0,125 m²</li>
             <li>2,4 ha = 24 000 m²</li>
           </ul>` },
        { t: 'att', titre: 'Longueur ou aire ?', html:
          `<p>Pour les <strong>longueurs</strong>, on multiplie par 10 d’une unité à la suivante (1 m = 10 dm). Pour les <strong>aires</strong>, par 100 (1 m² = 100 dm²).</p>
           <p>Un périmètre s’écrit en m, une aire en m².</p>` }
      ]
    }
  ];
})(window.MJ);
