/* Mini-jeu « Le partage du miel » (5e · triangles, partie III : hauteurs, médianes et aire).
   Un champ triangulaire ABC sur un quadrillage (1 carreau = 1 cm de côté).
   1) Place le point sur la droite (AB) pour tracer la hauteur ou la médiane issue de C ; 2) calcule l'aire du champ ou d'une part.
   Série de 6 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const { fmt, BLEU, ROUGE, INK } = MJ.Angl;
  const K = 44, M = 34, NX = 13;
  /* [A, B, C (abscisse), hauteur] : abscisses en carreaux ; C n'est jamais au-dessus du milieu */
  const HAUT = [[1, 7, 3, 4], [2, 12, 5, 4], [3, 11, 5, 5], [1, 9, 7, 3], [2, 8, 4, 5], [4, 10, 2, 4], [2, 8, 11, 3], [3, 10, 5, 4], [1, 6, 3, 4]];
  const MED = [[1, 7, 3, 4], [2, 12, 5, 4], [3, 11, 5, 5], [2, 10, 9, 3], [2, 12, 9, 6], [1, 9, 2, 5], [3, 9, 11, 4]];

  function dessin([a, b, c, ht], o) {
    const NY = ht, H = NY * K + 2 * M + 26, W = NX * K + 2 * M, X = x => M + x * K, Y = y => M + 10 + (NY - y) * K;
    const l = (x1, y1, x2, y2, col, w, d = '') => `<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="${col}" stroke-width="${w}" ${d}/>`;
    const t = (x, y, s, col = INK, cl = 'cf-nom', an = 'middle') => `<text x="${x}" y="${y}" text-anchor="${an}" font-size="23" fill="${col}" class="${cl}">${s}</text>`;
    let s = `<svg class="ru-champ" viewBox="0 0 ${W} ${H}" role="img" aria-label="Triangle ABC sur un quadrillage, AB = ${b - a} cm">`;
    for (let i = 0; i <= NX; i++) s += l(i, 0, i, NY, '#dcc58a', 1.2);
    for (let j = 0; j <= NY; j++) s += l(0, j, NX, j, '#dcc58a', 1.2);
    s += `<polygon points="${X(a)},${Y(0)} ${X(b)},${Y(0)} ${X(c)},${Y(ht)}" fill="#ffc93c99"/>`;
    if (o.parts) s += `<polygon points="${X((a + b) / 2)},${Y(0)} ${X(b)},${Y(0)} ${X(c)},${Y(ht)}" fill="#9ccc65"/>`;
    s += l(0, 0, NX, 0, INK, 1.5) + `<polygon points="${X(a)},${Y(0)} ${X(b)},${Y(0)} ${X(c)},${Y(ht)}" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
    if (o.essai != null) s += l(c, ht, o.essai, 0, ROUGE, 3.5, 'stroke-dasharray="7 6"');
    if (o.pied != null) {
      s += l(c, ht, o.pied, 0, BLEU, 5);
      if (o.type === 'hauteur') s += `<path d="M${X(c) + (c > (a + b) / 2 ? -15 : 15)} ${Y(0)} v-15 h${c > (a + b) / 2 ? 15 : -15}" fill="none" stroke="${BLEU}" stroke-width="3"/>`;
      else for (const m of [(a + o.pied) / 2, (o.pied + b) / 2]) s += [-4, 4].map(d => `<line x1="${X(m) + d}" y1="${Y(0) - 9}" x2="${X(m) + d}" y2="${Y(0) + 9}" stroke="${INK}" stroke-width="3"/>`).join('');
      s += t(X(o.pied), Y(0) + 25, o.type === 'hauteur' ? 'H' : 'I', BLEU);
    }
    if (o.haut) { if (o.type !== 'hauteur') s += l(c, ht, c, 0, ROUGE, 2.5, 'stroke-dasharray="6 5"'); s += t(X(c) + (c > (a + b) / 2 ? 9 : -9), Y(ht / 2) + 8, `${ht} cm`, o.type === 'hauteur' ? BLEU : ROUGE, 'cf-mes', c > (a + b) / 2 ? 'start' : 'end'); }
    s += t(X(a) - (c < a ? -2 : 14), Y(0) + 25, 'A') + t(X(b) + (c > b ? -2 : 14), Y(0) + 25, 'B') + t(X(c), Y(ht) - 10, 'C') + `<circle cx="${X(c)}" cy="${Y(ht)}" r="5" fill="${INK}"/>`;
    s += t(X((a + b) / 2), Y(0) + 48, `AB = ${b - a} cm`, INK, 'cf-mes');
    if (o.clic) for (let x = 0; x <= NX; x++) if (x !== a && x !== b) s += `<g class="ru-noeud" data-x="${x}"><rect x="${X(x) - K / 2}" y="${Y(0) - 46}" width="${K}" height="92" fill="none" pointer-events="all"/><circle cx="${X(x)}" cy="${Y(0)}" r="9"/></g>`;
    return s + '</svg>';
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    const nouveau = () => shuffle([...shuffle(HAUT).slice(0, 3).map(c => ['hauteur', c]), ...shuffle(MED).slice(0, 3).map(c => ['mediane', c])]);
    return MJ.Foire.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'ru-stage', titre: 'Le partage du miel', bouton: '🍯 Aux champs !',
      consigne: 'Trace la bonne droite, puis calcule l’aire.', unite: ['champ partagé', 'champs partagés'],
      regles: ['Le champ ABC est dessiné sur un quadrillage : 1 carreau mesure 1 cm de côté.', '1. Touche un point de la droite (AB) pour tracer la <strong>hauteur</strong> ou la <strong>médiane</strong> issue de C.', '2. Calcule l’<strong>aire</strong> demandée. Il faut réussir les deux étapes.'],
      tour(api) {
        if (!sac.length) sac = nouveau();
        const [type, T] = sac.pop(), [a, b, c, ht] = T, B = b - a, A = B * ht / 2, bon = type === 'hauteur' ? c : (a + b) / 2;
        const nom = type === 'hauteur' ? 'hauteur' : 'médiane';
        let etape = 1, ok1 = false;
        const plan = h('div', { class: 'ru-plan ru-plan-champ' }), ordre = h('div', { class: 'ru-ordre' }), bas = h('div', { class: 'ru-bas' });
        ordre.innerHTML = `1. Trace la <strong>${nom} issue de C</strong> : touche un point de la droite (AB).`;
        api.info.textContent = 'Trace la bonne droite, puis calcule l’aire.';
        plan.innerHTML = dessin(T, { clic: true, type });
        plan.addEventListener('click', e => {
          const n = e.target.closest('.ru-noeud');
          if (!n || etape !== 1 || api.fini()) return;
          etape = 2;
          const x = +n.dataset.x; ok1 = x === bon;
          MJ.U.sound(ok1 ? 'pop' : 'bad');
          plan.innerHTML = dessin(T, { type, pied: bon, haut: true, parts: type === 'mediane', essai: ok1 ? null : x });
          const why = type === 'hauteur' ? 'la hauteur est perpendiculaire à (AB)' + (c < a || c > b ? ' ; ici, elle tombe à l’extérieur du triangle' : '') : 'la médiane passe par le milieu de [AB]';
          api.info.innerHTML = ok1 ? `<strong>Bien tracé !</strong> ${why[0].toUpperCase() + why.slice(1)}.` : `<strong>Pas tout à fait</strong> : ${why}.`;
          ordre.innerHTML = type === 'hauteur' ? '2. Quelle est l’<strong>aire du champ ABC</strong> ?' : '2. Quelle est l’<strong>aire de la part verte</strong> IBC ?';
          const R = type === 'hauteur' ? A : A / 2;
          const faux = shuffle([...new Set(type === 'hauteur' ? [B * ht, B + ht, A + 2, A / 2] : [A, B * ht, A / 2 + 2, B + ht])].filter(v => v !== R)).slice(0, 3);
          bas.append(MJ.Foire.choix([R, ...faux].map(v => ({ html: `${fmt(v)} cm²`, bon: v === R })), ok2 => {
            if (api.fini()) return;
            const calc = type === 'hauteur' ? `Aire = ${B} × ${ht} ÷ 2 = ${fmt(A)} cm².` : `Aire de ABC : ${B} × ${ht} ÷ 2 = ${fmt(A)} cm². La médiane la partage en deux : ${fmt(A / 2)} cm².`;
            if (ok1 && ok2) api.bon(calc); else api.faux((ok2 ? `L’aire est juste, mais pas le tracé : ${why}. ` : '') + calc);
            api.plus(ok1 && ok2 ? 2400 : 4800, () => this.tour(api));
          }));
        });
        api.stage.innerHTML = '';
        api.stage.append(ordre, h('div', { class: 'ru-duo' }, h('img', { class: 'ru-perso', src: art.img.ours, alt: '' }), plan), bas);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ru-miel'] = mount;
  MJ.GAMES['ru-miel'].dessin = dessin;
})(window.MJ);
