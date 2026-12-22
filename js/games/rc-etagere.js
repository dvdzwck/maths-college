/* Mini-jeu « L’étagère du menuisier » (3e · réciproque de Thalès, partie II). Jeu de réflexion : 8 questions sans chrono.
   La situation d'accroche du cours : une étagère [MN] entre les deux montants d'un meuble triangulaire.
   M est déjà vissé ; l'élève choisit le trou N pour que les rapports soient égaux, puis pose l'étagère.
   Une bille sert de juge : elle reste en place si l'étagère est parallèle au sol, sinon elle roule du côté le plus bas.
   Le meuble est dessiné à l'échelle. */
(function (MJ) {
  const { h, pick } = MJ.U;
  const O = '#2b2b33';

  function mount(root, { art, scoreId, backHref }) {
    const { rap, fr } = MJ.Th;
    /* [AM, AB, AC] en cm ; AN = AM × AC ÷ AB est toujours un multiple de 10 */
    const CAS = [[40, 80, 100], [30, 90, 120], [40, 100, 150], [60, 90, 120], [20, 80, 120], [60, 100, 150], [60, 80, 120], [40, 120, 90], [50, 100, 120], [80, 120, 90], [60, 150, 100], [90, 120, 80], [90, 150, 100], [80, 100, 50], [30, 120, 80], [60, 120, 140]];

    return MJ.Cht.jeu(root, {
      serie: 8,
      scoreId, backHref, titre: 'L’étagère du menuisier', bouton: '🔨 Au travail !',
      consigne: 'Choisis le trou N, puis pose l’étagère.', unite: ['étagère bien posée', 'étagères bien posées'],
      regles: ['Le côté gauche de l’étagère est déjà vissé en M. À toi de choisir le trou N sur l’autre montant (un trou tous les 10 cm) pour que [MN] soit <strong>parallèle au sol</strong>.',
        `Il faut ${rap('AM', 'AB')} = ${rap('AN', 'AC')}. Une bille jouera le juge : si l’étagère penche, elle roule !`],
      tour(api) {
        let c; do c = pick(CAS); while (c === this.dernier); this.dernier = c;
        const [AM, AB, AC] = c, bon = AM * AC / AB, miroir = Math.random() < .5;
        /* Meuble à l'échelle : A en haut, [BC] horizontal */
        const H = .86 * Math.min(AB, AC), W = 480, base = Math.sqrt(AB * AB - H * H) + Math.sqrt(AC * AC - H * H);
        const ech = Math.min(230 / H, (W - 100) / base), haut = H * ech, yA = 270 - haut, sg = miroir ? -1 : 1;
        const xb = -Math.sqrt(AB * AB - H * H) * ech, xc = Math.sqrt(AC * AC - H * H) * ech, x0 = W / 2 - sg * (xb + xc) / 2;
        const P = (d, L, dx) => [x0 + sg * dx * d / L, yA + haut * d / L];
        const A = [x0, yA], B = P(1, 1, xb), Cc = P(1, 1, xc), M = P(AM, AB, xb), trou = d => P(d, AC, xc);
        let AN = null, pose = false;
        const T = (x, y, t, col = O, a = 'middle', s = 19) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" font-family="Baloo 2" font-weight="800" font-size="${s}" fill="${col}">${t}</text>`;
        const L = (p, q, col, w) => `<path d="M${p.map(v => v.toFixed(1)).join(' ')} L${q.map(v => v.toFixed(1)).join(' ')}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
        const g = sg > 0 ? 'end' : 'start', d = sg > 0 ? 'start' : 'end';   // côté des étiquettes de B et de C
        const nb = Math.round(AC / 10) - 1;
        let trous = '';
        for (let i = 1; i <= nb; i++) { const [x, y] = trou(i * 10); trous += `<g class="ct-trou" data-d="${i * 10}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10" fill="transparent"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#fff" stroke="${O}" stroke-width="2"/></g>`; }
        const dessin = h('div', { class: 'ct-etag', html: `<svg viewBox="0 0 ${W} 315" role="img" aria-label="Meuble triangulaire ABC posé au sol. AM = ${AM} cm, AB = ${AB} cm, AC = ${AC} cm. Il faut placer N sur le montant AC.">
          <rect x="0" y="273" width="${W}" height="42" fill="#d9a566"/><path d="M0 272 H${W}" stroke="${O}" stroke-width="3"/>
          ${L(A, B, O, 15)}${L(A, Cc, O, 15)}${L(A, B, '#c98b4a', 10)}${L(A, Cc, '#c98b4a', 10)}
          <g class="ct-planche"></g>${trous}
          <circle cx="${M[0].toFixed(1)}" cy="${M[1].toFixed(1)}" r="7" fill="#d9480f" stroke="${O}" stroke-width="3"/><g class="ct-n"></g>
          ${T(A[0], yA - 14, 'A')}${T(B[0] - sg * 14, 292, 'B', O, g)}${T(Cc[0] + sg * 14, 292, 'C', O, d)}${T(M[0] - sg * 16, M[1] + 2, `M`, '#d9480f', g)}
          ${T(W / 2, 308, 'sol', '#6b4a1e', 'middle', 15)}</svg>` });
        const svg = dessin.querySelector('svg'), sortie = h('output', {}, 'AN = ? cm');
        const placer = v => {
          if (pose) return;
          AN = Math.max(10, Math.min(nb * 10, v)); const [x, y] = trou(AN);
          sortie.textContent = `AN = ${AN} cm`;
          svg.querySelector('.ct-n').innerHTML = `<circle cx="${x}" cy="${y}" r="7" fill="#1c6dd0" stroke="${O}" stroke-width="3"/>` + T(x + sg * 16, y + 2, 'N', '#1c6dd0', d);
        };
        svg.querySelectorAll('.ct-trou').forEach(t => t.addEventListener('click', () => placer(+t.dataset.d)));
        const pm = (s, lbl, dd) => h('button', { class: 'ct-pm', type: 'button', 'aria-label': lbl, onclick: () => placer(AN == null ? 10 : AN + dd) }, s);
        const poser = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (pose || api.fini()) return;
          if (AN == null) { api.info.textContent = 'Choisis d’abord un trou pour N, avec les boutons ou en touchant le montant.'; return; }
          pose = true; poser.disabled = true;
          const N = trou(AN), mx = (M[0] + N[0]) / 2, my = (M[1] + N[1]) / 2 - 15, ok = AN === bon;
          svg.querySelector('.ct-planche').innerHTML = L(M, N, O, 13) + L(M, N, '#f0762b', 8) + `<circle class="ct-bille" cx="${mx}" cy="${my}" r="9" fill="#1c6dd0" stroke="${O}" stroke-width="3"/>`;
          const bille = svg.querySelector('.ct-bille');
          const why = `${rap(AM, AB)} = ${rap(bon, AC)} = ${fr(AM, AB)} : il faut AN = ${bon} cm.`;
          if (ok) { dessin.classList.add('ct-ok'); api.bon(`La bille ne bouge pas. ${why}`); api.plus(2000, () => this.tour(api)); }
          else {
            const bas = M[1] > N[1] ? M : N;
            setTimeout(() => { bille.style.transform = `translate(${(bas[0] - mx) * .88}px, ${(bas[1] - 15 - my) * .88}px)`; }, 60);
            api.faux(`La bille roule ! ${why}`); api.plus(3800, () => this.tour(api));
          }
        } }, 'Poser l’étagère');
        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'eg-cartel' }, h('strong', {}, `AM = ${AM} cm, AB = ${AB} cm, AC = ${AC} cm`), h('small', {}, 'Où placer N pour que [MN] soit parallèle à [BC] ?')),
          dessin,
          h('div', { class: 'ct-reglage' }, h('img', { src: art.img.caisse, alt: '', class: 'ct-outils', width: 64 }), pm('−', 'Rapprocher N de A de 10 cm', -10), sortie, pm('+', 'Éloigner N de A de 10 cm', 10), poser));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.rcetagere = mount;
})(window.MJ);
