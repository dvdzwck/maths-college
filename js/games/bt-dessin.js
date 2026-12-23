/* Mini-jeu « La table à dessin » (5e · chapitre 14, partie II) : sur un quadrillage, on termine un pavé droit ou un prisme en perspective cavalière.
   Deux crayons : trait plein (arête visible) et pointillés (arête cachée). On relie deux points en les touchant ou en glissant.
   La correction compare les traits case par case : on peut donc tracer une arête en plusieurs morceaux. Série de 6 dessins sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand } = MJ.U;
  const PAS = 40, M = 26;

  /* Un solide dont tous les sommets tombent sur le quadrillage. Fuyantes : f carreaux en diagonale */
  function tirer(num) {
    const B = MJ.Bati;
    for (;;) {
      const f = rand(1, 2), tri = num % 3 === 0, L = rand(3, 5), H = rand(2, 4), pts = tri ? pick([[[0, 0], [L, 0], [0, H]], [[0, 0], [L, 0], [L, H]]]) : [[0, 0], [L, 0], [L, H], [0, H]];
      if (f >= Math.min(L, H) || (tri && L === H)) continue;
      const S = B.prismeFace(pts, f / B.K), P = S.V.map(p => { const q = B.proj(p); return [Math.round(q[0]), Math.round(-q[1])]; }), n = pts.length;
      const morceaux = S.aretes.flatMap(e => couper(P[e.a], P[e.b]));
      if (new Set(morceaux).size !== morceaux.length) continue;                       // deux arêtes confondues sur le dessin
      if (new Set(P.map(String)).size !== P.length) continue;
      const surTrait = P.some((p, i) => S.aretes.some(e => e.a !== i && e.b !== i && couper(P[e.a], P[e.b]).some(m => m.split('|').includes(String(p)))));
      if (surTrait) continue;                                                          // un sommet posé sur une autre arête
      /* Donné au départ : la face avant, plus une fuyante (deux pour les premiers dessins) */
      const fuy = S.aretes.filter(e => e.b === e.a + n && e.vue), don = S.aretes.filter(e => e.b < n).concat(fuy.slice(0, num <= 2 ? 2 : 1));
      return { S, P, tri, don, L, H, f, LX: Math.max(...P.map(p => p[0])), LY: Math.max(...P.map(p => p[1])) };
    }
  }
  const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
  /* Une arête découpée en plus petits morceaux entre points du quadrillage : « x,y|x,y » */
  function couper(p, q) {
    const g = pgcd(Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1])) || 1, d = [(q[0] - p[0]) / g, (q[1] - p[1]) / g];
    return Array.from({ length: g }, (_, k) => [[p[0] + k * d[0], p[1] + k * d[1]], [p[0] + (k + 1) * d[0], p[1] + (k + 1) * d[1]]].map(String).sort().join('|'));
  }

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'bt-stage', serie: 6, titre: 'La table à dessin', bouton: '✏️ À la planche !', titreFin: 'Les plans sont prêts !', unite: ['plan réussi', 'plans réussis'],
      regles: ['Rabot a commencé des dessins en <strong>perspective cavalière</strong>. Termine-les : touche deux points pour les relier.', 'Prends le crayon <strong>trait plein</strong> pour les arêtes visibles et le crayon <strong>pointillés</strong> pour les arêtes cachées. Les arêtes parallèles restent parallèles !'],
      tour(api) {
        api.info.textContent = '';
        if (!api.stage.querySelector('.bt-table')) num = 0;
        num++;
        const z = tirer(num), donnes = new Set(z.don.flatMap(e => couper(z.P[e.a], z.P[e.b])));
        const attendu = new Map(z.S.aretes.filter(e => !z.don.includes(e)).flatMap(e => couper(z.P[e.a], z.P[e.b]).map(m => [m, e.vue ? 'plein' : 'cache'])));
        const traces = new Map(), GX = z.LX + 1, GY = z.LY + 1;                      // un carreau de marge
        let crayon = 'plein', depart = null, essais = 0, fini = false, rouges = new Set(), bouge = null;
        const X = x => M + x * PAS, Y = y => M + (GY - y) * PAS;
        const plan = h('div', { class: 'bt-table' });
        const ligne = (m, cl) => { const [p, q] = m.split('|').map(s => s.split(',').map(Number)); return `<path class="${cl}" d="M${X(p[0])} ${Y(p[1])} L${X(q[0])} ${Y(q[1])}"/>`; };
        function dessine() {
          let s = '';
          for (let x = 0; x <= GX; x++) s += `<path class="bt-grille" d="M${X(x)} ${Y(0)} V${Y(GY)}"/>`;
          for (let y = 0; y <= GY; y++) s += `<path class="bt-grille" d="M${X(0)} ${Y(y)} H${X(GX)}"/>`;
          donnes.forEach(m => { s += ligne(m, 'bt-donne'); });
          traces.forEach((t, m) => { s += ligne(m, `bt-trace bt-${t}${rouges.has(m) ? ' bt-rouge' : ''}`); });
          if (fini) attendu.forEach((t, m) => { if (traces.get(m) !== t) s += ligne(m, `bt-corrige bt-${t}`); });
          for (let x = 0; x <= GX; x++) for (let y = 0; y <= GY; y++) s += `<circle class="bt-point${depart && depart[0] === x && depart[1] === y ? ' bt-depart' : ''}" cx="${X(x)}" cy="${Y(y)}" r="${depart && depart[0] === x && depart[1] === y ? 9 : 4}"/>`;
          if (bouge && depart) s += `<path class="bt-fantome" d="M${X(depart[0])} ${Y(depart[1])} L${bouge[0]} ${bouge[1]}"/>`;
          const W = 2 * M + GX * PAS, Ht = 2 * M + GY * PAS;
          svg.setAttribute('viewBox', `0 0 ${W} ${Ht}`); svg.style.setProperty('--w', `${W * 1.25}px`); svg.innerHTML = s;
        }
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('role', 'application'); svg.setAttribute('aria-label', 'Quadrillage : touche deux points pour les relier');
        plan.append(svg);
        const place = e => { const r = svg.getBoundingClientRect(), k = svg.viewBox.baseVal.width / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k]; };
        const point = ([a, b]) => { const x = Math.round((a - M) / PAS), y = GY - Math.round((b - M) / PAS); return x < 0 || y < 0 || x > GX || y > GY || Math.hypot(a - X(x), b - Y(y)) > PAS * .48 ? null : [x, y]; };
        const meme = (p, q) => p && q && p[0] === q[0] && p[1] === q[1];
        function relier(p, q) {
          const l = couper(p, q).filter(m => !donnes.has(m));
          if (!l.length) return;
          rouges.clear();
          if (l.every(m => traces.get(m) === crayon)) l.forEach(m => traces.delete(m)); else l.forEach(m => traces.set(m, crayon));
          MJ.U.sound('pop');
        }
        let appui = null;
        svg.addEventListener('pointerdown', e => {
          if (fini || api.fini()) return;
          e.preventDefault(); const p = point(place(e)); if (!p) { depart = null; return dessine(); }
          svg.setPointerCapture(e.pointerId);
          appui = p;
          if (depart && !meme(depart, p)) { relier(depart, p); depart = null; appui = null; } else if (meme(depart, p)) { depart = null; appui = null; } else depart = p;
          dessine();
        });
        svg.addEventListener('pointermove', e => { if (appui) { bouge = place(e); dessine(); } });
        const lache = e => { if (!appui) return; const p = point(place(e)); if (p && !meme(p, appui)) { relier(appui, p); depart = null; } appui = null; bouge = null; dessine(); };
        svg.addEventListener('pointerup', lache);
        svg.addEventListener('pointercancel', () => { appui = null; bouge = null; dessine(); });

        const outil = (id, nom, d) => h('button', { class: 'bt-crayon', type: 'button', 'aria-pressed': String(id === crayon), onclick: e => { crayon = id; outils.querySelectorAll('.bt-crayon').forEach(b => b.setAttribute('aria-pressed', b === e.currentTarget)); }, html: `<svg viewBox="0 0 54 10" aria-hidden="true"><path d="M3 5 H51" stroke="currentColor" stroke-width="4" stroke-linecap="round"${d ? ' stroke-dasharray="6 7"' : ''}/></svg>${nom}` });
        const outils = h('div', { class: 'bt-outils' }, outil('plein', 'Trait plein'), outil('cache', 'Pointillés', true), h('button', { class: 'btn ghost small', type: 'button', onclick: () => { if (fini) return; traces.clear(); rouges.clear(); depart = null; dessine(); } }, '🧽 Effacer'));
        const btn = h('button', { class: 'btn', onclick: valider }, 'Vérifier le plan');
        function valider() {
          if (fini || api.fini()) return;
          if (!traces.size) { api.info.textContent = 'Trace d’abord les arêtes qui manquent.'; return; }
          rouges = new Set([...traces].filter(([m, t]) => attendu.get(m) !== t).map(([m]) => m));
          const manque = [...attendu.keys()].filter(m => !traces.has(m)).length, style = [...rouges].some(m => attendu.has(m));
          depart = null;
          if (!rouges.size && !manque) { fini = true; api.bon('Les arêtes parallèles sont restées parallèles, et les arêtes cachées sont en pointillés.'); } else if (!essais) {
            essais++; dessine();
            return api.essai(style ? 'Un trait rouge est au bon endroit, mais pas avec le bon crayon : cette arête est-elle visible ou cachée ?' : rouges.size ? 'Les traits rouges ne sont pas des arêtes : garde les fuyantes parallèles et de même longueur.' : 'Il manque encore des arêtes. Pense à celles qui sont cachées !');
          } else { fini = true; api.faux('La correction est en vert : les arêtes cachées partent toutes du sommet qu’on ne voit pas.'); }
          dessine(); outils.remove(); btn.remove(); api.continuer();
        }
        api.stage.replaceChildren(
          h('div', { class: 'bt-ordre', html: `Termine ce <strong>${z.tri ? 'prisme droit à base triangulaire' : 'pavé droit'}</strong> : il manque ${z.S.aretes.length - z.don.length} arêtes.` }),
          h('div', { class: 'bt-ligne' }, h('img', { src: art.img.crayon, alt: '', class: 'bt-petit' }), plan), outils, btn);
        dessine();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['bt-dessin'] = mount;
})(window.MJ);
