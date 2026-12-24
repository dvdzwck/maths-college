/* Mini-jeu « Le ballon du milieu » (4e · statistiques, partie III : médiane d'un tableau d'effectifs).
   Chaque ballon est un match, empilé au-dessus du nombre de buts. L'élève touche la médiane sur l'axe : une valeur, ou le milieu de deux valeurs
   quand l'effectif est pair. Au premier essai raté, les ballons sont numérotés (effectifs cumulés). Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, pick } = MJ.U;
  const { fr, mediane, deplier, somme } = MJ.Stat, { ballons, geo, rangs, direRang, whyMedTab } = MJ.Foot;

  /* { v: buts, e: matchs, N, me, R: rangs du milieu } */
  function epreuve(num = 0) {
    const pair = num > 1 && num % 2 === 1, demi = num % 4 === 3;   // effectif pair ; une fois sur deux, la médiane tombe entre deux valeurs
    for (;;) {
      const k = pick([4, 5]), v = Array.from({ length: k }, (_, i) => i), e = v.map(() => MJ.U.rand(num < 2 ? 1 : 0, 6)), N = somme(e), me = mediane(deplier(v, e));
      if (N < (num < 2 ? 5 : 8) || N > (num < 2 ? 11 : 20) || (N % 2 === 0) !== pair || (pair && (me % 1 !== 0) !== demi) || me === 0 || e[0] + e[k - 1] === 0) continue;
      return { v, e, N, me, R: rangs(N) };
    }
  }

  function mount(root, { scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'fb-stage', titre: 'Le ballon du milieu', bouton: '⚽ Au milieu !', unite: ['médiane trouvée', 'médianes trouvées'], titreFin: 'Tu es au cœur du jeu !',
      consigne: 'Un ballon = un match. Touche la médiane : une colonne, ou le trait entre deux colonnes.',
      regles: ['Chaque ballon est un <strong>match</strong>, posé au-dessus du nombre de buts marqués. Les matchs sont donc déjà rangés, de gauche à droite.', 'Compte les ballons, trouve celui du <strong>milieu</strong> et touche sa colonne. Si la médiane est entre deux valeurs, touche le trait entre les deux colonnes.'],
      tour(api) {
        const E = epreuve(num++), g = geo(E); let essais = 0, fini = false;
        const coul = r => (r < E.R[0] ? '#5aa9f0' : r > E.R[E.R.length - 1] ? '#f0686c' : '#ffcf33');
        const zone = h('div', { class: 'fb-toile fb-pile' }), axe = 'nombre de buts dans le match';
        const dessine = c => { const s = h('div', { html: ballons({ ...E, axe, demis: true, coul: c }) }).firstElementChild; const old = zone.querySelector('svg'); if (old) old.replaceWith(s); else zone.prepend(s); };
        const poser = (val, x, l, cls) => { const b = h('button', { class: 'fb-col ' + cls, type: 'button', 'data-v': val, 'aria-label': `Médiane ${fr(val)}`, style: `left:${(x - l / 2) / g.W * 100}%;width:${l / g.W * 100}%`, onclick: () => rep(val, b) }); return b; };
        const cols = E.v.flatMap((x, i) => [...(i ? [poser(x - .5, g.X(i) - g.cw / 2, 26, 'fb-entre')] : []), poser(x, g.X(i), g.cw - 26, '')]);
        dessine(null); zone.append(...cols);
        function rep(val, b) {
          if (fini || api.fini() || b.disabled) return;
          const ok = val === E.me;
          if (!ok && !essais++) { b.classList.add('fb-ko'); b.disabled = true; dessine(() => '#fff'); return api.essai(`${direRang(E.N, 'matchs')} Les ballons sont maintenant numérotés.`); }
          fini = true; dessine(coul); cols.forEach(c => { c.disabled = true; if (+c.dataset.v === E.me) c.classList.add('fb-ok'); }); if (!ok) b.classList.add('fb-ko');
          if (ok) api.bon(whyMedTab(E.v, E.e)); else api.faux(whyMedTab(E.v, E.e));
          api.continuer();
        }
        api.stage.replaceChildren(h('p', { class: 'fb-q' }, 'Quelle est la médiane du nombre de buts ?'), zone, MJ.Foot.echo(api));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['fb-milieu'] = mount;
  MJ.GAMES['fb-milieu'].epreuve = epreuve;   // pour les vérifications
})(window.MJ);
