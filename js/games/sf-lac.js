/* Mini-jeu « Le partage du lac » (5e · statistiques, partie II : diagramme circulaire).
   Le lac est un disque de 360° à partager entre les animaux : l'élève tourne la bouée pour donner au secteur le bon angle,
   ou lit un angle pour retrouver un effectif. Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, frac } = MJ.U;
  const { fr, pc } = MJ.Stat, { O, pl, nbA, animaux, arc, pol } = MJ.Safari;
  const CX = 190, CY = 180, R = 128;

  /* { a, sens: 'regler' | 'lire', angle, pas, html (données), rep?, choix?, why } */
  function epreuve(num = 0) {
    const a = pick(animaux(1)), mode = ['eff', 'pct', 'eff', 'lire', 'frac', 'eff', 'lire', 'pct'][num % 8];
    if (mode === 'pct' || mode === 'frac') {
      const [t, x, d] = mode === 'pct' ? pick([['50 %', 50, 100], ['25 %', 25, 100], ['75 %', 75, 100], ['10 %', 10, 100], ['20 %', 20, 100], ['40 %', 40, 100]]) : pick([[frac(1, 4), 1, 4], [frac(1, 3), 1, 3], [frac(1, 6), 1, 6], [frac(2, 3), 2, 3], [frac(3, 4), 3, 4], [frac(1, 2), 1, 2]]);
      const ang = 360 * x / d;
      return { a, sens: 'regler', angle: ang, html: `Fréquence des ${pl(a)} : ${t}`, aide: mode === 'pct' ? '100 % correspond à 360°.' : 'Le disque entier correspond à 360°.', why: mode === 'pct' ? `${fr(x / 100)} × 360 = ${fr(ang)}°.` : `360 ÷ ${d}${x > 1 ? ` × ${x}` : ''} = ${ang}°.` };
    }
    const [N, u] = pick([[36, 10], [12, 30], [18, 20], [30, 12], [20, 18], [24, 15], [6, 60]]);
    let k; do { k = rand(2, 10); } while (k * u > 300 || k >= N);
    const why = `1 animal ↔ 360 ÷ ${N} = ${u}°, donc ${nbA(k, a)} ↔ ${k} × ${u} = ${k * u}°.`, aide = `360° pour ${N} animaux : combien pour un seul ?`;
    if (mode === 'eff') return { a, sens: 'regler', angle: k * u, html: `${nbA(k, a)} sur ${N} animaux`, aide, why };
    return { a, sens: 'lire', angle: k * u, html: `${N} animaux en tout. Combien de ${pl(a)} ?`, aide, rep: k, choix: shuffle([...new Set([k, k + 1, k - 1, k * 2, k + 3])].slice(0, 4)), why };
  }

  /* Le lac : disque gradué tous les 10°, secteur de 0 à « angle » */
  function lac(angle, a, o = {}) {
    let s = `<svg class="sf-fig sf-lac${o.regler ? ' sf-regler' : ''}" viewBox="0 0 380 360" role="img" aria-label="Le lac, partagé en secteurs"><circle cx="${CX}" cy="${CY}" r="${R + 11}" fill="#e2b765" stroke="${O}" stroke-width="3"/><circle cx="${CX}" cy="${CY}" r="${R}" fill="#4fb3c8" stroke="${O}" stroke-width="3"/>`;
    if (angle > 0) s += arc(CX, CY, R, 0, angle, `fill="#9fdc6e" stroke="${O}" stroke-width="3" stroke-linejoin="round"`);
    else s += `<path d="M${CX} ${CY}H${CX + R}" stroke="${O}" stroke-width="3"/>`;
    for (let t = 0; t < 360; t += 10) {
      const fort = t % 30 === 0, [x, y] = pol(CX, CY, R + 11, t), [x2, y2] = pol(CX, CY, R + (fort ? 1 : 5), t);
      s += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${O}" stroke-width="${fort ? 3 : 1.5}"/>`;
      if (fort) { const [u, v] = pol(CX, CY, R + 31, t); s += `<text class="sf-num" x="${u.toFixed(1)}" y="${(v + 6).toFixed(1)}" text-anchor="middle">${t}°</text>`; }
    }
    if (angle >= 30) { const w = Math.min(62, 26 + angle * .4), [x, y] = pol(CX, CY, R * .62, angle / 2); s += `<image href="img/savane/${a}.png" x="${(x - w / 2).toFixed(1)}" y="${(y - w / 2).toFixed(1)}" width="${w}" height="${w}" style="pointer-events:none"/>`; }
    if (o.regler) { const [x, y] = pol(CX, CY, R, angle); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="#d9603b" stroke="${O}" stroke-width="2.5"/>`; }
    return s + '</svg>';
  }

  function mount(root, { scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'sf-stage', titre: 'Le partage du lac', bouton: '💧 Au bord de l’eau', unite: ['secteur juste', 'secteurs justes'], titreFin: 'Chacun a sa part du lac !',
      consigne: 'Fais tourner la bouée rouge jusqu’au bon angle, ou lis l’angle du secteur vert.',
      regles: ['Le lac est un <strong>diagramme circulaire</strong> : le disque entier (360°) représente tous les animaux. Fais tourner la <strong>bouée rouge</strong> pour donner à chaque espèce le bon secteur.',
        'L’angle est proportionnel à l’effectif. Tu as deux essais.'],
      tour(api) {
        const E = epreuve(num++), pas = E.angle % 5 ? 6 : 5; let ang = E.sens === 'lire' ? E.angle : 0, essais = 0, fini = false;
        const zone = h('div', { class: 'sf-toile sf-rond' }), lu = h('output', { class: 'sf-lu' });
        const dessine = () => { zone.innerHTML = lac(ang, E.a, { regler: E.sens === 'regler' && !fini }); lu.textContent = `${ang}°`; };
        const regler = x => { if (fini || api.fini()) return; ang = Math.max(0, Math.min(360 - pas, Math.round(x / pas) * pas)); dessine(); };
        const finir = (ok, msg) => { fini = true; ang = E.angle; dessine(); bas.remove(); if (ok) api.bon(msg); else api.faux(msg); api.continuer(); };
        let bas;
        if (E.sens === 'regler') {
          const lire = e => { const r = zone.firstElementChild.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 380 - CX, y = CY - (e.clientY - r.top) / r.height * 360; regler((Math.atan2(y, x) * 180 / Math.PI + 360) % 360); };
          zone.addEventListener('pointerdown', e => { if (fini) return; e.preventDefault(); zone.setPointerCapture(e.pointerId); lire(e); });
          zone.addEventListener('pointermove', e => { if (zone.hasPointerCapture(e.pointerId)) lire(e); });
          bas = h('div', { class: 'sf-zone' }, h('div', { class: 'sf-pm' }, h('button', { class: 'sf-pas', type: 'button', 'aria-label': 'Diminuer l’angle', onclick: () => regler(ang - pas) }, '−'), lu, h('button', { class: 'sf-pas', type: 'button', 'aria-label': 'Augmenter l’angle', onclick: () => regler(ang + pas) }, '+')),
            h('button', { class: 'btn', type: 'button', onclick: () => {
              if (fini || api.fini()) return;
              const ok = ang === E.angle;
              if (!ok && !essais++) return api.essai(E.aide);
              finir(ok, E.why);
            } }, 'Valider'));
        } else {
          bas = h('div', { class: 'sf-zone' }, h('p', { class: 'sf-q' }, `Angle du secteur : ${E.angle}°`), h('div', { class: 'fo-choix' }, E.choix.map(c => {
            const bt = h('button', { class: 'fo-rep', type: 'button' }, String(c));
            bt.addEventListener('click', () => {
              if (fini || api.fini()) return;
              if (c !== E.rep && !essais++) { bt.classList.add('fo-mauvais'); bt.disabled = true; return api.essai(E.aide); }
              finir(c === E.rep, E.why);
            });
            return bt;
          })));
        }
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'sf-atelier' }, zone, h('div', { class: 'sf-cote' }, h('div', { class: 'fo-panneau-q' }, h('small', {}, E.sens === 'lire' ? 'Lis le secteur vert' : 'Règle le secteur vert'), h('strong', { html: E.html })), bas)));
        dessine();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sf-lac'] = mount;
  MJ.GAMES['sf-lac'].epreuve = epreuve;   // pour les vérifications
})(window.MJ);
