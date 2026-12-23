/* Mini-jeu « Les deux lances » (6e · médiatrice, partie III : construire au compas).
   La lance de A et celle de B arrosent chacune un disque : on règle les deux portées (les écartements du compas) pour que les cercles
   se coupent en deux points de la médiatrice. Série de 6 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const K = 28, MAX = 8;
  let W = 640;
  const H = 400, Y = 200;

  /* type : 'libre', 'fixe' (la lance de A est bloquée), 'petit' (le plus petit nombre entier de mètres possible) */
  function tirer(type) {
    const L = pick([6, 7, 8, 9, 10, 11]), mini = Math.floor(L / 2) + 1;
    return { type, L, mini, fixe: type === 'fixe' ? rand(mini, 7) : null };
  }
  /* Ce qui ne va pas avec les portées ra et rb (null si tout va bien) */
  function defaut(E, ra, rb) {
    if (ra !== rb) return ra + rb <= E.L || Math.abs(ra - rb) >= E.L ? 'Les deux cercles ne se coupent pas en deux points.' : 'La droite passe par les deux croisements, mais pas par le milieu de $[AB]$ : il faut la <strong>même portée</strong> des deux côtés.';
    if (2 * ra < E.L) return `Les cercles ne se touchent pas : la portée doit être plus grande que la <strong>moitié</strong> de ${E.L} m.`;
    if (2 * ra === E.L) return 'Les cercles se touchent en un seul point : il en faut <strong>deux</strong> pour tracer la droite.';
    if (E.type === 'petit' && ra !== E.mini) return 'Cela marche, mais une portée plus petite suffit.';
    return null;
  }

  function mount(root, { art, scoreId, backHref }) {
    if (innerWidth < 620) W = 460;   // téléphone : cadre moins large
    const { T } = MJ.Ciel, { plan, lieu, trait, mediatrice, angleDroit } = MJ.Med;
    let sac = [];

    function dessin(E, ra, rb, trace) {
      const A = [W / 2 - E.L * K / 2, Y], B = [W / 2 + E.L * K / 2, Y];
      const jet = (p, r) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r * K}" fill="#74c0fc" fill-opacity=".28" stroke="#1c7ed6" stroke-width="3.5"/>`;
      let s = jet(A, ra) + jet(B, rb) + trait(A, B, '#1f2a44', 5);
      const x = (E.L * E.L + ra * ra - rb * rb) / (2 * E.L), y2 = ra * ra - x * x;
      if (trace && y2 > 0) {
        const X = A[0] + x * K, y = Math.sqrt(y2) * K, ok = ra === rb;
        s += ok ? mediatrice(A, B, W, H) : trait([X, 0], [X, H], '#d6336c', 4, 'stroke-dasharray="10 8"') + angleDroit([X, Y], B, [X, 0]);
        [Y - y, Y + y].forEach((v, i) => { s += `<circle cx="${X}" cy="${v}" r="7" fill="#d6336c" stroke="#fff" stroke-width="2.5"/><text x="${X + 20}" y="${v + 8}" font-size="25" text-anchor="middle" fill="#a61e4d" stroke="#fff" stroke-width="5" class="ob-nom">${'EF'[i]}</text>`; });
      } else if (y2 > 0) { const X = A[0] + x * K, y = Math.sqrt(y2) * K; [Y - y, Y + y].forEach(v => { s += `<circle cx="${X}" cy="${v}" r="6" fill="#fff" stroke="#1c7ed6" stroke-width="3.5"/>`; }); }
      s += lieu(art.img.bouche, A, 'A', { l: 24, r: 1.74 }) + lieu(art.img.bouche, B, 'B', { l: 24, r: 1.74 });
      const xt = trace ? (A[0] + W / 2) / 2 + 8 : W / 2;
      return plan(W, H, s + `<text x="${xt}" y="${Y + 30}" text-anchor="middle" font-size="22" fill="#1f2a44" stroke="#fff" stroke-width="5" class="ob-mes">${trace ? '' : `${E.L} m`}</text>`, { aria: `Deux bouches d’incendie A et B distantes de ${E.L} m et la zone arrosée par chaque lance` });
    }

    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 6, classe: 'pom-stage', titre: 'Les deux lances', bouton: '💦 Ouvrir les vannes', titreFin: 'La zone est sécurisée !', unite: ['médiatrice construite', 'médiatrices construites'],
      consigne: 'Règle les lances, puis trace la droite.',
      regles: ['Chaque lance arrose en <strong>cercle</strong>, comme un compas : la portée est l’écartement.', 'Règle les portées pour que la droite passant par les deux croisements soit la <strong>médiatrice</strong> de [AB].'],
      tour(api) {
        if (!sac.length) sac = shuffle(['fixe', 'fixe', 'petit', 'petit', 'libre']).concat('libre');
        const E = tirer(sac.pop());
        let ra = E.fixe || pick([1, 2]), rb = E.fixe ? pick([1, 2]) : 3, essais = 0, fait = false, trace = false;
        const zone = h('div', { class: 'pom-zone' }), maj = () => { zone.innerHTML = dessin(E, ra, rb, trace); };
        const reglage = (nom, r, set, bloque) => {
          const out = h('output', {}, `${r} m`), inp = h('input', { type: 'range', min: 1, max: MAX, step: 1, value: r, disabled: bloque, 'aria-label': `Portée de la lance ${nom}, en mètres` });
          inp.addEventListener('input', () => { if (fait) return; set(+inp.value); out.textContent = `${inp.value} m`; trace = false; maj(); });
          const pas = (t, d, dit) => h('button', { type: 'button', class: 'pom-pas', disabled: bloque, 'aria-label': `${dit} la lance ${nom}`, onclick: () => { inp.value = +inp.value + d; inp.dispatchEvent(new Event('input')); } }, t);
          return h('div', { class: 'pom-reglage' + (bloque ? ' pom-bloque' : '') }, h('span', { html: T(`Lance $${nom}$${bloque ? ' 🔒' : ''}`) }), pas('−', -1, 'Réduire'), inp, pas('+', 1, 'Augmenter'), out);
        };
        const regl = h('div', { class: 'pom-reglages' }, reglage('A', ra, x => { ra = x; }, !!E.fixe), reglage('B', rb, x => { rb = x; }));
        const bt = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fait || api.fini()) return;
          const d = defaut(E, ra, rb);
          trace = true;
          if (d && !essais++) { maj(); return api.essai(T(d)); }
          fait = true; regl.remove(); bt.remove();
          if (d) ra = rb = E.fixe || E.mini;
          maj();
          const why = T(`$EA$ = $EB$ = ${ra} m et $FA$ = $FB$ = ${ra} m, et ${ra} m est plus que la moitié de ${E.L} m : $(EF)$ est la médiatrice de $[AB]$.`);
          d ? api.faux(why) : api.bon(why);
          api.continuer();
        } }, '📏 Tracer la droite');
        const txt = { libre: 'Règle les deux lances pour construire la médiatrice de $[AB]$.', fixe: `La lance $A$ est bloquée sur ${E.fixe} m. Règle la lance $B$ pour construire la médiatrice de $[AB]$.`, petit: 'Économise l’eau : construis la médiatrice de $[AB]$ avec la <strong>plus petite</strong> portée possible.' }[E.type];
        api.stage.replaceChildren(h('div', { class: 'pom-question', html: T(txt) }), zone, regl, bt);
        maj();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pom-lances'] = mount;
  Object.assign(MJ.GAMES['pom-lances'], { tirer, defaut });   // pour les vérifications
})(window.MJ);
