/* Mini-jeu « La tour de contrôle » (5e · calculer avec les décimaux, partie I : priorités opératoires).
   Chaque avion transporte une opération. Le contrôleur touche l'opération qui a le droit de se poser en premier :
   elle est calculée et l'avion atterrit. Pour la dernière, c'est à l'élève de donner le résultat.
   Jeu de réflexion : 8 calculs, sans limite de temps. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound } = MJ.U;
  const { fr, lire, ecr, pretes, reduire, valeur, num, detail } = MJ.Aero;

  const GENS = [
    () => `${rand(3, 12)} + ${rand(2, 6)} × ${rand(2, 6)}`,
    () => { const c = pick([2, 3, 4, 5]), q = rand(2, 5), d = rand(2, 6); return `${rand(q + 6, 25)} − ${c * q} ÷ ${c} + ${d}`; },
    () => `2 × ${pick(['9,5', '7,5', '4,5'])} + 3 × ${rand(4, 6)}`,
    () => { const [a, b, c, d] = pick([[30, 18, 3, 2], [50, 20, 4, 3], [40, 12, 6, 5], [25, 16, 8, 4]]); return `${a} − ${b} ÷ ${c} × ${d}`; },
    () => { const [a, b, c] = pick([[10, 2, 5], [12, 3, 4], [5, '1,2', '0,8'], [8, '2,5', '1,5']]); return `${rand(2, 6)} × [${a} − (${b} + ${c})]`; },
    () => { const [a, b, c] = pick([[4, 3, 2], [5, 2, 3], [6, 2, 4]]); return `${rand(40, 60)} − (${a} + ${b} × ${c})`; },
    () => pick(['(18 − 6) ÷ (2 + 4)', '(13 + 7) ÷ (1 + 4)', '(25 − 1) ÷ (3 + 5)', '(30 − 6) ÷ (2 + 6)', '(28 + 8) ÷ (7 + 2)']),
    () => `${rand(2, 5)} × ${pick([2, 3, 4, 5])}² + ${rand(1, 9)}`,
    () => { const b = rand(6, 9), c = rand(2, 5); return `${rand(20, 30)} − ${b} − ${c} + ${rand(2, 5)}`; },
    () => `(${rand(2, 6)} + ${rand(2, 6)}) × ${rand(2, 5)} − ${rand(1, 7)}`
  ];
  const NOMS = { '+': 'l’addition', '−': 'la soustraction', '×': 'la multiplication', '÷': 'la division' };

  /* Pourquoi l'opération n (qui n'est pas prête) doit attendre */
  function refus(n, arbre) {
    const L = pretes(arbre);
    if (L.some(p => p.prof > 0)) return 'Il reste un calcul entre parenthèses : il passe en premier.';
    if (L.some(p => p.n.t === 'pow')) return 'Une puissance est prioritaire sur les autres opérations.';
    if ('+−'.includes(n.op) && L.some(p => '×÷'.includes(p.n.op))) return 'Les multiplications et les divisions passent avant les additions et les soustractions.';
    return 'Même priorité : on calcule de gauche à droite.';
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'av-stage', titre: 'La tour de contrôle', bouton: '🗼 Prendre les commandes', titreFin: 'Tous les avions sont posés !',
      consigne: 'Touche l’opération qui doit se poser en premier.', unite: ['calcul réussi', 'calculs réussis'],
      regles: ['Chaque avion transporte une opération. Touche le <strong>signe</strong> de celle qui a la <strong>priorité</strong> : elle est calculée et son avion se pose.', 'Quand il ne reste qu’une opération, c’est à toi de donner le <strong>résultat</strong>.'],
      tour(api) {
        if (!sac.length) sac = shuffle(GENS);
        const depart = sac.pop()();
        let arbre = lire(depart), occupe = false, essais = 0;
        const compter = n => (n.t === 'num' ? 0 : (n.t === 'par' ? 0 : 1) + compter(n.a) + (n.b ? compter(n.b) : 0));
        const total = compter(arbre), flotte = shuffle([art.img.avionOrange, art.img.avionRouge, art.img.avionVert]);
        const avions = Array.from({ length: total }, (_, i) => h('img', { class: 'av-avion', src: flotte[i % 3], alt: '', style: `--i:${i};--n:${total}` }));
        const ciel = h('div', { class: 'av-ciel', 'aria-hidden': 'true' }, h('img', { class: 'av-latour', src: art.img.tour, alt: '' }), avions, h('div', { class: 'av-piste' }));
        const ecran = h('div', { class: 'av-ecran' }), histo = h('p', { class: 'av-histo' }), bas = h('div', { class: 'av-bas' });

        const signe = (texte, n, cls = '') => {
          const b = h('button', { class: 'av-signe ' + cls, type: 'button', 'aria-label': n.t === 'pow' ? 'Calculer la puissance' : `Calculer ${NOMS[n.op]}` }, texte);
          b.addEventListener('click', () => jouer(n, b));
          return b;
        };
        const nb = t => h('span', { class: 'av-nb' }, t);
        function dessiner(n) {
          if (n.t === 'num') return [nb(fr(n.v))];
          if (n.t === 'par') { const c = ecr(n)[0] === '['; return [nb(c ? '[' : '('), ...dessiner(n.a), nb(c ? ']' : ')')]; }
          if (n.t === 'pow') return [h('span', { class: 'av-puis' }, ...dessiner(n.a), signe(String(n.k), n, 'av-expo'))];
          return [...dessiner(n.a), signe(n.op, n), ...dessiner(n.b)];
        }
        function montrer() {
          ecran.innerHTML = ''; ecran.append(...dessiner(arbre));
          if (compter(arbre) === 1) finale();
        }
        function atterrir() { const a = avions.find(x => !x.classList.contains('av-pose')); if (a) a.classList.add('av-pose'); }
        function jouer(n, b) {
          if (occupe || api.fini()) return;
          if (!pretes(arbre).some(p => p.n === n)) {
            b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
            api.essai(refus(n, arbre)); return;
          }
          sound('pop');
          api.info.innerHTML = `Bien vu : ${ecr(n)} = ${fr(valeur(n))}. À qui le tour ?`;
          arbre = reduire(arbre, n);
          histo.textContent = `${depart} = ${ecr(arbre)}`;
          atterrir(); montrer();
        }
        function finale() {
          occupe = true;
          ecran.querySelectorAll('button').forEach(b => { b.disabled = true; });
          const trou = num(valeur(arbre)), champ = h('input', { class: 'q-trou av-champ', size: 6, autocomplete: 'off', inputmode: 'decimal', 'aria-label': 'Résultat du calcul' });
          const bt = h('button', { class: 'btn', type: 'button' }, '✔ Atterrir');
          const valider = () => {
            if (bt.disabled || api.fini()) return;
            if (!champ.value.trim()) { champ.focus(); return; }
            const r = trou.check(champ.value);
            if (!r.ok && !essais++) { champ.classList.add('ko'); api.essai(r.msg || 'Refais ce dernier calcul.'); champ.select(); return; }
            bt.disabled = true; champ.readOnly = true; champ.classList.remove('ko');
            champ.classList.add(r.ok ? 'ok' : 'corrige'); champ.value = trou.rep; atterrir();
            if (r.ok) api.bon(detail(depart)); else api.faux(detail(depart));
            bas.innerHTML = ''; api.continuer();
          };
          champ.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); valider(); } });
          champ.addEventListener('input', () => champ.classList.remove('ko'));
          bt.addEventListener('click', valider);
          ecran.append(nb('='), champ); bas.append(bt);
          champ.focus({ preventScroll: true });
        }

        api.stage.innerHTML = '';
        api.stage.append(ciel, ecran, histo, bas);
        montrer();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['av-tour'] = mount;
  MJ.GAMES['av-tour'].GENS = GENS;   // pour les vérifications
})(window.MJ);
