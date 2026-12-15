/* Mini-jeu « Le globe de la vigie » (3e · lire latitude et longitude sur un globe).
   Le globe tourne et s'arrête : un point orange apparaît avec son parallèle (bleu) et son méridien (violet).
   Les lignes sont tracées tous les 15° ; quelques valeurs sont écrites. Choisis les coordonnées du point. Partie de 60 s. */
(function (MJ) {
  const { h, pick, shuffle, rand, sound, endScreen } = MJ.U;
  const DUREE = 60, RAY = 150, CX = 175, CY = 170;

  function mount(root, { art, scoreId, backHref }) {
    let tick = 0, raf = 0;
    function start() {
      clearInterval(tick); cancelAnimationFrame(raf);
      const { Globe, geo, latTxt, lonTxt } = MJ.Esp;
      let temps = DUREE, score = 0, justes = 0, total = 0, serie = 0, fini = false, q = null, lon0 = 0, lat0 = 20, cible = null;

      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Lis la latitude puis la longitude du point orange.');
      const fig = h('div', { class: 'vg-fig' });
      const choix = h('div', { class: 'vg-choix' });
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudS)),
        h('div', { class: 'stage g-stage vg-board' }, h('div', { class: 'vg-haut' }, fig,
          h('div', { class: 'vg-panneau' }, h('img', { class: 'vg-deco', src: art.img.terre, alt: '' }), h('p', { class: 'vg-consigne' }, 'Où est le point orange ?'),
            h('p', { class: 'vg-legende', html: '<span class="vg-l1"></span> parallèle du point <span class="vg-l2"></span> méridien du point<br><span class="vg-l3"></span> équateur <span class="vg-l4"></span> Greenwich' }), choix))));

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'Le globe de la vigie'),
        h('p', {}, 'Le globe tourne puis s’arrête sur un point. Les parallèles et les méridiens sont tracés tous les 15°. Repère le point par sa latitude (Nord ou Sud de l’équateur), puis sa longitude (Est ou Ouest de Greenwich).'),
        h('p', {}, `Tu as ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '🔭 À la longue-vue !')));
      root.querySelector('.vg-board').append(intro);

      function dessiner(avecPoint) {
        const G = Globe({ r: RAY, cx: CX, cy: CY, lon0, lat0, W: 2 * CX, H: 2 * CY });
        let s = G.mer() + G.terres() + G.grille(15, { op: .5 });
        if (avecPoint && cible) {
          s += `<path d="${G.parallele(cible.lat)}" fill="none" stroke="#1d6fa3" stroke-width="4"/><path d="${G.meridien(cible.lon)}" fill="none" stroke="#7048e8" stroke-width="4"/>`;
          /* valeurs écrites : les méridiens multiples de 30° le long de l'équateur, les parallèles multiples de 30° le long du méridien central */
          const et = (t, p, col) => (p.vu > .15 ? `<text x="${p.x}" y="${p.y}" font-family="Baloo 2" font-weight="800" font-size="13" fill="${col}" stroke="#fff" stroke-width="3.5" paint-order="stroke" text-anchor="middle">${t}</text>` : '');
          for (let lo = -180; lo < 180; lo += 30) { const p = G.P(0, lo); s += et(lonTxt(lo), { ...p, y: p.y + 15 }, '#1e3a4c'); }
          const lonC = Math.round(lon0 / 15) * 15 + 7.5;
          for (let la = -60; la <= 60; la += 30) if (la) { const p = G.P(la, lonC); s += et(latTxt(la), p, '#1e3a4c'); }
          s += G.point(cible.lat, cible.lon, { r: 8 });
        }
        fig.innerHTML = G.svg(s + G.bord(), 'vg-svg');
      }

      function jouer() {
        tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
        suivant();
      }

      function suivant() {
        if (fini) return;
        let lat, lon;
        do { lat = rand(-4, 5) * 15; lon = rand(-11, 11) * 15; } while (lat === 0 && lon === 0);
        cible = { lat, lon };
        const de = { lon: lon0, lat: lat0 }, vers = { lon: lon + pick([-30, -15, 15, 30]) + rand(-5, 5), lat: Math.max(-20, Math.min(35, lat * .5)) };
        if (vers.lon - de.lon < 90) de.lon = vers.lon - 200;    // le globe fait au moins un demi-tour
        const t0 = performance.now(), duree = 900;
        choix.innerHTML = '';
        const anim = t => {
          const k = Math.min(1, (t - t0) / duree), e = 1 - Math.pow(1 - k, 3);
          lon0 = de.lon + (vers.lon - de.lon) * e; lat0 = de.lat + (vers.lat - de.lat) * e;
          dessiner(k >= 1);
          if (k < 1) raf = requestAnimationFrame(anim); else montrerChoix();
        };
        raf = requestAnimationFrame(anim);
      }

      function montrerChoix() {
        const { lat, lon } = cible;
        const bon = geo(lat, lon);
        const faux = [geo(-lat, lon), geo(lat, -lon), geo(-lat, -lon), geo(lat + (lat < 75 ? 15 : -15), lon), geo(lat, Math.abs(lon + 15) <= 180 ? lon + 15 : lon - 15), geo(lat, lon - 15)];
        const opts = [bon];
        for (const f of shuffle(faux)) { if (opts.length >= 4) break; if (!opts.includes(f)) opts.push(f); }
        q = { bon, why: `Le point est sur le parallèle ${latTxt(lat)} et sur le méridien ${lonTxt(lon)} : ${bon}.` };
        shuffle(opts).forEach(o => choix.append(h('button', { class: 'vg-btn', onclick: e => repondre(o, e.currentTarget) }, o)));
      }

      function repondre(o, btn) {
        if (fini || !q) return;
        total++;
        choix.querySelectorAll('button').forEach(b => { b.disabled = true; if (b.textContent === q.bon) b.classList.add('bonne'); });
        const ok = o === q.bon;
        if (ok) {
          serie++; justes++;
          const gain = 10 + Math.min(serie - 1, 5) * 2;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          info.innerHTML = `<strong>Terre en vue ! +${gain}</strong>${serie >= 3 ? ` Série de ${serie} !` : ''}`;
        } else {
          serie = 0; sound('bad'); btn.classList.add('mauvaise');
          info.innerHTML = `<strong>Mauvais cap.</strong> ${q.why}`;
        }
        q = null;
        setTimeout(suivant, ok ? 500 : 1800);
      }

      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick); cancelAnimationFrame(raf);
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'Fin du quart de veille !',
          message: `<strong>${justes}</strong> point${justes > 1 ? 's' : ''} bien repéré${justes > 1 ? 's' : ''} sur ${total}.`,
          score, best, stars: justes >= 9 ? 3 : justes >= 5 ? 2 : 1, onReplay: start, backHref
        });
      }
      dessiner(false);
    }
    start();
    return () => { clearInterval(tick); cancelAnimationFrame(raf); };
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.vigie = mount;
})(window.MJ);
