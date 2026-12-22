/* Mini-jeux du chapitre 5 de CE1 « Se repérer et se déplacer » :
   jg-camp (les mots pour situer), jg-plan (lire un plan), jg-piste (suivre un programme), jg-code (écrire un programme). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle, sound, glisser } = MJ.U;
  const G = MJ.GAMES;
  const activable = (el, fn) => { el.addEventListener('click', fn); el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); } }); };

  /* La photo du campement : placer chaque animal au bon endroit. */
  const LIEUX = {
    surTable: [696, 280, 'sur la table'], sousTable: [696, 384, 'sous la table'], auDessus: [445, 92, 'au-dessus de la hutte'], devantHutte: [430, 440, 'devant la hutte'],
    entrePalmier: [300, 372, 'entre le palmier et la hutte'], gauche: [56, 372, 'à gauche du palmier'], derriere: [962, 268, 'derrière le rocher'], surRocher: [880, 220, 'sur le rocher'],
    devantRocher: [896, 452, 'devant le rocher'], entreTable: [574, 440, 'entre la hutte et la table']
  };
  const AIDE = { surTable: 'Sur la table : il touche le dessus de la table.', sousTable: 'Sous la table : il est plus bas que la table, entre ses pieds.', auDessus: 'Au-dessus de la hutte : il est plus haut que la hutte, dans le ciel.', devantHutte: 'Devant la hutte : il est entre la hutte et toi.', entrePalmier: 'Entre : le palmier est d’un côté, la hutte est de l’autre.', gauche: 'Montre le palmier, puis va vers la gauche.', derriere: 'Derrière le rocher : le rocher le cache un peu.', surRocher: 'Sur le rocher : il est posé tout en haut.', devantRocher: 'Devant le rocher : il est entre le rocher et toi.', entreTable: 'Entre : la hutte est d’un côté, la table est de l’autre.' };
  G['jg-camp'] = (root, ctx) => {
    let plan = [], places = [];
    const BETES = [['singe', 'le singe'], ['grenouille', 'la grenouille'], ['tortue', 'la tortue'], ['serpent', 'le serpent'], ['lion', 'le lion'], ['lezard', 'le lézard'], ['paresseux', 'le paresseux']];
    return J.jeu(root, {
      ctx, nb: 8, classe: 'jg-camp',
      regles: ['C’est l’heure de la photo ! Chaque animal doit prendre sa place.', 'Touche le bon rond, ou fais glisser l’animal dedans.'],
      tour(api) {
        if (api.n === 1) {
          places = [];
          const l = shuffle(Object.keys(LIEUX).filter(k => k !== 'auDessus')).slice(0, 7), b = shuffle(BETES);
          plan = shuffle([['auDessus', ['perroquet', 'le perroquet']], ...l.map((k, i) => [k, b[i]])]);
        }
        const [lieu, [img, nom]] = plan[api.n - 1];
        api.consigne(`Place ${nom} <strong class="jg-mot">${LIEUX[lieu][2]}</strong>.`);
        const im = (n, k, cl = '') => `<image class="${cl}" href="${J.src(n)}" x="${LIEUX[k][0] - 40}" y="${LIEUX[k][1] - 40}" width="80" height="80"/>`;
        const cadre = h('div');
        const dessiner = fini => {
          const l = fini ? [...places, [lieu, img]] : places;
          cadre.innerHTML = J.camp({
            derriere: l.filter(([k]) => k === 'derriere').map(([k, n]) => im(n, k)).join(''),
            dessus: l.filter(([k]) => k !== 'derriere').map(([k, n]) => im(n, k, k === lieu ? 'jg-arrive' : '')).join('') + (fini ? '' : Object.entries(LIEUX).filter(([k]) => !places.some(p => p[0] === k)).map(([k, [x, y, t]]) => `<g class="jg-rond-lieu" data-k="${k}" tabindex="0" role="button" aria-label="Un rond"><circle cx="${x}" cy="${y}" r="42"/></g>`).join(''))
          });
          if (!fini) cadre.querySelectorAll('.jg-rond-lieu').forEach(g => activable(g, () => poser(g)));
        };
        const bete = h('div', { class: 'jg-bete' }, J.img(img));
        const poser = g => {
          const k = g.dataset.k, ok = k === lieu;
          const st = api.essai(ok, { indice: `Ici, c’est « ${LIEUX[k][2]} ». ${AIDE[lieu]}`, explique: `${nom.replace(/^./, c => c.toUpperCase())} est ${LIEUX[lieu][2]}. ${ok ? '' : AIDE[lieu]}` });
          if (st === 'encore') { g.remove(); return; }
          dessiner(true); places.push([lieu, img]); bete.style.visibility = 'hidden';
        };
        glisser(bete, { cibles: () => [...cadre.querySelectorAll('.jg-rond-lieu')], poser, toucher: () => api.dire('Touche le rond où il doit aller.') });
        dessiner(false);
        api.stage.append(cadre, bete);
      }
    });
  };

  /* Le plan au trésor : lire un plan vu d'en haut et toucher l'endroit décrit. */
  G['jg-plan'] = (root, ctx) => {
    const P = { hutte: ['hutte', 610, 180], feu: ['feu', 190, 190], puits: ['puits', 330, 400], t1: ['tente', 76, 190], t2: ['tente', 304, 190], t3: ['tente', 190, 66], a1: ['arbre', 70, 400], a2: ['arbre', 56, 52], a3: ['arbre', 330, 60], a4: ['arbre', 520, 400], a5: ['arbre', 645, 60], a6: ['arbre', 530, 70], pont: ['pont', 430, 300] };
    const INDICES = [ // [cible, texte, aide] ; {g} : gauche (ou droite si le plan est retourné)
      ['hutte', 'dans la hutte', 'Cherche le dessin de la hutte dans la légende.'], ['pont', 'sous le pont', 'Le pont traverse la rivière.'], ['puits', 'dans le puits', 'Cherche le dessin du puits dans la légende.'],
      ['feu', 'au milieu des trois tentes', 'Cherche les trois tentes. Qu’est-ce qu’il y a au milieu ?'], ['t2', 'dans la tente la plus proche de la rivière', 'Compare les trois tentes : laquelle est la plus près de la rivière bleue ?'],
      ['a4', 'sous l’arbre le plus proche du puits', 'Trouve d’abord le puits, puis cherche l’arbre le plus près.'], ['a1', 'sous l’arbre en bas à {g} du plan', 'Regarde le coin en bas à {g}.'],
      ['a3', 'sous l’arbre entre la rivière et la tente du haut', 'Trouve la tente du haut, puis va vers la rivière.'], ['t3', 'dans la tente la plus loin de l’entrée', 'L’entrée est en bas. Quelle tente est la plus loin ?'], ['t1', 'dans la tente à {g} du feu', 'Trouve le feu, puis regarde à {g}.'],
      ['hutte', 'au bout du chemin, après le pont', 'Pars de l’entrée, suis le chemin et traverse le pont.'], ['feu', 'tout droit depuis l’entrée, au bout du chemin', 'Pars de l’entrée et avance sans tourner.']
    ];
    let plan = [];
    return J.jeu(root, {
      ctx, nb: 8, classe: 'jg-plan',
      regles: ['Voici le plan du campement, vu d’en haut.', 'Lis où le trésor est caché, puis touche cet endroit sur le plan.'],
      tour(api) {
        if (api.n === 1) {
          const vus = new Set(), dur = shuffle(INDICES.slice(3)).filter(i => !vus.has(i[0]) && vus.add(i[0]));
          const facile = shuffle(INDICES.slice(0, 3)).filter(i => !dur.slice(0, 6).some(d => d[0] === i[0])).slice(0, 2);
          plan = [...facile, ...dur].slice(0, 8);
        }
        const [cible, t, a] = plan[api.n - 1], miroir = Math.random() < .5, X = x => miroir ? 700 - x : x, g = s => s.replace(/\{g\}/g, miroir ? 'droite' : 'gauche');
        api.consigne(`Le trésor est ${g(t)}.`);
        const pont = (x, y, k = 1) => `<g><rect x="${x - 44 * k}" y="${y - 22 * k}" width="${88 * k}" height="${44 * k}" fill="#9a6a38" stroke="#3b2a1a" stroke-width="4"/><path d="${[-22, 0, 22].map(d => `M${x + d * k} ${y - 22 * k} v${44 * k}`).join(' ')}" stroke="#3b2a1a" stroke-width="3"/></g>`;
        const chemin = `M${X(190)} 470 V190 M${X(190)} 300 H${X(610)} V200`;
        const vue = h('div', { html: `<svg class="jg-plan-svg" viewBox="0 0 700 470" role="img" aria-label="Plan du campement"><rect width="700" height="470" fill="#dff0c4"/><path d="${chemin}" stroke="#c9a56a" stroke-width="32" fill="none" stroke-linejoin="round"/><path d="${chemin}" stroke="#ecd9a8" stroke-width="24" fill="none" stroke-linejoin="round"/><rect x="${X(430) - 28}" y="0" width="56" height="470" fill="#7fd0e4"/>${
          Object.entries(P).map(([k, [n, x, y]]) => `<g class="jg-lieu" data-k="${k}" tabindex="0" role="button" aria-label="${n}"><rect x="${X(x) - 48}" y="${y - 44}" width="96" height="88" rx="16" class="jg-halo"/>${n === 'pont' ? pont(X(x), y) : J.vuDenHaut[n](X(x), y)}</g>`).join('')
        }<text x="${X(190) + (miroir ? 26 : -26)}" y="458" text-anchor="${miroir ? 'start' : 'end'}" font-family="Andika" font-weight="700" font-size="20" fill="#33261a">entrée</text><rect x="2" y="2" width="696" height="466" fill="none" stroke="#3b2a1a" stroke-width="5"/></svg>` });
        const legende = h('div', { class: 'jg-legende', html: '<strong>Légende</strong>' + ['tente', 'arbre', 'feu', 'puits', 'hutte'].map(n => `<span>${J.vignettePlan(n)}${n}</span>`).join('') + `<span><svg viewBox="-42 -36 84 72" width="84" height="72">${pont(0, 0, .8)}</svg>pont</span><span><i class="jg-eau"></i>rivière</span>` });
        const zones = [...vue.querySelectorAll('.jg-lieu')];
        const ouvrir = (z, ok) => { const b = z.querySelector('.jg-halo').getBBox(); z.classList.add(ok ? 'bon' : 'mauvais'); if (ok) z.insertAdjacentHTML('beforeend', `<image class="jg-arrive" href="${J.src('diamant')}" x="${b.x + 18}" y="${b.y + 14}" width="60" height="60"/>`); };
        let fini = false;
        zones.forEach(z => activable(z, () => {
          if (fini || z.classList.contains('mauvais')) return;
          const ok = z.dataset.k === cible;
          const st = api.essai(ok, { indice: `Pas de trésor ici. ${g(a)}`, explique: `Le trésor était ${g(t)}.` });
          ouvrir(z, ok);
          if (st !== 'encore') { fini = true; if (!ok) ouvrir(zones.find(q => q.dataset.k === cible), true); vue.classList.add('jg-fige'); }
        }));
        api.stage.append(h('div', { class: 'jg-carte-plan' }, vue, legende));
      }
    });
  };

  /* Fait avancer l'explorateur case par case. bloque(x, y) → vrai si la case est interdite. Appelle fin({ x, y, d, choc }). */
  function animer(api, svg, dep, prog, { bloque = () => false, etape = () => {}, fin = () => {} } = {}) {
    const explo = svg.querySelector('.jg-explo'), trace = svg.querySelector('.jg-trace');
    let p = { ...dep }, angle = dep.d * 90; const pts = [p], pas = [];
    prog.forEach((ins, i) => { if (ins === 'D' || ins === 'G') pas.push([i, ins]); else for (let k = 0; k < ins; k++) pas.push([i, 1]); });
    const poser = () => { explo.style.transform = `translate(${(p.x + .5) * 60}px,${(p.y + .5) * 60}px) rotate(${angle}deg)`; trace.innerHTML = pts.length > 1 ? J.trace(pts) : ''; };
    let k = 0;
    const avance = () => {
      if (k >= pas.length) return fin({ ...p, choc: false });
      const [i, ins] = pas[k++]; etape(i);
      const q = J.avancer(p, ins);
      if (ins === 1 && bloque(q.x, q.y)) { sound('boom'); return fin({ ...p, choc: true }); }
      if (ins !== 1) angle += ins === 'D' ? 90 : -90;
      p = q; pts.push(p); poser(); sound(ins === 1 ? 'pop' : 'flip');
      api.plus(430, avance);
    };
    poser(); api.plus(250, avance);
  }

  /* Suivre la piste : lire le programme et toucher la case d'arrivée. */
  G['jg-piste'] = (root, ctx) => {
    const W = 6, H = 5, dedans = p => p.x >= 0 && p.y >= 0 && p.x < W && p.y < H;
    const F = ['A', 'ApA', 'ApA', 'ApA', 'ApApA', 'ApApA'], DIR = [[0], [0], [1], [3, 2], [0], [1, 3]];
    const tirer = n => { for (;;) {
      const dep = { x: rand(0, W - 1), y: rand(0, H - 1), d: pick(DIR[n]) };
      const prog = F[n].split('').map(c => c === 'p' ? pick(['D', 'G']) : rand(n ? 1 : 3, n > 3 ? 3 : 4));
      const pts = J.chemin(dep, prog);
      if (pts.every(dedans) && prog.filter(Number).some(v => v > 1)) return { dep, prog, fin: pts[pts.length - 1] };
    } };
    return J.jeu(root, {
      ctx, nb: 6, classe: 'jg-piste',
      regles: ['Zoé est la flèche rouge. La pointe montre où elle regarde.', 'Lis le programme et touche la case où elle va arriver.'],
      tour(api) {
        const { dep, prog, fin } = tirer(api.n - 1);
        api.consigne('Où Zoé va-t-elle arriver ?');
        const vue = h('div', { html: J.quadrillage({ w: W, hh: H, depart: dep, clic: true }) }), svg = vue.querySelector('svg');
        const cartes = h('div', { html: J.programme(prog) });
        let occupe = false;
        const cell = (x, y) => svg.querySelector(`.jg-c[data-x="${x}"][data-y="${y}"]`);
        const montrer = () => animer(api, svg, dep, prog, { etape: i => cartes.querySelectorAll('li').forEach((l, k) => l.classList.toggle('en-cours', k === i)) });
        svg.querySelectorAll('.jg-c').forEach(c => activable(c, () => {
          if (occupe || c.classList.contains('ko')) return;
          const x = +c.dataset.x, y = +c.dataset.y, ok = x === fin.x && y === fin.y;
          const st = api.essai(ok, { indice: x === dep.x && y === dep.y ? 'C’est la case de départ. Zoé avance !' : 'Suis avec ton doigt, une instruction à la fois. Pivoter, c’est tourner sans avancer.', explique: ok ? 'Regarde, Zoé arrive juste là.' : 'Regarde le chemin de Zoé, instruction par instruction.' });
          c.classList.add(ok ? 'ok' : 'ko');
          if (st !== 'encore') { occupe = true; cell(fin.x, fin.y).classList.add('ok'); montrer(); }
        }));
        api.stage.append(h('div', { class: 'jg-cote' }, vue, cartes));
      }
    });
  };

  /* La hutte secrète : écrire le programme qui mène Malo à la hutte, sans toucher les obstacles. */
  const NIV = [
    { dep: [1, 4, 0], but: [1, 1], obs: [] },
    { dep: [1, 4, 0], but: [4, 2], obs: [] },
    { dep: [0, 3, 1], but: [4, 0], obs: [[2, 1, 'rocher'], [5, 3, 'serpent']] },
    { dep: [3, 4, 0], but: [6, 0], obs: [[3, 2, 'rocher'], [5, 4, 'serpent'], [4, 1, 'rocher']] },
    { dep: [0, 0, 2], but: [5, 1], obs: [[0, 3, 'rocher'], [2, 0, 'rocher'], [3, 1, 'serpent'], [4, 3, 'rocher'], [2, 1, 'rocher']] },
    { dep: [0, 4, 0], but: [6, 1], obs: [[0, 2, 'rocher'], [1, 1, 'serpent'], [2, 2, 'rocher'], [4, 3, 'serpent'], [5, 2, 'rocher'], [2, 4, 'rocher'], [4, 0, 'serpent']] }
  ];
  const W = 7, H = 5;
  J.niveauxCode = NIV;
  J.solution = ({ dep: [x, y, d], but, obs }) => { // plus court programme, par recherche en largeur
    const mur = (a, b) => a < 0 || b < 0 || a >= W || b >= H || obs.some(o => o[0] === a && o[1] === b);
    const file = [[{ x, y, d }, []]], vu = new Set([`${x},${y},${d}`]);
    while (file.length) {
      const [p, l] = file.shift();
      if (p.x === but[0] && p.y === but[1]) return l;
      const suite = [[J.avancer(p, 'D'), 'D'], [J.avancer(p, 'G'), 'G']];
      for (let k = 1, q = p; k <= 5; k++) { q = J.avancer(q, 1); if (mur(q.x, q.y)) break; suite.push([q, k]); }
      for (const [q, i] of suite) { const c = `${q.x},${q.y},${q.d}`; if (!vu.has(c)) { vu.add(c); file.push([q, [...l, i]]); } }
    }
    return null;
  };
  G['jg-code'] = (root, ctx) => J.jeu(root, {
    ctx, nb: NIV.length, classe: 'jg-code',
    regles: ['Écris le programme qui mène l’explorateur jusqu’à la hutte.', 'Ne touche ni les rochers, ni les serpents. Tu as plusieurs essais.'],
    tour(api) {
      const mir = Math.random() < .5, m = x => mir ? W - 1 - x : x, N0 = NIV[api.n - 1];
      const N = { dep: [m(N0.dep[0]), N0.dep[1], mir && N0.dep[2] % 2 ? 4 - N0.dep[2] : N0.dep[2]], but: [m(N0.but[0]), N0.but[1]], obs: N0.obs.map(([x, y, i]) => [m(x), y, i]) };
      const dep = { x: N.dep[0], y: N.dep[1], d: N.dep[2] };
      api.consigne('Écris le programme pour aller à la hutte.');
      const vue = h('div'); let prog = [], occupe = false;
      const dessiner = () => { vue.innerHTML = J.quadrillage({ w: W, hh: H, depart: dep, objets: [{ img: 'hutte', x: N.but[0], y: N.but[1] }, ...N.obs.map(([x, y, img]) => ({ x, y, img }))] }); };
      dessiner();
      const liste = h('ol', { class: 'jg-prog ecrit', 'aria-live': 'polite' });
      const ecrire = () => { liste.innerHTML = prog.map(i => `<li>${J.instr(i)}</li>`).join('') || '<li class="vide">Ton programme est vide.</li>'; liste.scrollTop = liste.scrollHeight; };
      const ajouter = i => () => { if (occupe) return; if (prog.length >= 12) { api.dire('Ton programme est très long. Efface des instructions.'); return; } prog.push(i); sound('pop'); ecrire(); };
      const b = (html, fn, cl = '', aria) => h('button', { type: 'button', class: cl, onclick: fn, html, 'aria-label': aria || null });
      const palette = h('div', { class: 'jg-palette' },
        h('div', { class: 'jg-av' }, h('span', { class: 'jg-av-nom', html: J.instr('…') }), [1, 2, 3, 4, 5].map(k => b(String(k), ajouter(k), 'jg-touche', `Avancer de ${k}`))),
        h('div', { class: 'jg-piv' }, b(J.instr('G'), ajouter('G'), 'jg-nu'), b(J.instr('D'), ajouter('D'), 'jg-nu')),
        h('div', { class: 'jg-piv' }, b('Effacer', () => { if (!occupe) { prog.pop(); ecrire(); } }, 'btn ghost small'), b('Tout effacer', () => { if (!occupe) { prog = []; ecrire(); } }, 'btn ghost small'), b('Partir !', partir, 'btn')));
      const surligner = i => { liste.querySelectorAll('li').forEach((l, k) => l.classList.toggle('en-cours', k === i)); const l = liste.children[i]; if (l) liste.scrollTop = l.offsetTop - liste.offsetTop - 40; };
      const mur = (x, y) => x < 0 || y < 0 || x >= W || y >= H || N.obs.some(o => o[0] === x && o[1] === y);
      function partir() {
        if (occupe) return;
        if (!prog.length) { api.dire('Ajoute d’abord des instructions.'); return; }
        occupe = true; palette.classList.add('off'); dessiner();
        animer(api, vue.firstChild, dep, prog, { bloque: mur, etape: surligner, fin(f) {
          const ok = !f.choc && f.x === N.but[0] && f.y === N.but[1], sol = J.solution(N);
          const st = api.essai(ok, { essais: 4, indice: f.choc ? 'Aïe, le passage est bloqué ! Regarde l’instruction en jaune et corrige.' : 'Tu n’es pas encore à la hutte. Compte les cases, sans la case de départ.', explique: ok ? `<span data-dire="Le programme mène à la hutte.">Tu es arrivé en ${prog.length} instruction${J.s(prog.length)}.${prog.length > sol.length ? ` On peut aussi y aller en ${sol.length}.` : ''}</span>` : 'Regarde ce programme : il mène à la hutte.', corrige: () => { prog = sol; ecrire(); dessiner(); animer(api, vue.firstChild, dep, prog, { etape: surligner }); } });
          if (st === 'encore') { occupe = false; palette.classList.remove('off'); }
        } });
      }
      ecrire();
      api.stage.append(h('div', { class: 'jg-cote' }, vue, h('div', { class: 'jg-atelier' }, liste, palette)));
    }
  });
})(window.MJ);
