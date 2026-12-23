/* Mini-jeu « La route de la comète » (6e · points et droites, appartenance).
   La comète suit (AB), [AB] ou [AB) : passe-t-elle par l'étoile demandée ? On répond avec ∈ ou ∉, puis la comète passe.
   Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  let W = 640, H = 330, gap = 105;

  function tirer() {
    const { ligne, ecart, lettres, ecrire, contient } = MJ.Ciel;
    for (;;) {
      const L = ligne(W, H, 4, { gap, bord: Math.round(gap / 2), pente: 24 }), X = ecart(W, H, [[L[0], L[3]]], L, { dmin: 62, gap: 80, bord: 50 });
      if (!X) continue;
      const nm = lettres(5), pts = {};
      [...L, X].forEach((p, i) => { pts[nm[i]] = p; });
      const t = pick(['d', 's', 's', 'dd', 'dd', 'dd']), [a, b] = pick([[0, 1], [1, 2], [1, 2], [2, 3], [0, 2], [1, 3], [1, 0], [2, 1], [2, 1], [3, 2], [3, 1], [2, 0]]);
      const autres = [0, 1, 2, 3].filter(i => i !== a && i !== b), veut = Math.random() < .5;
      const cand = [...autres.map(i => ({ i, ok: contient(t, i, a, b) })), { i: 4, ok: false }].filter(c => c.ok === veut);
      if (!cand.length) continue;
      const m = pick(cand);
      return { pts, nm, t, a: nm[a], b: nm[b], m: nm[m.i], ok: m.ok, hors: m.i === 4, nom: ecrire(t, nm[a], nm[b]), bouts: [nm[0], nm[3]] };
    }
  }
  const pourquoi = E => (E.hors ? `$${E.m}$ n’est pas sur la droite $(${E.a}${E.b})$.` : E.t === 'd' ? `La droite $${E.nom}$ est illimitée : elle passe par $${E.m}$.`
    : E.t === 's' ? `$${E.nom}$ s’arrête en $${E.a}$ et en $${E.b}$ : $${E.m}$ est ${E.ok ? 'entre les deux' : 'en dehors'}.` : `$${E.nom}$ part de $${E.a}$ vers $${E.b}$, puis continue : elle ${E.ok ? 'passe' : 'ne passe pas'} par $${E.m}$.`);

  function mount(root, { art, scoreId, backHref }) {
    if (innerWidth < 620) [W, H, gap] = [430, 340, 84];   // téléphone : cadre moins large, donc étoiles et lettres plus grandes
    const { fig, T, N, bouts } = MJ.Ciel;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'ob-stage', titre: 'La route de la comète', bouton: '☄️ Lancer la comète', titreTemps: 'La comète s’éloigne !', unite: ['route trouvée', 'routes trouvées'], seuils: [7, 14],
      consigne: 'L’étoile est-elle sur la route de la comète ?',
      regles: ['La comète suit une <strong>droite</strong>, un <strong>segment</strong> ou une <strong>demi-droite</strong>. Passe-t-elle par l’étoile rose ?', 'Réponds avec <strong>∈</strong> (appartient) ou <strong>∉</strong> (n’appartient pas).'],
      tour(api) {
        const E = tirer(), zone = h('div', { class: 'ob-ciel' });
        const fond = { t: 'd', p: E.bouts, c: '#8f9be0', w: 2 };
        const dessiner = fini => {
          const [p, q] = bouts(E.t, E.pts[E.a], E.pts[E.b], W, H), deg = Math.round(Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI + 180);
          zone.innerHTML = fig({ w: W, h: H, nuit: true, pts: E.pts, choisis: fini ? [] : [E.m], juste: fini && E.ok ? [E.m] : [], faux: fini && !E.ok ? [E.m] : [], aria: `Une droite avec les étoiles ${E.nm.slice(0, 4).join(', ')}, et l’étoile ${E.nm[4]} à l’écart`,
            traits: fini ? [fond, { t: E.t, p: [E.a, E.b], c: 'orange', w: 8 }] : [fond],
            plus: fini ? `<g class="ob-passe"><animateMotion class="ob-anim" dur="1s" begin="indefinite" fill="freeze" path="M${p.map(Math.round).join(' ')} L${q.map(Math.round).join(' ')}"/><image href="${art.img.comete}" x="-16" y="-19" width="96" height="38" transform="rotate(${deg})"/></g>` : '' });
          if (fini) zone.querySelectorAll('.ob-anim').forEach(a => a.beginElement && a.beginElement());
        };
        const rep = MJ.Explo.choix([true, false].map(v => ({ html: `<span class="ob-n">${v ? '∈' : '∉'}</span>`, bon: v === E.ok })), ok => {
          if (api.fini()) return;
          question.innerHTML = N(`${E.m} ${E.ok ? '∈' : '∉'} ${E.nom}`);
          dessiner(true);
          ok ? api.bon(T(pourquoi(E))) : api.faux(T(pourquoi(E)));
          api.suivant(ok ? 1500 : 3200);
        }, 'ob-deux');
        const question = h('div', { class: 'ob-question', html: `${N(E.m)} <span class="ob-trou">?</span> ${N(E.nom)}` });
        api.stage.replaceChildren(question, zone, rep);
        dessiner(false);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ob-comete'] = mount;
  MJ.GAMES['ob-comete'].tirer = tirer;   // pour les vérifications
})(window.MJ);
