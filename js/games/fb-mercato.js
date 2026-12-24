/* Mini-jeu « Le mercato » (4e · statistiques, partie III : moyenne et médiane ensemble).
   « Inventer une série » : l'élève règle le prix des joueurs pour que l'équipe ait la moyenne et la médiane demandées. Certains prix sont bloqués,
   par exemple celui d'une star. Plusieurs solutions sont possibles et toutes sont acceptées. Série de 6 équipes, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const { fr, moyenne, mediane, somme, croissant } = MJ.Stat, { joueurs } = MJ.Foot;
  const MAX = 40;

  /* { sol: une solution, dep: prix de départ, bloc: [bool], moy?, med? } : les équipes sont tirées à partir d'une solution, donc toujours possibles */
  function epreuve(num = 0) {
    const n = num < 2 ? 3 : 5, but = ['med', 'moy', 'deux', 'deux', 'deux', 'deux'][num % 6];
    for (;;) {
      const star = but === 'deux' && num % 2 === 1, sol = Array.from({ length: n }, () => rand(1, 12));
      if (star) sol[0] = pick([20, 25, 30]);
      const moy = moyenne(sol), med = mediane(sol);
      if (moy % 1 || (but === 'deux' && (moy === med || moy > 12)) || new Set(sol).size < n - 1) continue;
      const bloc = sol.map((_, i) => i < (n === 3 ? 1 : 2)), dep = sol.map((x, i) => (bloc[i] ? x : rand(1, 10)));
      const E = { sol, dep, bloc, moy: but === 'med' ? null : moy, med: but === 'moy' ? null : med };
      if (juste(E, dep).tout) continue;
      const ordre = shuffle(sol.map((_, i) => i));
      return { ...E, sol: ordre.map(i => sol[i]), dep: ordre.map(i => dep[i]), bloc: ordre.map(i => bloc[i]) };
    }
  }
  function juste(E, p) { const moy = E.moy == null || moyenne(p) === E.moy, med = E.med == null || mediane(p) === E.med; return { moy, med, tout: moy && med }; }

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'fb-stage', titre: 'Le mercato', bouton: '💰 Ouvrir le marché', unite: ['équipe validée', 'équipes validées'], titreFin: 'Le marché est fermé !',
      consigne: 'Règle les prix avec + et − pour respecter les demandes de la présidente.',
      regles: ['La présidente veut une équipe dont les prix ont une <strong>moyenne</strong> et une <strong>médiane</strong> précises. Règle les prix ; ceux avec un cadenas ne bougent pas.', 'Astuce : total = moyenne × nombre de joueurs. Il y a souvent plusieurs solutions, et tu as deux essais.'],
      tour(api) {
        const E = epreuve(num++), n = E.dep.length, p = E.dep.slice(), J = joueurs(n); let essais = 0, fini = false;
        const lus = p.map(x => h('output', { class: 'fb-prix' }, String(x)));
        const regler = (i, d) => { if (fini || api.fini()) return; p[i] = Math.max(0, Math.min(MAX, p[i] + d)); lus[i].textContent = p[i]; buts.forEach(b => b.classList.remove('fb-ok', 'fb-ko')); };
        const cartes = h('div', { class: `fb-cartes fb-n${n}` }, p.map((x, i) => h('div', { class: 'fb-carte' + (E.bloc[i] ? ' fb-bloc' : '') }, h('img', { src: J[i].img, alt: '' }), h('span', { class: 'fb-nom' }, J[i].nom), lus[i],
          h('div', { class: 'fb-pm' }, E.bloc[i] ? h('span', { class: 'fb-cadenas', role: 'img', 'aria-label': 'Prix bloqué' }, '🔒') : [h('button', { class: 'fb-pas', type: 'button', 'aria-label': `Baisser le prix : ${J[i].nom}`, onclick: () => regler(i, -1) }, '−'), h('button', { class: 'fb-pas', type: 'button', 'aria-label': `Monter le prix : ${J[i].nom}`, onclick: () => regler(i, 1) }, '+')]))));
        const buts = [['med', 'Médiane'], ['moy', 'Moyenne']].filter(([k]) => E[k] != null).map(([k, t]) => { const b = h('div', { class: 'fb-objectif' }, h('small', {}, t), h('strong', {}, String(E[k]))); b._k = k; return b; });
        const bilan = q => `Prix rangés : ${croissant(q).join(' ; ')}. Médiane : ${fr(mediane(q))}. Moyenne : ${somme(q)} ÷ ${n} ${somme(q) % n && n === 3 ? '≈' : '='} ${fr(moyenne(q))}.`;
        const bt = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || api.fini()) return;
          const R = juste(E, p); buts.forEach(b => { b.classList.toggle('fb-ok', R[b._k]); b.classList.toggle('fb-ko', !R[b._k]); });
          if (!R.tout && !essais++) return api.essai(`${bilan(p)} ${R.moy ? '' : `Pour une moyenne de ${E.moy}, il faut un total de ${n} × ${E.moy} = ${n * E.moy}.`} ${R.med ? '' : `Pour une médiane de ${E.med}, le prix du milieu doit être ${E.med}.`}`);
          fini = true; if (!R.tout) E.sol.forEach((x, i) => { p[i] = x; lus[i].textContent = x; });
          cartes.classList.add('fb-fige'); bt.remove();
          if (R.tout) api.bon(bilan(p)); else api.faux(`Voici une solution. ${bilan(E.sol)}`);
          api.continuer();
        } }, 'Signer les contrats');
        api.stage.replaceChildren(h('div', { class: 'fb-demande' }, h('img', { src: art.img.trophee, alt: '' }), h('p', {}, 'Prix en millions d’euros. La présidente demande :'), ...buts), cartes, bt, MJ.Foot.echo(api));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['fb-mercato'] = mount;
  Object.assign(MJ.GAMES['fb-mercato'], { epreuve, juste });   // pour les vérifications
})(window.MJ);
