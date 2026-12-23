/* Carnet de cours du chapitre 5 de 4e « Fractions ».
   Source : la leçon de David « [cours]Fractions.pdf » (Drive, Mes cours de collège / 4e). Le carnet suit son plan, ses situations et ses exemples :
   I. Nombres rationnels, II. Additionner et soustraire, III. Multiplier, IV. Diviser, V. Enchaîner les opérations. */
(function (MJ) {
  const C = MJ.CONTENT['4e/ch05'];
  const { frac: F } = MJ.U;
  const { ecr, fr, calc, taglio } = MJ.Piz;
  const v = l => `<span class="pz-var">${l}</span>`;
  const [a, b, c, d, k] = ['a', 'b', 'c', 'd', 'k'].map(v);
  const f = (n, e) => ecr([n, e]);
  /* Pichet d'un litre gradué en douzièmes */
  const pichet = () => {
    let s = ''; const y = i => 176 - i * 12;
    s += `<rect x="30" y="${y(3)}" width="90" height="36" fill="#e0472f"/><rect x="30" y="${y(13)}" width="90" height="120" fill="#ffd866"/>`;
    for (let i = 1; i <= 12; i++) s += `<path d="M30 ${y(i)} h${i % 3 ? 14 : 24}" stroke="#4a1d12" stroke-width="2.5"/>`;
    return `<svg class="pz-pichet" viewBox="0 0 220 190" role="img" aria-label="Pichet d’un litre gradué en douzièmes : 3 douzièmes de sirop et 10 douzièmes d’eau débordent">${s}<path d="M30 26 V176 H120 V26" fill="none" stroke="#4a1d12" stroke-width="6" stroke-linejoin="round"/><path d="M22 32 H132" stroke="#b3261e" stroke-width="4" stroke-dasharray="7 5"/><g class="pz-svg-txt" font-size="17"><text x="140" y="38">1 L</text><text x="130" y="96">eau 10/12</text><text x="130" y="164">sirop 3/12</text></g></svg>`;
  };

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Nombres rationnels', court: 'Rationnels',
      blocs: [
        { t: 'ex', titre: 'La dette de goûter', html:
          `<p>Trois amis doivent ensemble 7 € à la boulangère. La part de chacun est ${f(-7, 3)} €. Ce nombre n’est pas décimal : −2,333… ne s’arrête jamais. On garde donc l’écriture fractionnaire.</p>` },
        { t: 'def', titre: 'Nombre rationnel', html:
          `<p>Un <strong>nombre rationnel</strong> est un nombre qui peut s’écrire comme le quotient ${F(a, b)} de deux <strong>entiers relatifs</strong>, avec ${b} ≠ 0.</p>
           <p class="c-big">${F(`−${a}`, b)} = ${F(a, `−${b}`)} = −${F(a, b)} &nbsp; et &nbsp; ${F(`−${a}`, `−${b}`)} = ${F(a, b)}</p>` },
        { t: 'prop', titre: 'Quotients égaux', html:
          `<p>Un quotient ne change pas quand on multiplie ou qu’on divise son numérateur et son dénominateur par un <strong>même nombre non nul</strong> :</p><p class="c-big">${F(a, b)} = ${F(`${a} × ${k}`, `${b} × ${k}`)}</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul class="pz-liste"><li>${fr(-18, 24)} = ${F('−3 × 6', '4 × 6')} = ${f(-3, 4)}</li><li>${fr(5, -7)} = ${f(-5, 7)}</li><li>${F('1,2', '0,5')} = ${F('1,2 × 10', '0,5 × 10')} = ${F(12, 5)}</li><li>−3 = ${fr(-3, 1)} est aussi rationnel.</li></ul>` },
        { t: 'ex', titre: 'Qui a le mieux tiré ?', html:
          `<p>Au tir à l’arc, Maya a mis 7 flèches sur 12 dans la cible, Sacha 5 sur 8. On imagine qu’ils ont tiré 24 flèches chacun, car 24 est un multiple commun de 12 et de 8.</p>
           <p>${f(7, 12)} = ${f(14, 24)} et ${f(5, 8)} = ${f(15, 24)}. Or ${f(14, 24)} &lt; ${f(15, 24)} : <strong>Sacha</strong> a un meilleur taux de réussite.</p>` },
        { t: 'meth', titre: 'Comparer', html:
          `<ul><li>On regarde d’abord les <strong>signes</strong> : un nombre négatif est plus petit qu’un nombre positif.</li><li>On peut ensuite comparer chaque nombre à 1, ou les écrire avec le <strong>même dénominateur positif</strong>.</li><li>Deux nombres négatifs sont rangés dans l’<strong>ordre inverse</strong> de leurs opposés.</li></ul>
           <p>Exemple : ${f(5, 6)} = ${f(15, 18)} et ${f(7, 9)} = ${f(14, 18)}, donc ${f(5, 6)} &gt; ${f(7, 9)}. En passant aux opposés, l’ordre change : ${f(-5, 6)} &lt; ${f(-7, 9)}.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Additionner et soustraire', court: 'Additionner',
      blocs: [
        { t: 'ex', titre: 'Le réservoir de jus', html:
          `<div class="c-fig pz-fig">${pichet()}<div><p>On verse ${f(1, 4)} L de sirop et ${f(5, 6)} L d’eau dans un pichet de 1 L. Est-ce que ça déborde&nbsp;?</p><p>En douzièmes : ${f(3, 12)} + ${f(10, 12)} = ${f(13, 12)} &gt; 1. Oui, ça déborde !</p></div></div>` },
        { t: 'prop', titre: 'Somme et différence', html:
          `<p>On écrit les deux nombres avec le <strong>même dénominateur</strong>, puis on additionne ou on soustrait les <strong>numérateurs</strong> :</p><p class="c-big">${F(a, c)} + ${F(b, c)} = ${F(`${a} + ${b}`, c)} &nbsp; et &nbsp; ${F(a, c)} − ${F(b, c)} = ${F(`${a} − ${b}`, c)}</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul class="pz-liste"><li>${f(3, 8)} − ${f(7, 12)} = ${f(9, 24)} − ${f(14, 24)} = ${f(-5, 24)}</li><li>${f(-5, 6)} + ${f(2, 15)} = ${f(-25, 30)} + ${f(4, 30)} = ${f(-21, 30)} = ${f(-7, 10)}</li><li>2 − ${f(9, 5)} = ${f(10, 5)} − ${f(9, 5)} = ${f(1, 5)}</li></ul>` },
        { t: 'ex', titre: 'Le partage des chameaux', html:
          `<p>Un marchand laisse 17 chameaux à ses trois enfants : la moitié, le tiers et le neuvième. Un sage prête le sien : avec 18 chameaux, ils en reçoivent 9, 6 et 2. Total : 17 ! Le sage reprend son chameau.</p>
           <p>L’astuce : ${f(1, 2)} + ${f(1, 3)} + ${f(1, 9)} = ${f(9, 18)} + ${f(6, 18)} + ${f(2, 18)} = ${f(17, 18)}. Le père n’avait pas distribué tout l’héritage : il manquait ${f(1, 18)}, le chameau du sage.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Multiplier', court: 'Multiplier',
      blocs: [
        { t: 'ex', titre: 'La part de la part', html:
          `<div class="c-fig pz-fig">${taglio(5, 3, 4, [0, 1], { classe: 'pz-petit' })}<div><p>Il reste ${f(4, 5)} d’une tarte rectangulaire. Jade en prend les ${f(2, 3)}.</p><p>La tarte est découpée en 5 × 3 = 15 parts égales. Jade mange 4 × 2 = 8 parts, soit ${f(8, 15)} de la tarte.</p></div></div>
           <p>Prendre les ${f(2, 3)} de ${f(4, 5)}, c’est calculer ${f(2, 3)} × ${f(4, 5)} = ${F('2 × 4', '3 × 5')} = ${f(8, 15)}.</p>` },
        { t: 'prop', titre: 'Produit', html:
          `<p>On multiplie les <strong>numérateurs entre eux</strong> et les <strong>dénominateurs entre eux</strong> :</p><p class="c-big">${F(a, b)} × ${F(c, d)} = ${F(`${a} × ${c}`, `${b} × ${d}`)} &nbsp; avec ${b} ≠ 0 et ${d} ≠ 0</p>` },
        { t: 'ex', titre: 'On simplifie avant de calculer', html:
          `<ul class="pz-liste"><li>${f(-15, 14)} × ${f(21, 10)} = −${F('15 × 21', '14 × 10')} = −${F('3 × <s>5</s> × 3 × <s>7</s>', '2 × <s>7</s> × 2 × <s>5</s>')} = ${f(-9, 4)}</li><li>7 × ${f(8, 5)} = ${F(7, 1)} × ${f(8, 5)} = ${f(56, 5)}</li></ul>` },
        { t: 'att', titre: 'Pas besoin de dénominateur commun', html:
          `<p>Il ne sert que pour additionner, soustraire et comparer.</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Diviser', court: 'Diviser',
      blocs: [
        { t: 'def', titre: 'Inverse', html:
          `<p>Deux nombres sont <strong>inverses</strong> l’un de l’autre si leur <strong>produit est égal à 1</strong>.</p>
           <ul class="pz-liste"><li>4 × 0,25 = 1</li><li>${f(3, 5)} × ${f(5, 3)} = ${f(15, 15)} = 1</li><li>(−2) × (−0,5) = 1</li></ul>
           <p>L’inverse d’un nombre ${a} non nul est ${F(1, a)}. L’inverse de ${F(a, b)} est ${F(b, a)}. 0 n’a pas d’inverse.</p>` },
        { t: 'att', titre: 'Inverse n’est pas opposé !', html:
          `<p>L’inverse de ${f(2, 7)} est ${f(7, 2)}, mais son opposé est ${f(-2, 7)}.</p><p>L’inverse de −3 est ${f(-1, 3)} : un nombre et son inverse ont <strong>le même signe</strong>.</p>` },
        { t: 'ex', titre: 'Les verres de limonade', html:
          `<p>Combien de verres de ${f(1, 4)} L peut-on remplir avec 3 L de limonade&nbsp;? Dans 1 L il y a 4 verres, donc dans 3 L il y en a 12.</p><p>3 ÷ ${f(1, 4)} = 3 × 4 = 12 : diviser par un quart, c’est multiplier par 4.</p>` },
        { t: 'prop', titre: 'Quotient', html:
          `<p>Diviser par un nombre non nul, c’est <strong>multiplier par son inverse</strong> :</p><p class="c-big">${F(a, b)} ÷ ${F(c, d)} = ${F(a, b)} × ${F(d, c)} &nbsp; avec ${b}, ${c} et ${d} non nuls</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul class="pz-liste"><li>${f(5, 9)} ÷ ${f(1, 2)} = ${f(5, 9)} × 2 = ${f(10, 9)}</li><li>${f(-8, 15)} ÷ ${f(4, 3)} = ${f(-8, 15)} × ${f(3, 4)} = ${f(-2, 5)}</li><li>${f(-7, 4)} ÷ 14 = ${f(-7, 4)} × ${f(1, 14)} = ${f(-1, 8)}</li></ul>` }
      ]
    },
    {
      id: 'p5', num: 'V', titre: 'Enchaîner les opérations et résoudre des problèmes', court: 'Enchaîner',
      blocs: [
        { t: 'ex', titre: 'La course en relais', html:
          `<p>Awa parcourt ${f(2, 5)} du trajet. Ben court le quart <strong>du reste</strong>. Quelle fraction du trajet reste-t-il à Chloé&nbsp;?</p>
           <p>Après Awa, il reste 1 − ${f(2, 5)} = ${f(3, 5)}. Ben court ${f(1, 4)} × ${f(3, 5)} = ${f(3, 20)}. Il reste à Chloé ${f(3, 5)} − ${f(3, 20)} = ${f(12, 20)} − ${f(3, 20)} = ${f(9, 20)} du trajet.</p>
           <p>Le mot « reste » est important : Ben ne court pas le quart du trajet entier.</p>` },
        { t: 'meth', titre: 'Calculer avec plusieurs opérations', html:
          `<ol><li>Les <strong>parenthèses</strong>.</li><li>Les <strong>multiplications et divisions</strong>.</li><li>Les <strong>additions et soustractions</strong>.</li></ol><p>On donne le résultat sous forme de fraction irréductible, ou d’entier.</p>` },
        { t: 'ex', titre: 'Exemples', html:
          `<ul class="pz-liste"><li>${calc(f(1, 4), '−', f(7, 4), '×', f(2, 3))} = ${f(1, 4)} − ${f(7, 6)} = ${f(3, 12)} − ${f(14, 12)} = ${f(-11, 12)}</li><li>${calc(f(7, 6), '×', `<span class="pz-par">(${f(1, 2)} − ${f(1, 3)})</span>`)} = ${f(7, 6)} × ${f(1, 6)} = ${f(7, 36)}</li></ul>` }
      ]
    }
  ];
})(window.MJ);
