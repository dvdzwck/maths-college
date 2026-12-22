/* Mini-jeu « La fuite devant le T-rex » (3e · chapitre 16, tout le cours). Jeu de réflexes : 60 s et 3 vies.
   Le T-rex se rapproche sans arrêt. Chaque bonne porte donne une longueur d'avance ; une mauvaise porte, ou un T-rex
   trop près, coûte une vie. Questions éclair : effet de k, rapport des hauteurs, nature d'une section, volume d'une boule. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const LOIN = 100, DELAI = 14;   // avance du fuyard (en %) et secondes avant d'être rattrapé

  function mount(root, { art, scoreId, backHref }) {
    const { fmt, K, fr, frH, COUPES, NOM, CONES, cone, boule } = MJ.Sol;
    const G = (bon, faux) => [{ html: String(bon), bon: true }, ...shuffle([...new Set(faux.map(String))].filter(x => x !== String(bon))).slice(0, 2).map(x => ({ html: x, bon: false }))];
    const petit = f => `<span class="dn-mini">${f}</span>`;
    const QU = [
      () => { const k = pick([2, 3, 4, 5, 10]); return { q: `${K} = ${k} : les aires sont multipliées par…`, r: G(k * k, [k, 2 * k, k ** 3]), why: `k² = ${k * k}.` }; },
      () => { const k = pick([2, 3, 10]); return { q: `${K} = ${k} : les volumes sont multipliés par…`, r: G(fmt(k ** 3), [k, k * k, 3 * k]), why: `k³ = ${fmt(k ** 3)}.` }; },
      () => { const k = pick([2, 3, 10]); return { q: `${K} = ${frH(1, k)} : les volumes sont multipliés par…`, r: G(frH(1, k ** 3), [frH(1, k), frH(1, k * k), frH(1, 3 * k)]), why: `k³ = 1/${fmt(k ** 3)}.` }; },
      () => { const k = pick([2, 3, 4, 5]); return { q: `${K} = ${frH(1, k)} : les aires sont multipliées par…`, r: G(frH(1, k * k), [frH(1, k), frH(1, k ** 3), frH(1, k + 1)]), why: `k² = 1/${k * k}.` }; },
      () => { const k = pick([2, 3, 4, 5, 10]); return { q: `Les aires sont multipliées par ${k * k} : ${K} = ?`, r: G(k, [k * k, k + 1, k * k / 2]), why: `${k}² = ${k * k}.` }; },
      () => { const k = pick([2, 3, 10]); return { q: `Les volumes sont multipliés par ${fmt(k ** 3)} : ${K} = ?`, r: G(k, [k * k, k + 2, k + 4]), why: `${k}³ = ${fmt(k ** 3)}.` }; },
      () => { const c = pick(CONES.filter(z => z.p === 1)); return { q: `${petit(cone({ H: c.H, R: c.R, h: c.h, lettres: false }))} SO′ = ${c.h} cm et SO = ${c.H} cm : ${K} = ?`, r: G(frH(1, c.q), [c.q, frH(1, c.q + 1), frH(c.q - 1 || 3, c.q === 2 ? 4 : c.q)]), why: `k = ${c.h} ÷ ${c.H} = ${fr(1, c.q)}.` }; },
      () => { const r = pick([2, 3, 4, 5, 10]); return { q: `${petit(boule({ d: `${2 * r} cm` }))} Le rayon de cette boule mesure…`, r: G(`${r} cm`, [`${2 * r} cm`, `${4 * r} cm`]), why: `La moitié du diamètre : ${r} cm.` }; },
      ...[0, 1, 2].map(() => () => { const c = pick(COUPES), autres = ['disque', 'triangle', ...(c.n === 'carre' || c.n === 'rectangle' ? [] : [pick(['carré', 'rectangle'])])]; return { q: `${petit(c.fig({ lettres: false }))} ${c.nom} : la section est un…`, r: G(NOM[c.n], autres), why: c.why }; })
    ];
    let partie = null, avance = LOIN, sac = [], horloge = 0;
    const stop = MJ.Foire.jeu(root, {
      scoreId, backHref, classe: 'dn-stage dn-course', titre: 'La fuite devant le T-rex', bouton: '🦖 Cours !', seuils: [6, 12],
      consigne: 'Choisis vite la bonne porte !', unite: ['porte franchie', 'portes franchies'], titreTemps: 'Sauvé, le T-rex abandonne !',
      regles: ['Le T-rex a faim et il se rapproche ! Réponds à la question en touchant la <strong>bonne porte</strong> pour prendre de l’avance.', 'Une mauvaise porte ou un T-rex trop près : tu perds une vie.'],
      tour(api) {
        if (api !== partie) { partie = api; avance = LOIN; }
        if (!sac.length) sac = shuffle(QU);
        const Q = sac.pop()(), tour = () => this.tour(api);
        let fait = false, dernier = performance.now();
        const trex = h('img', { src: art.img.trexMarche, alt: 'T-rex', class: 'dn-trex' }), proie = h('img', { src: art.img.stegosaure, alt: 'Ton stégosaure', class: 'dn-proie' });
        const piste = h('div', { class: 'dn-piste' }, h('div', { class: 'dn-decor' }, ...[0, 1, 2, 3, 4, 5].map(() => h('img', { src: art.img.palmier, alt: '' }))), h('div', { class: 'dn-sol' }), trex, proie);
        const place = () => { trex.style.left = `${46 - 44 * avance / LOIN}%`; piste.classList.toggle('dn-danger', avance < 35); };
        const finTour = (ok, msg) => {
          if (fait || api.fini()) return;
          fait = true; clearInterval(horloge);
          if (ok) { avance = Math.min(LOIN, avance + 45); proie.classList.add('dn-saute'); api.bon(Q.why); }
          else { avance = 60; api.faux(msg); }
          place(); api.plus(ok ? 700 : 2600, tour);
        };
        const portes = MJ.Foire.choix(Q.r, ok => finTour(ok, Q.why), 'dn-portes');
        clearInterval(horloge);
        horloge = setInterval(() => {
          if (!piste.isConnected || api.fini()) { clearInterval(horloge); return; }
          const t = performance.now(); avance -= (t - dernier) / 1000 * LOIN / DELAI; dernier = t;
          if (avance <= 0) { avance = 0; place(); portes.classList.add('fo-fait'); portes.style.pointerEvents = 'none'; finTour(false, `Le T-rex t’a rattrapé ! ${Q.why}`); } else place();
        }, 100);
        place();
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'dn-cartel dn-question', html: Q.q }), piste, portes);
      }
    });
    return () => { clearInterval(horloge); stop(); };
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.dncourse = mount;
})(window.MJ);
