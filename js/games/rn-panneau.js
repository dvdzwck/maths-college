/* Mini-jeu « Le panneau du carrefour » (6e · arrondi, partie I : valeurs approchées par défaut et par excès).
   Le vent a arraché les flèches du panneau : l'élève choisit parmi quatre planches celle de la valeur approchée
   par défaut (flèche de gauche) et celle de la valeur par excès (flèche de droite). Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound, glisser } = MJ.U;
  const { ecr } = MJ.Dec;
  const { A, defaut, exces, tirer } = MJ.Arr;

  const GENS = [
    () => ({ p: 1000, m: tirer(1000, 20, 1) }), () => ({ p: 1000, m: tirer(1000, 20, 2) }),
    () => ({ p: 100, m: tirer(100, 9, 1) }), () => ({ p: 100, m: tirer(100, 12, 2) }),
    () => ({ p: 10, m: tirer(10, 9, 1) }), () => ({ p: 10, m: tirer(10, 25, 1) }),
    () => ({ p: 100, m: rand(2, 12) * 1000 + rand(1, 9) * 10 }),            // 7,04 : entre 7 et 7,1
    () => ({ p: 100, m: rand(2, 12) * 1000 + 900 + rand(1, 9) * 10 })       // 7,94 : entre 7,9 et 8
  ];
  /* Quatre planches différentes : les deux bonnes, un voisin et une autre précision */
  function planches({ m, p }) {
    const a = defaut(m, p), b = exces(m, p), q = p === 10 ? 100 : p / 10;
    const pieges = shuffle([a - p, b + p, defaut(m, q), exces(m, q), a - p]).filter(x => x >= 0 && x !== a && x !== b && x !== m);
    return shuffle([a, b, ...new Set(pieges)].slice(0, 4));
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'rn-stage', titre: 'Le panneau du carrefour', bouton: '🪧 Réparer le panneau', unite: ['panneau réparé', 'panneaux réparés'], titreFin: 'Plus personne ne se perdra !',
      consigne: 'Glisse une planche sur chaque flèche, ou touche-la.',
      regles: ['Le vent a arraché les planches ! Remets à gauche la valeur approchée <strong>par défaut</strong> (juste en dessous) et à droite la valeur <strong>par excès</strong> (juste au-dessus).',
        'Regarde bien la précision demandée : à l’unité, au dixième ou au centième. Tu as deux essais.'],
      tour(api) {
        if (!sac.length) sac = shuffle(GENS);
        const E = sac.pop()(), bon = [defaut(E.m, E.p), exces(E.m, E.p)], L = planches(E);
        let essais = 0, fini = false;
        const mis = [null, null];
        const fleches = ['par défaut', 'par excès'].map((t, i) => h('button', { class: `rn-fleche rn-f${i}`, type: 'button', 'aria-label': `Flèche ${t}`, onclick: () => { if (!fini && mis[i] != null) { mis[i] = null; maj(); } } }));
        const bois = L.map(v => {
          const bt = h('button', { class: 'rn-planche', type: 'button' }, ecr(v));
          glisser(bt, { cibles: () => (bt.disabled ? [] : fleches), poser: c => poser(v, fleches.indexOf(c)), toucher: () => poser(v, mis[0] == null ? 0 : mis[1] == null ? 1 : -1) });
          return bt;
        });
        const go = h('button', { class: 'btn', type: 'button', disabled: true, onclick: () => valider() }, '🔨 Clouer les planches');
        function poser(v, i) {
          if (fini || i < 0 || mis.includes(v)) return;
          mis[i] = v; sound('pop'); maj();
        }
        function maj() {
          fleches.forEach((f, i) => {
            f.className = `rn-fleche rn-f${i}${mis[i] == null ? ' rn-vide' : ''}`;
            f.innerHTML = `<small>${i ? 'par excès' : 'par défaut'}</small><b>${mis[i] == null ? '?' : ecr(mis[i])}</b>`;
          });
          bois.forEach((b, k) => { b.disabled = mis.includes(L[k]) || fini; });
          go.disabled = mis.includes(null);
        }
        function valider() {
          if (fini || mis.includes(null) || api.fini()) return;
          const ok = mis.every((v, i) => v === bon[i]), enc = `<strong>${ecr(bon[0])} &lt; ${ecr(E.m)} &lt; ${ecr(bon[1])}</strong> ${A[E.p]}.`;
          fleches.forEach((f, i) => f.classList.add(mis[i] === bon[i] ? 'rn-ok' : 'rn-ko'));
          if (!ok && !essais++) {
            return api.essai(mis[0] === bon[1] && mis[1] === bon[0] ? 'Tu as inversé : par défaut, c’est le plus petit.' : `Il faut deux nombres qui se suivent ${A[E.p]}, un juste avant ${ecr(E.m)} et un juste après. Touche une flèche pour enlever sa planche.`);
          }
          fini = true;
          bon.forEach((v, i) => { mis[i] = v; });
          maj(); fleches.forEach(f => f.classList.add('rn-ok')); go.remove(); zone.remove();
          if (ok) api.bon(enc); else api.faux(enc);
          api.continuer();
        }
        const zone = h('div', { class: 'rn-planches' }, bois);
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'rn-poteau' }, h('div', { class: 'rn-panneau' }, h('small', {}, `Valeurs approchées ${A[E.p]} de`), h('strong', { class: 'rn-gros' }, ecr(E.m))), h('div', { class: 'rn-fleches' }, fleches), h('img', { class: 'rn-perso', src: art.img.marmotte, alt: '' })), zone, go);
        maj();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['rn-panneau'] = mount;
  MJ.GAMES['rn-panneau'].GENS = GENS;   // pour les vérifications
  MJ.GAMES['rn-panneau'].planches = planches;
})(window.MJ);
