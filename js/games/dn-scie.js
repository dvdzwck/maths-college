/* Mini-jeu « La scie à fossiles » (3e · chapitre 16, parties I et III). Jeu de réflexion : 8 fossiles sans chrono.
   Un fossile a la forme d'un cône, d'une pyramide ou d'une boule. L'élève règle la hauteur de la scie (parallèle à la base,
   ou à une distance choisie du centre) pour obtenir la section demandée : un rayon, un côté, une aire ou un petit solide 8 fois moins volumineux. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { cone, pyramide, sphere, fmt, fr, CONES, PYR, SPH } = MJ.Sol;
    const divise = (q, quoi) => `Le petit solide du haut doit être ${q ** 3} fois moins volumineux que ${quoi}`;
    const CAS = {
      coneR: () => { const c = pick(CONES); return { type: 'cone', c, bon: c.h, demande: `La section doit être un disque de rayon ${fmt(c.r)} cm`, calcul: `k = ${fmt(c.r)} ÷ ${c.R} = ${fr(c.p, c.q)}, donc SO′ = ${c.H} × ${fr(c.p, c.q)} = ${c.h} cm` }; },
      coneV: () => { const c = pick(CONES.filter(z => z.p === 1 && z.q < 4)); return { type: 'cone', c, bon: c.h, demande: divise(c.q, 'le cône entier'), calcul: `k³ = 1/${c.q ** 3}, donc k = 1/${c.q} et SO′ = ${c.H} ÷ ${c.q} = ${c.h} cm` }; },
      pyrC: () => { const c = pick(PYR); return { type: 'pyr', c, bon: c.h, demande: `La section doit être un carré de ${fmt(c.c2)} cm de côté`, calcul: `k = ${fmt(c.c2)} ÷ ${c.c} = ${fr(c.p, c.q)}, donc SO′ = ${c.H} × ${fr(c.p, c.q)} = ${c.h} cm` }; },
      pyrA: () => { const c = pick(PYR.filter(z => z.p === 1 && z.q < 5)); return { type: 'pyr', c, bon: c.h, demande: `L’aire de la section doit être ${c.q ** 2} fois plus petite que celle de la base`, calcul: `k² = 1/${c.q ** 2}, donc k = 1/${c.q} et SO′ = ${c.H} ÷ ${c.q} = ${c.h} cm` }; },
      boule: () => { const [R, d, r] = pick(SPH); return { type: 'boule', R, bon: d, demande: `La section doit être un disque de rayon ${r} cm`, calcul: `OH² = ${R}² − ${r}² = ${R * R} − ${r * r} = ${d * d}, donc OH = ${d} cm` }; },
      grand: () => { const R = pick([5, 10, 13]); return { type: 'boule', R, bon: 0, demande: 'La section doit être la plus grande possible', calcul: `Le plan doit passer par le centre (OH = 0) : grand cercle de rayon ${R} cm` }; }
    };
    let suite = [];
    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'dn-stage dn-reglage', titre: 'La scie à fossiles', bouton: '🪚 Au travail !',
      consigne: 'Règle la scie à la bonne hauteur, puis coupe.', unite: ['coupe réussie', 'coupes réussies'], titreFin: 'Tous les fossiles sont coupés !',
      regles: ['Le paléontologue veut une section bien précise. Fais glisser la scie à la <strong>bonne distance</strong>, puis appuie sur « Couper ! ».',
        'Cône et pyramide : la section est une réduction de la base, de rapport SO′ ÷ SO. Boule : pense au triangle rectangle OHM.'],
      tour(api) {
        if (!suite.length) suite = shuffle(['coneR', 'coneR', 'coneV', 'pyrC', 'pyrA', 'boule', 'boule', 'grand']);
        const E = CAS[suite.pop()](), sph = E.type === 'boule', H = sph ? E.R : E.c.H, min = sph ? 0 : 1, max = H - 1, tour = () => this.tour(api);
        let x = Math.round((min + max) / 2), fait = false;
        if (Math.abs(x - E.bon) < 2) x = E.bon > H / 2 ? min + 1 : max - 1;
        if (x === E.bon) x = max;
        const zone = h('div', { class: 'dn-etabli' }), lect = h('output', { class: 'dn-lecture' });
        const cm = t => `${fmt(t)} cm`;
        const figure = res => {
          if (sph) { const r = Math.round(Math.sqrt(H * H - x * x) * 10) / 10; return sphere({ R: H, d: x, px: 104, lab: { R: cm(H), d: x ? cm(x) : '', r: res && x ? (Number.isInteger(r) ? '' : '≈ ') + cm(r) : '' } }); }
          const c = E.c, r = Math.round((E.type === 'cone' ? c.R : c.c) * x / H * 10) / 10, lab = { H: cm(H), h: cm(x), R: cm(E.type === 'cone' ? c.R : c.c), r: res ? cm(r) : '' };
          return E.type === 'cone' ? cone({ H, R: c.R, h: x, px: 190, lab }) : pyramide({ H, c: c.c, h: x, px: 190, lab });
        };
        const cur = h('input', { type: 'range', min, max, step: 1, value: x, class: 'dn-curseur', 'aria-label': sph ? 'Distance entre le centre O et la scie, en centimètres' : 'Distance entre le sommet S et la scie, en centimètres' });
        const moins = h('button', { class: 'btn ghost small', type: 'button', 'aria-label': 'Un centimètre de moins', onclick: () => bouger(x - 1) }, '−');
        const plus = h('button', { class: 'btn ghost small', type: 'button', 'aria-label': 'Un centimètre de plus', onclick: () => bouger(x + 1) }, '+');
        const feu = h('button', { class: 'btn', type: 'button', onclick: valider }, '🪚 Couper !');
        function bouger(n) { if (fait) return; x = Math.max(min, Math.min(max, n)); cur.value = x; lect.textContent = `${sph ? 'OH' : 'SO′'} = ${x} cm`; zone.innerHTML = figure(false); }
        cur.addEventListener('input', () => bouger(Number(cur.value)));
        function valider() {
          if (fait || api.fini()) return;
          fait = true; cur.disabled = moins.disabled = plus.disabled = feu.disabled = true;
          zone.innerHTML = figure(true); zone.classList.add('dn-coupe');
          if (x === E.bon) { api.bon(E.calcul + '.'); api.plus(2400, tour); } else { api.faux(`Il fallait ${sph ? 'OH' : 'SO′'} = ${E.bon} cm. ${E.calcul}.`); api.plus(5200, tour); }
        }
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'dn-tete' }, h('img', { src: E.type === 'cone' ? art.img.triceratops : art.img.squelette, alt: '', class: 'dn-deco' }),
          h('div', { class: 'dn-cartel', html: `<strong>${E.demande}</strong><small>${sph ? `Boule de centre O et de rayon ${E.R} cm` : E.type === 'cone' ? `Cône : hauteur SO = ${H} cm, rayon de la base ${E.c.R} cm` : `Pyramide à base carrée : hauteur SO = ${H} cm, AB = ${E.c.c} cm`}</small>` })),
          zone, h('div', { class: 'dn-regle' }, moins, cur, plus), lect, h('div', { class: 'row dn-boutons' }, feu));
        bouger(x);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.dnscie = mount;
})(window.MJ);
