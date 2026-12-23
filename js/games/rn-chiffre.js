/* Mini-jeu « Le caillou qui décide » (6e · arrondi, partie II : la règle du chiffre suivant).
   Le nombre est écrit sur des cailloux. L'élève touche le chiffre qui décide (celui juste après le rang demandé),
   puis choisit : 0 à 4, valeur par défaut ; 5 à 9, valeur par excès. Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { ecr } = MJ.Dec;
  const { A, RANG, defaut, exces, arrondi, suivant, avecZeros, tirer } = MJ.Arr;

  const trois = () => rand(11, 39) * 1000 + pick([274, 638, 482, 716, 359, 825, 941, 563, 147, 283]);
  const GENS = [
    () => ({ p: 1000, m: trois() }), () => ({ p: 100, m: trois() }), () => ({ p: 10, m: trois() }),
    () => ({ p: 100, m: tirer(10, 9, 1) }),
    () => ({ p: 1000, m: rand(2, 9) * 1000 + pick([470, 480, 495, 460]) }),     // 4,47 : on n'arrondit pas deux fois
    () => ({ p: 100, m: rand(2, 9) * 1000 + 960 + rand(1, 3) * 10 + rand(1, 9) }), // 9,978 : la retenue
    () => ({ p: pick([10000, 100000]), m: (rand(11, 98) * 100 + pick([12, 18, 27, 34, 43, 46, 58, 65, 71, 83])) * 1000 }),
    () => ({ p: 1000000, m: (rand(12, 98) * 1000 + pick([762, 318, 249, 674, 583])) * 1000 })
  ];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'rn-stage', titre: 'Le caillou qui décide', bouton: '🪨 Suivre les cailloux', unite: ['arrondi trouvé', 'arrondis trouvés'], titreFin: 'Tu connais la règle par cœur !',
      regles: ['Pour arrondir, un seul chiffre décide : celui qui est <strong>juste après le rang demandé</strong>. Touche son caillou.',
        'De <strong>0 à 4</strong>, on garde la valeur par défaut. De <strong>5 à 9</strong>, on prend la valeur par excès. Tu as deux essais.'],
      tour(api) {
        if (!sac.length) sac = shuffle(GENS);
        const E = sac.pop()(), t = ecr(E.m), c = suivant(E.m, E.p), rangP = E.p / 10;
        let essais = 0, etape = 1;
        api.info.textContent = 'Touche le chiffre qui décide.';
        /* rang (en millièmes) de chaque chiffre, de gauche à droite */
        const nEnt = t.split(',')[0].replace(/\D/g, '').length;
        let k = 0;
        const piste = h('div', { class: 'rn-cailloux' }, [...t].map(ch => {
          if (!/\d/.test(ch)) return h('span', { class: ch === ',' ? 'rn-virgule' : 'rn-esp' }, ch === ',' ? ',' : '');
          const r = 1000 * 10 ** (nEnt - 1 - k++);
          const bt = h('button', { class: 'rn-caillou', type: 'button', 'aria-label': `Chiffre ${ch}, rang des ${RANG[Math.round(r)] || 'dizaines de mille'}`, onclick: () => toucher(Math.round(r), bt) }, ch);
          bt._r = Math.round(r);
          return bt;
        }));
        const bas = h('div', { class: 'rn-zone' });
        function toucher(r, bt) {
          if (etape !== 1 || api.fini()) return;
          const ok = r === rangP;
          if (!ok && !essais++) { bt.classList.add('rn-ko'); return api.essai(r === E.p ? `C’est le chiffre des ${RANG[E.p]}, le rang auquel on arrondit. Regarde juste après.` : `On arrondit ${A[E.p]} : trouve d’abord le chiffre des ${RANG[E.p]}, puis regarde juste à sa droite.`); }
          etape = 2;
          piste.classList.add('rn-pris');
          [...piste.querySelectorAll('.rn-caillou')].forEach(b => { b.classList.remove('rn-ko'); b.classList.add(b._r === rangP ? 'rn-decide' : b._r < rangP ? 'rn-efface' : 'rn-garde'); });
          if (!ok) return finir(false);
          sound('good');
          api.info.innerHTML = `<strong>Oui, c’est le ${c} qui décide.</strong> Que fait-on ?`;
          const rep = [['Par défaut', defaut(E.m, E.p)], ['Par excès', exces(E.m, E.p)]].map(([n, v]) => {
            const b = h('button', { class: 'fo-rep rn-vers', type: 'button', onclick: () => {
              if (etape !== 2 || api.fini()) return;
              const juste = v === arrondi(E.m, E.p);
              if (!juste && !essais++) { b.disabled = true; b.classList.add('fo-mauvais'); return api.essai(`Le chiffre qui décide est ${c} : est-il plus petit que 5 ?`); }
              finir(juste);
            } }, h('small', {}, n), ecr(v));
            return b;
          });
          bas.append(h('div', { class: 'rn-bas' }, rep));
        }
        function finir(ok) {
          etape = 3; bas.innerHTML = '';
          const why = `${c} ${c < 5 ? '&lt; 5 : on garde la valeur par défaut' : '≥ 5 : on prend la valeur par excès'}, <strong>${avecZeros(arrondi(E.m, E.p), E.p)}</strong>.`;
          bas.append(h('p', { class: `rn-lu ${ok ? 'rn-juste' : 'rn-rate'}` }, `${t} ≈ ${ecr(arrondi(E.m, E.p))}`));
          if (ok) api.bon(why); else api.faux(`Le chiffre qui décide est celui des ${RANG[rangP]}. ${why}`);
          api.continuer();
        }
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'rn-ligne' }, h('img', { class: 'rn-perso', src: art.img.bouquetin, alt: '' }), h('div', { class: 'rn-panneau' }, h('small', {}, 'Arrondir'), h('strong', { class: 'rn-gros' }, A[E.p]))), piste, bas);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['rn-chiffre'] = mount;
  MJ.GAMES['rn-chiffre'].GENS = GENS;   // pour les vérifications
})(window.MJ);
