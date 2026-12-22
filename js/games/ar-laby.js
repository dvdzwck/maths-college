/* Mini-jeu « Le labyrinthe des néons » (3e · Instructions conditionnelles, parties II et III : capteurs et boucles).
   Bip avance case par case. Le script est à compléter : jusqu’à quelle couleur répéter, et de quel côté tourner quand
   une dalle rose, bleue ou jaune est touchée. On lance le programme et Bip l’exécute pour de vrai. Deux essais par niveau.
   C’est la voiture autonome du contrôle de David, dans un décor d’arcade. Jeu de réflexion : 8 niveaux, sans limite de temps. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound } = MJ.U;
  const L = 7, H = 5, DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];   // 0 haut, 1 droite, 2 bas, 3 gauche
  const COUL = { rose: ['#e0218a', 'rose'], bleu: ['#1c7ed6', 'bleue'], jaune: ['#f2b500', 'jaune'], vert: ['#2f9e44', 'verte'] };
  const cle = (x, y) => `${x},${y}`;

  /* Exécute le programme : regles = { stop, rose: 1 ou −1, … }. Renvoie { pas: [{ x, y, d }…], fin } */
  function executer(N, r) {
    let { x, y, d } = N.dep;
    const pas = [{ x, y, d }];
    for (let i = 0; i < 45; i++) {
      const c = N.dalles[cle(x, y)];
      if (c === r.stop) return { pas, fin: c === 'vert' ? 'gagne' : 'stop' };
      if (c && r[c]) { d = (d + r[c] + 4) % 4; pas.push({ x, y, d, tourne: r[c] }); }
      x += DX[d]; y += DY[d];
      if (x < 0 || y < 0 || x >= L || y >= H) { pas.push({ x: x - DX[d] * .55, y: y - DY[d] * .55, d }); return { pas, fin: 'mur' }; }
      pas.push({ x, y, d });
    }
    return { pas, fin: 'boucle' };
  }
  const combos = (N) => N.noms.reduce((l, c) => l.flatMap(r => [1, -1].map(s => ({ ...r, [c]: s }))), N.stops.map(stop => ({ stop })));

  function niveau(n) {
    const noms = shuffle(['rose', 'bleu', 'jaune']).slice(0, n <= 2 ? 1 : n <= 5 ? 2 : 3), virages = n <= 2 ? 2 : n <= 5 ? 3 : 4;
    for (let essai = 0; essai < 4000; essai++) {
      const sens = Object.fromEntries(noms.map(c => [c, pick([1, -1])])), dalles = {}, vus = new Set();
      const dep = { x: rand(0, L - 1), y: rand(0, H - 1), d: rand(0, 3) };
      let { x, y, d } = dep, ok = true;
      vus.add(cle(x, y));
      const suite = shuffle([...noms, ...Array.from({ length: virages - noms.length }, () => pick(noms))]);
      for (let k = 0; k <= virages && ok; k++) {
        const long = rand(1, 4);
        for (let i = 0; i < long; i++) { x += DX[d]; y += DY[d]; if (x < 0 || y < 0 || x >= L || y >= H || vus.has(cle(x, y))) { ok = false; break; } vus.add(cle(x, y)); }
        if (!ok) break;
        if (k < virages) { dalles[cle(x, y)] = suite[k]; d = (d + sens[suite[k]] + 4) % 4; } else dalles[cle(x, y)] = 'vert';
      }
      if (!ok) continue;
      /* une dalle de plus, hors du chemin, pour ne pas donner la réponse d'un coup d'œil */
      for (let i = 0; i < (n > 3 ? 2 : 1); i++) { const a = rand(0, L - 1), b = rand(0, H - 1); if (!vus.has(cle(a, b)) && !dalles[cle(a, b)]) dalles[cle(a, b)] = pick(noms); }
      const N = { dep, dalles, noms, stops: n <= 1 ? ['vert'] : shuffle(['vert', ...noms]), sol: { stop: 'vert', ...sens } };
      if (executer(N, N.sol).fin === 'gagne' && combos(N).filter(r => executer(N, r).fin === 'gagne').length === 1) return N;
    }
    return niveau(1);
  }

  function mount(root, { art, scoreId, backHref }) {
    const S = MJ.Scr, T = 80, px = v => v * T + T / 2;
    const sens = [{ html: '↻', val: 1 }, { html: '↺', val: -1 }];
    const pastille = c => ({ html: `<span class="sb-coul" style="background:${COUL[c][0]}"></span> ${COUL[c][1]}`, val: c });
    return MJ.Arcade.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ar-lab', titre: 'Le labyrinthe des néons', unite: ['trophée gagné', 'trophées gagnés'],
      consigne: 'Complète le programme, puis lance Bip.',
      regles: ['Bip avance d’une case à chaque tour de boucle. Touche les <strong>cases jaunes</strong> du script : jusqu’à quelle couleur répéter ? De quel côté tourner sur chaque dalle ?', 'Bip doit <strong>s’arrêter sur la dalle verte</strong> du trophée, sans sortir de la salle.', '↻ : un quart de tour à droite ; ↺ : un quart de tour à gauche. Tu as deux essais par niveau.'],
      tour(api, n) {
        const N = niveau(n), j = MJ.Arcade.caseJaune, avecStop = N.stops.length > 1, k0 = avecStop ? 1 : 0;
        let essais = 0, occupe = false;
        const capteur = html => `<span class="sb-h sb-hcap">couleur ${html} touchée ?</span>`;
        const coul = c => `<span class="sb-coul" style="background:${COUL[c][0]}" role="img" aria-label="${COUL[c][1]}"></span>`;
        const si = (c, i) => `<div class="sb-c"><div class="sb sb-ctl sb-tete">si ${capteur(coul(c))} alors</div><div class="sb-corps"><div class="sb sb-mvt">tourner ${j(i)} de ${S.ovale(90)} degrés</div></div><div class="sb-pied"></div></div>`;
        const script = h('div', { class: 'ar-defile', html: `<div class="sb-script"><div class="sb sb-evt sb-hat">quand ${S.DRAPEAU} est cliqué</div><div class="sb-c"><div class="sb sb-ctl sb-tete">répéter jusqu’à ${capteur(avecStop ? j(0) : coul('vert'))}</div><div class="sb-corps">${N.noms.map((c, i) => si(c, i + k0)).join('')}<div class="sb sb-mvt">avancer d’une case</div></div><div class="sb-pied"></div></div></div>` });
        const perso = p => `translate(${px(p.x)} ${px(p.y)})`;
        const vue = h('div', { class: 'ar-lab-vue', html: `<svg viewBox="-8 -8 ${L * T + 16} ${H * T + 16}" role="img" aria-label="La salle : ${L} cases sur ${H}, Bip et des dalles de couleur">
          <rect x="-4" y="-4" width="${L * T + 8}" height="${H * T + 8}" rx="10" fill="#1b0f3d" stroke="#ff4fa3" stroke-width="6"/>
          ${Array.from({ length: L * H }, (_, i) => `<rect x="${(i % L) * T + 3}" y="${Math.floor(i / L) * T + 3}" width="${T - 6}" height="${T - 6}" rx="8" fill="#38207c"/>`).join('')}
          ${Object.entries(N.dalles).map(([k, c]) => { const [x, y] = k.split(',').map(Number); return `<rect x="${x * T + 6}" y="${y * T + 6}" width="${T - 12}" height="${T - 12}" rx="10" fill="${COUL[c][0]}" stroke="#fff" stroke-width="3"/>${c === 'vert' ? `<image href="${art.img.trophee}" x="${x * T + 18}" y="${y * T + 14}" width="44" height="50"/>` : `<text x="${px(x)}" y="${px(y) + 34 - 6}" text-anchor="middle" class="ar-t" font-size="13" fill="#fff">${COUL[c][1]}</text>`}`; }).join('')}
          <path class="ar-trace" d="" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="3 12" stroke-linecap="round" opacity=".8"/>
          <g class="ar-bip" transform="${perso(N.dep)}"><g class="ar-dir" transform="rotate(${N.dep.d * 90})"><path d="M0 -39 l13 16 h-26 z" fill="#ffd23f" stroke="#2a1657" stroke-width="3" stroke-linejoin="round"/></g><image href="${art.img.bip}" x="-19" y="-22" width="38" height="44"/></g></svg>` });
        const bip = vue.querySelector('.ar-bip'), dir = vue.querySelector('.ar-dir'), trace = vue.querySelector('.ar-trace');
        const go = h('button', { class: 'btn', type: 'button', disabled: true, html: `${S.DRAPEAU} Lancer Bip` });
        const C = MJ.Arcade.trous(script, [...(avecStop ? [N.stops.map(pastille)] : []), ...N.noms.map(() => sens)], complet => { go.disabled = !complet || occupe; });
        const regles = v => ({ stop: avecStop ? v[0] : 'vert', ...Object.fromEntries(N.noms.map((c, i) => [c, v[i + k0]])) });
        go.addEventListener('click', () => {
          if (occupe || api.fini()) return;
          occupe = true; essais++; go.disabled = true; C.bloquer();
          const R = executer(N, regles(C.vals()));
          let a = N.dep.d * 90, d = `M${px(N.dep.x)} ${px(N.dep.y)}`;
          dir.setAttribute('transform', `rotate(${a})`);
          const aller = i => {
            if (i >= R.pas.length) return finir();
            const p = R.pas[i - 1], q = R.pas[i];
            if (q.tourne) { const a0 = a; a += q.tourne * 90; sound('flip'); return MJ.Arcade.animer(260, t => dir.setAttribute('transform', `rotate(${a0 + (a - a0) * t})`), () => aller(i + 1)); }
            MJ.Arcade.animer(R.fin === 'boucle' ? 110 : 230, t => bip.setAttribute('transform', perso({ x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t })), () => { d += ` L${px(q.x)} ${px(q.y)}`; trace.setAttribute('d', d); aller(i + 1); });
          };
          const finir = () => {
            const msg = { mur: 'Bip se cogne contre le mur !', boucle: 'Bip tourne en rond : la condition d’arrêt ne devient jamais vraie.', stop: `Bip s’arrête sur une dalle ${COUL[regles(C.vals()).stop][1]} : la boucle s’est terminée trop tôt.` }[R.fin];
            if (R.fin === 'gagne') { api.bon('La dalle verte est touchée : la boucle s’arrête, le trophée est à toi !'); return api.suite(1900); }
            if (essais < 2) {
              sound('bad'); api.dire(`<strong>Pas encore !</strong> ${msg} Corrige le programme et relance.`);
              return api.plus(1500, () => { bip.setAttribute('transform', perso(N.dep)); dir.setAttribute('transform', `rotate(${N.dep.d * 90})`); trace.setAttribute('d', ''); occupe = false; C.bloquer(false); go.disabled = false; });
            }
            api.faux(`${msg} Le bon programme est affiché.`);
            C.montrer([...(avecStop ? ['vert'] : []), ...N.noms.map(c => N.sol[c])]);
            api.suite(5000);
          };
          aller(1);
        });
        api.dire('Le triangle jaune montre où Bip regarde. Complète les cases jaunes, puis lance Bip.');
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'ar-2col' }, h('div', { class: 'ar-carte' }, script, h('div', { class: 'row' }, go)), vue));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ar-laby'] = mount;
  Object.assign(mount, { niveau, executer, combos });
})(window.MJ);
