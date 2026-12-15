/* Mini-jeu « L'amarrage » (3e · déterminer une fonction affine à partir de deux points).
   Deux balises A et B de la station sont données par leurs coordonnées. Règle le coefficient directeur a
   et l'ordonnée à l'origine b de la navette pour que sa trajectoire passe par les deux balises, puis amarre-toi.
   6 missions ; 15 points par mission, −5 par essai raté ou si on demande l'aide. */
(function (MJ) {
  const { h, pick, rand, sound, endScreen } = MJ.U;
  const { nb, par, expr, proche } = MJ.Aff;
  const MISSIONS = 6;

  function balises() {
    for (;;) {
      const a = pick([1, 2, 3, -1, -2, -3, 0.5, -0.5, 1.5, -1.5]), b = rand(-3, 3);
      const x1 = rand(-4, 1), x2 = x1 + rand(2, 4);
      const y1 = a * x1 + b, y2 = a * x2 + b;
      if (Math.abs(y1) <= 6 && Math.abs(y2) <= 6 && Number.isInteger(y1) && Number.isInteger(y2) && x1 !== 0 && x2 !== 0) return { a, b, x1, x2, y1, y2 };
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    let timer = 0;
    function start() {
      clearTimeout(timer);
      let m = 0, score = 0, parfaits = 0, M, a = 1, b = 0, essais = 0, aide = false, bloque = false;
      const hudN = h('span', { class: 'pill' }), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Règle a et b pour passer par les deux balises.');
      const ordre = h('div', { class: 'r-consigne e-consigne' });
      const zone = h('div', { class: 'traj-zone' });
      const lecture = h('div', { class: 'am-lecture' });
      const reglage = (nom, pas, min, max) => {
        const val = h('strong', { class: 'am-val' });
        const moins = h('button', { class: 'btn ghost small am-pas', 'aria-label': `Diminuer ${nom}`, onclick: () => changer(nom, -pas, min, max) }, '−');
        const plus = h('button', { class: 'btn ghost small am-pas', 'aria-label': `Augmenter ${nom}`, onclick: () => changer(nom, pas, min, max) }, '+');
        return { el: h('div', { class: 'am-reglage' }, h('span', {}, nom === 'a' ? 'Coefficient directeur a' : 'Ordonnée à l’origine b'), h('div', { class: 'am-ligne' }, moins, val, plus)), val };
      };
      const RA = reglage('a', 0.5, -4, 4), RB = reglage('b', 1, -6, 6);
      const btnAide = h('button', { class: 'btn ghost small', onclick: () => montrerAide() }, '💡 Aide (−5)');
      const btnGo = h('button', { class: 'btn', onclick: () => amarrer() }, '🛰️ Amarrer');
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudN, hudS)),
        h('div', { class: 'stage e-stage am-board' }, ordre,
          h('div', { class: 'am-haut' }, zone, h('div', { class: 'am-panneau' }, lecture, RA.el, RB.el, h('div', { class: 'row' }, btnAide, btnGo)))));

      const R = MJ.Repere({ xmin: -6, xmax: 6, ymin: -7, ymax: 7, ux: 28, classe: 'traj-svg', fondCol: '#191446', grilleCol: '#3a3374', axeCol: '#e7e4ff' });

      function changer(nom, d, min, max) {
        if (bloque) return;
        if (nom === 'a') a = Math.max(min, Math.min(max, Math.round((a + d) * 2) / 2)); else b = Math.max(min, Math.min(max, b + d));
        sound('flip'); dessiner();
      }

      function mission() {
        if (m >= MISSIONS) return fin();
        m++; hudN.textContent = `Mission ${m} / ${MISSIONS}`;
        M = balises(); a = 1; b = 0; essais = 0; aide = false; bloque = false;
        ordre.innerHTML = `Balise A(${nb(M.x1)} ; ${nb(M.y1)}) · Balise B(${nb(M.x2)} ; ${nb(M.y2)})`;
        info.textContent = 'Calcule a puis b, règle la navette et amarre-toi.';
        btnAide.disabled = false; btnGo.disabled = false;
        dessiner();
      }

      function dessiner(extra = '') {
        RA.val.textContent = nb(a); RB.val.textContent = nb(b);
        lecture.innerHTML = `Trajectoire de la navette :<br><strong>f(x) = ${expr(a, b)}</strong>`;
        const balise = (x, y, n) => `<rect x="${R.X(x) - 9}" y="${R.Y(y) - 9}" width="18" height="18" rx="4" fill="#45d06b" stroke="#fff" stroke-width="2.5" class="am-balise"/>` +
          `<text x="${R.X(x) + 13}" y="${R.Y(y) - 10}" font-family="Baloo 2" font-weight="800" font-size="15" fill="#45d06b" paint-order="stroke" stroke="#191446" stroke-width="4">${n}</text>`;
        zone.innerHTML = R.svg(R.droite(a, b, { col: '#ffd84a', w: 3, dash: true }) + balise(M.x1, M.y1, 'A') + balise(M.x2, M.y2, 'B') +
          `<image href="${art.img.fusee}" x="${R.X(-5.4) - 18}" y="${R.Y(a * -5.4 + b) - 18}" width="36" height="36" opacity="${Math.abs(a * -5.4 + b) <= 7 ? 1 : 0}"/>` + extra);
      }

      function montrerAide() {
        if (aide || bloque) return;
        aide = true; btnAide.disabled = true;
        info.innerHTML = `💡 a = <span class="frac"><span>${nb(M.y2)} − ${par(M.y1)}</span><span>${nb(M.x2)} − ${par(M.x1)}</span></span>, puis on remplace : ${nb(M.y1)} = a × ${par(M.x1)} + b pour trouver b.`;
      }

      function amarrer() {
        if (bloque) return;
        const okA = proche(a, M.a), okB = proche(b, M.b);
        if (okA && okB) {
          bloque = true; btnGo.disabled = true; btnAide.disabled = true;
          const gain = Math.max(0, 15 - 5 * essais - (aide ? 5 : 0));
          score += gain; if (!essais && !aide) parfaits++;
          hudS.textContent = `Score : ${score}`; sound('win');
          info.innerHTML = `<strong>Amarrage réussi ! +${gain}</strong> a = (${nb(M.y2)} − ${par(M.y1)}) ÷ (${nb(M.x2)} − ${par(M.x1)}) = ${nb(M.a)} et b = ${nb(M.b)} : f(x) = ${expr(M.a, M.b)}.`;
          dessiner(R.droite(M.a, M.b, { col: '#45d06b', w: 4 }));
          timer = setTimeout(mission, 2600);
          return;
        }
        essais++; sound('bad');
        const ratees = [[M.x1, M.y1, 'A'], [M.x2, M.y2, 'B']].filter(([x, y]) => !proche(a * x + b, y)).map(p => p[2]);
        let msg = `La navette rate la balise ${ratees.join(' et la balise ')}. `;
        msg += !okA ? 'Vérifie la pente a : une seule balise peut être atteinte si a est faux.' : 'La pente a est bonne : il reste à régler b.';
        if (essais >= 3) {
          bloque = true; btnGo.disabled = true; btnAide.disabled = true;
          info.innerHTML = `<strong>La station envoie un remorqueur.</strong> a = (${nb(M.y2)} − ${par(M.y1)}) ÷ (${nb(M.x2)} − ${par(M.x1)}) = ${nb(M.a)} ; ${nb(M.y1)} = ${nb(M.a)} × ${par(M.x1)} + b donc b = ${nb(M.b)}.`;
          dessiner(R.droite(M.a, M.b, { col: '#45d06b', w: 4 }));
          timer = setTimeout(mission, 5000);
        } else info.innerHTML = msg;
      }

      function fin() {
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'Toutes les navettes sont amarrées !',
          message: `<strong>${parfaits}</strong> amarrage${parfaits > 1 ? 's' : ''} parfait${parfaits > 1 ? 's' : ''} sur ${MISSIONS} (du premier coup, sans aide).`,
          score, best, stars: parfaits >= 5 ? 3 : parfaits >= 3 ? 2 : 1, onReplay: start, backHref
        });
      }
      mission();
    }
    start();
    return () => clearTimeout(timer);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.amarrage = mount;
})(window.MJ);
