/* Mini-jeu « La pince à peluches » (3e · Instructions conditionnelles, partie III : répéter jusqu’à).
   La pince se déplace sur un rail gradué : « répéter jusqu’à (x > 20) : ajouter 6 à x ». L’élève prévoit où la boucle
   s’arrête en touchant la peluche qui sera attrapée, puis regarde la pince avancer tour par tour avec le test de la condition.
   Jeu de réflexion : 8 peluches, sans limite de temps. */
(function (MJ) {
  const { h, rand, pick, sound } = MJ.U;

  function partie(n) {
    const K = MJ.Cond, S = MJ.Scr, { X, inf, sup, eg, non } = K;
    const G = {
      plus() { const p = pick([2, 3, 4, 5, 10]), t = rand(3, 5), pile = Math.random() < .5; return { x0: 0, pas: { op: 'ajouter', v: 'x', n: p }, c: sup(X, pile ? p * (t - 1) : p * (t - 1) + rand(1, p - 1)), p }; },
      egal() { const p = pick([3, 4, 5, 6]), x0 = pick([0, p, 2]), t = rand(3, 5); return { x0, pas: { op: 'ajouter', v: 'x', n: p }, c: eg(X, x0 + p * t), p }; },
      moins() { const p = pick([2, 3, 4, 5]), t = rand(3, 5), x0 = p * 6; return { x0, pas: { op: 'ajouter', v: 'x', n: -p }, c: inf(X, x0 - p * (t - 1) - pick([0, 1])), p }; },
      nonInf() { const p = pick([3, 4, 5]), t = rand(3, 5); return { x0: 0, pas: { op: 'ajouter', v: 'x', n: p }, c: non(inf(X, p * t - pick([0, 1]))), p }; },
      double() { const x0 = pick([1, 2, 3]), t = rand(3, 4); return { x0, pas: { op: 'mettre', v: 'x', n: { fois: [2, X] } }, c: sup(X, x0 * 2 ** (t - 1) + pick([0, 1])), fois: true }; },
      multiple() { const m = pick([5, 10]), x0 = m + rand(1, 2); return { x0, pas: { op: 'ajouter', v: 'x', n: 1 }, c: eg({ mod: [X, m] }, 0), p: 1 }; }
    };
    const M = G[['plus', 'egal', 'moins', 'plus', 'nonInf', 'double', 'moins', 'multiple'][(n - 1) % 8]]();
    const script = [{ op: 'mettre', v: 'x', n: M.x0 }, { op: 'jusqua', c: M.c, corps: [M.pas] }];
    const E = S.executer(script), etapes = E.tests.map(t => t.vars.x), fin = E.vars.x;
    /* les peluches : la bonne, celles d'avant et d'après (un tour de trop, un tour trop tôt), et une autre */
    const suivant = x => S.executer([M.pas], { vars: { x } }).vars.x;
    const pos = [fin, etapes[etapes.length - 2], suivant(fin)];
    if (etapes.length > 3) pos.push(etapes[etapes.length - 3]);
    return { ...M, script, etapes, fin, peluches: pos.sort((a, b) => a - b), graduations: [...new Set([...etapes, ...pos])].sort((a, b) => a - b) };
  }

  function mount(root, { art, scoreId, backHref }) {
    const S = MJ.Scr, K = MJ.Cond;
    return MJ.Arcade.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ar-pin', titre: 'La pince à peluches', unite: ['peluche attrapée', 'peluches attrapées'],
      consigne: 'Quelle peluche la pince va-t-elle attraper ?',
      regles: ['La pince répète son déplacement <strong>jusqu’à</strong> ce que la condition devienne vraie, puis elle descend.', 'Touche la <strong>peluche</strong> qui sera attrapée. La condition est testée <strong>avant</strong> chaque déplacement.'],
      tour(api, n) {
        const M = partie(n), g = M.graduations, lo = Math.min(...g), hi = Math.max(...g);
        const px = x => 50 + (x - lo) / (hi - lo) * 500, larg = Math.min(74, ...M.peluches.slice(1).map((x, i) => (px(x) - px(M.peluches[i])) * .96));
        let joue = false;
        const pel = M.peluches.map((x, i) => ({ x, img: art.monstres[(i + n) % 4] }));
        const vue = h('div', { class: 'ar-pin-vue', html: `<svg viewBox="0 0 600 330" role="group" aria-label="La machine à pince et ses peluches">
          <rect x="4" y="4" width="592" height="322" rx="20" fill="#d8f7ff" stroke="#ff4fa3" stroke-width="6"/>
          <path d="M20 46 H580" stroke="#2a1657" stroke-width="8" stroke-linecap="round"/>
          <path d="M20 282 H580" stroke="#2a1657" stroke-width="4"/>
          ${g.map(x => `<path d="M${px(x)} 274 v16" stroke="#2a1657" stroke-width="3"/><text x="${px(x)}" y="311" text-anchor="middle" class="ar-t" font-size="19" fill="#2a1657">${S.fr(x)}</text>`).join('')}
          ${pel.map((p, i) => `<g class="ar-peluche" data-p="${i}" role="button" tabindex="0" aria-label="Peluche en ${S.fr(p.x)}"><rect x="${px(p.x) - larg / 2}" y="180" width="${larg}" height="96" rx="12" class="ar-zone"/><image href="${p.img}" x="${px(p.x) - larg / 2}" y="${274 - larg * 1.1}" width="${larg}" height="${larg * 1.1}" preserveAspectRatio="xMidYMax meet"/></g>`).join('')}
          <g class="ar-pince" transform="translate(${px(M.x0)} 0)"><rect x="-20" y="34" width="40" height="24" rx="6" fill="#7b3ff2" stroke="#2a1657" stroke-width="4"/><path class="ar-cable" d="M0 58 V90" stroke="#2a1657" stroke-width="5"/><g class="ar-griffe" transform="translate(0 90)"><path d="M-20 26 L-9 0 H9 L20 26" fill="none" stroke="#e0218a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g></g></svg>` });
        const journal = h('div', { class: 'ar-journal', 'aria-live': 'polite' });
        const els = [...vue.querySelectorAll('.ar-peluche')], pince = vue.querySelector('.ar-pince'), cable = vue.querySelector('.ar-cable'), griffe = vue.querySelector('.ar-griffe');
        const choisir = i => {
          if (joue || api.fini()) return;
          joue = true; vue.classList.add('ar-joue'); els[i].classList.add('ar-choisi');
          const bon = pel[i].x === M.fin;
          const haut = y => { cable.setAttribute('d', `M0 58 V${y}`); griffe.setAttribute('transform', `translate(0 ${y})`); };
          const tour = k => {
            const x = M.etapes[k], vrai = k === M.etapes.length - 1;
            journal.append(h('span', { class: 'ar-test ' + (vrai ? 'ar-vert' : 'ar-rouge'), html: `<i class="ro-var">x</i> = ${S.fr(x)} : ${K.mot(vrai)}` }));
            sound(vrai ? 'pop' : 'flip');
            if (!vrai) {
              const a = px(x), b = px(M.etapes[k + 1]);
              return MJ.Arcade.animer(M.etapes.length > 6 ? 260 : 620, t => pince.setAttribute('transform', `translate(${a + (b - a) * (t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2)} 0)`), () => tour(k + 1));
            }
            const el = els[pel.findIndex(p => p.x === M.fin)];
            const sol = 264 - larg * .95;
            MJ.Arcade.animer(600, t => haut(90 + (sol - 90) * t), () => MJ.Arcade.animer(600, t => { haut(sol - (sol - 90) * t); el.setAttribute('transform', `translate(0 ${-(sol - 90) * t})`); }, () => {
              const avant = M.etapes[M.etapes.length - 2], msg = `Pour ${S.xi} = ${S.fr(avant)}, ${K.txt(M.c)} est encore fausse ; pour ${S.xi} = ${S.fr(M.fin)}, elle est vraie : la boucle s’arrête.`;
              if (bon) { api.bon(msg); api.suite(2800); } else { api.faux(msg); api.suite(5000); }
            }));
          };
          tour(0);
        };
        els.forEach((e, i) => { e.addEventListener('click', () => choisir(i)); e.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); choisir(i); } }); });
        api.dire(`La pince part de ${S.xi} = ${S.fr(M.x0)}. Touche la peluche qu’elle va attraper.`);
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'ar-2col' }, h('div', { class: 'ar-carte' }, h('p', { class: 'ar-etiq' }, 'Le programme de la pince'), h('div', { class: 'ar-defile', html: S.script(M.script) }), journal), vue));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ar-pince'] = mount;
  mount.partie = partie;
})(window.MJ);
