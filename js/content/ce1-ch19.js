/* CE1 · chapitre 19 « Comparer et additionner des fractions » : carnet de cours et applications directes.
   Reprend le cours « [cours]Comparer et additionner des fractions.tex » (Drive, dossier CE1). */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick, shuffle } = MJ.U;
  const { frac, nomFr, bande, disque, premiers, trouFr } = J, L = J.lireHtml;
  const maj = t => t[0].toUpperCase() + t.slice(1);
  const lignes = l => `<div class="ab-bandes" data-dire="">${l.map(([t, n, d]) => `<div><span>${t}</span>${bande(d, premiers(n), null, 300)}${frac(n, d)}</div>`).join('')}</div>`;

  const carnet = [
    { id: 'p1', num: 'I', titre: 'Comparer avec le même dénominateur', court: 'Même dénominateur', blocs: [
      { t: 'ex', titre: 'Les tartines de miel', html: `${L}<p>Zoé et Malo ont la même tartine, coupée en 8 parts égales. Zoé mange ${frac(3, 8)} de sa tartine. Malo mange ${frac(5, 8)} de la sienne. Qui mange le plus ?</p>${lignes([['Zoé', 3, 8], ['Malo', 5, 8]])}<p>Les parts ont la même taille. 5 parts, c’est plus que 3 parts. Malo mange le plus.</p>` },
      { t: 'ret', titre: '', html: `${L}<p>Quand deux fractions ont le <strong>même dénominateur</strong>, les parts ont la même taille.</p><p>La plus grande fraction est celle qui a le <strong>plus grand numérateur</strong>.</p><p class="nl-signe">${frac(2, 5)} &lt; ${frac(4, 5)}</p>` }] },
    { id: 'p2', num: 'II', titre: 'Comparer quand le numérateur est 1', court: 'Numérateur 1', blocs: [
      { t: 'att', titre: 'Attention, piège !', html: `${L}<p>Malo dit : « 6 est plus grand que 3, donc ${frac(1, 6)} est plus grand que ${frac(1, 3)}. » A-t-il raison ?</p>${lignes([['', 1, 3], ['', 1, 6]])}<p>Non ! En 6 parts, chaque part est <strong>plus petite</strong> qu’en 3 parts.</p>` },
      { t: 'ret', titre: '', html: `${L}<p><strong>Plus on coupe en beaucoup de parts, plus chaque part est petite.</strong></p><div class="cv-suite" data-dire="">${[2, 3, 4, 6, 8].map(d => `<div>${disque(d)}<p>${frac(1, d)}</p></div>`).join('')}</div><p class="nl-signe" data-dire="">${[2, 3, 4, 6, 8].map(d => frac(1, d)).join(' &gt; ')}</p>` }] },
    { id: 'p3', num: 'III', titre: 'Additionner, soustraire, compléter à 1', court: 'Calculer', blocs: [
      { t: 'ex', titre: 'Le pot de miel', html: `${L}<p>Lili remplit ${frac(2, 8)} du pot le matin et ${frac(3, 8)} du pot le soir. Quelle fraction du pot est remplie ?</p><div data-dire="" class="ab-ligne">${bande(8, premiers(5), null, 300)}</div><p>2 huitièmes + 3 huitièmes = 5 huitièmes.</p><p>Le pot est rempli aux <strong>cinq huitièmes</strong>.</p>` },
      { t: 'ret', titre: '', html: `${L}<p>Quand les fractions ont le même dénominateur, j’ajoute ou je retire les <strong>numérateurs</strong>. Le <strong>dénominateur ne change pas</strong>.</p><p class="nl-signe">${frac(1, 5)} + ${frac(3, 5)} = ${frac(4, 5)}</p><p class="nl-signe">${frac(5, 6)} − ${frac(2, 6)} = ${frac(3, 6)}</p>` },
      { t: 'ex', titre: 'Le gâteau au miel', html: `${L}<p>Il reste ${frac(3, 5)} du gâteau. Quelle fraction a été mangée ?</p><div data-dire="" class="ab-ligne">${disque(5, premiers(3))}</div><p>Le gâteau entier, c’est ${frac(5, 5)}, donc 1. Il manque 2 parts sur 5.</p><p class="nl-signe">${frac(3, 5)} + ${frac(2, 5)} = 1</p>` }] }
  ];

  const D = [4, 5, 6, 8, 10];
  const deux = d => { const a = rand(1, d - 1); let b = a; while (b === a) b = rand(1, d - 1); return [a, b]; };
  const signe = (a, da, b, db, i, voir) => ({ consigne: 'Choisis le bon signe.', fig: voir ? `<div class="ab-bandes">${[[a, da], [b, db]].map(([n, d]) => `<div>${bande(d, premiers(n), null, 240)}</div>`).join('')}</div>` : '', html: `${frac(a, da)} <span data-dire="et">…</span> ${frac(b, db)}`, choix: ['&lt;', '&gt;'], bon: a / da < b / db ? 0 : 1, indice: i, pourquoi: `La plus grande, c’est ${a / da > b / db ? nomFr(a, da) : nomFr(b, db)}.` });
  const MEME = 'Les parts ont la même taille. Compare les nombres du haut.', UN = 'Plus on coupe en beaucoup de parts, plus chaque part est petite.';
  const grande = (l, i, mot = 'grande') => { const s = shuffle(l), v = s.map(([n, d]) => n / d), k = v.indexOf((mot === 'grande' ? Math.max : Math.min)(...v)); return { consigne: `Touche la plus ${mot} fraction.`, html: '', choix: s.map(x => frac(...x)), bon: k, indice: i, pourquoi: `C’est ${nomFr(...s[k])}.` }; };
  const exos = {
    p1() {
      const l = shuffle(D), s = i => { const [a, b] = deux(l[i]); return [a, l[i], b, l[i]]; }, x = shuffle(premiers(7).map(k => k + 1)).slice(0, 3), y = shuffle(premiers(9).map(k => k + 1)).slice(0, 3), [a, b] = deux(6);
      return [
        signe(...s(0), MEME, true), signe(...s(1), MEME), grande(x.map(k => [k, 8]), MEME), signe(...s(2), MEME), grande(y.map(k => [k, 10]), MEME, 'petite'),
        { consigne: 'Qui mange le plus ?', html: `Zoé mange ${frac(a, 6)} de sa tartine. Malo mange ${frac(b, 6)} de la sienne. Les deux tartines sont pareilles.`, gauche: true, choix: ['Zoé', 'Malo'], bon: a > b ? 0 : 1, indice: MEME, pourquoi: `${maj(nomFr(Math.max(a, b), 6))}, c’est plus que ${nomFr(Math.min(a, b), 6)}.` }
      ];
    },
    p2() {
      const l = shuffle([2, 3, 4, 5, 6, 8, 10]), m = shuffle([2, 3, 4, 5, 6, 8, 10]), [p, q] = pick([[3, 6], [4, 8], [5, 10], [2, 3]]);
      return [
        signe(1, l[0], 1, l[1], UN, true), signe(1, l[2], 1, l[3], UN), grande(m.slice(0, 3).map(d => [1, d]), UN), signe(1, l[4], 1, l[5], UN), grande(m.slice(3, 6).map(d => [1, d]), UN, 'petite'),
        { consigne: 'Où est la plus grosse part ?', html: `Le même gâteau est coupé en ${p} parts égales ou en ${q} parts égales. Quand la part est-elle la plus grosse ?`, gauche: true, choix: [`en ${p} parts`, `en ${q} parts`], bon: 0, indice: UN, pourquoi: `Avec ${p} parts, chaque part est plus grosse.` }
      ];
    },
    p3() {
      const [d1, d2, d3, d4] = shuffle(D), s = d => { const a = rand(1, d - 2); return [a, rand(1, d - 1 - a)]; }, [a, b] = s(d1), [c, e] = s(d2), f = rand(2, d3 - 1), g = rand(1, f - 1), k = rand(1, d4 - 1), m = rand(1, 4);
      const MEMED = 'Calcule avec les nombres du haut. Le nombre du bas ne change pas.';
      const calc = (x, y, d, op) => { const r = op === '+' ? x + y : x - y; return { consigne: 'Calcule.', html: `${frac(x, d)} ${op} ${frac(y, d)} = ${trouFr('combien')}`, rep: [r, d], indice: MEMED, pourquoi: `${maj(nomFr(x, d))} ${op === '+' ? 'plus' : 'moins'} ${nomFr(y, d)}, c’est ${nomFr(r, d)}.` }; };
      const un = (x, d, voir) => ({ consigne: 'Complète pour faire 1.', fig: voir ? disque(d, premiers(x)) : '', html: `${frac(x, d)} + ${trouFr('combien')} = 1`, rep: [d - x, d], indice: `Il faut ${d} parts en tout.`, pourquoi: `${x} + ${d - x} = ${d}. Toutes les parts sont là.` });
      return [
        calc(a, b, d1, '+'), un(k, d4, true), calc(f, g, d3, '−'), calc(c, e, d2, '+'), un(m, 5),
        { consigne: 'Le goûter.', html: `Zoé mange ${frac(2, 6)} d’une brioche. Malo en mange ${frac(1, 6)}. Quelle fraction de la brioche ont-ils mangée ensemble ?<br>${trouFr()}`, gauche: true, rep: [3, 6], indice: MEMED, pourquoi: 'Deux sixièmes plus un sixième, c’est trois sixièmes.' }
      ];
    }
  };
  J.CONTENU('ce1/ch19', { carnet, exos });
})(window.MJ);
