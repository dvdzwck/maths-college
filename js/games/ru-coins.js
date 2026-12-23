/* Mini-jeu « Les coins de cire » (5e · triangles, partie II : somme des angles).
   Les trois coins d'un triangle de cire, posés côte à côte, forment un angle plat (la situation des coins déchirés de la leçon).
   Il manque un coin, ou deux coins égaux si le triangle est isocèle : glisse (ou touche) la bonne part. Série de 8 questions. */
(function (MJ) {
  const { h, pick, shuffle, glisser } = MJ.U;
  const { fmt, BLEU, ROUGE, VERT, INK } = MJ.Angl;
  const { fig, deAngles, noms } = MJ.Tri;
  const RAD = Math.PI / 180, CIRE = ['#f08c5a', '#8cc152', '#ffc93c'];
  const n1 = x => Math.round(x * 10) / 10;

  /* Une part de disque de centre (x, y), de a1 à a2 degrés */
  const part = (x, y, r, a1, a2, attrs) => { const P = a => `${n1(x + r * Math.cos(a * RAD))} ${n1(y - r * Math.sin(a * RAD))}`; return `<path d="M${x} ${y} L${P(a1)} A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${P(a2)} Z" ${attrs}/>`; };
  const texte = (x, y, r, a1, a2, t, c = INK) => { const m = (a1 + a2) / 2 * RAD, k = r * (a2 - a1 < 32 ? .8 : .64); return `<text x="${n1(x + k * Math.cos(m))}" y="${n1(y - k * Math.sin(m) + 7)}" text-anchor="middle" font-size="20" class="cf-mes" fill="${c}">${t}</text>`; };
  /* parts = [{ m, txt, vide, c }] posées de gauche à droite sur la planche */
  function planche(parts) {
    let a = 180, s = '<svg class="ru-planche" viewBox="0 0 320 178" role="img" aria-label="Les coins du triangle posés côte à côte sur un angle plat">', hauts = '';
    parts.forEach(p => {
      const b = a - p.m;
      s += part(160, 152, 140, b, a, p.vide ? `fill="#fff" stroke="${ROUGE}" stroke-width="3" stroke-dasharray="8 6"` : `fill="${p.c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"`);
      hauts += texte(160, 152, 140, b, a, p.vide ? '?' : p.txt, p.vide ? ROUGE : INK);
      a = b;
    });
    return `${s}${hauts}<path d="M8 153 H312" stroke="#8a5426" stroke-width="7" stroke-linecap="round"/></svg>`;
  }
  const coin = m => `<svg viewBox="0 0 120 84" aria-hidden="true">${(() => { const a1 = 90 - m / 2, r = m > 125 ? 56 : 70, y = m > 150 ? 62 : 76; return part(60, y, r, a1, a1 + m, `fill="#ffc93c" stroke="${INK}" stroke-width="3" stroke-linejoin="round"`); })()}</svg><b>${fmt(m)}°</b>`;

  /* Une épreuve : { f: figure, parts, bon, pieges, why, phrase } */
  const EPREUVES = {
    quelconque() {
      const [a, b] = pick([[50, 60], [70, 65], [40, 85], [35, 105], [45, 80], [30, 110], [75, 55], [62, 48], [38, 97], [100, 45]]), c = 180 - a - b, N = noms();
      return { f: fig({ pts: deAngles(a, b), noms: N, angles: [`${a}°`, { txt: `${b}°`, c: VERT }, '?'] }), parts: [{ m: a, txt: `${a}°`, c: CIRE[0] }, { m: c, vide: true }, { m: b, txt: `${b}°`, c: CIRE[1] }], bon: c, pieges: [a + b, c + 10, c - 10, 90 - a, 190 - a - b], phrase: 'Il manque un coin.', why: `180 − (${a} + ${b}) = 180 − ${a + b} = ${c}°.` };
    },
    rectangle() {
      const b = pick([25, 35, 40, 55, 27, 50, 65]), c = 90 - b, N = noms();
      return { f: fig({ pts: deAngles(90, b), noms: N, angles: ['droit', { txt: `${b}°`, c: VERT }, '?'] }), parts: [{ m: 90, txt: '90°', c: CIRE[0] }, { m: c, vide: true }, { m: b, txt: `${b}°`, c: CIRE[1] }], bon: c, pieges: [180 - b, c + 10, 100 - b + 5, b], phrase: 'Triangle rectangle : il manque un coin.', why: `Les angles aigus sont complémentaires : 90 − ${b} = ${c}°.` };
    },
    sommet() {   // le sommet est connu : deux coins égaux à trouver
      const s = pick([40, 80, 20, 100, 50, 70, 120, 90]), c = (180 - s) / 2, N = noms();
      return { f: fig({ pts: deAngles(c, c, 0, 190), noms: N, angles: ['?', '?', `${s}°`], ticks: [0, 1, 1] }), parts: [{ m: c, vide: true }, { m: s, txt: `${s}°`, c: CIRE[0] }, { m: c, vide: true }], bon: c, pieges: [180 - s, c + 5, s, c - 10], phrase: 'Triangle isocèle : il manque deux coins égaux. Combien mesure chacun ?', why: `(180 − ${s}) ÷ 2 = ${180 - s} ÷ 2 = ${fmt(c)}°.` };
    },
    base() {     // un angle à la base est connu
      const b = pick([30, 40, 45, 50, 65, 70, 75, 64]), c = 180 - 2 * b, N = noms();
      return { f: fig({ pts: deAngles(b, b, 0, 190), noms: N, angles: [`${b}°`, null, '?'], ticks: [0, 1, 1] }), parts: [{ m: b, txt: `${b}°`, c: CIRE[0] }, { m: c, vide: true }, { m: b, txt: `${b}°`, c: CIRE[1] }], bon: c, pieges: [180 - b, b, c + 10, 90 - b], phrase: 'Triangle isocèle : les deux coins de la base sont égaux.', why: `180 − 2 × ${b} = 180 − ${2 * b} = ${c}°.` };
    }
  };

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ru-stage', titre: 'Les coins de cire', bouton: '🍯 Réparer les triangles',
      consigne: 'Pose le coin manquant sur la planche.', unite: ['triangle réparé', 'triangles réparés'],
      regles: ['Un triangle de cire s’est cassé. Ses trois coins, posés côte à côte, doivent former un <strong>angle plat</strong>.', 'Calcule l’angle manquant, puis <strong>glisse ou touche</strong> le bon coin.'],
      tour(api) {
        if (!sac.length) sac = shuffle(['quelconque', 'quelconque', 'quelconque', 'rectangle', 'rectangle', 'sommet', 'sommet', 'base']);
        const E = EPREUVES[sac.pop()]();
        let fait = false;
        const socle = h('div', { class: 'ru-plan ru-socle', html: planche(E.parts) });
        const pieges = shuffle([...new Set(E.pieges)].filter(x => x >= 10 && x < 170 && x !== E.bon)).slice(0, 3);
        const choix = [];
        const poser = (el, m) => {
          if (fait || api.fini()) return;
          fait = true;
          const ok = m === E.bon;
          el.classList.add(ok ? 'fo-bon' : 'fo-mauvais');
          choix.forEach(c => { c.classList.add('ru-fige'); if (c._m === E.bon) c.classList.add('fo-bon'); });
          socle.innerHTML = planche(E.parts.map(p => (p.vide ? { m: p.m, txt: `${fmt(E.bon)}°`, c: CIRE[2] } : p)));
          if (ok) api.bon(E.why); else api.faux(E.why);
          api.plus(ok ? 1900 : 4200, () => this.tour(api));
        };
        const banque = h('div', { class: 'ru-banque' }, shuffle([E.bon, ...pieges]).map(m => {
          const el = h('div', { class: 'ru-coin', tabindex: 0, role: 'button', 'aria-label': `Coin de ${fmt(m)} degrés`, html: coin(m) });
          el._m = m; choix.push(el);
          glisser(el, { cibles: () => [socle], poser: () => poser(el, m), toucher: () => poser(el, m) });
          return el;
        }));
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'ru-ordre' }, E.phrase), h('div', { class: 'ru-duo' }, h('div', { class: 'ru-plan ru-fixe', html: E.f }), socle), banque);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ru-coins'] = mount;
  MJ.GAMES['ru-coins'].EPREUVES = EPREUVES;   // pour les vérifications
})(window.MJ);
