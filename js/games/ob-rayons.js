/* Mini-jeu « Le carrefour des rayons » (6e · points et droites, point d'intersection).
   Soit quatre droites se croisent et on touche le point d'intersection de deux d'entre elles ;
   soit on voit deux segments et il faut prolonger dans sa tête pour trouver où les droites se coupent.
   Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  let W = 640, H = 390, gap = 82;

  function tirer(type) {
    const { reseau, prolonge, lettres } = MJ.Ciel;
    if (type === 'reseau') {
      const f = reseau(W, H, 4, { gap, bord: 48 }), x = pick(f.inter);
      return { type, pts: f.pts, traits: f.traits, clic: Object.keys(f.pts), bon: x.nom, x, inter: f.inter };
    }
    const f = prolonge(W, H, { k: 1.15, bord: 42 }), nm = lettres(8), [a, b, c, d] = nm, cand = shuffle([f.J, ...f.leurres]), clic = nm.slice(4), pts = { [a]: f.A, [b]: f.B, [c]: f.C, [d]: f.D };
    cand.forEach((p, i) => { pts[clic[i]] = p; });
    return { type, pts, noms: [a, b, c, d], clic, bon: clic[cand.indexOf(f.J)], traits: [{ t: 's', p: [a, b], c: 'bleu' }, { t: 's', p: [c, d], c: 'rouge' }] };
  }

  function mount(root, { scoreId, backHref }) {
    if (innerWidth < 620) [W, H, gap] = [430, 430, 74];   // téléphone : cadre moins large, donc étoiles et lettres plus grandes
    const { fig, T, ecoute } = MJ.Ciel;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'ob-stage', titre: 'Le carrefour des rayons', bouton: '✨ Croiser les rayons', titreFin: 'Tous les carrefours sont trouvés !', unite: ['carrefour trouvé', 'carrefours trouvés'],
      consigne: 'Touche le point d’intersection.',
      regles: ['Le <strong>point d’intersection</strong> de deux droites est leur seul point commun.', 'Parfois, on ne voit que deux segments : <strong>prolonge</strong>-les dans ta tête, car une droite est illimitée.'],
      tour(api) {
        if (!sac.length) sac = shuffle(['reseau', 'reseau', 'reseau', 'reseau', 'pro', 'pro', 'pro', 'pro']);
        const E = tirer(sac.pop()), zone = h('div', { class: 'ob-ciel' }), R = E.type === 'reseau';
        const d1 = R ? `(d${E.x.i + 1})` : `(${E.noms[0]}${E.noms[1]})`, d2 = R ? `(d${E.x.j + 1})` : `(${E.noms[2]}${E.noms[3]})`;
        let essais = 0, fait = false;
        const dessiner = (o = {}) => { zone.innerHTML = fig(Object.assign({ w: W, h: H, nuit: true, fs: 25, pts: E.pts, traits: E.traits, clic: fait ? false : E.clic, aria: R ? 'Quatre droites et leurs points d’intersection' : 'Deux segments et quatre étoiles' }, o)); };
        ecoute(zone, p => {
          if (fait || api.fini()) return;
          const ok = p === E.bon;
          if (!ok && !essais++) {
            dessiner({ faux: [p] });
            const y = R && E.inter.find(q => q.nom === p);
            return api.essai(T(R ? `$${p}$ est le point d’intersection de $(d${y.i + 1})$ et $(d${y.j + 1})$.` : `Pose ta règle le long de $[${E.noms[0]}${E.noms[1]}]$, puis de $[${E.noms[2]}${E.noms[3]}]$.`));
          }
          fait = true;
          const plein = R ? E.traits.map((t, i) => (i === E.x.i || i === E.x.j ? Object.assign({}, t, { w: 8 }) : Object.assign({}, t, { w: 2 }))) : [...E.traits, { t: 'dd', p: [E.noms[1], E.bon], c: 'bleu', dash: true }, { t: 'dd', p: [E.noms[3], E.bon], c: 'rouge', dash: true }];
          dessiner({ traits: plein, juste: [E.bon], faux: ok ? [] : [p] });
          const why = T(`$${E.bon} ∈ ${d1}$ et $${E.bon} ∈ ${d2}$ : c’est leur seul point commun.`);
          ok ? api.bon(why) : api.faux(why);
          api.continuer();
        });
        api.stage.replaceChildren(h('div', { class: 'ob-question ob-phrase', html: T(`Où se coupent les droites $${d1}$ et $${d2}$ ?`) }), zone);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ob-rayons'] = mount;
  MJ.GAMES['ob-rayons'].tirer = tirer;   // pour les vérifications
})(window.MJ);
