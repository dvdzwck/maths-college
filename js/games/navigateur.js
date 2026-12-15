/* Mini-jeu « Le carnet de bord » (3e · latitude et longitude, déplacements sur le globe).
   Le voilier part d'un point connu et suit le cap du carnet de bord : « 40° vers le sud, puis 30° vers l'est ».
   Choisis ses nouvelles coordonnées. Gare aux passages de l'équateur et du méridien de Greenwich ! Partie de 60 s. */
(function (MJ) {
  const { h, pick, shuffle, rand, sound, endScreen } = MJ.U;
  const DUREE = 60;

  function mount(root, { art, scoreId, backHref }) {
    let tick = 0;
    function start() {
      clearInterval(tick);
      const { Planis, geo } = MJ.Esp;
      const R = Planis({ w: 540, h: 270 });
      let temps = DUREE, score = 0, justes = 0, total = 0, serie = 0, fini = false, q = null, n = 0;

      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Lis le carnet de bord et trouve où arrive le voilier.');
      const carnet = h('div', { class: 'nv-carnet' });
      const carte = h('div', { class: 'nv-carte' });
      const choix = h('div', { class: 'nv-choix' });
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudS)),
        h('div', { class: 'stage g-stage nv-board' }, h('div', { class: 'nv-haut' }, h('div', {}, carnet, choix), carte)));

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'Le carnet de bord'),
        h('p', {}, 'Le voilier part d’un point dont on connaît la latitude et la longitude, puis navigue vers le nord, le sud, l’est ou l’ouest. Où arrive-t-il ?'),
        h('p', {}, `Attention quand il franchit l’équateur ou le méridien de Greenwich ! Tu as ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '⛵ Larguer les amarres')));
      root.querySelector('.nv-board').append(intro);

      const dessiner = (d, a) => {
        let s = R.carte({ pas: 15, pasEt: 30, taille: 10 });
        const img = (p, src) => `<image href="${src}" x="${R.X(p.lon) - 16}" y="${R.Y(p.lat) - 18}" width="32" height="20"/>`;
        s += R.point(d.lat, d.lon, { r: 6, col: '#1d6fa3' });
        if (a) s += `<path d="M${R.X(d.lon)} ${R.Y(d.lat)} V${R.Y(a.mid.lat)} H${R.X(a.lon)} V${R.Y(a.lat)}" fill="none" stroke="#e8892b" stroke-width="3.5" stroke-dasharray="8 5" class="nv-route"/>` + R.point(a.lat, a.lon, { r: 7 }) + img(a, art.img.voilier);
        else s += img(d, art.img.voilier);
        carte.innerHTML = R.svg(s, 'nv-svg');
      };

      function jouer() {
        tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
        suivant();
      }

      function suivant() {
        if (fini) return;
        n++;
        let d, dlat, dlon, a;
        do {
          d = { lat: rand(-10, 10) * 5, lon: rand(-30, 30) * 5 };
          const croise = Math.random() < .6;
          dlat = n === 1 ? 0 : pick([0, 1, 1]) * pick([-1, 1]) * rand(2, 10) * 5;
          dlon = pick([-1, 1]) * rand(2, 10) * 5;
          if (Math.random() < .3 && n > 1) dlon = 0;
          if (croise) { if (dlat && d.lat * dlat > 0) dlat = -dlat; if (dlon && d.lon * dlon > 0) dlon = -dlon; }
          a = { lat: d.lat + dlat, lon: d.lon + dlon };
        } while ((!dlat && !dlon) || Math.abs(a.lat) > 70 || Math.abs(a.lon) > 175 || d.lat === 0 || d.lon === 0);
        a.mid = { lat: a.lat, lon: d.lon };
        const etapes = [];
        if (dlat) etapes.push(`<strong>${Math.abs(dlat)}°</strong> vers le <strong>${dlat > 0 ? 'nord' : 'sud'}</strong>`);
        if (dlon) etapes.push(`<strong>${Math.abs(dlon)}°</strong> vers l’<strong>${dlon > 0 ? 'est' : 'ouest'}</strong>`);
        carnet.innerHTML = `<img src="${art.img.boussole}" alt="" class="nv-boussole"><div><small>Carnet de bord · étape ${n}</small><p>Départ : <strong>${geo(d.lat, d.lon)}</strong></p><p>Cap : ${etapes.join(', puis ')}.</p></div>`;
        dessiner(d, null);
        const bon = geo(a.lat, a.lon);
        const faux = [
          geo(dlat ? d.lat - dlat : -a.lat, a.lon), geo(a.lat, dlon ? d.lon - dlon : -a.lon),
          geo(Math.sign(d.lat) * Math.abs(Math.abs(d.lat) + Math.sign(d.lat) * dlat) || a.lat + 5, a.lon),
          geo(a.lat, Math.sign(d.lon) * Math.abs(Math.abs(d.lon) + Math.sign(d.lon) * dlon) || a.lon + 5),
          geo(-a.lat || 5, -a.lon || 5), geo(a.lat, a.lon + (a.lon < 170 ? 5 : -5))
        ];
        const opts = [bon];
        for (const f of shuffle(faux)) { if (opts.length >= 4) break; if (!opts.includes(f)) opts.push(f); }
        q = { bon, d, a, why: `${dlat ? `${d.lat} ${dlat > 0 ? '+' : '−'} ${Math.abs(dlat)} = ${a.lat} pour la latitude` : 'la latitude ne change pas'} ; ${dlon ? `${d.lon} ${dlon > 0 ? '+' : '−'} ${Math.abs(dlon)} = ${a.lon} pour la longitude` : 'la longitude ne change pas'} (nord et est comptent en positif) : ${bon}.` };
        choix.innerHTML = '';
        shuffle(opts).forEach(o => choix.append(h('button', { class: 'nv-btn', onclick: e => repondre(o, e.currentTarget) }, o)));
      }

      function repondre(o, btn) {
        if (fini || !q) return;
        total++;
        choix.querySelectorAll('button').forEach(b => { b.disabled = true; if (b.textContent === q.bon) b.classList.add('bonne'); });
        const ok = o === q.bon;
        dessiner(q.d, q.a);
        if (ok) {
          serie++; justes++;
          const gain = 10 + Math.min(serie - 1, 5) * 2;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          info.innerHTML = `<strong>Bien navigué ! +${gain}</strong>${serie >= 3 ? ` Série de ${serie} !` : ''}`;
        } else {
          serie = 0; sound('bad'); btn.classList.add('mauvaise');
          info.innerHTML = `<strong>Le voilier s’est égaré.</strong> ${q.why.replace(/-(\d)/g, '−$1').replace(/^./, c => c.toUpperCase())}`;
        }
        q = null;
        setTimeout(suivant, ok ? 1000 : 2600);
      }

      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick);
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'Escale terminée !',
          message: `<strong>${justes}</strong> arrivée${justes > 1 ? 's' : ''} bien calculée${justes > 1 ? 's' : ''} sur ${total}.`,
          score, best, stars: justes >= 8 ? 3 : justes >= 5 ? 2 : 1, onReplay: start, backHref
        });
      }
    }
    start();
    return () => clearInterval(tick);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.navigateur = mount;
})(window.MJ);
