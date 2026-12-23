/* Mini-jeu « La découpe des tôles » (5e · chapitre 14, partie III) : un solide coté et son patron, où une ou deux longueurs manquent.
   Pavé droit : quelles arêtes se rejoignent ? Prisme : la bande mesure le périmètre de la base. Cylindre : le rectangle mesure le périmètre du disque.
   Série de 8 patrons sans chrono, deux essais. Longueurs simples, π ≈ 3,14. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const R = '#c4320a';
  const nb = (x, m) => MJ.Aire.nb(x, m, { genre: 'L' }), fmt = x => MJ.Aire.fmt(x);

  function pave() {
    const [a, b, c] = pick([[6, 4, 2], [5, 3, 2], [8, 4, 3], [6, 3, 2], [7, 4, 3], [9, 5, 4]]), B = MJ.Bati, N = B.patronPave(a, b, c, 0), X = N.X;
    /* patron en croix : rectangles a, b, a, b de hauteur c ; bases a × b au-dessus et au-dessous du premier */
    const ou = shuffle([
      { x: (X[1] + X[2]) / 2, y: 0, dy: -13, v: b, why: `cette largeur est la profondeur du pavé, ${b} cm` },
      { x: (X[2] + X[3]) / 2, y: 0, dy: -13, v: a, why: `cette largeur est la longueur du pavé, ${a} cm` },
      { x: X[4], y: c / 2, dx: -14, v: c, why: `cette hauteur est celle du pavé, ${c} cm` },
      { x: 0, y: c + b / 2, dx: 13, v: b, why: `ce côté se colle contre une fuyante : ${b} cm` }]).slice(0, 2);
    return { nom: 'pavé droit', solide: B.pave(a, c, b, { px: 230, py: 170, cotes: [{ a: 0, b: 1, t: `${a} cm` }, { a: 1, b: 5, t: `${b} cm` }, { a: 0, b: 3, t: `${c} cm` }] }),
      patron: B.aplat(N, { px: 330, py: 260, cotes: ou.map((o, i) => ({ ...o, t: '①②'[i], c: R })) }), rep: ou.map(o => ({ v: o.v, trou: nb(o.v) })), aide: 'Repère sur le solide l’arête qui correspond : les arêtes qui se rejoignent au pliage ont la même longueur.', why: ou.map((o, i) => `${'①②'[i]} : ${o.why}`).join(' ; ') + '.' };
  }
  function prisme() {
    const m = pick([1, 2, 3]), [a, b, c] = [3 * m, 4 * m, 5 * m], H = pick([6, 8, 10, 12]), B = MJ.Bati, N = B.patron345(1, 3.6);
    const S = B.prismeDebout([[0, 0], [4, 0], [0, 3]], 3.6);
    return { nom: 'prisme droit', solide: B.dessin(S, { px: 230, py: 190, cotes: [{ a: 0, b: 1, t: `${b} cm` }, { a: 1, b: 4, t: `${H} cm` }] }), note: `Base : un triangle de côtés ${a} cm, ${b} cm et ${c} cm. Hauteur : ${H} cm.`,
      patron: B.aplat(N, { px: 330, py: 260, cotes: [{ x: 0, x2: 12, y: 0, dy: -13, t: '①', c: R }, { x: 12, y: 1.8, dx: -16, t: '②', c: R }] }),
      rep: [{ v: a + b + c, trou: nb(a + b + c, { [c]: 'La cote ① traverse les trois rectangles.' }) }, { v: H, trou: nb(H) }], aide: 'La bande ① fait tout le tour de la base ; ② est une arête latérale.', why: `① : le périmètre de la base, ${a} + ${b} + ${c} = ${a + b + c} cm ; ② : la hauteur, ${H} cm.` };
  }
  function cylindre(rayon) {
    const d = rayon ? 2 * pick([1, 2, 5, 10]) : pick([1, 2, 10, 20, 100]), H = pick([5, 8, 12, 15, 25]), B = MJ.Bati, t = rayon ? { R: `${d / 2} cm` } : { D: `${d} cm` };
    return { nom: 'cylindre', solide: B.cylindre({ px: 180, r: 1, h: 2, ...t, H: `${H} cm` }), note: `${rayon ? `Rayon : ${d / 2}` : `Diamètre : ${d}`} cm. Hauteur : ${H} cm. On prend π ≈ 3,14.`,
      patron: B.patronCylindre({ px: 290, py: 250, r: 1, h: 2, L: '①', H: '②', c: R }),
      rep: [{ v: 3.14 * d, trou: MJ.Aire.approx(d, { [d]: 'C’est le diamètre du disque, pas son périmètre.', ...(rayon ? { [1.57 * d]: 'Le diamètre est le double du rayon.' } : {}) }, { genre: 'L' }) }, { v: H, trou: nb(H) }],
      aide: 'Le rectangle s’enroule autour du disque : ① est le périmètre du disque.', why: `① : le périmètre du disque, ${rayon ? `2 × 3,14 × ${d / 2}` : `3,14 × ${d}`} = ${fmt(3.14 * d)} cm ; ② : la hauteur, ${H} cm.` };
  }
  const SUITE = [pave, prisme, () => cylindre(false), pave, () => cylindre(true), prisme, pave, () => cylindre(rand(0, 1) === 1)];

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'bt-stage', serie: 8, titre: 'La découpe des tôles', bouton: '✂️ Découper', titreFin: 'Toutes les tôles sont découpées !', unite: ['patron bien coté', 'patrons bien cotés'],
      regles: ['Pour fabriquer un solide en tôle, il faut découper son <strong>patron</strong> aux bonnes dimensions.', 'Lis les longueurs du solide et trouve celles du patron, marquées ① et ②.'],
      tour(api) {
        api.info.textContent = '';
        if (!api.stage.querySelector('.bt-atelier')) num = 0;
        const z = SUITE[num++ % SUITE.length]();
        const champs = z.rep.map((_, i) => h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', maxlength: 9, 'aria-label': `Longueur ${i + 1} en centimètres` }));
        const btn = h('button', { class: 'btn', type: 'submit' }, 'Découper'), form = h('form', { class: 'bt-form' }, ...champs.map((c, i) => h('label', {}, h('b', {}, '①②'[i] + ' = '), c, ' cm')), btn);
        let essais = 0;
        champs.forEach(c => c.addEventListener('input', () => c.classList.remove('ko', 'ok')));
        form.addEventListener('submit', e => {
          e.preventDefault();
          if (api.fini() || btn.disabled) return;
          if (champs.some(c => !c.value.trim())) { api.info.textContent = 'Complète les deux longueurs.'; return; }
          const res = z.rep.map((r, i) => r.trou.check(champs[i].value));
          champs.forEach((c, i) => { c.classList.toggle('ok', res[i].ok); c.classList.toggle('ko', !res[i].ok); });
          const ok = res.every(r => r.ok);
          if (!ok && !essais) { essais++; return api.essai((res.find(r => r.msg) || {}).msg || z.aide); }
          btn.disabled = true;
          champs.forEach((c, i) => { c.readOnly = true; if (!res[i].ok) c.value = fmt(z.rep[i].v); });
          ok ? api.bon(z.why) : api.faux(z.why);
          btn.remove(); api.continuer();
        });
        api.stage.replaceChildren(
          h('div', { class: 'bt-ordre', html: `Fabrique ce <strong>${z.nom}</strong> : quelles longueurs pour ① et ② ?` }),
          h('div', { class: 'bt-atelier' }, h('figure', { html: `${z.solide}<figcaption>Le solide</figcaption>` }), h('figure', { html: `${z.patron}<figcaption>Son patron</figcaption>` })),
          ...(z.note ? [h('p', { class: 'bt-aide' }, z.note)] : []), form);
        champs[0].focus({ preventScroll: true });
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['bt-toles'] = mount;
})(window.MJ);
