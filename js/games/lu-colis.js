/* Mini-jeu « Le tri des colis » (3e · sujets DNB Scratch, partie I : conditions et modulo).
   Un colis numéroté arrive : suis le programme de tri et envoie-le vite dans le bon traîneau. Le programme change tous les 4 colis.
   Jeu de réflexes : 60 s, 3 vies. Au clavier : touches 1, 2 et 3. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const S = MJ.Scr, K = MJ.Cond, fr = S.fr;
  const { v, inf, sup, eg, et } = K, n = v('n');
  const QUAIS = [{ id: 0, nom: 'rouge', c: '#b3202c' }, { id: 1, nom: 'vert', c: '#1f7a45' }, { id: 2, nom: 'bleu', c: '#2563a8' }];
  const mod = m => eg({ mod: [n, m] }, 0);

  /* Un programme : si c alors quai a, sinon quai b ; ou bien si c alors (si c2 alors a, sinon b) sinon d */
  const REGLES = [
    () => ({ c: mod(2), a: 0, b: 1 }),
    () => { const k = rand(3, 7) * 5; return { c: pick([inf, sup])(n, k), a: 1, b: 0, autour: k }; },
    () => ({ c: mod(5), a: 0, b: 1, m: 5 }),
    () => ({ c: mod(3), a: 1, b: 0, m: 3 }),
    () => { const a = rand(1, 3) * 10; return { c: et(sup(n, a), inf(n, a + 10)), a: 0, b: 1, autour: a + pick([0, 10]) }; },
    () => { const k = pick([20, 30]); return { c: sup(n, k), c2: mod(2), a: 0, b: 1, d: 2, autour: k }; },
    () => { const k = pick([20, 30]); return { c: inf(n, k), c2: mod(5), a: 1, b: 0, d: 2, autour: k, m: 5 }; }
  ];
  const envoi = q => ({ op: 'bloc', nom: `traîneau ${QUAIS[q].nom}` });
  const blocs = R => [{ op: 'sinon', c: R.c, corps: R.c2 ? [{ op: 'sinon', c: R.c2, corps: [envoi(R.a)], autre: [envoi(R.b)] }] : [envoi(R.a)], autre: [envoi(R.c2 ? R.d : R.b)] }];
  const quai = (R, x) => { const V = c => S.evaluer(c, { n: x }); return V(R.c) ? (R.c2 ? (V(R.c2) ? R.a : R.b) : R.a) : R.c2 ? R.d : R.b; };
  /* Numéros variés : valeurs limites, multiples, et chaque traîneau sert autant que les autres */
  function numero(R, dernier) {
    const but = pick(R.c2 ? [R.a, R.b, R.d] : [R.a, R.b]);
    for (let i = 0; i < 60; i++) {
      const x = R.autour && Math.random() < .35 ? R.autour + rand(-1, 1) : R.m && Math.random() < .5 ? R.m * rand(1, 9) : rand(1, 50);
      if (x !== dernier && x > 0 && quai(R, x) === but) return x;
    }
    return rand(1, 50);
  }
  const dit = (c, x) => `la condition ${S.condition(c)} est ${K.mot(S.evaluer(c, { n: x }))}`;

  function mount(root, { art, scoreId, backHref }) {
    let k = 0, R = null, sac = [], x = 0, touche = null;
    const clavier = e => { if (touche && /^[123]$/.test(e.key)) touche(Number(e.key) - 1); };
    document.addEventListener('keydown', clavier);
    const stop = MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'lu-stage', titre: 'Le tri des colis', bouton: '📦 Ouvrir le tapis', unite: ['colis bien trié', 'colis bien triés'], seuils: [10, 18], titreTemps: 'Les traîneaux décollent !',
      consigne: 'Suis le programme et choisis le bon traîneau.',
      regles: ['Chaque colis porte un numéro <i class="ro-var">n</i>. Suis le programme de tri et touche le bon traîneau.', 'Attention, le programme change tous les 4 colis ! Rappel : « <i class="ro-var">n</i> modulo 5 » est le reste de la division de <i class="ro-var">n</i> par 5.'],
      tour(api) {
        const neuf = k++ % 4 === 0;
        if (neuf) { if (!sac.length) sac = shuffle(REGLES.slice(0, 5)).slice(0, 3).concat(shuffle(REGLES.slice(5)), shuffle(REGLES.slice(0, 5)).slice(0, 2)); R = sac.shift()(); }
        x = numero(R, x);
        const bon = quai(R, x), utiles = R.c2 ? [0, 1, 2] : [0, 1];
        let fait = false;
        const colis = h('div', { class: 'lu-colis' }, h('span', {}, String(x)));
        const boutons = utiles.map(q => h('button', { class: 'lu-quai', type: 'button', style: `--quai:${QUAIS[q].c}`, onclick: () => jouer(q) }, h('img', { src: q === 2 ? art.img.renne : art.img.traineau, alt: '' }), h('b', {}, QUAIS[q].nom)));
        function jouer(q) {
          if (fait || api.fini() || !boutons[q]) return;
          fait = true; touche = null;
          boutons.forEach((b, i) => { b.disabled = true; if (i === bon) b.classList.add('lu-ok'); else if (i === q) b.classList.add('lu-ko'); });
          colis.classList.add(q === bon ? 'lu-part' : 'lu-ko');
          if (q === bon) { api.bon(''); api.suivant(420); }
          else { api.faux(`Pour n = ${x}, ${dit(R.c, x)}${R.c2 && S.evaluer(R.c, { n: x }) ? `, puis ${dit(R.c2, x)}` : ''}.`); api.suivant(2600); }
        }
        touche = jouer;
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'lu-2col' }, h('div', { class: `lu-carte ar-defile${neuf ? ' lu-neuf' : ''}` }, h('p', { class: 'lu-regle' }, neuf && k > 1 ? 'Nouveau programme !' : 'Programme de tri'), h('div', { html: S.script(blocs(R)) })),
          h('div', { class: 'lu-tapis-colis' }, colis)), h('div', { class: 'lu-quais' }, ...boutons));
        if (neuf && k > 1) sound('flip');
      }
    });
    return () => { stop(); document.removeEventListener('keydown', clavier); };
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['lu-colis'] = mount;
})(window.MJ);
