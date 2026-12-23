/* Mini-jeu « La piste aux étoiles » (6e · distance, cercle et triangles, partie II).
   La piste est un cercle de centre O avec des segments et des points, dont des pièges (segments qui s'arrêtent avant le bord).
   On touche ce qui est demandé : un rayon, un diamètre, une corde, le centre, un point du cercle… Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const W = 460, H = 372, O = [230, 186], R = 142;
  const pol = (deg, r = R) => [O[0] + r * Math.cos(deg * Math.PI / 180), O[1] + r * Math.sin(deg * Math.PI / 180)];
  const DEM = {
    rayon: { q: 'un rayon', pq: 'Un rayon joint le centre à un point du cercle.' },
    diametre: { q: 'un diamètre', pq: 'Un diamètre joint deux points du cercle en passant par le centre.' },
    corde: { q: 'une corde qui n’est pas un diamètre', pq: 'Une corde joint deux points du cercle.' },
    centre: { q: 'le centre du cercle', pq: 'Le centre est à la même distance de tous les points du cercle.' },
    bord: { q: 'un point du cercle', pq: 'Les points du cercle sont sur le bord, pas à l’intérieur.' },
    dedans: { q: 'un point du disque qui n’est pas sur le cercle', pq: 'Le disque contient aussi tous les points de l’intérieur.' }
  };
  const NOM = { rayon: 'un rayon', diametre: 'un diamètre', corde: 'une corde', piege: 'un segment qui ne va pas jusqu’au cercle', centre: 'le centre', bord: 'un point du cercle', dedans: 'un point à l’intérieur du disque' };

  /* Points du bord tous les 40° : diamètre 0-180, corde 55-125, corde ou rayon 215-300… On tourne et on retourne la figure au hasard. */
  function tirer(type) {
    const { lettres } = MJ.Ciel, t = rand(0, 359), s = pick([1, -1]), nm = lettres(8), a = d => t + s * d, pts = { O }, segs = [];
    const P = (k, p) => { pts[nm[k]] = p; return nm[k]; };
    segs.push({ g: 'diametre', p: [P(0, pol(a(0))), P(1, pol(a(180)))] });
    segs.push({ g: 'corde', p: [P(2, pol(a(38))), P(3, pol(a(38 + pick([75, 95, 108]))))] });
    segs.push({ g: 'rayon', p: ['O', P(4, pol(a(222)))] });
    /* deux pièges : un segment qui part du centre et s'arrête avant le bord, un segment qui part du bord et s'arrête à l'intérieur */
    segs.push({ g: 'piege', p: ['O', P(5, pol(a(262), R * .6))] });
    segs.push({ g: 'piege', p: [P(6, pol(a(330))), P(7, pol(a(300), R * .52))] });
    const types = Object.fromEntries(nm.map((n, k) => [n, k === 5 || k === 7 ? 'dedans' : 'bord']));
    types.O = 'centre';
    return { type, pts, segs, types, points: ['centre', 'bord', 'dedans'].includes(type) };
  }

  function mount(root, { scoreId, backHref }) {
    const { T, dist } = MJ.Ciel, { cercle, COUL } = MJ.Cirq;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'cq-stage', titre: 'La piste aux étoiles', bouton: '🎪 Entrer en piste', titreTemps: 'Les lumières s’éteignent !', unite: ['figure trouvée', 'figures trouvées'], seuils: [7, 14],
      consigne: 'Touche vite ce qui est demandé.',
      regles: ['La piste est un cercle de centre <strong>O</strong>. Touche le <strong>rayon</strong>, le <strong>diamètre</strong>, la <strong>corde</strong> ou le <strong>point</strong> demandé.', 'Attention aux pièges : certains segments s’arrêtent avant le bord !'],
      tour(api) {
        if (!sac.length) sac = shuffle(['rayon', 'rayon', 'diametre', 'diametre', 'corde', 'corde', 'centre', 'bord', 'dedans']);
        const E = tirer(sac.pop()), D = DEM[E.type], zone = h('div', { class: 'cq-piste' });
        const couls = shuffle(['bleu', 'rouge', 'vert', 'orange', '#7b3fb5']);
        let fait = false;
        const juste = g => g === E.type;
        function dessiner(touche) {
          const etat = (g, k) => (touche == null ? '' : juste(g) ? ' cq-ok' : k === touche ? ' cq-ko' : '');
          const cible = (k, g, nom, forme) => `<g class="cq-cible${etat(g, k)}" ${fait ? '' : `data-p="${k}" role="button" tabindex="0" aria-label="${nom}"`}>${forme}</g>`;
          const plus = E.points
            ? Object.entries(E.pts).map(([n, p]) => cible(n, E.types[n], `point ${n}`, `<circle class="cq-pt" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="9"/><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="26" fill="transparent"/>`)).join('')
            : E.segs.map((s, i) => { const [p, q] = s.p.map(n => E.pts[n]), l = `x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}"`; return cible(String(i), s.g, `segment ${s.p.join('')}`, `<line class="cq-seg" ${l}/><line ${l} stroke="transparent" stroke-width="30"/>`); }).join('');
          zone.innerHTML = cercle({ w: W, h: H, fs: 25, fond: false, classe: 'cq-fig', cercles: [{ c: O, r: R + 13, col: '#8f1d2c', w: 22 }, { c: O, r: R, fond: '#ffedb8', col: COUL.ink, w: 4 }], pts: E.pts, traits: E.segs.map((s, i) => ({ t: 's', p: s.p, c: couls[i], w: 5 })), plus, aria: 'La piste ronde du cirque, son centre O et des segments' });
        }
        const lire = k => (E.points ? { g: E.types[k], n: `$${k}$` } : { g: E.segs[+k].g, n: `$[${E.segs[+k].p.join('')}]$` });
        /* Près du centre, plusieurs segments se croisent : on garde celui qui passe le plus près du doigt */
        function plusPres(e, k) {
          const svg = zone.querySelector('svg'), m = svg.getScreenCTM();
          if (E.points || !m || e.clientX === undefined || e.type !== 'click' || !e.detail) return k;
          const q = [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d];
          return String(E.segs.map((s, i) => [MJ.Ciel.dSegment(q, E.pts[s.p[0]], E.pts[s.p[1]]), i]).sort((x, y) => x[0] - y[0])[0][1]);
        }
        function repondre(k) {
          if (fait || api.fini()) return;
          fait = true;
          const r = lire(k), ok = juste(r.g);
          dessiner(k);
          ok ? api.bon(T(`${r.n} est ${NOM[r.g]}.`)) : api.faux(T(`${r.n} est ${NOM[r.g]}. ${D.pq}`));
          api.suivant(ok ? 1100 : 3200);
        }
        zone.addEventListener('click', e => { const g = e.target.closest('[data-p]'); if (g) repondre(plusPres(e, g.dataset.p)); });
        zone.addEventListener('keydown', e => { const g = e.target.closest('[data-p]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); repondre(g.dataset.p); } });
        api.stage.replaceChildren(h('div', { class: 'cq-question', html: `Touche <b>${D.q}</b>.` }), zone);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['cq-piste'] = mount;
  MJ.GAMES['cq-piste'].tirer = tirer;   // pour les vérifications
})(window.MJ);
