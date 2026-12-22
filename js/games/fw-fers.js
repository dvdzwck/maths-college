/* Mini-jeu « Le lancer de fers à cheval » (3e · équations, partie IV : x² = a).
   Une équation du type x² = a est plantée sur le piquet : touche TOUS les fers qui portent une solution, puis lance.
   S'il n'y en a pas, touche le cactus « aucune solution ». Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { nb } = MJ.Aff;

  /* { texte, sol: [textes], leurres: [textes], why } */
  function epreuve(n) {
    const type = n < 2 ? 'carre' : pick(['carre', 'carre', 'neg', 'racine', 'coef', 'plus', 'zero', 'decimal']);
    const s = rand(2, 10), q = s * s, moins = t => `−${t}`;
    const paire = (texte, why) => ({ texte, sol: [`${s}`, `−${s}`], leurres: [nb(q / 2), moins(nb(q / 2)), `${q}`, `${s + 1}`, moins(s + 1), '0'], why });
    if (type === 'carre') return paire(`x² = ${q}`, `${s}² = ${q} et (−${s})² = ${q}.`);
    if (type === 'neg') return { texte: pick([`x² = −${q}`, `x² + ${q} = 0`]), sol: [], leurres: [`${s}`, `−${s}`, nb(q / 2), moins(nb(q / 2)), `√${q}`, '0'], why: 'Un carré n’est jamais négatif : aucune solution.' };
    if (type === 'racine') { const a = pick([2, 3, 5, 6, 7, 10]); return { texte: `x² = ${a}`, sol: [`√${a}`, `−√${a}`], leurres: [nb(a / 2), moins(nb(a / 2)), `${a * a}`, moins(a), `${a}`, '0'], why: `Les solutions sont √${a} et −√${a}.` }; }
    if (type === 'coef') { const k = rand(2, 3), r = rand(2, 5); return { texte: `${k}x² = ${k * r * r}`, sol: [`${r}`, `−${r}`], leurres: [`${k * r}`, moins(k * r), `${r * r}`, moins(r * r), `${r + 1}`, '0'], why: `On divise par ${k} : x² = ${r * r}, donc x = ${r} ou x = −${r}.` }; }
    if (type === 'plus') { const b = rand(1, 9); return { ...paire(`x² − ${b} = ${q - b}`, `On ajoute ${b} : x² = ${q}, donc x = ${s} ou x = −${s}.`) }; }
    if (type === 'zero') return { texte: pick(['x² = 0', '5x² = 0', 'x² + 3 = 3']), sol: ['0'], leurres: ['1', '−1', '3', '−3', '5', '√3'], why: 'x² = 0 a une seule solution : 0.' };
    const d = pick([0.5, 0.3, 0.6, 0.2]); return { texte: `x² = ${nb(Math.round(d * d * 100) / 100)}`, sol: [nb(d), moins(nb(d))], leurres: [nb(d / 10), moins(nb(d / 10)), nb(Math.round(d * d * 50) / 100), `${Math.round(d * 10)}`, '0', '1'], why: `${nb(d)} × ${nb(d)} = ${nb(Math.round(d * d * 100) / 100)}.` };
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.West.jeu(root, {
      scoreId, backHref, classe: 'fw-fers', titre: 'Le lancer de fers à cheval', bouton: '🐴 Lancer !', seuils: [5, 9],
      consigne: 'Touche tous les fers qui portent une solution, puis lance.', unite: ['lancer réussi', 'lancers réussis'],
      regles: ['Une équation est plantée sur le piquet. Touche <strong>toutes</strong> ses solutions, puis appuie sur « Lancer les fers ».',
        'x² = a peut avoir deux solutions, une seule, ou <strong>aucune</strong> : dans ce cas, touche le cactus.'],
      tour(api) {
        const E = epreuve(n++), vus = new Set(E.sol), choix = new Set();
        const leurres = shuffle(E.leurres.filter(t => !vus.has(t) && vus.add(t))).slice(0, 6 - E.sol.length);
        let fait = false;
        const fers = shuffle([...E.sol, ...leurres]).map(t => {
          const b = h('button', { class: 'fw-fer', type: 'button', 'aria-pressed': 'false' }, h('img', { src: art.img.fer, alt: '', draggable: 'false' }), h('b', {}, t));
          b._t = t;
          b.addEventListener('click', () => { if (fait) return; choix.has(t) ? choix.delete(t) : choix.add(t); b.classList.toggle('fw-pris', choix.has(t)); b.setAttribute('aria-pressed', choix.has(t)); sound('flip'); });
          return b;
        });
        const juger = L => {
          if (fait || api.fini()) return;
          fait = true;
          const ok = L.length === E.sol.length && L.every(t => E.sol.includes(t));
          fers.forEach(b => { if (E.sol.includes(b._t)) b.classList.add('fw-ok'); else if (L.includes(b._t)) b.classList.add('fw-ko'); });
          aucune.classList.toggle('fw-ok', !E.sol.length);
          if (ok) { api.bon(E.why); api.suivant(1000); }
          else { api.faux(`${L.length && E.sol.length === 2 && L.every(t => E.sol.includes(t)) ? 'Il manquait une solution. ' : ''}${E.why}`); api.suivant(2600); }
        };
        const lancer = h('button', { class: 'btn', type: 'button' }, 'Lancer les fers');
        lancer.addEventListener('click', () => { if (!choix.size) { api.info.textContent = 'Touche d’abord un fer, ou le cactus s’il n’y a aucune solution.'; return; } juger([...choix]); });
        const aucune = h('button', { class: 'fw-aucun', type: 'button' }, '🌵 Aucune solution');
        aucune.addEventListener('click', () => juger([]));
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fw-ligne' }, h('img', { class: 'fw-perso', src: art.img.cactusSombrero, alt: '' }), h('div', { class: 'fw-panneau' }, h('small', {}, 'Trouve toutes les solutions'), h('strong', {}, E.texte))),
          h('div', { class: 'fw-rangee' }, fers), h('div', { class: 'fw-boutons' }, lancer, aucune));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['fw-fers'] = mount;
})(window.MJ);
