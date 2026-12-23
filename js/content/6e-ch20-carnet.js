/* Carnet de cours du chapitre 20 de 6e « Pavé droit et volume ».
   Source : la leçon de David « [cours]Pave droit et volume » (Drive, Mes cours de collège, 6e).
   Le carnet suit son plan, ses situations et ses exemples : I. Le pavé droit et le cube, II. Volume. */
(function (MJ) {
  const C = MJ.CONTENT['6e/ch20'];
  const { v } = MJ.Aire;
  const { boite, carton, plein, INK, BLEU } = MJ.Dem;
  const { aplat, patronPave, deCarres } = MJ.Bati;
  const V = v('V'), L = v('L'), l = v('ℓ'), h = v('h'), c = v('c'), it = t => `<tspan class="cb-it">${t}</tspan>`;
  const deux = (...f) => `<div class="dm-cote">${f.map(x => `<div>${x}</div>`).join('')}</div>`;

  /* Le cube en trois étapes : face avant, fuyantes, face arrière */
  const etape = n => {
    const t = d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`, p = d => `<path d="${d}" fill="none" stroke="#8a7766" stroke-width="2.4" stroke-dasharray="6 5"/>`;
    return `<svg class="dm-fig" viewBox="-4 -40 104 108" style="--w:104px" role="img" aria-label="Étape ${n} du dessin d’un cube">${n > 1 ? p(n > 2 ? 'M0 64 L30 34 H94 M30 34 V-30' : 'M0 64 L30 34') + t('M0 0 L30 -30 M64 0 L94 -30 M64 64 L94 34') : ''}${n > 2 ? t('M30 -30 H94 V34') : ''}${t('M0 0 H64 V64 H0 Z')}</svg>`;
  };
  const patron = aplat(patronPave(4, 3, 2), { px: 230, py: 170, couleur: f => (f.base ? '#9ed0ee' : f.lat % 2 ? '#f6d3a0' : '#e9b779'), dessus: i => `<text y="6" text-anchor="middle" class="dm-lab" font-size="15" fill="${INK}">${['3 × 2', '4 × 2', '3 × 2', '4 × 2', '4 × 3', '4 × 3'][i]}</text>`, aria: 'Patron d’un pavé droit : deux rectangles de 4 sur 3, deux de 4 sur 2, deux de 3 sur 2' });
  const cube1 = aplat(deCarres([[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]]), { px: 130, py: 110, couleur: () => '#f6d3a0' });
  const cube2 = aplat(deCarres([[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]]), { px: 130, py: 110, couleur: () => '#f6d3a0' });

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Le pavé droit et le cube', court: 'Pavé droit et cube',
      blocs: [
        { t: 'ex', titre: 'Autour de nous', html: '<p>Une boîte à chaussures, une brique de lait, un dé à jouer, un <strong>carton de déménagement</strong>… ont tous la forme d’un <strong>pavé droit</strong>. Le dé est un pavé droit particulier : un <strong>cube</strong>.</p>' },
        { t: 'def', titre: 'Pavé droit et cube', html:
          `${deux(boite(4, 3, 2.2, { lettres: 'ABCDEFGH', face: 'avant', px: 220, py: 140 }), `<p>Un <strong>pavé droit</strong> est un solide qui a :</p><ul><li><strong>6 faces</strong> qui sont des rectangles ; les faces opposées sont identiques ;</li><li><strong>12 arêtes</strong> (les côtés des faces) ;</li><li><strong>8 sommets</strong>.</li></ul>`)}
           <p>Ses trois dimensions sont la <strong>longueur</strong>, la <strong>largeur</strong> et la <strong>hauteur</strong>.</p><p>Un <strong>cube</strong> est un pavé droit dont les 6 faces sont des carrés : ses 12 arêtes ont la même longueur.</p>` },
        { t: 'ex', titre: 'Sur le pavé ABCDEFGH', html:
          `${deux(boite(4, 3, 2.2, { lettres: 'ABCDEFGH', face: 'avant', lab: { L: 'longueur', l: 'largeur', h: 'hauteur' }, fs: 14, px: 200, py: 130 }), '<ul><li>ABFE est une face (en bleu). La face opposée est DCGH.</li><li>[AB], [BC] et [AE] sont des arêtes.</li><li>[AE], [BF], [CG] et [DH] ont la même longueur : la hauteur.</li></ul>')}` },
        { t: 'prop', titre: 'La perspective cavalière', html: '<p>On dessine la face avant en <strong>vraie grandeur</strong>, puis :</p><ul><li>les arêtes parallèles restent <strong>parallèles</strong> ;</li><li>les arêtes qui partent vers l’arrière (les <strong>fuyantes</strong>) sont tracées en oblique et <strong>raccourcies</strong> ;</li><li>les arêtes <strong>cachées</strong> sont tracées en <strong>pointillés</strong>.</li></ul>' },
        { t: 'meth', titre: 'Dessiner un cube en 3 étapes', html: `<div class="dm-etapes"><figure>${etape(1)}<figcaption>1. face avant</figcaption></figure><figure>${etape(2)}<figcaption>2. fuyantes</figcaption></figure><figure>${etape(3)}<figcaption>3. face arrière</figcaption></figure></div>` },
        { t: 'def', titre: 'Patron', html: '<p>Un <strong>patron</strong> est une figure plane, d’un seul morceau, qui permet de fabriquer le solide par pliage, <strong>sans superposition</strong>.</p><p>Un patron de pavé droit est formé de 6 rectangles, identiques deux à deux. Un patron de cube est formé de 6 carrés.</p>' },
        { t: 'ex', titre: 'Déplier un carton', html: `${patron}<p>Pavé droit de 4 cm, 3 cm et 2 cm : les faces de la même couleur sont opposées, donc identiques.</p>${deux(cube1, cube2)}<p>Deux patrons du cube. Il en existe <strong>11</strong> différents !</p>` },
        { t: 'att', titre: 'Les côtés qui se rejoignent', html: '<p>Dans un patron de pavé droit, les côtés qui se rejoignent au pliage doivent avoir la <strong>même longueur</strong>.</p>' }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Volume', court: 'Volume',
      blocs: [
        { t: 'ex', titre: 'Le carton de jouets', html: '<p>Pour savoir quelle boîte contient le plus de jouets, on compare la place qu’elles occupent : leur <strong>volume</strong>. On compte combien de cubes unités on peut ranger dedans.</p>' },
        { t: 'def', titre: 'Volume', html: `${deux(boite(1, 1, 1, { px: 80, py: 80, lab: { L: '1 cm', l: '1 cm', h: '1 cm' }, fs: 15 }), '<p>Le <strong>volume</strong> d’un solide est la mesure de l’<strong>espace</strong> qu’il occupe.</p><p>Un cube de 1 cm d’arête a un volume de <strong>1 centimètre cube</strong>, noté <strong>1 cm³</strong>.</p>')}` },
        { t: 'ex', titre: 'Compter couche par couche', html: `${deux(plein(4, 2, 3, { px: 170, py: 140 }), '<p>Ce pavé est formé de cubes de 1 cm d’arête.</p><p>Couche du bas : 4 × 2 = 8 cubes.<br>Il y a 3 couches : 8 × 3 = 24 cubes.</p><p>Son volume est <strong>24 cm³</strong>.</p>')}` },
        { t: 'prop', titre: 'Les formules', html: deux(
          `${boite(4, 2.6, 2.2, { lab: { L: it('L'), l: it('ℓ'), h: it('h') }, px: 160, py: 110, fs: 21 })}<p class="c-big">${V} = ${L} × ${l} × ${h}</p>`,
          `${boite(1, 1, 1, { lab: { L: it('c') }, px: 110, py: 110, fs: 21 })}<p class="c-big">${V} = ${c} × ${c} × ${c}</p>`) },
        { t: 'ex', titre: 'Exemples', html: `<ul><li>Boîte à chaussures de 30 cm sur 18 cm sur 12 cm :<br>${V} = 30 × 18 × 12 = <strong>6 480 cm³</strong>.</li><li>Dé de 1,5 cm d’arête :<br>${V} = 1,5 × 1,5 × 1,5 = <strong>3,375 cm³</strong>.</li></ul>` },
        { t: 'att', titre: 'La même unité partout', html: `<p>Pavé de 2 m sur 50 cm sur 1 m : on convertit d’abord 50 cm = 0,5 m.</p><p>${V} = 2 × 0,5 × 1 = <strong>1 m³</strong>.</p>` },
        { t: 'prop', titre: 'Unités de volume et contenance', html:
          `${deux(boite(1, 1, 1, { px: 110, py: 110, lab: { L: '1 dm = 10 cm' }, fs: 15 }), '<p>Un cube de 1 dm d’arête contient 10 × 10 × 10 cubes de 1 cm³ :</p><p class="c-big">1 dm³ = 1 000 cm³</p><p class="c-big">1 m³ = 1 000 dm³</p>')}
           <p>Lien avec les contenances :</p><p class="c-big">1 dm³ = 1 L &nbsp; et &nbsp; 1 cm³ = 1 mL</p>` },
        { t: 'ex', titre: 'L’aquarium', html: `${deux(carton([50, 30, 40], 'cm', { verre: true, eau: 1, px: 170, py: 130 }), `<p>${V} = 50 × 30 × 40 = 60 000 cm³ = 60 dm³.</p><p>Il peut contenir <strong>60 L</strong> d’eau.</p>`)}<p class="dm-q">→ Une canette de 33 cL contient 330 mL, soit 330 cm³.</p>` }
      ]
    }
  ];
})(window.MJ);
