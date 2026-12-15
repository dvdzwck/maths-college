/* Carnet de cours du chapitre 4 de 6e « Droites parallèles et perpendiculaires ».
   Un onglet par grande partie, sur le plan de la séquence 4 du cahier de leçon de David
   (positions relatives, tracés à l'équerre, propriétés, notations et codage).
   Types de blocs : def (définition), prop (propriété), meth (méthode), ex (exemple), att (attention), ret (à retenir). */
(function (MJ) {
  const { fig } = MJ.Geo;
  const C = MJ.CONTENT['6e/ch04'];
  const F = (o) => `<div class="c-geo">${fig(Object.assign({ w: 240, h: 150, classe: 'c-geo-svg' }, o))}</div>`;

  C.carnet = [
    {
      id: 'p1', num: 'I', titre: 'Positions relatives de deux droites', court: 'Positions',
      blocs: [
        { t: 'def', titre: 'Droites sécantes', html:
          `<div class="c-fig">${F({ droites: [{ x: 120, y: 75, a: 25, nom: '(d1)' }, { x: 120, y: 75, a: 130, nom: '(d2)', cote: -1 }], points: [{ x: 120, y: 75, nom: 'A', dx: -4, dy: 22 }] })}
           <p>Deux droites sont <strong>sécantes</strong> lorsqu’elles se coupent en <strong>un seul point</strong>.
           Ce point s’appelle leur <strong>point d’intersection</strong>.</p></div>
           <p>Ici, les droites (d1) et (d2) sont sécantes en A : A est leur point d’intersection.</p>` },
        { t: 'def', titre: 'Droites perpendiculaires', html:
          `<div class="c-fig">${F({ droites: [{ x: 120, y: 75, a: 15, nom: '(d1)' }, { x: 120, y: 75, a: 105, nom: '(d2)', cote: -1 }], codes: [[0, 1]] })}
           <p>Deux droites sont <strong>perpendiculaires</strong> lorsqu’elles se coupent en formant un <strong>angle droit</strong>.</p></div>
           <p>On écrit <strong>(d1) ⊥ (d2)</strong> et on lit « (d1) est perpendiculaire à (d2) ». Deux droites perpendiculaires sont donc aussi sécantes.</p>` },
        { t: 'def', titre: 'Droites parallèles', html:
          `<div class="c-fig">${F({ droites: [{ x: 120, y: 55, a: 18, nom: '(d1)' }, { x: 120, y: 98, a: 18, nom: '(d2)', cote: -1 }] })}
           <p>Deux droites sont <strong>parallèles</strong> lorsqu’elles ne se coupent pas, même si on les prolonge : elles n’ont <strong>aucun point commun</strong>.</p></div>
           <p>On écrit <strong>(d1) // (d2)</strong> et on lit « (d1) est parallèle à (d2) ». Les deux rails d’une voie ferrée sont parallèles.</p>` },
        { t: 'ret', titre: 'Deux droites sont…', html:
          `<p>soit <strong>sécantes</strong> (un seul point commun), et parfois <strong>perpendiculaires</strong> (si l’angle est droit) ;<br>
           soit <strong>parallèles</strong> (aucun point commun).</p>` }
      ]
    },
    {
      id: 'p2', num: 'II', titre: 'Tracer avec la règle et l’équerre', court: 'Tracés',
      blocs: [
        { t: 'meth', titre: 'Tracer la perpendiculaire à (d) passant par A', html:
          `<div class="c-fig">${F({ grille: 15, droites: [{ x: 60, y: 120, a: 20, nom: '(d)' }, { x: 150, y: 45, a: 110, nom: '(d’)', cote: -1, col: '#e8590c' }], codes: [[0, 1]], points: [{ x: 150, y: 45, nom: 'A' }] })}
           <p>1. On place un côté de l’angle droit de l’<strong>équerre</strong> le long de la droite (d).<br>
           2. On fait <strong>glisser</strong> l’équerre le long de (d) jusqu’à ce que l’autre côté de l’angle droit passe par A.<br>
           3. On trace la droite le long de ce côté, puis on la prolonge à la règle.<br>
           4. On code l’angle droit.</p></div>` },
        { t: 'meth', titre: 'Tracer la parallèle à (d) passant par A', html:
          `<div class="c-fig">${F({ grille: 15, droites: [{ x: 60, y: 120, a: 20, nom: '(d)' }, { x: 150, y: 45, a: 110, nom: '(Δ)', cote: -1, col: '#999', dash: true }, { x: 150, y: 45, a: 20, nom: '(d’)', col: '#e8590c' }], codes: [[0, 1], [2, 1]], points: [{ x: 150, y: 45, nom: 'A', dx: 6, dy: 18 }] })}
           <p>1. On trace la droite (Δ) perpendiculaire à (d) passant par A (en pointillés).<br>
           2. On trace la droite (d’) perpendiculaire à (Δ) passant par A.<br>
           3. (d’) est parallèle à (d) : deux droites perpendiculaires à une même droite sont parallèles.</p></div>` },
        { t: 'prop', titre: 'Une seule droite possible', html:
          `<p>Par un point A donné, on peut tracer <strong>une seule</strong> droite perpendiculaire à (d), et <strong>une seule</strong> droite parallèle à (d).</p>` },
        { t: 'att', titre: 'On vérifie avec l’équerre', html:
          `<p>À l’œil, deux droites peuvent <em>sembler</em> perpendiculaires sans l’être. Pour vérifier qu’un angle est droit, on utilise l’<strong>équerre</strong>.</p>` }
      ]
    },
    {
      id: 'p3', num: 'III', titre: 'Propriétés des droites parallèles et perpendiculaires', court: 'Propriétés',
      blocs: [
        { t: 'prop', titre: 'Propriété 1', html:
          `<div class="c-fig">${F({ droites: [{ x: 120, y: 40, a: 8, nom: '(d1)' }, { x: 120, y: 112, a: 8, nom: '(d2)' }, { x: 110, y: 75, a: 8, nom: '(d3)', col: '#2c7a4b', cote: -1 }] })}
           <p>Si deux droites sont <strong>parallèles à une même droite</strong>, alors elles sont <strong>parallèles</strong> entre elles.</p></div>
           <p class="c-big">(d1) // (d3) et (d2) // (d3), donc (d1) // (d2).</p>` },
        { t: 'prop', titre: 'Propriété 2', html:
          `<div class="c-fig">${F({ droites: [{ x: 80, y: 75, a: 100, nom: '(d1)' }, { x: 160, y: 75, a: 100, nom: '(d2)' }, { x: 120, y: 82, a: 10, nom: '(d3)', col: '#2c7a4b', cote: -1 }], codes: [[0, 2], [1, 2]] })}
           <p>Si deux droites sont <strong>perpendiculaires à une même droite</strong>, alors elles sont <strong>parallèles</strong> entre elles.</p></div>
           <p class="c-big">(d1) ⊥ (d3) et (d2) ⊥ (d3), donc (d1) // (d2).</p>` },
        { t: 'prop', titre: 'Propriété 3', html:
          `<div class="c-fig">${F({ droites: [{ x: 120, y: 45, a: 10, nom: '(d1)' }, { x: 120, y: 108, a: 10, nom: '(d2)' }, { x: 130, y: 75, a: 100, nom: '(d3)', col: '#2c7a4b', cote: -1 }], codes: [[0, 2], [1, 2]] })}
           <p>Si deux droites sont <strong>parallèles</strong> et si une troisième droite est <strong>perpendiculaire à l’une</strong>, alors elle est <strong>perpendiculaire à l’autre</strong>.</p></div>
           <p class="c-big">(d1) // (d2) et (d3) ⊥ (d1), donc (d3) ⊥ (d2).</p>` },
        { t: 'meth', titre: 'Rédiger une démonstration', html:
          `<p><strong>On sait que</strong> (d1) ⊥ (d3) et (d2) ⊥ (d3).<br>
           <strong>Or</strong>, si deux droites sont perpendiculaires à une même droite, alors elles sont parallèles entre elles.<br>
           <strong>Donc</strong> (d1) // (d2).</p>` },
        { t: 'ret', titre: 'Le truc des chaînes', html:
          `<p>Dans une chaîne comme (d1) ⊥ (d2), (d2) // (d3), (d3) ⊥ (d4), chaque « ⊥ » fait tourner d’un quart de tour et chaque « // » ne change rien.
           Deux « ⊥ » font un demi-tour : on retrouve des droites parallèles. Ici (d1) // (d4).</p>` }
      ]
    },
    {
      id: 'p4', num: 'IV', titre: 'Notations et codage', court: 'Notations',
      blocs: [
        { t: 'ret', titre: 'Récapitulatif des notations', html:
          `<div class="c-table c-nota">
            <span><b>[AB]</b>le segment [AB]</span>
            <span><b>(AB)</b>la droite (AB)</span>
            <span><b>[AB)</b>la demi-droite [AB)</span>
            <span><b>A ∈ (d)</b>A appartient à (d)</span>
            <span><b>B ∉ (d)</b>B n’appartient pas à (d)</span>
            <span><b>(d1) ⊥ (d2)</b>(d1) est perpendiculaire à (d2)</span>
            <span><b>(d1) // (d2)</b>(d1) est parallèle à (d2)</span>
          </div>` },
        { t: 'def', titre: 'Le codage d’une figure', html:
          `<div class="c-fig">${F({ droites: [{ x: 120, y: 75, a: 30, nom: '(d1)' }, { x: 120, y: 75, a: 120, nom: '(d2)', cote: -1 }], codes: [[0, 1]] })}
           <p>Sur une figure, on code un angle droit par un <strong>petit carré</strong>.
           C’est le codage qui permet d’affirmer que deux droites sont perpendiculaires.</p></div>` },
        { t: 'att', titre: '« Sont » ou « semblent » ?', html:
          `<div class="c-fig">${F({ droites: [{ x: 120, y: 75, a: 30, nom: '(d1)' }, { x: 120, y: 75, a: 121, nom: '(d2)', cote: -1 }] })}
           <p>Sans codage, on ne peut pas être sûr : on dit que les droites <strong>semblent</strong> perpendiculaires.
           Avec le codage, on dit qu’elles <strong>sont</strong> perpendiculaires.</p></div>` }
      ]
    }
  ];
})(window.MJ);
