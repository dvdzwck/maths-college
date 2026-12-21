/* Mini-jeu « Mission sauvetage » (3e · latitude et longitude).
   Un bateau en détresse envoie sa position (latitude ; longitude). Clique sur le planisphère à cet endroit
   pour y envoyer l'hélicoptère. Plus on est précis, plus on gagne de points. Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, rand, sound, endScreen } = MJ.U;
  const W = 720, HT = 360;

  function mount(root, { art, scoreId, backHref }) {
    let tick = 0, attente = 0;
    function start() {
      clearInterval(tick); clearTimeout(attente);
      const { Planis, geo, enMer } = MJ.Esp;
      const R = Planis({ w: W, h: HT });
      let score = 0, sauves = 0, total = 0, serie = 0, fini = false, sos = null;
      const P = MJ.U.serie();

      const { hudT, hudQ } = P, hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Clique sur la carte à l’endroit du message de détresse.');
      const message = h('div', { class: 'sv-message' });
      const carte = h('div', { class: 'sv-carte' });
      carte.innerHTML = R.svg(R.carte({ pas: 15, pasEt: 30, taille: 12 }) + '<g class="sv-marques"></g>', 'sv-svg');
      const svg = carte.querySelector('svg'), marques = svg.querySelector('.sv-marques');
      const helico = h('img', { class: 'sv-helico', src: art.img.helico, alt: 'Hélicoptère de secours' });
      carte.append(helico);
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudQ, hudT, hudS)),
        h('div', { class: 'stage g-stage sv-board' }, message, carte, h('p', { class: 'g-donnees sv-legende', html: MJ.Esp.legendeCarte(15) })));

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'Mission sauvetage'),
        h('p', {}, 'Des bateaux en panne envoient leur position : latitude puis longitude. Clique sur le planisphère à cet endroit pour envoyer l’hélicoptère.'),
        h('p', {}, `L’équateur est en rouge, le méridien de Greenwich en vert, et les lignes sont tracées tous les 15°. ${P.regle}`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '🚁 Décoller')));
      root.querySelector('.sv-board').append(intro);

      const posHelico = (lat, lon, vite) => {
        helico.style.transition = vite ? 'none' : 'left .6s ease-in-out, top .6s ease-in-out';
        helico.style.left = ((lon + 180) / 360 * 100) + '%';
        helico.style.top = ((90 - lat) / 180 * 100) + '%';
      };
      posHelico(49, 2, true);

      function jouer() {
        P.demarrer();
        svg.addEventListener('pointerdown', clic);
        nouveau();
      }
      function nouveau() {
        if (fini) return;
        if (!P.suivante()) return fin();
        let lat, lon, essais = 0;
        do { lat = rand(-11, 12) * 5; lon = rand(-35, 35) * 5; essais++; } while ((!enMer(lat, lon, 3) || lat === 0 || lon === 0) && essais < 200);
        sos = { lat, lon };
        marques.innerHTML = '';
        message.innerHTML = `📻 <strong>SOS !</strong> Bateau en panne en <strong>${geo(lat, lon)}</strong>`;
        message.classList.remove('g-flash'); void message.offsetWidth; message.classList.add('g-flash');
      }
      function clic(e) {
        if (fini || !sos) return;
        const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
        const p = pt.matrixTransform(svg.getScreenCTM().inverse());
        const lon = R.lonDe(p.x), lat = R.latDe(p.y);
        let dlon = Math.abs(lon - sos.lon); dlon = Math.min(dlon, 360 - dlon);
        const d = Math.hypot(lat - sos.lat, dlon);
        total++;
        posHelico(lat, lon);
        const bateau = `<image href="${art.img.voilier}" x="${R.X(sos.lon) - 18}" y="${R.Y(sos.lat) - 20}" width="36" height="22"/>`;
        const croix = `<path d="M${p.x - 7} ${p.y - 7} l14 14 m0 -14 l-14 14" stroke="#1e3a4c" stroke-width="3"/>`;
        if (d <= 6) {
          serie++; sauves++;
          const gain = (d <= 3 ? 15 : 10) + Math.min(serie - 1, 5) * 2;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          info.innerHTML = `<strong>Équipage sauvé ! +${gain}</strong> ${d <= 3 ? 'Pile au bon endroit.' : 'Un peu à côté, mais l’hélicoptère l’a repéré.'}`;
          marques.innerHTML = bateau + `<circle cx="${R.X(sos.lon)}" cy="${R.Y(sos.lat)}" r="16" fill="none" stroke="#2f9a5a" stroke-width="4"/>`;
        } else {
          serie = 0; sound('bad');
          const la = Math.round(lat), lo = Math.round(lon);
          info.innerHTML = `<strong>Raté !</strong> Tu as cliqué vers ${geo(la, lo)}. Le bateau était en ${geo(sos.lat, sos.lon)}.`;
          marques.innerHTML = croix + bateau + `<circle cx="${R.X(sos.lon)}" cy="${R.Y(sos.lat)}" r="16" fill="none" stroke="#e5484d" stroke-width="4"/>`
            + `<path d="M${R.X(0)} ${R.Y(sos.lat)} H${R.X(sos.lon)} V${R.Y(0)}" fill="none" stroke="#7048e8" stroke-width="2.5" stroke-dasharray="6 4"/>`;
        }
        sos = null;
        attente = setTimeout(nouveau, d <= 6 ? 900 : 2200);
      }
      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick); P.stop(); clearTimeout(attente);
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'Fin de la mission !',
          message: `<strong>${sauves}</strong> équipage${sauves > 1 ? 's' : ''} sauvé${sauves > 1 ? 's' : ''} sur ${total}, en ${P.duree()}.`,
          score, best, stars: MJ.U.etoilesSerie(sauves, P.nb), onReplay: start, backHref
        });
      }
    }
    start();
    return () => { clearInterval(tick); clearTimeout(attente); };
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.sauvetage = mount;
})(window.MJ);
