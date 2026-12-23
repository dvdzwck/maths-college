/* Mini-jeu « Le pont de pixels » (5e · relatifs, partie IV : distance entre deux points d'une droite graduée).
   Deux plateformes sont repérées par leurs abscisses. L'élève tape la longueur du pont : le plus grand moins le plus petit.
   Le pont se construit à la longueur tapée ; trop court ou trop long, le joueur tombe. Les graduations disparaissent
   après trois questions, puis viennent les nombres décimaux. Jeu de réflexion : 8 questions, deux essais. */
(function (MJ) {
  const { h, rand, pick, sound } = MJ.U;
  const K = 1000, W = 640, HT = 270, SOL = 150;

  function partie(n) {
    let a, b;
    do {
      const t = n <= 3 ? [1, 2, 1][n - 1] : pick(n === 4 || n === 6 ? [2] : [1, 1, 2, 3]);
      if (t === 1) { a = -rand(2, 9); b = rand(1, 9); } else if (t === 2) { b = -rand(1, 7); a = b - rand(2, 8); } else { a = rand(1, 6); b = a + rand(3, 9); }
      if (n >= 6) { a -= pick([0, .5]); b += pick([.5, 0]); if (Number.isInteger(a) && Number.isInteger(b)) b += .5; }
    } while (b - a < 2 || Math.abs(a) < 1 || Math.abs(b) < 1 || (n <= 3 && b - a > 13));
    return { a: a * K, b: b * K, grad: n <= 3 };
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    const S = MJ.Som;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'jt-stage', titre: 'Le pont de pixels', bouton: '🌉 Construire', unite: ['pont réussi', 'ponts réussis'], titreFin: 'Tout le monde a traversé !',
      consigne: 'Quelle longueur de pont faut-il entre A et B ?',
      regles: ['Le pont va du bord <strong>A</strong> au bord <strong>B</strong>. Leurs abscisses sont écrites dessous.', 'Tape la <strong>distance AB</strong> : la plus grande abscisse moins la plus petite. Trop court ou trop long, et c’est la chute ! Tu as deux essais.'],
      tour(api) {
        n = n % 8 + 1;
        const M = partie(n), d = M.b - M.a, lo = Math.min(M.a, 0) - 2 * K, hi = Math.max(M.b, 0) + 2 * K, u = (W - 40) / (hi - lo), X = m => 20 + (m - lo) * u;
        const xa = X(M.a), xb = X(M.b), img = art.joueurs[(n + 1) % art.joueurs.length];
        let essais = 0, occupe = false, fini = false;
        let s = `<svg viewBox="0 0 ${W} ${HT}" role="img" aria-label="Deux plateformes : le bord A a pour abscisse ${S.ecr(M.a)}, le bord B a pour abscisse ${S.ecr(M.b)}"><rect width="${W}" height="${HT}" fill="#ffe0b0"/><rect x="${W / 2 - 60}" y="24" width="120" height="96" fill="#ffb743" opacity=".7"/><rect y="236" width="${W}" height="34" fill="#c8322b"/><path d="M0 236${'l10 -8l10 8'.repeat(W / 20)}" fill="#c8322b"/>
          <rect x="0" y="${SOL}" width="${xa}" height="58" fill="#3aa391" stroke="#0d2f36" stroke-width="4"/><rect x="${xb}" y="${SOL}" width="${W - xb}" height="58" fill="#3aa391" stroke="#0d2f36" stroke-width="4"/><g class="jt-tablier"></g>
          <path d="M8 218H${W - 8}" stroke="#0d2f36" stroke-width="3"/>`;
        if (M.grad) for (let m = Math.ceil(lo / K) * K; m <= hi; m += K) s += `<path d="M${X(m)} 213v10" stroke="#0d2f36" stroke-width="2"/>`;
        s += [[0, '#0d2f36', ''], [M.a, '#fff', 'A'], [M.b, '#fff', 'B']].map(([m, c, t]) => `<path d="M${X(m)} 208v20" stroke="#0d2f36" stroke-width="4"/>${m || !t ? `<text class="jt-num jt-gros" x="${X(m)}" y="257" text-anchor="middle" style="fill:#fff">${S.ecr(m)}</text>` : ''}${t ? `<text class="jt-num jt-gros" x="${X(m) + (t === 'A' ? -14 : 14)}" y="${SOL + 36}" text-anchor="middle" style="fill:#fff">${t}</text>` : ''}`).join('');
        s += `<g class="jt-heros"><image href="${img}" x="-24" y="-64" width="48" height="64" preserveAspectRatio="xMidYMax meet"/></g></svg>`;
        const vue = h('div', { class: 'jt-pontvue', html: s }), tab = vue.querySelector('.jt-tablier'), heros = vue.querySelector('.jt-heros');
        const place = (x, y = SOL, r = 0) => heros.setAttribute('transform', `translate(${x} ${y}) rotate(${r})`);
        const depart = Math.max(22, xa - 26); place(depart);
        const F = S.champ('longueur du pont', valider, 5), go = h('button', { class: 'btn', type: 'button', onclick: valider }, 'Construire');
        const pose = L => { const nbB = Math.max(1, Math.min(24, Math.round(Math.abs(L) / 500))), l = L * u / nbB; tab.innerHTML = Array.from({ length: nbB }, (_, i) => `<rect x="${xa + i * l}" y="${SOL}" width="${l}" height="14" fill="${i % 2 ? '#ff9a3c' : '#ffd34d'}" stroke="#0d2f36" stroke-width="2"/>`).join(''); };
        function valider() {
          if (occupe || fini || api.fini()) return;
          const x = S.valeur(F.c.value);
          if (x == null) { api.info.textContent = 'Tape la longueur du pont : un nombre.'; return; }
          if (x <= 0) { if (!essais++) { api.essai('Une distance n’est jamais négative ni nulle : calcule le plus grand moins le plus petit.'); return; } }
          occupe = true; F.c.readOnly = true; go.disabled = true;
          const ok = x === d, L = Math.max(0, Math.min(x, hi - M.a)), bout = Math.min(xa + L * u, W - 10); sound('flip');
          const A = MJ.Arcade.animer;
          const suite = () => {
            if (api.fini()) return;
            tab.removeAttribute('transform');
            if (ok) { fini = true; F.c.classList.add('ok'); api.bon(S.pourquoiDist(M.a, M.b)); return api.continuer(); }
            if (!essais++) {
              occupe = false; F.c.readOnly = false; go.disabled = false; tab.innerHTML = ''; place(depart); F.c.focus({ preventScroll: true });
              return api.essai(`Un pont de ${S.ecr(x)} est trop ${x < d ? 'court' : 'long'}. ${M.a < 0 && M.b > 0 ? 'Compte de A jusqu’à 0, puis de 0 jusqu’à B.' : 'A et B sont du même côté de zéro.'}`);
            }
            fini = true; F.c.classList.add('corrige'); F.c.value = S.ecr(d); pose(d); place(depart); api.faux(S.pourquoiDist(M.a, M.b)); api.continuer();
          };
          const marche = fin => A(900, t => place(depart + (fin - depart) * t, SOL - Math.abs(Math.sin(t * 15)) * 7), () => {
            if (ok) return suite();
            sound('bad'); A(700, t => place(fin + 6 * t, SOL + 110 * t * t, 160 * t), suite);
          });
          if (L <= 0) return suite();
          A(700, t => pose(L * Math.max(.05, t)), () => marche(ok ? Math.min(xb + 28, W - 24) : x > d ? (tab.setAttribute('transform', `rotate(8 ${xa} ${SOL})`), xa + 20) : bout));
        }
        api.stage.innerHTML = '';
        api.stage.append(vue, h('div', { class: 'jt-ligne jt-pupitre' }, h('span', { class: 'jt-etq' }, 'AB ='), F.el, go));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['jt-pont'] = mount;
  mount.partie = partie;
})(window.MJ);
