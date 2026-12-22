/* Mini-jeu « La vitrine de Noël » (3e · sujets DNB Scratch, partie III).
   Compose un programme avec les blocs personnalisés « cadeau » et « sapin » pour reproduire la vitrine modèle :
   d'abord bloc après bloc, puis dans une boucle avec une taille qui augmente.
   Jeu de réflexion : 6 vitrines, sans limite de temps, deux essais par vitrine. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const S = MJ.Scr, D = MJ.Dnb, v = MJ.Cond.v;
  const { av, g, met, aj, rp, app, par, stylo, lever } = D;
  const T = v('taille');
  const DEFS = [{ op: 'definir', nom: 'cadeau', par: 'côté', corps: [stylo, rp(4, av(par('côté')), g(90)), lever] }, { op: 'definir', nom: 'sapin', par: 'côté', corps: [stylo, rp(3, av(par('côté')), g(120)), lever] }];

  /* Les objets dessinés par un programme (cadeaux et sapins), et l'abscisse finale du lutin */
  function dessiner(blocs) {
    let x = 0, taille = 0; const objets = [];
    const val = n => (typeof n === 'number' ? n : taille);
    const run = l => l.forEach(b => {
      if (b.op === 'bloc') { if (val(b.n) > 0) objets.push({ nom: b.nom, x, c: val(b.n) }); }
      else if (b.op === 'avancer') x += val(b.n);
      else if (b.op === 'mettre') taille = b.n;
      else if (b.op === 'ajouter') taille += b.n;
      else if (b.op === 'repeter') for (let i = 0; i < b.n; i++) run(b.corps);
    });
    run(blocs);
    return { objets, x };
  }
  const cle = R => [...new Set(R.objets.map(o => `${o.nom}|${o.x}|${o.c}`))].sort().join(' ');

  const PAL_A = [app('cadeau', 40), app('cadeau', 80), app('sapin', 40), app('sapin', 80), av(40), av(80)];
  const PAL_B = [app('cadeau', T), app('sapin', T), av(T), av(20), aj('taille', 20)];
  function epreuve(n) {
    if (n < 3) {
      const nb = n === 0 ? 2 : 3, corps = [];
      for (let i = 0; i < nb; i++) {
        const c = pick([40, 80]); corps.push(app(pick(['cadeau', 'sapin']), c));
        if (i < nb - 1) { corps.push(av(c)); if (n > 0 && i === 0) corps.push(av(40)); }
      }
      return { pal: PAL_A, sol: corps, monte: c => c, max: 9, aide: 'Après un bloc « cadeau » ou « sapin », le lutin est revenu à son point de départ : fais-le avancer.' };
    }
    const [A, B] = shuffle(['cadeau', 'sapin']), t0 = pick([20, 40]), k = rand(2, 3) + (t0 === 20 ? 1 : 0);
    const corps = [[app(A, T), av(T), aj('taille', 20)], [app(A, T), av(T), av(20), aj('taille', 20)], [app(A, T), av(T), app(B, T), av(T)].concat(aj('taille', 20))][n - 3];
    const nb = n === 5 ? 2 : k;
    return { pal: PAL_B, sol: corps, monte: c => [met('taille', t0), rp(nb, ...c)], max: 6, boucle: true, t0, nb, aide: 'Suis le premier passage dans la boucle, puis regarde ce qui change au deuxième.' };
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'lu-stage', titre: 'La vitrine de Noël', bouton: '🪟 Décorer la vitrine', unite: ['vitrine réussie', 'vitrines réussies'], titreFin: 'La rue est illuminée !',
      consigne: 'Touche les blocs dans l’ordre pour écrire le programme de la vitrine.',
      regles: ['Reproduis la vitrine modèle avec les blocs personnalisés <strong>cadeau</strong> et <strong>sapin</strong>. Leur paramètre donne la longueur du côté.', 'Après chaque bloc personnalisé, le lutin est revenu à son point de départ. Tu as deux essais par vitrine.'],
      tour(api) {
        const E = epreuve(n++ % 6), but = dessiner(E.monte(E.sol)), larg = Math.max(...but.objets.map(o => o.x + o.c)) + 40;
        let corps = [], essais = 0, fini = false;
        const vitrine = (R, titre, cl = '') => {
          const W = Math.max(larg, 200), H = 130, k = .8;
          let s = `<svg class="lu-vit ${cl}" viewBox="-24 -${H} ${W + 44} ${H + 26}" role="img" aria-label="${titre}"><rect x="-24" y="-${H}" width="${W + 44}" height="${H + 26}" fill="#dcebff"/>`;
          for (let x = 0; x <= W; x += 20) s += `<path d="M${x} -${H} V0" class="lu-fil"/>`;
          for (let y = 20; y < H; y += 20) s += `<path d="M-24 ${-y} H${W + 20}" class="lu-fil"/>`;
          s += `<rect x="-24" y="0" width="${W + 44}" height="26" fill="#f4f9ff" stroke="#3a1420" stroke-width="2.5"/>`;
          R.objets.forEach(o => { s += art[o.nom](o.x, 0, o.c); });
          return s + `<g transform="translate(${R.x} 12) rotate(90) scale(${k * .5})">${D.LUTIN(1)}</g></svg>`;
        };
        const modele = h('figure', { class: 'lu-cadre' }, h('figcaption', {}, 'Modèle (un carreau : 20 pas)'), h('div', { html: vitrine({ ...but, x: 0 }, 'Vitrine modèle') }));
        const essai = h('figure', { class: 'lu-cadre' }, h('figcaption', {}, 'Ta vitrine'), h('div', { html: vitrine({ objets: [], x: 0 }, 'Ta vitrine') }));
        const prog = h('div', { class: 'ar-defile' });
        const maj = () => {
          prog.innerHTML = S.script([{ op: 'drapeau' }, ...[].concat(E.monte(corps))]);
          palette.querySelectorAll('button').forEach(b => { b.disabled = fini || corps.length >= E.max; });
          [annuler, vider, lancer].forEach(b => { b.disabled = fini || !corps.length; });
        };
        const palette = h('div', { class: 'lu-palette' }, ...E.pal.map(b => h('button', { class: 'lu-bloc', type: 'button', html: S.script([b]), onclick: () => { if (fini || corps.length >= E.max) return; corps.push(b); sound('pop'); maj(); } })));
        const annuler = h('button', { class: 'btn ghost', type: 'button', onclick: () => { corps.pop(); sound('flip'); maj(); } }, '↶ Enlever le dernier'), vider = h('button', { class: 'btn ghost', type: 'button', onclick: () => { corps = []; sound('flip'); maj(); } }, 'Tout effacer');
        const montre = (c, cl) => { essai.lastChild.innerHTML = vitrine(dessiner(E.monte(c)), 'Ta vitrine', cl); };
        const lancer = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || api.fini()) return;
          const ok = cle(dessiner(E.monte(corps))) === cle(but);
          montre(corps, ok ? 'lu-ok' : 'lu-ko');
          if (!ok && !essais++) { api.essai(E.aide); return; }
          fini = true;
          const why = E.boucle ? `Les tailles sont ${Array.from({ length: E.nb }, (_, i) => E.t0 + 20 * i).join(', ')} : « ajouter 20 à taille » vient à la fin de la boucle.` : 'Chaque bloc personnalisé ramène le lutin à son départ, puis « avancer » le place pour le suivant.';
          if (ok) api.bon(why); else { api.faux(`Voici un bon programme. ${why}`); corps = E.sol.slice(); }
          maj(); outils.remove(); palette.remove(); if (!ok) montre(corps, 'lu-ok');
          api.continuer();
        } }, 'Lancer le programme');
        const outils = h('div', { class: 'lu-outils' }, annuler, vider, lancer);
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'lu-vitrines' }, modele, essai), palette,
          h('div', { class: 'lu-2col' }, h('div', { class: 'lu-carte' }, prog), h('details', { class: 'lu-carte lu-defs' }, h('summary', {}, 'Voir les définitions des blocs'), ...DEFS.map(d => h('div', { class: 'ar-defile', html: S.script([d], { petit: true }) })))), outils);
        maj();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['lu-vitrine'] = mount;
})(window.MJ);
