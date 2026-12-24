/* Mini-jeu « L'arbitrage vidéo » (4e · statistiques, partie II : lire un diagramme circulaire).
   Le commentateur affirme quelque chose sur les tirs du match ; l'élève regarde le diagramme et valide ou refuse, comme un arbitre.
   Un diagramme sert pour deux affirmations. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const { fr, pc } = MJ.Stat, { disque } = MJ.Foot;
  const NOMS = ['cadrés', 'à côté', 'arrêtés', 'sur le poteau'];
  const PARTS = [[50, 25, 25], [50, 30, 20], [40, 40, 20], [60, 30, 10], [25, 50, 15, 10], [40, 30, 20, 10], [50, 20, 20, 10], [75, 15, 10], [25, 60, 15], [30, 30, 40]];

  /* Le match : pourcentages p, noms L, effectif total N (tous les effectifs sont entiers) */
  function match() {
    const p = shuffle(pick(PARTS)), N = pick([20, 40, 60, 100, 200].filter(n => p.every(x => x * n % 100 === 0)));
    return { p, L: shuffle(NOMS).slice(0, p.length), N };
  }
  /* Une affirmation : { t, vrai, why, cache? (secteur dont l'angle est effacé) } */
  function affirmation(M, type, vrai) {
    const { p, L, N } = M, n = p.length, ang = x => fr(x * 3.6);
    const i = rand(0, n - 1), autre = liste => pick(liste.filter(x => x > 0));
    if (type === 'pct') {
      const v = vrai ? p[i] : autre([p[i] + 10, p[i] - 10 || 5, p[i] * 3.6 < 100 ? p[i] * 3.6 : p[i] + 15].filter(x => x !== p[i]));
      return { t: `« ${pc(v)} des tirs sont ${L[i]}. »`, vrai, why: `${ang(p[i])} ÷ 360 = ${fr(p[i] / 100)} = ${pc(p[i])}.` };
    }
    if (type === 'part') {
      const F = { 50: 'La moitié', 25: 'Un quart', 75: 'Les trois quarts', 10: 'Un dixième', 20: 'Un cinquième' }, OK = p.map((x, k) => k).filter(k => F[p[k]]), k = pick(OK);
      if (!OK.length) return affirmation(M, 'pct', vrai);
      const mot = vrai ? F[p[k]] : pick(Object.keys(F).filter(x => +x !== p[k]).map(x => F[x]));
      return { t: `« ${mot} des tirs sont ${L[k]}. »`, vrai, why: `${ang(p[k])}° sur 360°, c’est ${pc(p[k])} : ${F[p[k]].toLowerCase()}.` };
    }
    if (type === 'eff') {
      const k = p[i] * N / 100, v = vrai ? k : autre([k * 2, k + 5, p[i], Math.round(k / 2)].filter(x => x !== k));
      return { t: `« Il y a ${N} tirs en tout, dont ${v} ${v > 1 ? '' : 'tir '}${L[i]}. »`.replace('  ', ' '), vrai, why: `${pc(p[i])} de ${N} = ${k}.` };
    }
    if (type === 'angle') {
      const v = vrai ? p[i] * 3.6 : p[i] * 3.6 + pick([10, 18, 20]);
      return { t: `« L’angle effacé, tirs ${L[i]}, mesure ${fr(v)}°. »`, vrai, cache: i, why: `360 − ${p.filter((_, k) => k !== i).map(ang).join(' − ')} = ${ang(p[i])}°.` };
    }
    const [a, b] = shuffle(p.map((_, k) => k)).slice(0, 2);   // comparer deux secteurs
    if (p[a] === p[b]) return affirmation(M, 'pct', vrai);
    const [g, q] = p[a] > p[b] ? [a, b] : [b, a], [x, y] = vrai ? [g, q] : [q, g];
    return { t: `« Il y a plus de tirs ${L[x]} que de tirs ${L[y]}. »`, vrai, why: `Plus l’angle est grand, plus l’effectif est grand : ${ang(p[g])}° contre ${ang(p[q])}°.` };
  }
  const TYPES = ['pct', 'part', 'eff', 'angle', 'plus', 'pct'];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [], M = null, k = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'fb-stage', titre: 'L’arbitrage vidéo', bouton: '📺 Lancer la vidéo', titreTemps: 'Coup de sifflet final !', unite: ['bonne décision', 'bonnes décisions'], seuils: [7, 13],
      consigne: 'Regarde le diagramme : le commentateur dit-il vrai ?',
      regles: ['Le commentateur parle vite… et se trompe souvent. Regarde le <strong>diagramme circulaire</strong> des tirs, puis valide ou refuse ce qu’il dit.', 'Le disque entier mesure <strong>360°</strong> et représente tous les tirs.'],
      tour(api) {
        if (k++ % 2 === 0) M = match();
        if (!sac.length) sac = shuffle(TYPES);
        const A = affirmation(M, sac.pop(), Math.random() < .5); let fait = false;
        const ecran = h('div', { class: 'fb-ecran', html: disque(M.p.map((x, i) => ({ nom: 'tirs ' + M.L[i], val: x })), { angles: true, cache: A.cache }) });
        const juge = (rep, bt) => {
          if (fait || api.fini()) return;
          fait = true; const ok = rep === A.vrai;
          bts[A.vrai ? 0 : 1].classList.add('fb-ok'); if (!ok) bt.classList.add('fb-ko');
          if (ok) api.bon(A.why); else { ecran.append(h('img', { class: 'fb-carton', src: art.img['carton-jaune'], alt: 'Carton jaune' })); api.faux(`${A.vrai ? 'C’était vrai' : 'C’était faux'}. ${A.why}`); }
          api.suivant(ok ? 1000 : 3000);
        };
        const bts = [[true, '✔ Validé : c’est vrai'], [false, '✘ Refusé : c’est faux']].map(([r, t]) => h('button', { class: `fb-verdict ${r ? 'fb-vrai' : 'fb-faux'}`, type: 'button', onclick: e => juge(r, e.currentTarget) }, t));
        api.stage.replaceChildren(h('div', { class: 'fb-duo' }, ecran, h('div', { class: 'fb-cote' }, h('div', { class: 'fb-micro' }, h('img', { src: art.img.sifflet, alt: '' }), h('p', {}, A.t)), h('div', { class: 'fb-verdicts' }, bts), MJ.Foot.echo(api))));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['fb-var'] = mount;
  Object.assign(MJ.GAMES['fb-var'], { match, affirmation, TYPES });   // pour les vérifications
})(window.MJ);
