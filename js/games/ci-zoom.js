/* Mini-jeu « Le zoom de la caméra » (3e · homothéties, partie I : le rapport k).
   L'acteur et le cadre ont une hauteur connue : on règle le rapport k pour que l'acteur remplisse exactement le cadre.
   Le zoom ne bouge qu'après le clap : il faut calculer, pas viser. Série de 8 plans, sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle, dec, pick } = MJ.U;
  const K = [.25, .5, .75, 1, 1.5, 2, 2.5, 3, 4, 5];
  /* [hauteur de l'acteur, hauteur du cadre] en cm */
  const PLANS = { grand: [[2, 4], [3, 6], [2, 6], [3, 9], [2, 8], [1, 4], [2, 10], [4, 6], [6, 9], [2, 5], [4, 10], [2, 3]], petit: [[8, 4], [10, 5], [12, 6], [8, 2], [12, 3], [8, 6], [4, 3]] };

  function mount(root, { art, scoreId, backHref }) {
    let liste = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'rj-stage', titre: 'Le zoom de la caméra', bouton: '🎬 Moteur !', titreFin: 'Coupez, c’est dans la boîte !', unite: ['plan réussi', 'plans réussis'],
      consigne: 'Règle le rapport du zoom, puis tourne.',
      regles: ['Le zoom est une <strong>homothétie</strong> de centre O et de rapport k : il multiplie la hauteur de l’acteur par k.', 'Règle k pour que l’acteur remplisse <strong>exactement</strong> le cadre rouge.'],
      tour(api) {
        const k_ = MJ.Hom.K;
        if (!liste.length) liste = shuffle([...shuffle(PLANS.grand).slice(0, 5), ...shuffle(PLANS.petit).slice(0, 3)]);
        const [a, c] = liste.pop(), bon = c / a, img = pick([art.img.dino, art.img.monstreViolet, art.img.monstreJaune]);
        let i = K.indexOf(1), essais = 0, occupe = false;
        const plan = h('div', { class: 'rj-plan ci-plan' }), mesure = h('strong', { class: 'rj-valeur' });
        const e = 210 / Math.max(a, c), sol = 250, X = 170;   // e : pixels pour 1 cm
        function dessiner(k = 1) {
          const H = a * k * e, C = c * e;
          const cote = (x, y, t, col) => `<path d="M${x} ${sol} V${sol - y} M${x - 7} ${sol} h14 M${x - 7} ${sol - y} h14" stroke="${col}" stroke-width="3"/><text x="${x + (x < X ? -10 : 10)}" y="${sol - y / 2 + 7}" text-anchor="${x < X ? 'end' : 'start'}" font-size="21" class="rj-txt" fill="${col}">${t}</text>`;
          const l = Math.max(60, C) / 2 + 14;
          plan.innerHTML = `<svg viewBox="-70 0 480 285" role="img" aria-label="Un acteur de ${a} cm et un cadre de ${c} cm de haut"><path d="M-70 ${sol} H410" stroke="#1f1b3a" stroke-width="3"/>
            <image href="${img}" x="${X - H * .75}" y="${sol - H}" width="${H * 1.5}" height="${H}" preserveAspectRatio="xMidYMax meet"/>
            <rect x="${X - l}" y="${sol - C}" width="${2 * l}" height="${C}" fill="none" stroke="#e03131" stroke-width="4" stroke-dasharray="10 6"/>
            <circle cx="${X}" cy="${sol}" r="5" fill="#1f1b3a"/><text x="${X}" y="${sol + 25}" text-anchor="middle" font-size="20" class="rj-txt" fill="#1f1b3a">O</text>
            ${k === 1 ? cote(X - l - 24, a * e, `${a} cm`, '#1864ab') : ''}${cote(X + l + 20, C, `${c} cm`, '#c92a2a')}</svg>`;
        }
        const afficher = () => { mesure.innerHTML = `${k_} = ${dec(K[i])}`; curseur.value = i; };
        const regler = n => { if (occupe) return; i = Math.max(0, Math.min(K.length - 1, n)); afficher(); };
        const curseur = h('input', { type: 'range', min: 0, max: K.length - 1, step: 1, value: i, 'aria-label': 'Rapport du zoom', oninput: () => regler(+curseur.value) });
        function zoomer(de, vers, apres) {
          const t0 = performance.now();
          (function pas(t) { if (api.fini()) return; const p = Math.min(1, Math.max(0, (t - t0) / 900)); dessiner(de + (vers - de) * p || .01); p < 1 ? requestAnimationFrame(pas) : apres(); })(t0);
        }
        const btn = h('button', { class: 'btn', type: 'button', onclick: tournerPlan }, 'Ça tourne !');
        function fin(ok) {
          const why = `${a} × ${dec(bon)} = ${c}, donc ${k_} = ${c} ÷ ${a} = ${dec(bon)}.`;
          ok ? api.bon(why) : api.faux(why);
          reglage.remove(); btn.remove(); api.continuer();
        }
        function tournerPlan() {
          if (occupe || api.fini()) return;
          occupe = true;
          const k = K[i];
          zoomer(1, k, () => {
            if (k === bon) return fin(true);
            if (essais++) return api.plus(700, () => zoomer(k, bon, () => fin(false)));
            api.essai(`${a} × ${dec(k)} = ${dec(a * k)} : l’acteur est trop ${k > bon ? 'grand' : 'petit'} pour un cadre de ${c} cm.`);
            api.plus(1500, () => { occupe = false; dessiner(); });
          });
        }
        const reglage = h('div', { class: 'rj-regle' }, h('button', { class: 'btn ghost rj-fleche', type: 'button', 'aria-label': 'Diminuer k', onclick: () => regler(i - 1) }, '−'), mesure, h('button', { class: 'btn ghost rj-fleche', type: 'button', 'aria-label': 'Augmenter k', onclick: () => regler(i + 1) }, '+'), curseur);
        api.stage.replaceChildren(h('div', { class: 'rj-ligne' }, plan, h('img', { class: 'rj-perso', src: art.img.camera, alt: '' })), reglage, btn);
        dessiner(); afficher();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ci-zoom'] = mount;
})(window.MJ);
