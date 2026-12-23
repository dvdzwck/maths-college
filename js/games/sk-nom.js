/* Mini-jeu « Le tag des angles » (6e · angles, partie I : nommer un angle).
   Un tag demande de peindre l'angle EFG : on touche le bon angle de la figure. Ou bien un angle est déjà peint : on choisit son nom.
   Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const TYPES = ['triangle', 'quadri', 'diagonale', 'eventail'];

  /* mode 'touche' : t est l'angle demandé ; mode 'nomme' : noms proposés, le bon en premier */
  function tirer(mode, type = pick(TYPES)) {
    const S = MJ.Skate, f = S.tirePoly(type), t = pick(f.angles), dit = pick([t, S.envers(t)]);
    const autres = f.angles.filter(x => x !== t), faux = [dit[1] + dit[0] + dit[2], dit[0] + dit[2] + dit[1], ...shuffle(autres).slice(0, 1)];
    /* deux écritures du même angle ne doivent pas être proposées ensemble */
    const vus = new Set([t, S.envers(t)]), noms = [dit];
    faux.forEach(x => { if (!vus.has(x)) { vus.add(x); vus.add(S.envers(x)); noms.push(x); } });
    return { mode, f, t, dit, noms };
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'sk-stage', titre: 'Le tag des angles', bouton: '🎨 Secouer la bombe', titreTemps: 'Le mur est plein !', unite: ['angle trouvé', 'angles trouvés'], seuils: [7, 14],
      consigne: 'La lettre du sommet est toujours au milieu.',
      regles: ['Un tag te demande un angle, par exemple ' + MJ.Skate.ang('ABC') + ' : touche-le sur la figure. Parfois, l’angle est déjà peint : choisis son nom.', 'Pense au <strong>sommet</strong> : c’est la lettre du <strong>milieu</strong>.'],
      tour(api) {
        const { ang, it, figPoly, BLEU } = Object.assign({ BLEU: MJ.Angl.BLEU }, MJ.Skate);
        if (!sac.length) sac = shuffle(['touche', 'touche', 'touche', 'nomme', 'nomme']);
        const E = tirer(sac.pop()), touche = E.mode === 'touche', zone = h('div', { class: 'sk-mur' });
        const why = `${ang(E.dit)} : son sommet est ${it(E.dit[1])}, la lettre du milieu.`;
        let fait = false;
        const dessiner = choisi => {
          const marques = touche ? E.f.angles.map((t, i) => ({ t, n: i + 1, r: 46, c: !fait ? '#6b7390' : t === E.t ? '#2b8a3e' : t === choisi ? '#e03131' : '#6b7390', op: fait && (t === E.t || t === choisi) ? .6 : .16, w: fait && (t === E.t || t === choisi) ? 4 : 1.5 })) : [{ t: E.t, r: 40, c: fait ? '#2b8a3e' : '#c22f1d', op: .5 }];
          zone.innerHTML = figPoly({ pts: E.f.pts, plus: E.f.plus, centre: E.f.centre, marques, fs: 22, classe: 'sk-grande' });
          if (touche && !fait) zone.querySelectorAll('.cf-sect').forEach(g => { g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', `un angle de sommet ${E.f.angles[g.dataset.n - 1][1]}`); });
        };
        const finir = (ok, choisi) => {
          if (fait || api.fini()) return;
          fait = true; dessiner(choisi);
          ok ? api.bon(why) : api.faux(why + (choisi ? ` Tu as touché ${ang(choisi)}.` : ''));
          api.suivant(ok ? 900 : 3000);
        };
        if (touche) {
          const lire = e => { const g = e.target.closest('.cf-sect'); if (g && !fait) { e.preventDefault(); const t = E.f.angles[g.dataset.n - 1]; finir(t === E.t, t); } };
          zone.classList.add('sk-cible');
          zone.addEventListener('click', lire);
          zone.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') lire(e); });
        }
        dessiner();
        const tag = h('div', { class: 'sk-tag' }, h('img', { src: art.img.bombe, alt: '' }), h('div', { class: 'sk-question', html: touche ? `Peins l’angle ${ang(E.dit)}` : 'Comment se nomme l’angle peint ?' }));
        api.stage.replaceChildren(tag, zone);
        if (!touche) api.stage.append(MJ.Explo.choix(E.noms.map((n, i) => ({ html: ang(n), bon: i === 0 })), ok => finir(ok), 'sk-noms'));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sk-nom'] = mount;
  MJ.GAMES['sk-nom'].tirer = tirer;   // pour les vérifications
})(window.MJ);
