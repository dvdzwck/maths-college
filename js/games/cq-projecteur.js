/* Mini-jeu « Le projecteur » (6e · distance, cercle et triangles, partie II).
   Le projecteur éclaire un disque de centre O et de rayon r. Les distances à O sont écrites : on choisit tous les artistes éclairés (disque)
   ou tous ceux qui sont exactement au bord de la lumière (cercle), puis on allume. Série de 8 scènes sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, dec } = MJ.U;
  const ARTISTES = ['clown', 'tigre', 'jongleur', 'monocycle', 'lapin', 'popcorn'];
  const L = { clown: 'le clown', tigre: 'le tigre', jongleur: 'le jongleur', monocycle: 'le monocycle', lapin: 'le lapin', popcorn: 'le pop-corn' };
  let W = 700, H = 440, U = 128, nb = 6;

  /* type : 'disque' ou 'cercle' ; distances en mètres, à l'échelle (le rayon vaut U pixels) */
  function tirer(type) {
    const { dist, lettres } = MJ.Ciel;
    for (;;) {
      const r = rand(3, 8), u = U / r, O = [W / 2, H / 2 + 14], egaux = type === 'cercle' ? pick([2, 3]) : pick([1, 2]);
      const pres = shuffle([r - .1, r - .5, r - 1, r / 2, r - 1.5]), loin = shuffle([r + .1, r + .5, r + 1, r * 1.5, r + 2]);
      const nd = type === 'cercle' ? pick([1, 2]) : pick([1, 2, 3]);
      const D = [...Array(egaux).fill(r), ...pres.slice(0, nd), ...loin.slice(0, nb - egaux - nd)].map(x => Math.round(x * 10) / 10);
      if (D.length < nb || D.some(d => d * u < 74)) continue;
      const pos = [];
      for (const d of D) {
        let p = null;
        for (let i = 0; i < 200 && !p; i++) { const a = Math.random() * 2 * Math.PI, q = [O[0] + d * u * Math.cos(a), O[1] + d * u * Math.sin(a)]; if (q[0] > 46 && q[0] < W - 46 && q[1] > 62 && q[1] < H - 36 && Math.hypot(q[0] - O[0], (q[1] - O[1])) > 70 && pos.every(z => Math.abs(z[0] - q[0]) > 84 || Math.abs(z[1] - q[1]) > 98)) p = q; }
        if (!p) break;
        pos.push(p);
      }
      if (pos.length < nb) continue;
      const nm = lettres(nb), qui = shuffle(ARTISTES);
      return { type, r, u, O, liste: D.map((d, i) => ({ d, p: pos[i], n: nm[i], img: qui[i], bon: type === 'disque' ? d <= r : d === r })) };
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    if (innerWidth < 620) [W, H, U, nb] = [440, 500, 122, 5];   // téléphone : scène plus haute et cinq artistes
    const { T, N } = MJ.Ciel, { cercle } = MJ.Cirq;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'cq-stage', titre: 'Le projecteur', bouton: '🔦 Préparer la lumière', titreFin: 'Le spectacle est bien éclairé !', unite: ['scène réussie', 'scènes réussies'],
      consigne: 'Compare chaque distance au rayon, puis allume.',
      regles: ['Le projecteur éclaire un <strong>disque</strong> de centre <strong>O</strong>. Compare chaque distance au <strong>rayon</strong>.', 'Touche tous les artistes demandés, puis allume le projecteur.'],
      tour(api) {
        if (!sac.length) sac = shuffle(['disque', 'disque', 'disque', 'disque', 'disque', 'cercle', 'cercle', 'cercle']);
        const E = tirer(sac.pop()), zone = h('div', { class: 'cq-nuit' }), choix = new Set();
        let essais = 0, fait = false, allume = false;
        function dessiner() {
          const pts = { O: E.O };
          const plus = E.liste.map((a, i) => {
            const [x, y] = a.p, on = choix.has(i), et = fait ? (a.bon ? ' cq-ok' : on ? ' cq-ko' : '') : on ? ' cq-pris' : '';
            return `<g class="cq-artiste${et}" ${fait ? '' : `data-p="${i}" role="button" tabindex="0" aria-pressed="${on}" aria-label="${L[a.img]}, à ${dec(a.d)} mètres"`}><rect x="${(x - 40).toFixed(1)}" y="${(y - 58).toFixed(1)}" width="80" height="90" rx="12"/><image href="${art.img[a.img]}" x="${(x - 26).toFixed(1)}" y="${(y - 54).toFixed(1)}" width="52" height="48" preserveAspectRatio="xMidYMax meet"/><path d="M${(x - 4.5).toFixed(1)} ${(y - 4.5).toFixed(1)} l9 9 m0 -9 l-9 9" stroke="#fff" stroke-width="3" stroke-linecap="round"/><text x="${x.toFixed(1)}" y="${(y + 25).toFixed(1)}" text-anchor="middle" font-size="19" class="ob-mes" fill="#fff" stroke="#241038" stroke-width="5">${dec(a.d)} m</text></g>`;
          }).join('');
          zone.innerHTML = cercle({ w: W, h: H, nuit: false, fond: false, fs: 24, classe: 'cq-fig cq-fig-nuit', cercles: allume ? [{ c: E.O, r: E.r * E.u, fond: '#ffe98f66', col: '#ffe066', w: 5 }] : [], pts, plus, aria: 'La piste dans le noir, le point O et des artistes avec leur distance à O' });
        }
        const bt = h('button', { class: 'btn', type: 'button', onclick: allumer }, '🔦 Allumer');
        MJ.Ciel.ecoute(zone, k => { if (fait || api.fini()) return; k = +k; choix.has(k) ? choix.delete(k) : choix.add(k); MJ.U.sound('flip'); dessiner(); });
        function allumer() {
          if (fait || api.fini()) return;
          if (!choix.size) { api.info.textContent = 'Touche d’abord les artistes demandés.'; return; }
          const oubli = E.liste.find((a, i) => a.bon && !choix.has(i)), trop = E.liste.find((a, i) => !a.bon && choix.has(i)), ok = !oubli && !trop;
          if (!ok && !essais++) {
            const a = trop || oubli, cap = L[a.img][0].toUpperCase() + L[a.img].slice(1);
            return api.essai(trop ? `${cap} est à ${dec(a.d)} m de O, et le rayon mesure ${E.r} m.` : E.type === 'disque' ? 'Il manque quelqu’un. À une distance égale au rayon, on est encore éclairé : le bord fait partie du disque.' : 'Il manque quelqu’un : au bord, la distance à O est égale au rayon.');
          }
          fait = allume = true; bt.remove(); dessiner();
          const why = E.type === 'disque' ? `Le disque contient les points à ${E.r} m ou moins de $O$, bord compris.` : `Le cercle contient les points à exactement ${E.r} m de $O$.`;
          ok ? api.bon(T(why)) : api.faux(T(why));
          api.continuer();
        }
        api.stage.replaceChildren(h('div', { class: 'cq-question', html: T(`Rayon de la lumière : <b>${E.r} m</b>. ${E.type === 'disque' ? 'Qui est <b>éclairé</b> ? Touche tous les artistes du <b>disque</b>.' : 'Qui est <b>juste au bord</b> ? Touche tous les artistes sur le <b>cercle</b>.'}`) }), zone, h('p', { class: 'cq-note', html: T('Sous chaque artiste : sa distance au point $O$.') }), bt);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['cq-projecteur'] = mount;
  MJ.GAMES['cq-projecteur'].tirer = tirer;   // pour les vérifications
})(window.MJ);
