/* Mini-jeu « Que dit le lutin ? » (3e · sujets DNB Scratch, partie I : les briques de base).
   Un petit script en vrais blocs, sans boucle : on le suit de tête et on touche le nombre que le lutin va dire.
   Nombres entiers et petits, pas de calcul littéral. Série de 8 scripts, sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const v = n => ({ v: n }), rep = { rep: true };

  /* Chaque programme : { blocs, reponse?, faux: [résultats d'erreurs classiques], pas: explication } ; le bon résultat vient de l'exécution du script. */
  const FACILES = [
    () => { const a = rand(2, 9), b = rand(2, 6); return { blocs: [met('a', a), aj('a', b), dire(v('a'))], faux: [a, b, a * b], pas: `a vaut ${a}, puis ${a} + ${b} = ${a + b}.` }; },
    () => { const a = rand(2, 9), b = rand(2, 5); return { blocs: [met('a', a), met('b', b), dire({ fois: [v('a'), v('b')] })], faux: [a + b, a, b], pas: `${a} × ${b} = ${a * b}.` }; },
    () => { const r = rand(3, 9), b = rand(2, 9); return { reponse: r, blocs: [dem(), dire({ plus: [rep, b] })], faux: [r, b, r * b], pas: `La réponse est ${r} : ${r} + ${b} = ${r + b}.` }; }
  ];
  const MOYENS = [
    () => { const r = rand(2, 6), k = pick([2, 3]), b = rand(1, 6); return { reponse: r, blocs: [dem(), met('a', { fois: [rep, k] }), dire({ plus: [v('a'), b] })], faux: [r * k, r + b, r + k + b, k * (r + b)], pas: `a vaut ${r} × ${k} = ${r * k}, puis ${r * k} + ${b} = ${r * k + b}.` }; },
    () => { const a = rand(2, 6), b = rand(1, 4); return { blocs: [met('a', a), met('b', { plus: [v('a'), b] }), dire({ fois: [v('b'), 2] })], faux: [a + b, a * 2, a + b + 2, a], pas: `b vaut ${a} + ${b} = ${a + b}, puis ${a + b} × 2 = ${2 * (a + b)}.` }; },
    () => { const a = rand(2, 5), b = rand(1, 5); return { blocs: [met('a', a), met('a', { fois: [v('a'), 3] }), aj('a', b), dire(v('a'))], faux: [a, a * 3, a + b, a + 3 + b], pas: `a vaut ${a}, puis ${a} × 3 = ${3 * a}, puis ${3 * a} + ${b} = ${3 * a + b}.` }; },
    () => { const x = pick([2, 3, 4, 6, 7, 8, 9]), b = 10; return { reponse: x, blocs: [dem(), { op: 'sinon', c: { cmp: [rep, '>', 5] }, corps: [dire({ plus: [rep, b] })], autre: [dire({ fois: [rep, 2] })] }], faux: [x + b, x * 2, x, x + 2], pas: x > 5 ? `${x} > 5 est vrai : ${x} + ${b} = ${x + b}.` : `${x} > 5 est faux : ${x} × 2 = ${2 * x}.` }; },
    () => { const a = rand(6, 10), b = rand(1, 4); return { blocs: [met('a', a), met('b', b), met('a', { moins: [v('a'), v('b')] }), dire({ fois: [v('a'), 2] })], faux: [a, a - b, a * 2, (a + b) * 2], pas: `a vaut ${a} − ${b} = ${a - b}, puis ${a - b} × 2 = ${2 * (a - b)}.` }; }
  ];
  const met = (n, x) => ({ op: 'mettre', v: n, n: x }), aj = (n, x) => ({ op: 'ajouter', v: n, n: x }), dire = n => ({ op: 'dire', n }), dem = () => ({ op: 'demander', q: 'Un nombre ?' });

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'rj-stage', titre: 'Que dit le lutin ?', bouton: '🎄 Lancer les scripts', titreFin: 'Les lutins ont tout dit !', unite: ['script compris', 'scripts compris'],
      consigne: 'Suis le script de haut en bas.',
      regles: ['Lis le script <strong>bloc par bloc</strong>, de haut en bas, comme l’ordinateur.', 'Que vaut chaque variable ? Touche le nombre que le lutin va <strong>dire</strong>.'],
      tour(api) {
        const S = MJ.Scr;
        if (!sac.length) sac = [...shuffle(FACILES), ...shuffle(MOYENS)].reverse();
        const P = sac.pop()(), bon = S.executer(P.blocs, { reponse: P.reponse }).dits[0];
        const props = [bon, ...shuffle([...new Set(P.faux)].filter(x => x !== bon && x > 0))].slice(0, 4);
        for (const n of [bon + 1, bon + 2, bon - 1, bon + 3]) if (props.length < 4 && n > 0 && !props.includes(n)) props.push(n);
        const bulle = h('div', { class: 'lu-parole' }, '?');
        const R = MJ.Explo.essais(api, props.sort((a, b) => a - b).map(n => ({ html: String(n), bon: n === bon })), {
          classe: 'rj-quatre', indice: 'Reprends au premier bloc et note la valeur de chaque variable.', pourquoi: P.pas,
          fin() { bulle.textContent = bon; bulle.classList.add('lu-dit'); }
        });
        api.stage.replaceChildren(
          h('div', { class: 'rj-ligne' },
            h('div', {}, h('div', { class: 'rj-script', html: S.script([{ op: 'drapeau' }, ...P.blocs]) }), P.reponse != null && h('p', { class: 'lu-saisie', html: `On répond : <strong>${P.reponse}</strong>` })),
            h('div', { class: 'lu-bavard' }, bulle, h('img', { class: 'rj-perso', src: art.img.pistache, alt: '' }))), R.el);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['lu-dire'] = mount;
})(window.MJ);
