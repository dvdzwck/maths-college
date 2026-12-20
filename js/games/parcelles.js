/* Mini-jeu « Les parcelles du géomètre » (5e · longueurs et aires, partie II : aires).
   Le géomètre a mesuré une parcelle : rectangle, triangle, triangle rectangle, parallélogramme, grange (rectangle + triangle)
   ou parcelle en L. Touche son aire. Les côtés obliques sont des pièges : seule la hauteur (en rouge) compte. Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;

  function mount(root, { scoreId, backHref }) {
    const { fmt, fig } = MJ.Aire;
    const EPREUVES = [
      () => { const [L, l] = pick([[6, 4], [8, 5], [7, 3], [9, 6], [12, 5], [10, 7]]); return { f: { type: 'rect', L, l }, bon: L * l, faux: [2 * (L + l), L + l, L * l / 2], why: `Rectangle : ${L} × ${l} = ${L * l} §.` }; },
      () => { const [b, hh] = pick([[6, 4], [10, 3], [8, 5], [12, 5], [7, 4], [9, 6], [14, 3]]), c = hh + rand(1, 3); return { f: { type: 'tri', b, h: hh, cote: c, t: pick([.3, .7, 1.2]) }, bon: b * hh / 2, faux: [b * hh, b * c / 2, b * c], why: `Triangle : ${b} × ${hh} ÷ 2 = ${b * hh / 2} §. Le côté de ${c} ne sert pas.` }; },
      () => { const [a, b] = pick([[6, 4], [8, 3], [10, 5], [12, 4], [9, 4]]); return { f: { type: 'trirect', a, b }, bon: a * b / 2, faux: [a * b, a + b, (a + b) * 2], why: `Triangle rectangle : ${a} × ${b} ÷ 2 = ${a * b / 2} §.` }; },
      () => { const [b, hh] = pick([[7, 3], [9, 4], [6, 5], [8, 4], [10, 6], [5, 3]]), c = hh + rand(1, 2); return { f: { type: 'para', b, h: hh, cote: c }, bon: b * hh, faux: [b * c, b * hh / 2, 2 * (b + c)], why: `Parallélogramme : ${b} × ${hh} = ${b * hh} §. La hauteur n’est pas le côté oblique !` }; },
      () => { const L = pick([4, 6, 8, 10]), l = rand(3, 5), t = pick([2, 3, 4]); return { f: { type: 'maison', L, l, t }, bon: L * l + L * t / 2, faux: [L * l + L * t, L * l, L * (l + t)], why: `Grange : ${L} × ${l} + ${L} × ${t} ÷ 2 = ${L * l} + ${L * t / 2} = ${L * l + L * t / 2} §.` }; },
      () => { const L = pick([8, 10, 12]), H = pick([6, 8]), a = pick([3, 4]), b = pick([2, 3]); return { f: { type: 'elle', L, H, a, b }, bon: L * H - a * b, faux: [L * H, L * H + a * b, L * H - a - b], why: `On enlève le coin : ${L} × ${H} − ${a} × ${b} = ${L * H} − ${a * b} = ${L * H - a * b} §.` }; }
    ];

    return MJ.Ferme.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 questions sans chrono
      scoreId, backHref, classe: 'fe-parcelles', titre: 'Les parcelles du géomètre', bouton: '📐 Mesurer !',
      consigne: 'Touche l’aire de la parcelle mesurée par le géomètre.', seuils: [5, 9], unite: ['parcelle mesurée', 'parcelles mesurées'],
      regles: ['Rectangle : L × ℓ. Triangle : b × h ÷ 2. Parallélogramme : b × h.',
        'La <strong style="color:#d6336c">hauteur</strong> est en rouge pointillé : les côtés obliques sont des pièges ! Pour une figure composée, on découpe, on additionne ou on soustrait.'],
      tour(api) {
        const E = pick(EPREUVES)(), u = pick(['m', 'cm']), u2 = u + '²';
        const parcelle = h('div', { class: 'fe-parcelle', html: fig({ ...E.f, u, fs: 18 }) });
        const panneau = h('div', { class: 'fe-panneau-q' }, h('strong', {}, 'Aire de la parcelle ?'));
        const reps = [{ html: `${fmt(E.bon)} ${u2}`, bon: true }, ...shuffle([...new Set(E.faux)].filter(x => x > 0 && x !== E.bon)).slice(0, 3).map(x => ({ html: `${fmt(x)} ${u2}`, bon: false }))];
        const zone = MJ.Ferme.choix(reps, bon => {
          if (api.fini()) return;
          const why = E.why.replace(/§/g, u2);
          if (bon) { parcelle.classList.add('fe-ok'); api.bon(why); api.plus(1300, () => this.tour(api)); }
          else { api.faux(why); api.plus(2800, () => this.tour(api)); }
        });
        api.stage.innerHTML = '';
        api.stage.append(panneau, parcelle, zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.parcelles = mount;
})(window.MJ);
