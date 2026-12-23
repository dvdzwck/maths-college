/* Carnet de cours du chapitre 16 de 6e « Aires et périmètres ».
   Source : la leçon de David « [cours]Aires et perimetres » (Drive, Mes cours de collège, 6e).
   Le carnet suit son plan, ses situations et ses exemples : I. Périmètres, II. Aires, III. Ne pas confondre aire et périmètre. */
(function (MJ) {
  const C = MJ.CONTENT['6e/ch16'];
  const { v } = MJ.Aire;
  const { fig, rect, elle, piste, tableau } = MJ.Cab;
  const P = v('P'), A = v('A'), c = v('c'), L = v('L'), l = v('ℓ'), d = v('d'), r = v('r');
  const INK = '#3b2a1a', svgv = t => `<tspan class="cb-it">${t}</tspan>`;
  const deux = (...f) => `<div class="cb-cote">${f.map(x => `<div>${x}</div>`).join('')}</div>`;

  const cercle = `<svg class="cb-fig" viewBox="0 0 170 150" style="max-width:170px" role="img" aria-label="Cercle avec un diamètre d et un rayon r"><circle cx="85" cy="75" r="62" fill="#f6e2b8" stroke="${INK}" stroke-width="3.5"/><path d="M23 75 H147" stroke="#1d5fbf" stroke-width="3.5"/><path d="M85 75 L116 21" stroke="#c22f2f" stroke-width="3.5"/><circle cx="85" cy="75" r="4" fill="${INK}"/>
    <text x="52" y="68" text-anchor="middle" class="cb-lab" font-size="22" fill="#1d5fbf">${svgv('d')}</text><text x="90" y="44" text-anchor="middle" class="cb-lab" font-size="22" fill="#c22f2f">${svgv('r')}</text></svg>`;
  /* La figure du cours : 14 carreaux entiers et 2 demi-carreaux */
  const quinze = `<svg class="cb-fig" viewBox="-6 -6 222 132" style="max-width:240px" role="img" aria-label="Figure de 14 carreaux et 2 demi-carreaux">${(() => { let g = ''; for (let x = 0; x <= 7; x++) g += `M${x * 30} 0 V120 `; for (let y = 0; y <= 4; y++) g += `M0 ${y * 30} H210 `; return `<path d="M30 120 H150 L180 90 V30 H60 L30 0 Z" fill="#f0b95f"/><path d="${g}" stroke="#8f8a78" stroke-width="1.2"/><path d="M30 120 H150 L180 90 V30 H60 L30 0 Z" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`; })()}</svg>`;
  const tangram = `<svg class="cb-fig" viewBox="-4 -4 262 88" style="max-width:270px" role="img" aria-label="Un carré et un bateau faits avec les deux mêmes triangles"><g fill="#f6c453" stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M0 0 H80 V80 H0 Z M0 80 L80 0"/><path d="M95 80 H175 V0 Z"/><path d="M175 80 H255 L175 0 Z"/></g></svg>`;
  const cent = `<svg class="cb-fig" viewBox="-4 -4 158 184" style="max-width:158px" role="img" aria-label="Un carré de 1 dm de côté partagé en 100 carrés de 1 cm²">${(() => { let g = ''; for (let i = 0; i <= 10; i++) g += `M${i * 15} 0 V150 M0 ${i * 15} H150 `; return `<rect width="150" height="150" fill="#fff8e6"/><rect y="135" width="15" height="15" fill="#e2574c"/><path d="${g}" stroke="#8f8a78" stroke-width="1"/><rect width="150" height="150" fill="none" stroke="${INK}" stroke-width="3.5"/>`; })()}<text x="75" y="172" text-anchor="middle" class="cb-lab" font-size="17">1 dm = 10 cm</text></svg>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Périmètres', court: 'Périmètres',
      blocs: [
        { t: 'ex', titre: 'Le tour du terrain', html:
          `<p>Pour s’échauffer, les élèves font le tour d’un terrain de handball de 40 m sur 20 m.</p>${fig(rect(40, 20), { labels: ['40 m', '20 m', '40 m', '20 m'], w: 200, fond: '#bfe0a0' })}
           <p class="cb-q">→ 40 + 20 + 40 + 20 = 120 m : c’est le périmètre du terrain.</p>` },
        { t: 'def', titre: 'Périmètre', html:
          `<p>Le <strong>périmètre</strong> d’une figure est la <strong>longueur de son contour</strong>. Il s’exprime avec une unité de longueur (m, cm, km…).</p><p>Pour un polygone, c’est la somme des longueurs de ses côtés.</p>` },
        { t: 'prop', titre: 'Carré et rectangle', html: deux(
          `${fig(rect(1, 1), { labels: ['', '', svgv('c'), ''], w: 90, h: 90, fs: 22 })}<p class="c-big">${P} = 4 × ${c}</p>`,
          `${fig(rect(5, 3), { labels: ['', svgv('ℓ'), svgv('L'), ''], w: 150, h: 90, fs: 22 })}<p class="c-big">${P} = 2 × (${L} + ${l})</p>`) },
        { t: 'ex', titre: 'Exemples', html:
          `<ul><li>Carré de côté 7,5 cm : ${P} = 4 × 7,5 = <strong>30 cm</strong>.</li><li>Rectangle de 12 m sur 4,5 m : ${P} = 2 × (12 + 4,5) = 2 × 16,5 = <strong>33 m</strong>.</li></ul>` },
        { t: 'ex', titre: 'La roue du vélo', html:
          `<p>On enroule une ficelle autour d’objets ronds et on mesure leur diamètre.</p>
           <table class="cb-tab"><tbody><tr><th>Objet</th><td>pièce de 2 €</td><td>assiette</td><td>roue de vélo</td></tr><tr><th>Diamètre ${d}</th><td>2,6 cm</td><td>24 cm</td><td>70 cm</td></tr><tr><th>Périmètre ${P}</th><td>8,2 cm</td><td>75,4 cm</td><td>220 cm</td></tr><tr><th>${P} ÷ ${d}</th><td>≈ 3,15</td><td>≈ 3,14</td><td>≈ 3,14</td></tr></tbody></table>
           <p class="cb-q">→ Le périmètre est toujours un peu plus de 3 fois le diamètre.</p>` },
        { t: 'prop', titre: 'Périmètre d’un cercle', html:
          `<div class="cb-cote"><div>${cercle}</div><div><p>Le périmètre d’un cercle est <strong>proportionnel</strong> à son diamètre. Le coefficient est un nombre noté <strong>π</strong> (« pi »), qui vaut environ <strong>3,14</strong>.</p>
           <p class="c-big">${P} = π × ${d}</p><p class="c-big">${P} = 2 × π × ${r}</p></div></div><p>π n’est pas un nombre décimal : on utilise une valeur approchée (3,14) ou la touche π de la calculatrice.</p>` },
        { t: 'ex', titre: 'La piscine ronde', html: `<p>Une piscine ronde a un diamètre de 5 m. Son tour mesure ${P} = π × 5 ≈ 3,14 × 5 = <strong>15,7 m</strong>.</p>` },
        { t: 'ex', titre: 'Figure composée : la piste d’athlétisme', html:
          `<p>Une piste est formée de deux lignes droites de 80 m et de deux demi-cercles de diamètre 40 m.</p>${piste(80, 40, 'm', { guirlande: false })}
           <p>Les deux demi-cercles forment un cercle entier : π × 40 ≈ 125,6 m.</p><p class="cb-q">→ Périmètre : 80 + 80 + 125,6 = 285,6 m.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Aires', court: 'Aires',
      blocs: [
        { t: 'ex', titre: 'Le tangram', html: `<p>Avec les mêmes pièces, on peut fabriquer un carré ou un « bateau ».</p>${tangram}<p class="cb-q">→ Ces deux figures n’ont pas la même forme, mais elles occupent la même surface.</p>` },
        { t: 'def', titre: 'Aire', html: '<p>L’<strong>aire</strong> d’une figure est la mesure de la <strong>surface</strong> qu’elle occupe.</p><p>Deux figures obtenues l’une à partir de l’autre par découpage et recollement ont la <strong>même aire</strong>.</p>' },
        { t: 'def', titre: 'Unités d’aire', html: '<p>Un <strong>centimètre carré</strong> (1 cm²) est l’aire d’un carré de 1 cm de côté. De même, 1 dm² est l’aire d’un carré de 1 dm de côté et 1 m² celle d’un carré de 1 m de côté.</p>' },
        { t: 'ex', titre: 'Compter les carreaux', html: `<p>1 carreau représente 1 cm².</p>${quinze}<p>La figure contient 14 carreaux entiers et 2 demi-carreaux, soit 14 + 1 = 15 carreaux : son aire est <strong>15 cm²</strong>.</p>` },
        { t: 'ex', titre: 'Combien de petits carrés ?', html: `<div class="cb-cote"><div>${cent}</div><div><p>Un carré de 1 dm de côté, c’est un carré de 10 cm de côté : il contient 10 × 10 = 100 carrés de 1 cm².</p><p class="cb-q">→ 1 dm² = 100 cm², et non pas 10 cm² !</p></div></div>` },
        { t: 'prop', titre: 'Convertir des aires', html:
          `<p>Chaque unité d’aire vaut <strong>100 fois</strong> l’unité immédiatement inférieure.</p>
           <ul><li>1 m² = 100 dm² ; &nbsp; 1 dm² = 100 cm² ; &nbsp; 1 cm² = 100 mm²</li><li>1 cm² = 0,01 dm² ; &nbsp; 1 dm² = 0,01 m²</li></ul>
           <p>Dans le tableau de conversion, on met <strong>deux chiffres par colonne</strong>.</p>${tableau(3.25, 0, 2)}<p class="c-big">3,25 m² = 325 dm² = 32 500 cm²</p>` },
        { t: 'prop', titre: 'Aire d’un carré, d’un rectangle', html:
          `<div class="cb-cote"><div>${fig(rect(5, 3), { grille: true, w: 170, h: 110 })}<p>3 rangées de 5 carrés de 1 cm² : 5 × 3 = 15 cm².</p></div><div><p>Carré de côté ${c} :</p><p class="c-big">${A} = ${c} × ${c}</p><p>Rectangle de longueur ${L} et de largeur ${l} :</p><p class="c-big">${A} = ${L} × ${l}</p></div></div>` },
        { t: 'att', titre: 'La même unité partout', html: `<p>Les longueurs doivent être dans la <strong>même unité</strong> : si elles sont en cm, l’aire est en cm².</p><p>Rectangle de 4 m sur 80 cm : 80 cm = 0,8 m, donc ${A} = 4 × 0,8 = <strong>3,2 m²</strong>.</p>` },
        { t: 'meth', titre: 'Figure composée : la chambre en L', html:
          `<div class="cb-cote"><div>${fig(elle(5, 5, 3, 2), { labels: ['2 m', '', '', '3 m', '5 m', '5 m'], w: 150, h: 150, pieces: [{ pts: [[0, 2], [5, 2], [5, 5], [0, 5]], c: '#8ec5e8', n: 1 }, { pts: [[0, 0], [2, 0], [2, 2], [0, 2]], c: '#f7c948', n: 2 }] })}</div>
           <div><p><strong>On découpe</strong> en deux rectangles : 5 × 3 = 15 m² et 2 × 2 = 4 m².<br>Aire totale : 15 + 4 = <strong>19 m²</strong>.</p><p><strong>Ou on enlève</strong> le morceau qui manque : 5 × 5 − 3 × 2 = 25 − 6 = <strong>19 m²</strong>.</p></div></div>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Ne pas confondre aire et périmètre', court: 'Aire ou périmètre ?',
      blocs: [
        { t: 'ret', titre: '', html: deux(
          `<p class="cb-titre-per">Périmètre</p><p>C’est une <strong>longueur</strong> (m, cm…) : la longueur de la clôture, du ruban, de la plinthe.</p>`,
          `<p class="cb-titre-aire">Aire</p><p>C’est une <strong>surface</strong> (m², cm²…) : la quantité de peinture, de moquette, de gazon.</p>`) },
        { t: 'ret', titre: '', html:
          `<p>Deux figures peuvent avoir le <strong>même périmètre</strong> et des aires différentes, et inversement.</p>${deux(
            `${fig(rect(4, 4), { grille: true, w: 110, h: 110, fond: '#a9d98a' })}<p class="cb-centre">${P} = 16 &nbsp; ${A} = 16</p>`, `${fig(rect(5, 2), { grille: true, w: 137, h: 110, fond: '#f0b95f' })}<p class="cb-centre">${P} = 14 &nbsp; ${A} = 10</p>`)}` },
        { t: 'ex', titre: 'Même aire, périmètres différents', html:
          `${deux(`${fig(rect(4, 3), { grille: true, w: 110, h: 110 })}<p class="cb-centre">${A} = 12 &nbsp; ${P} = 14</p>`, `${fig(rect(6, 2), { grille: true, w: 165, h: 110 })}<p class="cb-centre">${A} = 12 &nbsp; ${P} = 16</p>`)}<p class="cb-q">→ Le même plancher de 12 carreaux, mais pas la même longueur de barrière !</p>` },
        { t: 'att', titre: 'Si on double le côté d’un carré', html: '<p>Son périmètre est multiplié par 2, mais son aire est multipliée par <strong>4</strong>.</p><p>Côté 1 cm : périmètre 4 cm, aire 1 cm². Côté 2 cm : périmètre 8 cm, aire 4 cm².</p>' },
        { t: 'meth', titre: 'Que faut-il calculer ?', html: '<ul><li>On suit le <strong>bord</strong> (clôturer, border, faire le tour) : c’est le <strong>périmètre</strong>.</li><li>On <strong>recouvre</strong> (peindre, carreler, semer) : c’est l’<strong>aire</strong>.</li></ul>' }
      ]
    }
  ];
})(window.MJ);
