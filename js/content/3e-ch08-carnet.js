/* Carnet de cours du chapitre 8 de 3e « Se repérer dans l'espace ».
   Un onglet par grande partie, sur le plan du cours de David ([cours]Reperage dans l'espace.tex) :
   I. Se repérer dans un pavé droit, II. Se repérer sur une sphère : la Terre.
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const { Pave, Globe, Planis, c3, v, geo, COL } = MJ.Esp;
  const C = MJ.CONTENT['3e/ch08'];
  const fig = svg => `<div class="g-fig">${svg}</div>`;
  const M = (n, p) => `${n}${c3(p)}`;

  /* Figures du cours */
  const fRepere = (() => {
    const R = Pave({ L: 4, P: 4, H: 2.5, u: 40, marge: 30, classe: 'g-svg' });
    return fig(R.svg(R.aretes() + R.axes() + R.noms()));
  })();
  const fPave = (() => {
    const R = Pave({ L: 4, P: 3, H: 2, u: 46, marge: 30, classe: 'g-svg' });
    return fig(R.svg(R.aretes() + R.graduations() + R.noms() + R.point(4, 1.5, 2, { nom: 'I', col: '#7048e8' }) + R.point(2, 1.5, 1, { nom: 'O', col: '#7048e8' })));
  })();
  const fLire = (() => {
    const R = Pave({ L: 4, P: 3, H: 2, u: 46, marge: 30, classe: 'g-svg' });
    return fig(R.svg(R.aretes(COL.ink, 2) + R.graduations() + R.chemin(3, 2, 1.5) + R.point(3, 2, 1.5, { nom: 'M' })));
  })();
  const fMouche = (() => {
    const R = Pave({ L: 5, P: 4, H: 3, u: 34, marge: 22, classe: 'g-svg' });
    return fig(R.svg(R.piece() + R.ombre(3, 2, 1.5) + R.chemin(3, 2, 1.5) + R.point(3, 2, 1.5, { nom: 'mouche', col: '#7048e8', taille: 14 })));
  })();
  const fGlobe = (() => {
    const G = Globe({ r: 120, lon0: 20, lat0: 22, cx: 140, cy: 140 });
    const lab = (t, x, y, col) => `<text x="${x}" y="${y}" font-family="Baloo 2" font-weight="800" font-size="15" fill="${col}" stroke="#fff" stroke-width="4" paint-order="stroke">${t}</text>`;
    const pN = G.P(90, 0), pS = G.P(-90, 0);
    return fig(G.svg(G.mer() + G.terres() + G.grille(30, { op: .45 })
      + `<path d="${G.parallele(45)}" fill="none" stroke="#1d6fa3" stroke-width="3"/>` + G.bord()
      + `<path d="M${pN.x} ${pN.y - 18} L${pS.x} ${pS.y + 18}" stroke="#1e3a4c" stroke-width="2" stroke-dasharray="5 4"/>`
      + lab('N', pN.x + 6, pN.y - 8, '#1e3a4c') + lab('S', pS.x + 6, pS.y + 16, '#1e3a4c')
      + lab('équateur', 186, 196, '#e5484d') + lab('parallèle', 178, 66, '#1d6fa3') + lab('Greenwich', 70, 120, '#2f9a5a')));
  })();
  const fLatLon = (() => {
    const R = Planis({ w: 480, h: 240 });
    const lat = 45, lon = -30, X = R.X(lon), Y = R.Y(lat);
    return fig(R.svg(R.carte({ pas: 15, pasEt: 30, taille: 10 })
      + `<path d="M${R.X(0)} ${Y} H${X}" stroke="#1d6fa3" stroke-width="3" stroke-dasharray="6 4"/><path d="M${X} ${R.Y(0)} V${Y}" stroke="#7048e8" stroke-width="3" stroke-dasharray="6 4"/>`
      + R.point(lat, lon, { r: 7 })
      + `<text x="${X - 8}" y="${Y - 10}" font-family="Baloo 2" font-weight="800" font-size="14" fill="#1e3a4c" stroke="#fff" stroke-width="4" paint-order="stroke" text-anchor="end">45° N ; 30° O</text>`, 'g-svg g-large'));
  })();
  const tab = lignes => `<table class="g-tab"><tr><th>Ville</th><th>Latitude</th><th>Longitude</th></tr>${lignes.map(([n, la, lo]) => `<tr><td>${n}</td><td>${la}</td><td>${lo}</td></tr>`).join('')}</table>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Se repérer dans un pavé droit', court: 'Pavé droit',
      blocs: [
        { t: 'ex', titre: 'Activité : le drone livreur', html:
          `<p>Pour livrer un colis au 4<sup>e</sup> étage d’un immeuble, un drone a besoin de <strong>trois</strong> informations : deux pour sa position « sur la carte » et une pour la <strong>hauteur</strong>.</p>
           <p>Dans le plan, deux nombres suffisent pour repérer un point ; <strong>dans l’espace, il en faut trois</strong>.</p>` },
        { t: 'ex', titre: 'Situation : la mouche dans la chambre', html:
          `<div class="g-fig-ligne">${fMouche}
           <p>Pour dire où est la mouche, on part d’un coin du sol : « avance de 3 m le long du mur, puis de 2 m le long de l’autre mur, puis monte de 1,5 m ».<br>
           Trois nombres, dans un ordre fixé et avec un point de départ fixé : c’est un <strong>repère de l’espace</strong>. La mouche a pour coordonnées <strong>(3 ; 2 ; 1,5)</strong>.</p></div>` },
        { t: 'def', titre: 'Repère de l’espace', html:
          `<div class="g-fig-ligne">${fRepere}
           <div><p>Un pavé droit dont un sommet A est choisi comme <strong>origine</strong> définit un repère de l’espace, avec trois axes gradués :</p>
           <ul><li>l’axe des <strong>abscisses</strong> (la longueur) ;</li><li>l’axe des <strong>ordonnées</strong> (la profondeur) ;</li><li>l’axe des <strong>altitudes</strong> ou <strong>cotes</strong> (la hauteur).</li></ul>
           <p>Tout point M est repéré par <strong>trois coordonnées</strong> : on note <strong>M(${v('x')} ; ${v('y')} ; ${v('z')})</strong>, toujours dans cet ordre.</p></div></div>` },
        { t: 'ex', titre: 'Un pavé droit de 4 cm × 3 cm × 2 cm', html:
          `<p>Le pavé ABCDEFGH a pour longueur AB = 4 cm, profondeur AD = 3 cm et hauteur AE = 2 cm. L’origine est A et l’unité est 1 cm sur chaque axe.</p>
           <div class="g-fig-ligne">${fPave}
           <div class="g-coords">${[['A', [0, 0, 0]], ['B', [4, 0, 0]], ['C', [4, 3, 0]], ['D', [0, 3, 0]], ['E', [0, 0, 2]], ['F', [4, 0, 2]], ['G', [4, 3, 2]], ['H', [0, 3, 2]]].map(([n, p]) => `<span>${M(n, p)}</span>`).join('')}</div></div>
           <p>Les points de la face du dessous ABCD ont une <strong>altitude nulle</strong> ; ceux de la face du dessus EFGH ont une altitude égale à la <strong>hauteur</strong> (ici 2).</p>` },
        { t: 'meth', titre: 'Lire les coordonnées d’un point', html:
          `<div class="g-fig-ligne">${fLire}
           <p>On « part » de l’origine A et on compte successivement le déplacement selon la longueur (<span class="g-x">${v('x')}</span>), puis selon la profondeur (<span class="g-y">${v('y')}</span>), puis selon la hauteur (<span class="g-z">${v('z')}</span>).<br>
           Ici : on avance de 3, on s’enfonce de 2, on monte de 1,5 : <strong>M(3 ; 2 ; 1,5)</strong>.</p></div>` },
        { t: 'ex', titre: 'Le centre et les milieux', html:
          `<p>Dans le même pavé (AB = 4 cm, AD = 3 cm, AE = 2 cm, unité 1 cm) :</p>
           <ul><li>le milieu I de [FG] : on avance de 4, on s’enfonce de 1,5 et on monte de 2 : <strong>I(4 ; 1,5 ; 2)</strong> ;</li>
           <li>le centre O du pavé : <strong>O(2 ; 1,5 ; 1)</strong> (chaque coordonnée est la <strong>moitié</strong> de la dimension correspondante).</li></ul>` },
        { t: 'att', titre: 'L’ordre compte', html:
          `<p>(3 ; 2 ; 1) et (2 ; 3 ; 1) ne désignent pas le même point ! On écrit toujours l’abscisse, puis l’ordonnée, puis l’altitude.</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Se repérer sur une sphère : la Terre', court: 'Sphère terrestre',
      blocs: [
        { t: 'ex', titre: 'Situation : le message de détresse', html:
          `<p>Un bateau en panne au milieu de l’océan envoie un message radio. Pas de rue, pas de numéro : le marin donne deux angles lus sur son GPS, « 45° Nord, 30° Ouest ».</p>
           <p>Sur une sphère comme la Terre, on ne se repère pas avec des longueurs mais avec deux <strong>angles</strong> : la latitude et la longitude.</p>` },
        { t: 'def', titre: 'Équateur, méridiens, parallèles', html:
          `<div class="g-fig-ligne">${fGlobe}
           <div><p>On assimile la Terre à une <strong>sphère</strong> de centre O et de rayon environ <strong>6 370 km</strong>.</p>
           <ul><li>L’<strong>axe des pôles</strong> relie le pôle Nord et le pôle Sud.</li>
           <li>L’<strong>équateur</strong> est le grand cercle perpendiculaire à l’axe des pôles ; il partage la Terre en deux hémisphères (Nord et Sud).</li>
           <li>Les <strong>parallèles</strong> sont les cercles parallèles à l’équateur.</li>
           <li>Les <strong>méridiens</strong> sont les demi-cercles qui joignent les deux pôles. Le méridien de référence passe par <strong>Greenwich</strong> (Londres).</li></ul></div></div>` },
        { t: 'def', titre: 'Latitude et longitude', html:
          `<p>Tout point de la surface de la Terre est repéré par deux <strong>coordonnées géographiques</strong>, exprimées en degrés :</p>
           <ul><li>la <strong>latitude</strong> : angle entre l’équateur et le point, mesuré sur son méridien ; elle va de 0° à 90° <strong>Nord</strong> ou <strong>Sud</strong> ;</li>
           <li>la <strong>longitude</strong> : angle entre le méridien de Greenwich et le méridien du point ; elle va de 0° à 180° <strong>Est</strong> ou <strong>Ouest</strong>.</li></ul>
           <p>On écrit <strong>d’abord la latitude, puis la longitude</strong>.</p>
           ${fLatLon}
           <p class="g-legende">Sur ce planisphère, le point orange est à 45° au nord de l’équateur (en rouge) et à 30° à l’ouest du méridien de Greenwich (en vert) : ${geo(45, -30)}.</p>` },
        { t: 'ex', titre: 'Exemples de villes', html:
          `${tab([['Paris', '49° N', '2° E'], ['New York', '41° N', '74° O'], ['Sydney', '34° S', '151° E'], ['Quito (Équateur)', '0°', '78° O']])}
           <p>Quito est sur l’équateur : sa latitude est nulle. Paris et New York sont dans l’hémisphère Nord ; Sydney dans l’hémisphère Sud.</p>` },
        { t: 'ret', titre: 'Grand cercle', html:
          `<p>Un <strong>grand cercle</strong> est un cercle tracé sur la sphère qui a le même centre et le même rayon que la sphère (l’équateur, ou deux méridiens opposés). Les parallèles autres que l’équateur ne sont pas des grands cercles : leur rayon est plus petit.</p>
           <p><strong>Le chemin le plus court entre deux points de la sphère suit un arc de grand cercle</strong> : c’est la route des avions.</p>` },
        { t: 'ex', titre: 'La longueur de l’équateur et d’un parallèle', html:
          `<p>Équateur : 2π × 6 370 ≈ <strong>40 000 km</strong>.<br>
           Le parallèle de latitude 60° N a un rayon de 6 370 × cos 60° = 3 185 km : sa longueur est environ <strong>20 000 km</strong>. Il est deux fois plus court que l’équateur.</p>` }
      ]
    }
  ];
})(window.MJ);
