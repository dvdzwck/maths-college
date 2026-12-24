/* Mini-jeu « Le rituel du volcan » (4e · Pyramides, cônes et volumes, partie II).
   Trois étapes pour un volume calculé de tête : choisir le bon calcul, faire fondre le « ÷ 3 » avec un nombre de la table de 3, puis conclure.
   Série de 6 sans chrono. Une erreur s'explique, on recommence. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  function tirer(rond) {
    const { PYRS, CONES } = MJ.Ile, { fmt, pi } = MJ.Aire;
    if (rond) {
      const c = pick(CONES.filter(x => x.r > 1 && x.k <= 120)), diam = Math.random() < .45, d = 2 * c.r;
      return { rond, c, diam, F: [c.r, c.r, c.h], x: c.k, dire: n => `${pi(n)} cm³`,
        faux: [[`π × ${c.r} × ${c.r} × ${c.h}`, 'Ça, c’est le volume du cylindre : il manque « ÷ 3 ».'], diam ? [`π × ${d} × ${d} × ${c.h} ÷ 3`, `${d} cm est le diamètre : le rayon est ${c.r} cm.`] : [`π × ${c.r} × ${c.r} × ${c.h} ÷ 2`, 'On divise par 3, pas par 2.'], [`2 × π × ${c.r} × ${c.h} ÷ 3`, '2 × π × rayon, c’est le périmètre du disque. Il faut son aire.']] };
    }
    const p = pick(PYRS.filter(x => x.V <= 120));
    return { rond, p, F: [p.a, p.b, p.h], x: p.V, dire: n => `${fmt(n)} cm³`,
      faux: [[`${p.a} × ${p.b} × ${p.h}`, 'Ça, c’est le volume du prisme : il manque « ÷ 3 ».'], [`${p.a} × ${p.b} × ${p.h} ÷ 2`, 'On divise par 3, pas par 2.'], [`(${p.a} + ${p.b}) × ${p.h} ÷ 3`, 'L’aire de la base est un produit, pas une somme.']] };
  }
  function mount(root, { art, scoreId, backHref }) {
    const { pyramide, cone, labP } = MJ.Ile;
    let sac = [], prec = '';
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 6, classe: 'iv-stage', titre: 'Le rituel du volcan', bouton: '🔥 Commencer le rituel', titreFin: 'Le volcan est apaisé !', unite: ['rituel parfait', 'rituels parfaits'],
      regles: ['Pour calmer le volcan, calcule des volumes <strong>sans poser d’opération</strong>.', 'Choisis le bon calcul, puis fais fondre le <strong>÷ 3</strong> : touche un nombre de la table de 3. Il ne reste qu’une petite multiplication !'],
      tour(api) {
        if (!sac.length) sac = shuffle([0, 1, 0, 1, 0, 1]);
        const rond = !!sac.pop(); let E; do E = tirer(rond); while (E.F.join() === prec); prec = E.F.join();
        const fig = rond ? cone({ ...E.c, lab: { [E.diam ? 'd' : 'r']: `${E.diam ? 2 * E.c.r : E.c.r} cm`, h: `${E.c.h} cm` } }) : pyramide({ ...E.p, lab: labP(E.p) });
        const pif = rond ? 'π × ' : '', titre = h('p', { class: 'iv-etape' }), zone = h('div', { class: 'iv-calcul' });
        const essayer = (bt, msg) => { bt.disabled = true; bt.classList.add('fo-mauvais'); api.essai(msg); };
        const etape = (n, t) => { titre.innerHTML = `<span class="iv-num">${n}</span> ${t}`; };
        const reste = i => E.F.map((x, j) => (j === i ? x / 3 : x)), ecrit = L => pif + L.join(' × ');

        function un() {
          etape(1, 'Quel calcul donne le volume ?');
          const bon = `${ecrit(E.F)} ÷ 3`;
          zone.replaceChildren(h('div', { class: 'fo-choix iv-formules' }, shuffle([[bon, null], ...E.faux]).map(([t, msg]) => { const b = h('button', { class: 'fo-rep', type: 'button', onclick: () => { if (api.fini()) return; msg ? essayer(b, msg) : deux(); } }, t); return b; })));
        }
        function deux() {
          MJ.U.sound('good'); etape(2, 'Touche un nombre de la table de 3 : la lave divise par 3 à sa place.'); api.info.innerHTML = 'Bien ! Maintenant, simplifie.';
          zone.replaceChildren(h('div', { class: 'iv-ligne' }, rond ? 'π × ' : '', ...E.F.flatMap((x, i) => { const b = h('button', { class: 'iv-pierre', type: 'button', onclick: () => { if (api.fini()) return; if (x % 3) { b.disabled = true; return api.essai(`${x} n’est pas dans la table de 3.`); } trois(i); } }, String(x)); return i ? [' × ', b] : [b]; }), h('span', { class: 'iv-lave' }, '÷ 3')));
        }
        function trois(i) {
          MJ.U.sound('good'); etape(3, 'Il ne reste plus qu’à multiplier.');
          const L = reste(i), S = new Set([E.x]), faux = [];
          [3 * E.x, E.x * 2, L[0] + L[1] + L[2], L[0] * L[1], E.x + 10, E.x + 5].forEach(x => { if (!S.has(x) && faux.length < 3 && x > 0) { S.add(x); faux.push(x); } });
          api.info.innerHTML = `${E.F[i]} ÷ 3 = ${E.F[i] / 3}. Le calcul est bien plus simple !`;
          zone.replaceChildren(h('div', { class: 'iv-ligne' }, rond ? 'π × ' : '', ...L.flatMap((x, j) => { const s = h('span', { class: 'iv-pierre' + (j === i ? ' iv-fondue' : '') }, String(x)); return j ? [' × ', s] : [s]; }), ' = ?'),
            h('div', { class: 'fo-choix iv-quatre' }, shuffle([E.x, ...faux]).map(x => { const b = h('button', { class: 'fo-rep', type: 'button', onclick: () => {
              if (api.fini()) return;
              if (x !== E.x) return essayer(b, `Calcule ${L.join(' × ')}${rond ? ', et garde π' : ''}.`);
              b.classList.add('fo-bon'); zone.querySelectorAll('button').forEach(z => { z.disabled = true; });
              api.bon(`${ecrit(E.F)} ÷ 3 = ${ecrit(L)} = ${E.dire(E.x)}.`); api.continuer();
            } }, E.dire(x)); return b; })));
        }
        api.info.innerHTML = 'Lis bien les longueurs de la figure.';
        api.stage.replaceChildren(h('div', { class: 'iv-autel' }, h('div', { class: 'iv-carte', html: fig }), h('div', { class: 'iv-droite' }, h('img', { class: 'iv-tiki', src: art.img.tiki, alt: '' }), titre, zone)));
        un();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['iv-rituel'] = mount;
  MJ.GAMES['iv-rituel'].tirer = tirer;   // pour les vérifications
})(window.MJ);
