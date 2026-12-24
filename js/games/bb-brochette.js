/* Mini-jeu « La brochette de bonbons » (4e · arithmétique, partie III : lire une décomposition).
   A est une brochette de facteurs premiers. On demande un nombre d : on décroche les bonbons dont le produit est d (A est alors
   divisible par d), ou on annonce que c'est impossible. Jeu de réflexion : 8 commandes sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;
  const NIV = [[60, 84, 90, 42 * 3], [120, 168, 180, 140], [252, 360, 210, 420]];
  const PASSABLES = [4, 6, 8, 9, 10, 12, 14, 15, 18, 20, 21, 28, 30, 35];

  /* ok : d divise A ou non. Dans le cas « non », d a au moins un facteur dans A quand c'est possible (9 pour 2 × 2 × 3 × 7). */
  function tirer(niveau, ok) {
    const A = pick(NIV[niveau]), L = PASSABLES.filter(d => (A % d === 0) === ok && d < A);
    const proches = L.filter(d => MJ.U.gcd(A, d) > 1);
    return { A, d: pick(ok || !proches.length ? L : proches) };
  }

  function mount(root, { scoreId, backHref }) {
    let num = 0, plan = [], vus = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'bb-stage', titre: 'La brochette de bonbons', bouton: '🍡 À la brochette', titreFin: 'Toutes les commandes sont prêtes !', unite: ['commande réussie', 'commandes réussies'],
      consigne: 'Décroche les bonbons dont le produit donne le nombre commandé.',
      regles: ['Le nombre A est écrit en <strong>produit de facteurs premiers</strong>, un bonbon par facteur. Sans calculer A, on peut savoir par quels nombres il est divisible.', 'Décompose le nombre commandé dans ta tête, puis décroche les bonbons qu’il faut. S’il en manque un, A n’est <strong>pas divisible</strong> par ce nombre.'],
      tour(api) {
        const { facteurs, ecrDecomp } = MJ.Arith, { couleur, produitDe, lireDecomp, indices } = MJ.Bonb;
        if (!plan.length) { plan = [true, ...shuffle([true, true, true, false]), ...shuffle([true, false, false])]; num = 0; }
        let E; const ok = plan.shift(); do E = tirer(num < 2 ? 0 : num < 5 ? 1 : 2, ok); while (vus.includes(`${E.A}/${E.d}`)); vus = [...vus, `${E.A}/${E.d}`].slice(-6); num++;
        const F = facteurs(E.A), pris = new Set(); let rates = 0, fait = false;
        const calcul = h('p', { class: 'bb-calcul', 'aria-live': 'polite' });
        const ecrire = () => { const l = [...pris].sort((a, b) => a - b).map(i => F[i]); calcul.innerHTML = l.length ? (l.length > 1 ? `${l.join(' × ')} = ${produitDe(l)}` : String(l[0])) : 'Ton paquet est vide.'; };
        const bts = F.map((p, i) => h('button', { class: 'bb-perle', type: 'button', style: `--c:${couleur(p)}`, 'aria-pressed': 'false', onclick: () => { if (fait || api.fini()) return; pris.has(i) ? pris.delete(i) : pris.add(i); sound('pop'); marque(); ecrire(); } }, String(p)));
        const marque = () => bts.forEach((b, i) => { b.classList.toggle('bb-choisi', pris.has(i)); b.setAttribute('aria-pressed', pris.has(i)); });
        const juger = impossible => {
          if (fait || api.fini()) return;
          const v = produitDe([...pris].map(i => F[i])), bon = impossible ? !ok : pris.size > 0 && v === E.d;
          if (!impossible && !pris.size) { api.info.textContent = 'Touche d’abord des bonbons, ou choisis « Impossible ».'; return; }
          if (!bon && !rates++) return api.essai(impossible ? `Décompose ${E.d}, puis cherche chaque facteur sur la brochette.` : `Ton paquet vaut ${v}, et pas ${E.d}. Décompose ${E.d} : ${facteurs(E.d).join(' × ')}.`);
          fait = true;
          if (ok) { pris.clear(); indices(F, facteurs(E.d)).forEach(i => pris.add(i)); marque(); ecrire(); }
          [...bts, emballer, non].forEach(b => { b.disabled = true; }); (ok ? emballer : non).classList.add('bb-ok');
          const why = lireDecomp(E.A, E.d);
          bon ? api.bon(why) : api.faux(why); api.continuer();
        };
        const emballer = h('button', { class: 'bb-action', type: 'button', onclick: () => juger(false) }, 'Emballer'), non = h('button', { class: 'bb-action', type: 'button', onclick: () => juger(true) }, 'Impossible');
        api.stage.replaceChildren(h('div', { class: 'bb-question', html: `Commande : un paquet qui vaut <b>${E.d}</b>` }), h('div', { class: 'bb-a' }, `A = ${ecrDecomp(E.A)}`), h('div', { class: 'bb-brochette' }, bts), calcul, h('div', { class: 'bb-actions' }, emballer, non), MJ.Bonb.echo(api));
        ecrire();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['bb-brochette'] = mount;
  Object.assign(MJ.GAMES['bb-brochette'], { tirer });   // pour les vérifications
})(window.MJ);
