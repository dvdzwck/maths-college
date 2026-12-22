/* Mini-jeu « Le portique » (3e · Instructions conditionnelles, partie I : écrire et combiner des conditions).
   Un panneau donne la règle d’accès à une borne (« de 8 à 12 ans »). L’élève règle les cases jaunes de la condition Scratch,
   puis la teste : six petits monstres passent sous le portique, qui s’allume en vert ou en rouge. Les valeurs limites
   sont toujours dans la file. Deux essais par portique. Jeu de réflexion : 8 portiques, sans limite de temps. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound } = MJ.U;
  const op = o => ({ html: { '<': '&lt;', '>': '&gt;', '=': '=' }[o], val: o }), nb = n => ({ html: MJ.Scr.fr(n), val: n }), mo = m => ({ html: m, val: m });

  /* Un modèle : { regle, nom, unite, sol, options, cond(vals), html(cases) } */
  function modele(n) {
    const S = MJ.Scr, K = MJ.Cond, { inf, sup, eg, et, ou, non } = K;
    const j = MJ.Arcade.caseJaune;
    const libre = (nom, i, k) => `<span class="sb-h sb-hop">${S.ovale({ v: nom })} ${j(i)} ${j(k)}</span>`;
    const G = {
      seuil() {
        const k = rand(5, 15), bas = Math.random() < .5;
        const [regle, nom, u] = bas ? [`Borne « Turbo » : il faut <strong>au moins ${k} jetons</strong>.`, 'jetons', 'jetons'] : [`Petit manège : réservé aux joueurs de <strong>${k} ans ou moins</strong>.`, 'âge', 'ans'];
        return { regle, nom, u, sol: bas ? ['>', k - 1] : ['<', k + 1], options: [['<', '=', '>'].map(op), [k - 1, k, k + 1].map(nb)], cond: v => ({ cmp: [K.v(nom), v[0], v[1]] }), html: libre(nom, 0, 1), bornes: [k - 1, k, k + 1], lo: 0, hi: 30 };
      },
      non() {
        const k = pick([120, 130, 140, 150]);
        return { regle: `Simulateur : taille <strong>minimum ${k} cm</strong>.`, nom: 'taille', u: 'cm', sol: ['<', k], options: [['<', '=', '>'].map(op), [k - 1, k, k + 1].map(nb)], cond: v => non({ cmp: [K.v('taille'), v[0], v[1]] }), html: `<span class="sb-h sb-hop">non ${libre('taille', 0, 1)}</span>`, bornes: [k - 1, k, k + 1], lo: k - 20, hi: k + 20 };
      },
      entre() {
        const a = rand(6, 10), b = a + rand(3, 6);
        return { regle: `Tournoi junior : de <strong>${a} à ${b} ans</strong>, bornes comprises.`, nom: 'âge', u: 'ans', sol: [a - 1, 'et', b + 1], options: [[a - 1, a, a + 1].map(nb), ['et', 'ou'].map(mo), [b - 1, b, b + 1].map(nb)],
          cond: v => ({ [v[1]]: [sup(K.v('âge'), v[0]), inf(K.v('âge'), v[2])] }), html: `<span class="sb-h sb-hop"><span class="sb-h sb-hop">${S.ovale({ v: 'âge' })} &gt; ${j(0)}</span> ${j(1)} <span class="sb-h sb-hop">${S.ovale({ v: 'âge' })} &lt; ${j(2)}</span></span>`, bornes: [a - 1, a, b, b + 1], lo: 3, hi: 25 };
      },
      dehors() {
        const a = pick([10, 12, 14]), b = pick([60, 65]);
        return { regle: `Tarif réduit : <strong>moins de ${a} ans</strong>, ou <strong>${b} ans et plus</strong>.`, nom: 'âge', u: 'ans', sol: [a, 'ou', b - 1], options: [[a - 1, a, a + 1].map(nb), ['et', 'ou'].map(mo), [b - 1, b, b + 1].map(nb)],
          cond: v => ({ [v[1]]: [inf(K.v('âge'), v[0]), sup(K.v('âge'), v[2])] }), html: `<span class="sb-h sb-hop"><span class="sb-h sb-hop">${S.ovale({ v: 'âge' })} &lt; ${j(0)}</span> ${j(1)} <span class="sb-h sb-hop">${S.ovale({ v: 'âge' })} &gt; ${j(2)}</span></span>`, bornes: [a - 1, a, b - 1, b], lo: 4, hi: 90 };
      },
      multiple() {
        const m = pick([2, 3, 5]), impair = m === 2 && Math.random() < .5;
        return { regle: impair ? 'Lot surprise : tickets à <strong>numéro impair</strong>.' : m === 2 ? 'Lot surprise : tickets à <strong>numéro pair</strong>.' : `Lot surprise : tickets dont le numéro est un <strong>multiple de ${m}</strong>.`, nom: 'numéro', u: '', prefixe: 'n° ', sol: [m, impair ? 1 : 0], options: [[2, 3, 5].map(nb), [0, 1].map(nb)],
          cond: v => eg({ mod: [K.v('numéro'), v[0]] }, v[1]), html: `<span class="sb-h sb-hop"><span class="sb-o sb-oop">${S.ovale({ v: 'numéro' })} modulo ${j(0)}</span> = ${j(1)}</span>`, bornes: [m * 4, m * 3 + 1], lo: 1, hi: 40 };
      }
    };
    const M = G[['seuil', 'seuil', 'non', 'entre', 'multiple', 'dehors', 'entre', 'multiple'][(n - 1) % 8]]();
    const bonne = x => S.evaluer(M.cond(M.sol), { [M.nom]: x });
    /* la file : les valeurs limites, puis de quoi démasquer toute mauvaise condition */
    const file = new Set(M.bornes), toutes = Array.from({ length: M.hi - M.lo + 1 }, (_, i) => M.lo + i);
    const combos = M.options.reduce((l, opts) => l.flatMap(c => opts.map(o => [...c, o.val])), [[]]);
    combos.forEach(v => {
      const c = M.cond(v), ecart = x => S.evaluer(c, { [M.nom]: x }) !== bonne(x);
      if (![...file].some(ecart)) { const l = toutes.filter(ecart); if (l.length) file.add(pick(l)); }
    });
    while (file.size < 6) file.add(pick(toutes));
    return { ...M, bonne, combos, file: shuffle([...file]) };
  }

  function mount(root, { art, scoreId, backHref }) {
    const S = MJ.Scr, K = MJ.Cond;
    return MJ.Arcade.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ar-port', titre: 'Le portique', unite: ['portique réglé', 'portiques réglés'],
      consigne: 'Règle la condition du portique, puis teste-la.',
      regles: ['Lis la règle d’accès, puis touche les <strong>cases jaunes</strong> pour régler la condition Scratch du portique.', 'Teste-la : le portique s’allume en vert quand la condition est vraie. Attention aux <strong>valeurs limites</strong> !', 'Tu as deux essais par portique.'],
      tour(api, n) {
        const M = modele(n);
        let essais = 0, occupe = false;
        const zone = h('div', { class: 'ar-panneau-cond' }, h('p', { class: 'ar-regle', html: `📋 ${M.regle}` }), h('div', { class: 'ar-defile ar-cond ar-grand', html: `<span class="ar-si">ouvrir si</span> ${M.html}` }));
        const monstres = M.file.map((x, i) => h('div', { class: 'ar-visiteur' }, h('span', { class: 'ar-lampe', 'aria-hidden': 'true' }), h('img', { src: art.monstres[(i + n) % art.monstres.length], alt: '' }), h('b', {}, `${M.prefixe || ''}${x}${M.u ? ' ' + M.u : ''}`), h('small', {}, ' ')));
        const go = h('button', { class: 'btn', type: 'button', disabled: true }, '▶ Tester le portique');
        const T = MJ.Arcade.trous(zone, M.options, complet => { go.disabled = !complet || occupe; });
        go.addEventListener('click', () => {
          if (occupe || api.fini()) return;
          occupe = true; go.disabled = true; T.bloquer(); essais++;
          const c = M.cond(T.vals()), res = M.file.map(x => S.evaluer(c, { [M.nom]: x }));
          monstres.forEach(m => { m.className = 'ar-visiteur'; m.lastChild.textContent = ' '; });
          const passer = i => {
            if (i < res.length) {
              const juste = res[i] === M.bonne(M.file[i]);
              monstres[i].classList.add(res[i] ? 'ar-vert' : 'ar-rouge', juste ? 'ar-juste' : 'ar-erreur');
              monstres[i].lastChild.textContent = `${res[i] ? 'entre' : 'refusé'} ${juste ? '✔' : '✘'}`;
              sound(juste ? 'pop' : 'flip');
              return api.plus(330, () => passer(i + 1));
            }
            const k = res.findIndex((r, i2) => r !== M.bonne(M.file[i2]));
            const msg = k < 0 ? '' : `Pour ${M.prefixe || ''}${M.file[k]}${M.u ? ' ' + M.u : ''}, ta condition est ${K.mot(res[k])}, mais ce visiteur ${res[k] ? 'doit être refusé' : 'a le droit d’entrer'}.`;
            if (k < 0) { api.bon('Tout le monde est bien trié, même les valeurs limites.'); api.suite(1900); }
            else if (essais < 2) { sound('bad'); api.dire(`<strong>Pas encore !</strong> ${msg} Corrige la condition.`); occupe = false; T.bloquer(false); go.disabled = false; }
            else { api.faux(`${msg} La bonne condition est affichée.`); T.montrer(M.sol); api.suite(5000); }
          };
          passer(0);
        });
        api.dire('Touche les cases jaunes pour régler la condition, puis teste le portique.');
        api.stage.innerHTML = '';
        api.stage.append(zone, h('div', { class: 'ar-file' }, monstres), h('div', { class: 'row' }, go));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ar-portique'] = mount;
  mount.modele = modele;
})(window.MJ);
