/* Mini-jeu « La carte d'identité des abeilles » (5e · triangles, nature d'un triangle).
   Chaque abeille présente un triangle codé (traits, longueurs, angles) : isocèle, équilatéral, rectangle ou quelconque ?
   On lit le codage, on ne calcule rien. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const NATURES = [['isocele', 'isocèle'], ['equilateral', 'équilatéral'], ['rectangle', 'rectangle'], ['quelconque', 'quelconque']];
  const cm = L => L.map(x => `${x} cm`), deg = L => L.map(x => `${x}°`);

  /* Un triangle codé : les côtés sont dans l'ordre [01], [12], [20], les angles aux sommets 0, 1, 2 */
  const CODAGES = {
    isocele: [
      () => { const a = pick([40, 50, 70, 75]); return { pts: [a, a], ticks: [0, 1, 1], why: 'Deux côtés portent le même codage : ils ont la même longueur.' }; },
      () => { const a = pick([40, 50, 70]); return { pts: [a, a], angles: deg([a, a]), why: `Deux angles sont égaux (${a}°) : le triangle est isocèle.` }; },
      () => { const [b, c] = pick([[4, 6], [6, 5], [3, 5], [8, 6]]); return { cotes: [b, c, c], why: `Deux côtés mesurent ${c} cm : le triangle est isocèle.` }; }
    ],
    equilateral: [
      () => ({ pts: [60, 60], ticks: [1, 1, 1], why: 'Les trois côtés portent le même codage : ils ont la même longueur.' }),
      () => { const c = pick([4, 5, 6, 7]); return { cotes: [c, c, c], why: `Les trois côtés mesurent ${c} cm.` }; },
      () => ({ pts: [60, 60], angles: deg([60, 60, 60]), why: 'Les trois angles mesurent 60° : le triangle est équilatéral.' })
    ],
    rectangle: [
      () => ({ pts: [90, pick([30, 35, 55, 60])], angles: ['droit'], why: 'Le petit carré rouge code un angle droit.' }),
      () => { const b = pick([30, 35, 55]); return { pts: [90, b], angles: ['90°', `${b}°`], why: 'Un angle mesure 90° : c’est un angle droit.' }; }
    ],
    quelconque: [
      () => ({ pts: pick([[70, 45], [45, 75], [100, 30]]), ticks: [1, 2, 3], why: 'Les trois codages sont différents : les côtés ont trois longueurs différentes.' }),
      () => { const c = pick([[7, 4, 5], [6, 4, 7], [8, 5, 6]]); return { cotes: c, why: `${c[0]} cm, ${c[1]} cm et ${c[2]} cm : trois longueurs différentes.` }; },
      () => { const a = pick([[50, 60, 70], [40, 65, 75], [100, 30, 50]]); return { pts: a, angles: deg(a), why: 'Trois angles différents, et aucun angle droit.' }; }
    ]
  };

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'rj-stage', titre: 'La carte d’identité des abeilles', bouton: '🐝 Contrôler les cartes', titreTemps: 'La ruche ferme !',
      consigne: 'Quelle est la nature de ce triangle ?', unite: ['carte tamponnée', 'cartes tamponnées'], seuils: [8, 15],
      regles: ['Chaque abeille porte un triangle sur sa carte. Lis son <strong>codage</strong> : petits traits, longueurs, angles.', 'Isocèle, équilatéral, rectangle ou <strong>quelconque</strong> ? Choisis la réponse la plus précise : trois côtés égaux, c’est équilatéral.'],
      tour(api) {
        const T = MJ.Tri;
        if (!sac.length) sac = shuffle(['isocele', 'isocele', 'isocele', 'equilateral', 'equilateral', 'rectangle', 'rectangle', 'quelconque', 'quelconque', 'quelconque']);
        const type = sac.pop(), c = pick(CODAGES[type])(), rot = c.angles || c.cotes ? pick([0, 0, 180]) : pick([0, 20, -20, 180, 160, 90]);
        const pts = c.cotes ? T.deCotes(c.cotes[0], c.cotes[2], c.cotes[1], rot) : T.deAngles(c.pts[0], c.pts[1], rot);
        const svg = T.fig({ pts, ticks: c.ticks, angles: c.angles, cotes: c.cotes && cm(c.cotes), aria: 'Un triangle codé' });
        const boutons = NATURES.map(([id, nom]) => h('button', {
          class: 'fo-rep', type: 'button', 'data-bon': id === type ? 1 : null,
          onclick: e => {
            if (api.fini() || e.currentTarget.disabled) return;
            const ok = id === type;
            boutons.forEach((b, i) => { b.disabled = true; if (NATURES[i][0] === type) b.classList.add('fo-bon'); });
            if (ok) api.bon(); else { e.currentTarget.classList.add('fo-mauvais'); api.faux(c.why); }
            api.suivant(ok ? 500 : 2600);
          }
        }, nom));
        api.stage.replaceChildren(
          h('div', { class: 'rj-carte ru-identite' }, h('img', { class: 'rj-perso', src: pick([art.img.abeille, art.img.bourdon, art.img.reine]), alt: '' }), h('div', { class: 'rj-dessin', html: svg })),
          h('div', { class: 'fo-choix rj-quatre' }, boutons));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ru-carte'] = mount;
})(window.MJ);
