/* Mini-jeu « Le flipper à tickets » (3e · Instructions conditionnelles, partie II : si… alors… sinon, conditions imbriquées).
   Une bille portant un nombre va tomber dans la machine. À chaque bumper, elle part à gauche si la condition est vraie,
   à droite si elle est fausse. L’élève lit le script et touche la sortie où la bille va arriver, puis la regarde tomber.
   Jeu de réflexion : 8 billes, sans limite de temps. */
(function (MJ) {
  const { h, rand, pick, sound } = MJ.U;

  /* Un arbre : { c, oui, non } où oui et non sont un texte (sortie) ou un autre arbre */
  function machine(n) {
    const K = MJ.Cond, S = MJ.Scr, { inf, sup, eg, et, ou, v } = K;
    const G = {
      prix() { const l = pick([12, 14, 16]); return { nom: 'âge', x: pick([l - rand(1, 5), l, l + rand(1, 9), l]), arbre: { c: inf(v('âge'), l), oui: '4 €', non: '9 €' } }; },
      bonus() { const l = pick([50, 100]); return { nom: 'score', x: l + pick([-10, 0, 0, 10, 30]), arbre: { c: sup(v('score'), l), oui: 'Peluche', non: 'Bonbon' } }; },
      pair() { return { nom: 'numéro', x: rand(11, 40), arbre: { c: eg({ mod: [v('numéro'), 2] }, 0), oui: 'pair', non: 'impair' } }; },
      calcul() { const x = pick([6, 8, 10, 10, 12, 15, 20]); return { nom: 'x', x, arbre: { c: sup(v('x'), 10), oui: `x − 10`, non: `x × 2` }, blocs: { 'x − 10': { moins: [v('x'), 10] }, 'x × 2': { fois: [v('x'), 2] } } }; },
      eau() { return { nom: 'température', x: pick([-rand(1, 15), 0, rand(10, 90), 100, rand(101, 120)]), arbre: { c: inf(v('température'), 0), oui: 'Glace', non: { c: inf(v('température'), 100), oui: 'Liquide', non: 'Vapeur' } } }; },
      lots() { const a = pick([200, 300]), b = pick([50, 100]); return { nom: 'tickets', x: pick([a, a + 50, b, b + 20, b - 10, a - 50]), arbre: { c: sup(v('tickets'), a), oui: 'Console', non: { c: sup(v('tickets'), b), oui: 'Peluche', non: 'Bonbon' } } }; },
      parc() { return { nom: 'taille', x: pick([rand(120, 139), 140, rand(145, 190), 195, rand(196, 205)]), arbre: { c: inf(v('taille'), 140), oui: 'Trop petit', non: { c: sup(v('taille'), 195), oui: 'Trop grand', non: 'Bon voyage' } } }; },
      piscine() { return { nom: 'âge', x: pick([rand(1, 3), 4, rand(5, 17), 18, rand(20, 60), 64, 65, 72]), arbre: { c: inf(v('âge'), 4), oui: 'gratuit', non: { c: ou(inf(v('âge'), 18), sup(v('âge'), 64)), oui: '3 €', non: '5 €' } } }; },
      gauche() { const m = pick([3, 5]); return { nom: 'x', x: pick([m * 2, m * 4, m * 2 + 1, m * 4 - 1, 10]), arbre: { c: sup(v('x'), 10), oui: { c: eg({ mod: [v('x'), m] }, 0), oui: 'Jackpot', non: 'Jeton' }, non: 'Rejoue' } }; },
      double() { const k = rand(3, 6); return { nom: 'x', x: rand(k - 1, k + 6), arbre: { c: et(sup(v('x'), k), inf(v('x'), k + 5)), oui: 'Zone d’or', non: { c: sup(v('x'), k), oui: 'Trop fort', non: 'Trop faible' } } }; }
    };
    const l = [['prix', 'bonus'], ['pair', 'calcul'], ['eau', 'lots'], ['parc', 'lots'], ['eau', 'parc'], ['piscine', 'gauche'], ['double', 'gauche'], ['piscine', 'double']][(n - 1) % 8];
    const M = G[pick(l)]();
    /* le chemin de la bille : [{ arbre, vrai }…] puis la sortie */
    const chemin = []; let a = M.arbre;
    while (typeof a !== 'string') { const vrai = S.evaluer(a.c, { [M.nom]: M.x }); chemin.push({ arbre: a, vrai }); a = vrai ? a.oui : a.non; }
    const dire = t => ({ op: 'dire', n: (M.blocs && M.blocs[t]) || t });
    const bloc = t => typeof t === 'string' ? dire(t) : { op: 'sinon', c: t.c, corps: [bloc(t.oui)], autre: [bloc(t.non)] };
    return { ...M, chemin, sortie: a, script: [bloc(M.arbre)] };
  }

  /* Position des bumpers et des sorties (arbre de deux ou trois sorties) */
  function plan(arbre) {
    const N = [], F = [], L = [];
    if (typeof arbre.oui === 'string' && typeof arbre.non === 'string') { N.push([arbre, 200, 110]); F.push([arbre.oui, 100, 320], [arbre.non, 300, 320]); }
    else if (typeof arbre.oui === 'string') { N.push([arbre, 150, 95], [arbre.non, 260, 195]); F.push([arbre.oui, 65, 320], [arbre.non.oui, 200, 320], [arbre.non.non, 335, 320]); }
    else { N.push([arbre, 250, 95], [arbre.oui, 140, 195]); F.push([arbre.oui.oui, 65, 320], [arbre.oui.non, 200, 320], [arbre.non, 335, 320]); }
    const pos = t => { const k = [...N, ...F].find(e => e[0] === t); return [k[1], k[2]]; };
    N.forEach(([a]) => [['oui', 'vrai'], ['non', 'faux']].forEach(([k, m]) => L.push([pos(a), pos(a[k]), m])));
    return { N, F, L, pos };
  }

  function mount(root, { scoreId, backHref }) {
    const S = MJ.Scr, K = MJ.Cond;
    return MJ.Arcade.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ar-flip', titre: 'Le flipper à tickets', unite: ['sortie trouvée', 'sorties trouvées'],
      consigne: 'Où va tomber la bille ?',
      regles: ['La bille porte un nombre. À chaque bumper, elle part vers <strong>vrai</strong> ou vers <strong>faux</strong> selon la condition du script.', 'Lis le programme et touche la <strong>sortie</strong> où la bille va arriver. Attention aux valeurs limites !'],
      tour(api, n) {
        const M = machine(n), P = plan(M.arbre);
        let joue = false;
        const bille = (x, y) => `<g class="ar-bille" transform="translate(${x} ${y})"><circle r="21" fill="#ffd23f" stroke="#fff" stroke-width="3"/><text y="6" text-anchor="middle" class="ar-t" font-size="17" fill="#2a1657">${S.fr(M.x)}</text></g>`;
        const depart = P.N[0];
        const svg = `<svg class="ar-flip-svg" viewBox="0 0 400 370" role="group" aria-label="La machine : ${P.N.length} bumper${P.N.length > 1 ? 's' : ''} et ${P.F.length} sorties">
          <rect x="4" y="4" width="392" height="362" rx="24" fill="#1b0f3d" stroke="#ff4fa3" stroke-width="5"/>
          ${[[40, 60], [360, 60], [40, 200], [360, 130], [90, 40], [320, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#7b3ff2"/>`).join('')}
          <path d="M${depart[1]} 30 V${depart[2]}" class="ar-rail"/>
          ${P.L.map(([[a, b], [c, d], m]) => `<path d="M${a} ${b} L${c} ${b + 50} V${d}" class="ar-rail"/><text x="${(a + c) / 2 + (m === 'vrai' ? -16 : 16)}" y="${b + 22}" text-anchor="${m === 'vrai' ? 'end' : 'start'}" class="ar-t" font-size="16" fill="${m === 'vrai' ? '#5df08f' : '#ff9ab0'}">${m}</text>`).join('')}
          ${P.N.map(([, x, y], i) => `<g class="ar-bumper" data-b="${i}"><path d="M${x - 34} ${y} l14 -20 h40 l14 20 l-14 20 h-40 z" fill="#3f9142" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y + 7}" text-anchor="middle" class="ar-t" font-size="20" fill="#fff">si ${P.N.length > 1 ? i + 1 : ''}</text></g>`).join('')}
          ${P.F.map(([t, x, y], i) => `<g class="ar-sortie" data-s="${i}" role="button" tabindex="0" aria-label="Sortie ${t}"><rect x="${x - 60}" y="${y - 22}" width="120" height="46" rx="10" fill="${['#7b3ff2', '#0f8f88', '#c2357c'][i]}" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y + 7}" text-anchor="middle" class="ar-t" font-size="18" fill="#fff">${t.replace(/^x/, '<tspan font-family="STIX Two Text, Cambria, serif" font-style="italic">x</tspan>')}</text></g>`).join('')}
          ${bille(depart[1], 32)}</svg>`;
        const vue = h('div', { class: 'ar-flip-machine', html: svg });
        const sorties = [...vue.querySelectorAll('.ar-sortie')];
        const choisir = i => {
          if (joue || api.fini()) return;
          joue = true;
          sorties[i].classList.add('ar-choisi'); vue.classList.add('ar-joue');
          const bon = P.F[i][0] === M.sortie, b = vue.querySelector('.ar-bille');
          /* points de passage de la bille */
          const pts = [[depart[1], 32], [depart[1], depart[2]]];
          M.chemin.forEach(({ arbre, vrai }) => { const [, y] = P.pos(arbre), [cx, cy] = P.pos(vrai ? arbre.oui : arbre.non); pts.push([cx, y + 50], [cx, cy - (typeof (vrai ? arbre.oui : arbre.non) === 'string' ? 44 : 0)]); });
          const aller = k => {
            if (k >= pts.length) {
              const s = sorties[P.F.findIndex(f => f[0] === M.sortie)]; s.classList.add('ar-gagne');
              const pq = M.chemin.map(({ arbre, vrai }) => `${K.txt(arbre.c)} est ${K.mot(vrai)}`).join(', puis ') + ` : « ${M.sortie.replace(/^x/, '<i class="ro-var">x</i>')} »${M.blocs ? `, soit ${S.fr(S.executer(M.script, { vars: { x: M.x } }).dits[0])}` : ''}.`;
              if (bon) { api.bon(pq); api.suite(2800); } else { api.faux(pq); api.suite(5000); }
              return;
            }
            const [x0, y0] = pts[k - 1], [x1, y1] = pts[k], bi = P.N.findIndex(([, x, y]) => x === x1 && y === y1);
            MJ.Arcade.animer(180 + Math.hypot(x1 - x0, y1 - y0) * 3, t => b.setAttribute('transform', `translate(${x0 + (x1 - x0) * t} ${y0 + (y1 - y0) * t * t})`), () => {
              if (bi >= 0) { sound('pop'); const c = M.chemin[bi]; vue.querySelector(`[data-b="${bi}"]`).classList.add(c && c.vrai ? 'ar-vert' : 'ar-rouge'); }
              aller(k + 1);
            });
          };
          aller(1);
        };
        sorties.forEach((s, i) => { s.addEventListener('click', () => choisir(i)); s.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choisir(i); } }); });
        api.dire(`${MJ.Cond.lettre(M.nom)} = <strong>${S.fr(M.x)}</strong>. Touche la sortie où la bille va tomber.`);
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'ar-2col' }, h('div', { class: 'ar-carte' }, h('p', { class: 'ar-etiq', html: `Le programme de la machine, pour ${MJ.Cond.lettre(M.nom)} = ${S.fr(M.x)}` }), h('div', { class: 'ar-defile', html: S.script(M.script) })), vue));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ar-flipper'] = mount;
  mount.machine = machine;
})(window.MJ);
