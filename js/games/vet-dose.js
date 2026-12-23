/* Mini-jeu « La dose exacte » (5e · nombres décimaux, partie I : valeur des chiffres, fractions décimales, décomposition).
   L'ordonnance donne une dose sous forme de fraction, de décomposition ou de mots (« 23 dixièmes ») :
   l'élève remplit la seringue avec des unités, des dixièmes, des centièmes et des millièmes. Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound, frac } = MJ.U;
  const { ecr, fd, decomp, enUnites } = MJ.Dec;
  const RANGS = [['unité', 1000, '1'], ['dixième', 100, '0,1'], ['centième', 10, '0,01'], ['millième', 1, '0,001']];

  /* { q : dose écrite (HTML), m : valeur en millièmes } */
  const deci = () => rand(1, 9) * 1000 + rand(1, 9) * 100;
  const GENS = [
    () => { const m = deci() + rand(1, 9) * 10; return { q: fd(m, 100), m }; },
    () => { const m = rand(1, 9) * 1000 + rand(1, 9) * 10; return { q: fd(m, 100), m }; },                    // 205/100 : rang vide
    () => { const m = deci(); return { q: `${m / 100} dixièmes`, m }; },
    () => { const m = pick([deci() + rand(1, 9) * 10, rand(11, 99) * 10]); return { q: `${m / 10} centièmes`, m }; },
    () => { const m = pick([rand(11, 99), rand(1, 9) * 1000 + rand(1, 9)]); return { q: fd(m, 1000), m }; },
    () => { const e = rand(1, 9), c = rand(1, 9), mi = rand(1, 9); return { q: `${frac(c, 100)} + ${e} + ${frac(mi, '1 000')}`, m: e * 1000 + c * 10 + mi }; },
    () => { const e = rand(1, 9), a = rand(1, 9), c = rand(1, 9); return { q: `${frac(c, 100)} + ${frac(a, 10)} + ${e}`, m: e * 1000 + a * 100 + c * 10 }; },
    () => { const m = rand(2, 9) * 1000 + rand(11, 99) * 10; return { q: enUnites(m), m }; },
    () => { const m = rand(2, 9) * 1000 + pick([rand(2, 9) * 10, rand(2, 99)]); return { q: ecr(m), m }; }
  ];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'vet-stage', titre: 'La dose exacte', bouton: '💉 Préparer les doses', unite: ['dose exacte', 'doses exactes'], titreFin: 'Tous les patients sont soignés !',
      consigne: 'Remplis la seringue avec la dose écrite sur l’ordonnance.',
      regles: ['L’ordonnance donne la dose en millilitres, écrite d’une drôle de façon : une fraction, une somme, des mots… Remplis la seringue avec des <strong>unités</strong>, des <strong>dixièmes</strong>, des <strong>centièmes</strong> et des <strong>millièmes</strong>.',
        'Au plus 9 gouttes de chaque sorte : 10 dixièmes, c’est 1 unité ! Tu as deux essais.'],
      tour(api) {
        if (!sac.length) sac = shuffle(GENS);
        const E = sac.pop()(), n = [0, 0, 0, 0];
        let essais = 0, fini = false;
        const total = () => n.reduce((a, k, i) => a + k * RANGS[i][1], 0);
        const col = RANGS.map(([nom, , v], i) => {
          const gouttes = h('div', { class: 'vet-gouttes', 'aria-hidden': 'true' }), nb = h('output', { class: 'vet-compte', 'aria-live': 'polite' }, '0');
          const maj = d => { if (fini || n[i] + d < 0 || n[i] + d > 9) return; n[i] += d; sound('pop'); voir(); };
          const voir = () => { nb.textContent = n[i]; gouttes.innerHTML = '<i></i>'.repeat(n[i]); };
          return { voir, el: h('div', { class: `vet-rang vet-rang${i}` }, h('b', {}, `${nom}s`), h('small', {}, `${v} mL`), gouttes,
            h('div', { class: 'vet-pm' }, h('button', { class: 'vet-pas', type: 'button', 'aria-label': `Enlever un ${nom}`, onclick: () => maj(-1) }, '−'), nb, h('button', { class: 'vet-pas', type: 'button', 'aria-label': `Ajouter un ${nom}`, onclick: () => maj(1) }, '+'))) };
        });
        const res = h('p', { class: 'vet-q' });
        const go = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || api.fini()) return;
          const t = total(), ok = t === E.m, why = `La dose est ${decomp(E.m)} = <strong>${ecr(E.m)} mL</strong>.`;
          if (!t) { api.info.textContent = 'La seringue est vide : ajoute des gouttes.'; return; }
          if (!ok && !essais++) return api.essai(`Ta seringue contient ${ecr(t)} mL : c’est ${t < E.m ? 'trop peu' : 'trop'}.`);
          fini = true; go.remove();
          if (!ok) { [1000, 100, 10, 1].forEach((p, i) => { n[i] = Math.floor(E.m / p) % 10; col[i].voir(); }); }
          res.innerHTML = `${E.q} = ${ecr(E.m)}`; res.classList.add(ok ? 'vet-juste' : 'vet-rate');
          if (ok) api.bon(why); else api.faux(why);
          api.continuer();
        } }, '✔ Donner la dose');
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'vet-ligne' }, h('img', { class: 'vet-perso', src: art.img[pick(['chat', 'lapin', 'cobaye', 'tortue', 'herisson'])], alt: '' }), h('div', { class: 'fo-panneau-q' }, h('small', {}, 'Ordonnance : dose en mL'), h('strong', { html: E.q })), h('img', { class: 'vet-perso vet-objet', src: art.img.seringue, alt: '' })),
          h('div', { class: 'vet-rangs' }, col.map(c => c.el)), res, go);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vet-dose'] = mount;
  MJ.GAMES['vet-dose'].GENS = GENS;   // pour les vérifications
})(window.MJ);
