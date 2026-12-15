/* Mini-jeu « L'aiguilleur » (6e · positions relatives de deux droites).
   Un train arrive vers un aiguillage d'où partent trois voies. La consigne demande la voie parallèle
   ou perpendiculaire à la voie rouge : il faut cliquer sur la bonne voie avant que le train arrive.
   Le train accélère à chaque manche. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound, endScreen } = MJ.U;
  const { S, voie, LOCO, accueil, O } = MJ.Rails;
  const W = 640, H = 380, HUB = [190, 220], MANCHES = 12, VIES = 3;
  const rad = a => a * Math.PI / 180;
  const ecart = (a, b) => { const d = Math.abs(((a - b) % 180 + 180) % 180); return Math.min(d, 180 - d); };

  function mount(root, { scoreId, backHref }) {
    let raf = 0, alive = true;

    function setup() {
      cancelAnimationFrame(raf);
      const hudM = h('span', { class: 'pill' }), hudV = h('span', { class: 'pill' }), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Clique sur la bonne voie avant que le train arrive à l’aiguillage.');
      const consigne = h('div', { class: 'r-consigne' });
      const svg = S('svg', { viewBox: `0 0 ${W} ${H}`, class: 'r-svg', role: 'img', 'aria-label': 'Un aiguillage et trois voies' });
      const stage = h('div', { class: 'stage r-stage' }, consigne, svg);
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudM, hudV, hudS)), stage);
      accueil(stage, 'L’aiguilleur', [
        'Un train fonce vers l’aiguillage. Trois voies en partent.',
        'Lis la consigne : clique sur la voie <strong>parallèle</strong> ou <strong>perpendiculaire</strong> à la <span style="color:#d6336c;font-weight:800">voie rouge</span> avant que le train arrive.',
        `${MANCHES} trains, ${VIES} vies. Plus tu réponds vite, plus tu gagnes de points.`
      ], '🚂 En voiture !', play);

      function play() {
        let manche = 0, vies = VIES, score = 0, justes = 0, fini = false;
        hudV.textContent = '❤️'.repeat(vies);

        function nouvelle() {
          manche++;
          hudM.textContent = `Train ${manche} / ${MANCHES}`;
          const a = rand(-35, 35);                  // direction de la voie rouge (degrés, 0 = horizontale)
          const cherche = pick(['para', 'perp']);
          const perp = a > 0 ? a - 90 : a + 90;     // la perpendiculaire qui part vers la droite
          let leurre; do { leurre = rand(-75, 75); } while (ecart(leurre, a) < 25 || ecart(leurre, perp) < 25);
          const voies = shuffle([
            { ang: a, type: 'para' },
            { ang: perp, type: 'perp' },
            { ang: leurre, type: 'sec' }
          ]);
          const bonne = voies.find(v => v.type === cherche);
          consigne.innerHTML = `Prends la voie <strong>${cherche === 'para' ? 'parallèle' : 'perpendiculaire'}</strong> à la <span class="rouge">voie rouge</span> !`;

          svg.innerHTML = `<rect width="${W}" height="${H}" fill="#8fd16a"/>`;
          // voie rouge de référence, en haut à gauche (aucune voie ne part par là)
          const ref = [90, 88], L = 66, u = [Math.cos(rad(a)), -Math.sin(rad(a))];
          svg.insertAdjacentHTML('beforeend', `<rect x="8" y="10" width="166" height="160" rx="14" fill="#fff" opacity=".6"/>`
            + voie(ref[0] - u[0] * L, ref[1] - u[1] * L, ref[0] + u[0] * L, ref[1] + u[1] * L, { couleur: '#d6336c', traverse: '#d6336c' })
            + `<text x="20" y="160" font-family="Nunito" font-weight="800" font-size="15" fill="#d6336c">voie rouge</text>`);
          // voie d'arrivée et aiguillage
          svg.insertAdjacentHTML('beforeend', voie(0, HUB[1], HUB[0], HUB[1]));
          voies.forEach((v, i) => {
            const d = [Math.cos(rad(v.ang)), -Math.sin(rad(v.ang))];
            let t = 600; if (d[1] < -1e-6) t = Math.min(t, (HUB[1] - 18) / -d[1]); if (d[1] > 1e-6) t = Math.min(t, (H - 18 - HUB[1]) / d[1]); t = Math.min(t, (W - 20 - HUB[0]) / Math.max(d[0], 1e-6));
            v.fin = [HUB[0] + d[0] * t, HUB[1] + d[1] * t]; v.d = d; v.t = t;
            const g = S('g', { class: 'r-choix', tabindex: 0, role: 'button', 'aria-label': `Voie ${i + 1}` });
            g.innerHTML = voie(HUB[0], HUB[1], v.fin[0], v.fin[1]) + `<line x1="${HUB[0]}" y1="${HUB[1]}" x2="${v.fin[0]}" y2="${v.fin[1]}" stroke="transparent" stroke-width="44" class="r-hit"/>`
              + `<circle cx="${HUB[0] + d[0] * (t - 20)}" cy="${HUB[1] + d[1] * (t - 20)}" r="14" fill="#fff" stroke="${O}" stroke-width="3"/><text x="${HUB[0] + d[0] * (t - 20)}" y="${HUB[1] + d[1] * (t - 20) + 5}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="15" fill="${O}">${i + 1}</text>`;
            g.addEventListener('pointerdown', e => { e.preventDefault(); choisir(v, g); });
            g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choisir(v, g); } });
            svg.append(g); v.g = g;
          });
          svg.insertAdjacentHTML('beforeend', `<circle cx="${HUB[0]}" cy="${HUB[1]}" r="9" fill="#ffd43b" stroke="${O}" stroke-width="3"/>`);
          const train = S('g', {}, LOCO); svg.append(train);

          const duree = Math.max(3.2, 8 - manche * 0.42);   // secondes pour arriver à l'aiguillage
          let t0 = performance.now(), choix = null;
          info.textContent = 'Clique sur la bonne voie avant que le train arrive à l’aiguillage.';

          function choisir(v, g) {
            if (choix || fini) return;
            choix = v;
            g.classList.add(v === bonne ? 'ok' : 'ko');
            const reste = Math.max(0, duree - (performance.now() - t0) / 1000);
            if (v === bonne) {
              sound('good'); justes++;
              const gain = 10 + Math.round(reste * 2);
              score += gain; hudS.textContent = `Score : ${score}`;
              info.textContent = `Bien aiguillé ! +${gain}. ` + (cherche === 'para' ? 'Cette voie a la même direction que la voie rouge : elles ne se couperont jamais.' : 'Cette voie forme un angle droit avec la voie rouge.');
            } else {
              sound('bad');
              bonne.g.classList.add('ok');
              info.textContent = v.type === 'sec' ? 'Raté : cette voie coupe la voie rouge sans angle droit. La bonne voie clignote en vert.' : `Raté : cette voie est ${v.type === 'para' ? 'parallèle' : 'perpendiculaire'} à la voie rouge. La bonne voie clignote en vert.`;
              perdre();
            }
          }
          function perdre() { vies--; hudV.textContent = vies > 0 ? '❤️'.repeat(vies) : '💥'; }

          (function anim(now) {
            if (!alive || fini) return;
            const k = (now - t0) / 1000 / duree;
            if (k < 1) {
              train.setAttribute('transform', `translate(${-30 + (HUB[0] + 30) * k} ${HUB[1]})`);
            } else {
              if (!choix) {
                choix = { type: 'aucun' }; sound('bad');
                bonne.g.classList.add('ok');
                info.textContent = 'Trop tard ! Le train est arrivé à l’aiguillage. La bonne voie clignote en vert.';
                perdre();
              }
              const v = choix === bonne ? bonne : null;
              const k2 = k - 1;
              if (v) {
                const ang = Math.atan2(v.d[1], v.d[0]) * 180 / Math.PI, dist = k2 * duree * 140;
                train.setAttribute('transform', `translate(${HUB[0] + v.d[0] * dist} ${HUB[1] + v.d[1] * dist}) rotate(${ang})`);
              } else {
                train.setAttribute('transform', `translate(${HUB[0]} ${HUB[1]}) rotate(${Math.sin(k2 * 40) * 8})`);
              }
              if (k2 * duree > 1.4) {
                if (vies <= 0 || manche >= MANCHES) return fin();
                return nouvelle();
              }
            }
            raf = requestAnimationFrame(anim);
          })(t0);
        }

        function fin() {
          fini = true; cancelAnimationFrame(raf);
          const best = MJ.Store.record(scoreId, score);
          endScreen({
            title: vies <= 0 ? 'Déraillement !' : 'Tous les trains sont passés !',
            message: `Tu as bien aiguillé <strong>${justes} train${justes > 1 ? 's' : ''}</strong> sur ${manche}.`,
            score, best, stars: justes >= 11 ? 3 : justes >= 8 ? 2 : 1, onReplay: setup, backHref
          });
        }
        nouvelle();
      }
    }

    setup();
    return () => { alive = false; cancelAnimationFrame(raf); };
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.aiguilleur = mount;
})(window.MJ);
