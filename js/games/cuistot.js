/* Mini-jeu « Le cuistot du bord » (fraction-partage, fractions égales).
   Une commande arrive : « 2/3 de pizza ! ». On choisit en combien de parts couper, on colorie, on sert.
   Toutes les découpes justes sont acceptées : 4/6 vaut bien 2/3. */
(function (MJ) {
  const { h, frac: F, dec, rand, pick, gcd, sound, endScreen } = MJ.U;
  const COMMANDES = 8, DELAI = 35;

  function commande(k) {
    const d = pick(k < 3 ? [2, 3, 4, 6, 8] : [3, 4, 5, 6, 8, 10, 12]);
    const n = rand(1, d - 1);
    const g = gcd(n, d), a = n / g, b = d / g;
    const forme = k < 4 ? 'frac' : pick(['frac', 'frac', 'egale', b === 2 || b === 4 || b === 5 || b === 10 ? 'pct' : 'frac']);
    const html = forme === 'egale' ? F(a * 2, b * 2) : forme === 'pct' ? dec(100 * a / b) + ' %' : F(a, b);
    return { a, b, html };
  }

  function pizza(parts, coloriees) {
    const r = 90, c = 100;
    let s = `<svg viewBox="0 0 200 200" class="cuis-pizza"><circle cx="${c}" cy="${c}" r="${r + 8}" fill="#e2a75a" stroke="#3b2a1a" stroke-width="5"/>`;
    for (let i = 0; i < parts; i++) {
      const a1 = (-90 + i * 360 / parts) * Math.PI / 180, a2 = (-90 + (i + 1) * 360 / parts) * Math.PI / 180;
      const d = parts === 1 ? `M${c - r},${c} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0`
        : `M${c},${c} L${c + r * Math.cos(a1)},${c + r * Math.sin(a1)} A${r},${r} 0 ${360 / parts > 180 ? 1 : 0} 1 ${c + r * Math.cos(a2)},${c + r * Math.sin(a2)} Z`;
      s += `<path data-i="${i}" class="part${coloriees.has(i) ? ' on' : ''}" d="${d}"/>`;
    }
    return s + '</svg>';
  }

  function mount(root, { scoreId, backHref }) {
    let timer = null;
    function start() {
      clearInterval(timer);
      let k = 0, score = 0, justes = 0;
      const hudK = h('span', { class: 'pill' }), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' });
      const ticket = h('div', { class: 'cuis-ticket' });
      const barre = h('div', { class: 'patience' }, h('span'));
      const decoupe = h('div', { class: 'cuis-decoupe' });
      const plat = h('div', { class: 'cuis-plat' });
      const btn = h('button', { class: 'btn' }, 'Servir !');
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudK, hudS)),
        h('div', { class: 'stage cuis-board' },
          h('div', { class: 'cuis-gauche' }, ticket, barre, h('p', { class: 'dom-label' }, 'En combien de parts couper ?'), decoupe),
          h('div', { class: 'cuis-droite' }, plat, h('p', { class: 'q-aide' }, 'Touche les parts pour les garnir.'), btn)));

      function servirSuivante() {
        const C = commande(k);
        let parts = 0, on = new Set(), t = DELAI, fini = false;
        hudK.textContent = `Commande ${k + 1} / ${COMMANDES}`;
        ticket.innerHTML = `<small>Commande de la table ${rand(1, 9)}</small><strong>${C.html}</strong><span>de pizza, s’il vous plaît !</span>`;
        info.textContent = 'Coupe la pizza, garnis les bonnes parts, puis sers.';
        decoupe.innerHTML = '';
        [2, 3, 4, 5, 6, 8, 10, 12].forEach(p => {
          const b = h('button', { class: 'btn ghost small' }, String(p));
          b.onclick = () => { if (fini) return; parts = p; on = new Set(); decoupe.querySelectorAll('button').forEach(x => x.classList.toggle('actif', x === b)); dessiner(); sound('flip'); };
          decoupe.append(b);
        });
        function dessiner() {
          plat.innerHTML = parts ? pizza(parts, on) : '<div class="cuis-vide">Choisis d’abord une découpe</div>';
          plat.querySelectorAll('.part').forEach(p => p.addEventListener('click', () => {
            if (fini) return;
            const i = +p.dataset.i; on.has(i) ? on.delete(i) : on.add(i);
            p.classList.toggle('on'); sound('pop');
          }));
        }
        dessiner();
        btn.textContent = 'Servir !';
        btn.onclick = () => servir(false);
        clearInterval(timer);
        timer = setInterval(() => {
          t--; barre.firstChild.style.width = (100 * t / DELAI) + '%';
          barre.classList.toggle('urgent', t <= 8);
          if (t <= 0) servir(true);
        }, 1000);

        function servir(tard) {
          if (fini) return;
          if (!tard && !parts) { info.textContent = 'Il faut d’abord couper la pizza !'; return; }
          fini = true; clearInterval(timer);
          const ok = !tard && parts && on.size * C.b === C.a * parts;
          if (ok) {
            justes++; const gain = 10 + Math.ceil(t / 5); score += gain; sound('good');
            info.innerHTML = `Miam ! ${F(on.size, parts)}${on.size !== C.a || parts !== C.b ? ` = ${F(C.a, C.b)}` : ''}, c’est exactement la commande. +${gain}`;
          } else {
            sound('bad');
            info.innerHTML = tard ? `Trop lent, le client est parti ! Il fallait ${F(C.a, C.b)} : couper en ${C.b} et garnir ${C.a} parts.`
              : `Ce n’est pas la commande : tu as servi ${parts ? F(on.size, parts) : 'rien'}. Pour ${C.html}, on peut couper en ${C.b} et garnir ${C.a} parts.`;
          }
          hudS.textContent = `Score : ${score}`;
          btn.textContent = k + 1 < COMMANDES ? 'Commande suivante' : 'Voir mon score';
          btn.onclick = () => { k++; k < COMMANDES ? servirSuivante() : fin(); };
        }
      }
      function fin() {
        const best = MJ.Store.record(scoreId, score);
        endScreen({ title: 'Service terminé !', message: `<strong>${justes} commande${justes > 1 ? 's' : ''} réussie${justes > 1 ? 's' : ''}</strong> sur ${COMMANDES}.`,
          score, best, stars: justes >= 7 ? 3 : justes >= 5 ? 2 : 1, onReplay: start, backHref });
      }
      servirSuivante();
    }
    start();
    return () => clearInterval(timer);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.cuistot = mount;
})(window.MJ);
