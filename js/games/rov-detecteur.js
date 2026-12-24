/* Mini-jeu « Le détecteur de cristaux » (4e · Algorithmique, partie IV : les instructions conditionnelles).
   Huit pierres portent un nombre ; certaines cachent un cristal. Quelle condition mettre dans « si… alors ramasser »
   pour prendre tous les cristaux et rien d'autre ? La valeur limite fait souvent la différence.
   Le programme choisi est essayé sur les pierres. Série de 8 terrains, sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;

  /* { bonne: condition, fausses: [conditions], limites: nombres à placer absolument } */
  function terrain(n) {
    const { v, inf, sup, eg } = MJ.Cond, m = v('masse'), mod = (k, r = 0) => eg({ mod: [m, k] }, r);
    if (n <= 1) { const s = rand(8, 15); return { bonne: inf(m, s), fausses: [sup(m, s), inf(m, s - 3), eg(m, s)], limites: [s - 1, s - 3, s + 1, s + 3] }; }
    if (n === 2) { const s = rand(6, 14); return { bonne: sup(m, s), fausses: [inf(m, s), sup(m, s + 3), eg(m, s)], limites: [s + 1, s + 3, s - 1, s - 3] }; }
    if (n === 3 || n === 5) { const s = rand(7, 15); return { bonne: inf(m, s), fausses: [inf(m, s - 1), inf(m, s + 1), sup(m, s)], limites: [s - 1, s, s + 1, s - 2] }; }
    if (n === 6) { const s = rand(7, 15); return { bonne: sup(m, s), fausses: [sup(m, s - 1), sup(m, s + 1), inf(m, s)], limites: [s + 1, s, s - 1, s + 2] }; }
    if (n === 4) return { bonne: mod(2), fausses: [mod(2, 1), sup(m, 10), mod(5)], limites: [2 * rand(1, 4), 2 * rand(6, 9), 2 * rand(1, 4) + 1, 2 * rand(6, 9) + 1] };
    const k = pick([3, 5]); return { bonne: mod(k), fausses: [mod(2), eg(m, k), sup(m, 10)], limites: [k, 2 * k, 3 * k, k + 1, 3 * k + 1] };
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'rj-stage rov-stage', titre: 'Le détecteur de cristaux', bouton: '💎 Allumer le détecteur', titreFin: 'Quelle collection !', unite: ['terrain réussi', 'terrains réussis'],
      consigne: 'Quelle condition ramasse tous les cristaux, et seulement eux ?',
      regles: ['Sillon passe devant chaque pierre et teste une <strong>condition</strong>. Si elle est vraie, il ramasse la pierre.', 'Choisis la condition qui prend <strong>tous les cristaux</strong> et laisse tous les cailloux. Teste bien la valeur limite ! Rappel : « modulo 2 » est le reste de la division par 2.'],
      tour(api) {
        const S = MJ.Scr, vraie = (c, x) => S.evaluer(c, { masse: x });
        let Q, masses;
        for (let e = 0; e < 200; e++) {   // au moins 3 cristaux, 3 cailloux, et chaque mauvaise condition se trompe
          Q = terrain(n % 8);
          const M = new Set(Q.limites.filter(x => x > 0)); while (M.size < 8) M.add(rand(1, 20));
          masses = shuffle([...M]).slice(0, 8);
          const c = masses.filter(x => vraie(Q.bonne, x)).length;
          if (c >= 3 && c <= 5 && Q.fausses.every(f => masses.some(x => vraie(f, x) !== vraie(Q.bonne, x)))) break;
        }
        n++;
        const pierres = masses.map(x => { const c = vraie(Q.bonne, x); return h('div', { class: `rov-pierre${c ? ' rov-cristal' : ''}`, role: 'img', 'aria-label': `${c ? 'Cristal' : 'Caillou'} de masse ${x}` }, h('img', { src: c ? art.img.cristal : art.img.rocher, alt: '' }), h('b', {}, String(x))); });
        const passer = c => pierres.forEach((el, i) => { el.classList.toggle('rov-pris', vraie(c, masses[i])); el.classList.toggle('rov-faute', vraie(c, masses[i]) !== vraie(Q.bonne, masses[i])); });
        const reps = shuffle([{ c: Q.bonne, bon: true }, ...Q.fausses.map(c => ({ c, bon: false }))]).map(r => ({ ...r, html: `<span class="sb-script">${S.condition(r.c)}</span>` }));
        const erreur = c => { const x = masses.find(x => vraie(c, x) && !vraie(Q.bonne, x)), y = masses.find(x => !vraie(c, x) && vraie(Q.bonne, x)); return x != null ? `Avec cette condition, Sillon ramasse le caillou ${x}.` : `Avec cette condition, Sillon oublie le cristal ${y}.`; };
        const cr = masses.filter(x => vraie(Q.bonne, x)).sort((a, b) => a - b), ca = masses.filter(x => !vraie(Q.bonne, x)).sort((a, b) => a - b);
        const trou = h('div', { class: 'ar-defile', html: S.script([{ op: 'si', c: '<b class="rov-inconnu">?</b>', corps: [{ op: 'bloc', nom: 'ramasser' }] }]) });
        const R = MJ.Explo.essais(api, reps, { classe: 'rov-conditions', indice: r => erreur(r.c), rate: i => passer(reps[i].c), pourquoi: `Cristaux : ${cr.join(', ')}. Cailloux : ${ca.join(', ')}.`,
          fin() { passer(Q.bonne); trou.innerHTML = S.script([{ op: 'si', c: Q.bonne, corps: [{ op: 'bloc', nom: 'ramasser' }] }]); } });
        api.stage.replaceChildren(h('div', { class: 'rov-terrain' }, ...pierres), h('div', { class: 'rj-ligne' }, h('div', { class: 'rov-panneau' }, trou), h('img', { class: 'rj-perso', src: art.img.sillon, alt: '' })), R.el);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['rov-detecteur'] = mount;
})(window.MJ);
