/* Mini-jeu « Le nid qui grandit » (3e · puissances, partie I).
   La colonie est multipliée par b chaque jour, ou bien il reste seulement 1/b de la feuille chaque jour :
   règle l'exposant (positif, nul ou négatif) pour obtenir le nombre demandé, puis regarde les jours défiler.
   Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound, frac } = MJ.U;
  const { H, deci, ent } = MJ.Puis;
  const MIN = -5, MAX = 9;

  /* { b, n, sens: 'nid' | 'feuille' } : on cherche b^n */
  const GENS = [
    () => ({ b: 2, n: rand(3, 5) }), () => ({ b: 2, n: rand(6, 8) }), () => ({ b: 3, n: rand(2, 5) }),
    () => { const [b, m] = pick([[4, 4], [5, 3], [10, 3]]); return { b, n: rand(2, m) }; },
    () => ({ b: pick([3, 5, 7, 10]), n: 0 }),
    () => ({ b: 2, n: -rand(2, 4), feuille: true }), () => ({ b: pick([3, 5]), n: -rand(1, 2), feuille: true }), () => ({ b: 10, n: -rand(1, 2), feuille: true })
  ];

  /* n fourmis rangées dans la chambre du nid (dessin simplifié au-delà de 300) */
  function nid(n) {
    const W = 420, H_ = 190, k = Math.min(n, 1000), cols = Math.max(1, Math.ceil(Math.sqrt(k * W / H_))), rows = Math.ceil(k / cols), px = W / cols, py = H_ / rows, t = Math.min(px, py, 60);
    let s = '';
    for (let i = 0; i < k; i++) {
      const r = Math.floor(i / cols), dans = r === rows - 1 ? k - r * cols : cols, x = 30 + (i % cols + .5 + (cols - dans) / 2) * px, y = 25 + (r + .5) * py;
      s += k > 300 ? `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(t * .38).toFixed(1)}" ry="${(t * .24).toFixed(1)}"/>` : `<use href="#fm-mini" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(t / 44).toFixed(3)})"/>`;
    }
    return `<svg viewBox="0 0 480 240" class="fm-chambre" aria-hidden="true"><defs>${MJ.ART.insectes.symbole}</defs><rect x="4" y="4" width="472" height="232" rx="90" fill="#e8c08a" stroke="#3a2412" stroke-width="6"/><g fill="#8f2413">${s}</g></svg>`;
  }
  /* Le carré de feuille : à chaque jour il ne reste que 1/b du morceau précédent */
  function feuille(b, jours) {
    let x = 20, y = 20, w = 200, hh = 200, s = '';
    for (let j = 1; j <= jours; j++) {
      const vert = j % 2 === 1;
      for (let i = 1; i < b; i++) s += vert ? `M${x + w * i / b} ${y} v${hh} ` : `M${x} ${y + hh * i / b} h${w} `;
      if (vert) w /= b; else hh /= b;
    }
    return `<svg viewBox="0 0 240 240" class="fm-carre" aria-hidden="true"><rect x="20" y="20" width="200" height="200" rx="4" fill="#f6ead2" stroke="#3a2412" stroke-width="5"/>
      <rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#4caf32"/><path d="${s}" stroke="#3a2412" stroke-width="2.5" fill="none"/></svg>`;
  }

  function mount(root, { scoreId, backHref }) {
    let sac = [], minuteurs = [];
    const arret = MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'fm-stage', titre: 'Le nid qui grandit', bouton: '🐜 Réveiller la colonie',
      consigne: 'Règle l’exposant pour obtenir le nombre demandé.', unite: ['exposant trouvé', 'exposants trouvés'],
      regles: ['Chaque jour, la colonie est multipliée par le même nombre : au bout de 4 jours, 1 fourmi devient ' + H('3^4 = 3 × 3 × 3 × 3 = 81') + ' fourmis.',
        'Les fourmis découpent aussi des feuilles : s’il reste la moitié chaque jour, l’exposant est <strong>négatif</strong>. Règle l’exposant avec − et +.'],
      tour(api) {
        minuteurs.forEach(clearTimeout); minuteurs = [];
        if (!sac.length) sac = shuffle(GENS);
        const { b, n, feuille: F } = sac.pop()(), jours = Math.abs(n);
        const cible = F ? frac(1, deci(b ** jours)) : deci(b ** n);
        let e = 1, fait = false;

        const scene = h('div', { class: 'fm-scene', html: F ? feuille(b, 0) : nid(1) });
        const jour = h('p', { class: 'fm-jour' }, 'Jour 0');
        const exp = h('sup', { class: 'fm-exp' }), detail = h('p', { class: 'fm-detail', 'aria-live': 'polite' });
        const montrer = () => {
          exp.textContent = ent(e);
          const prod = Array(Math.abs(e)).fill(b).join(' × ');
          detail.innerHTML = e > 0 ? `${H(`${b}^${e}`)} = ${prod}` : e === 0 ? `${H(`${b}^0`)} : aucun facteur ${b}` : `${H(`${b}^${ent(e)}`)} = ${frac(1, prod)}`;
        };
        const regler = d => { if (fait || e + d < MIN || e + d > MAX) return; e += d; sound('flip'); montrer(); };
        const bt = (t, fn, label, c = 'ghost') => h('button', { class: `btn ${c} fm-pas`, type: 'button', onclick: fn, 'aria-label': label }, t);
        const valider = h('button', { class: 'btn', type: 'button' }, '✔ Valider');
        valider.addEventListener('click', () => {
          if (fait || api.fini()) return;
          fait = true; valider.disabled = true;
          const ok = e === n;
          exp.textContent = ent(n); exp.classList.add(ok ? 'fm-ok' : 'fm-ko');
          /* Les jours défilent jusqu'au bon nombre */
          const pas = Math.min(350, 1800 / Math.max(1, jours));
          for (let j = 0; j <= jours; j++) minuteurs.push(setTimeout(() => {
            jour.innerHTML = F ? `Jour ${j} : il reste ${j ? frac(1, deci(b ** j)) : 'toute la feuille'}` : `Jour ${j} : ${deci(b ** j)} fourmi${b ** j > 1 ? 's' : ''}`;
            scene.innerHTML = F ? feuille(b, j) : nid(b ** j);
          }, j * pas));
          const prod = Array(jours).fill(b).join(' × ');
          const msg = `${H(`${b}^${ent(n)}`)} = ${n === 0 ? '1, par convention' : n > 0 ? (n > 1 ? `${prod} = ${deci(b ** n)}` : b) : `${frac(1, jours > 1 ? prod : b)}${jours > 1 ? ` = ${cible}` : ''}`}.`;
          if (ok) api.bon(msg); else api.faux(`${e === -n && n ? 'Regarde le signe de l’exposant. ' : ''}${msg}`);
          api.plus(Math.max(ok ? 2200 : 3800, jours * pas + 1200), () => this.tour(api));
        });

        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'fo-panneau-q' },
            h('small', { html: F ? `Chaque jour, il ne reste que ${frac(1, b)} du morceau de feuille.` : `Le nid commence avec 1 fourmi. Chaque jour, la colonie est multipliée par ${b}.` }),
            h('strong', { html: F ? `Il reste ${cible} de la feuille : quel exposant\u00a0?` : `Combien de jours pour ${cible} fourmi${b ** n > 1 ? 's' : ''}\u00a0?` })),
          h('div', { class: 'fm-duo' }, h('div', {}, scene, jour),
            h('div', { class: 'fm-reglage' },
              h('div', { class: 'fm-formule' }, h('span', { class: 'fm-pw' }, String(b), exp), h('span', { html: ` = ${cible}` })), detail,
              h('div', { class: 'row fm-centre' }, bt('−', () => regler(-1), 'Diminuer l’exposant'), bt('+', () => regler(1), 'Augmenter l’exposant')), valider)));
        montrer();
      }
    });
    return () => { minuteurs.forEach(clearTimeout); arret(); };
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['fm-nid'] = mount;
  MJ.GAMES['fm-nid'].GENS = GENS;   // pour les vérifications
})(window.MJ);
