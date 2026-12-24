/* Mini-jeu « Le rond central » (4e · statistiques, partie II : construire un diagramme circulaire).
   Le rond central devient un diagramme circulaire : l'élève calcule les angles, puis règle tous les secteurs avec les poignées ou les boutons.
   Le dernier secteur se remplit tout seul (la somme vaut 360°). Série de 6 diagrammes, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const { fr, pc, somme } = MJ.Stat, { O, COUL, tab } = MJ.Foot, { arc, pol, distinctes } = MJ.Safari;
  const CX = 190, CY = 184, R = 126;
  const SUJETS = [['Poste', ['gardiens', 'défenseurs', 'milieux', 'attaquants'], 'joueurs'], ['Résultat', ['gagnés', 'nuls', 'perdus', 'reportés'], 'matchs'], ['Billet', ['enfant', 'adulte', 'club', 'invité'], 'billets'], ['Âge', ['12 ans', '13 ans', '14 ans', '15 ans'], 'joueurs']];

  /* { L: noms, A: angles, u: angle pour un, N, pas, donnees, why, aide } */
  function epreuve(num = 0) {
    const [titre, noms, quoi] = pick(SUJETS), n = num < 2 ? 3 : pick([3, 4]), L = noms.slice(0, n);
    if (num % 3 === 2) {   // à partir des fréquences
      const p = shuffle(pick(n === 3 ? [[50, 25, 25], [50, 30, 20], [50, 40, 10], [25, 50, 25]] : [[50, 20, 20, 10], [40, 30, 20, 10], [25, 25, 40, 10]]));
      return { L, quoi, N: 100, A: p.map(x => x * 3.6), pas: p.includes(25) ? 9 : 6, donnees: tab([[titre, ...L], ['Fréquence', ...p.map(pc)]]), aide: '100 % correspond à 360°, donc 10 % correspond à 36°.', why: p.map(x => `${fr(x / 100)} × 360 = ${fr(x * 3.6)}°`).slice(0, -1).join(' ; ') + '.' };
    }
    const [N, u] = pick(num < 2 ? [[36, 10], [12, 30], [18, 20]] : [[36, 10], [12, 30], [18, 20], [24, 15], [20, 18], [30, 12]]), e = N === 12 ? distinctes(N, 3) : distinctes(N, n);
    const noms2 = L.slice(0, e.length);
    return { L: noms2, quoi, N, u, A: e.map(x => x * u), pas: u % 6 === 0 && u % 5 ? 6 : 5, donnees: tab([[titre, ...noms2, 'Total'], ['Effectif', ...e, N]]), aide: `${N} ${quoi} correspondent à 360° : combien pour un seul ? 360 ÷ ${N} = ${u}°.`,
      why: `360 ÷ ${N} = ${u}°, puis ${e.map(x => `${x} × ${u} = ${x * u}°`).join(' ; ')}.` };
  }

  /* Le rond central, avec ses secteurs (angles A) et les poignées des frontières */
  function rond(A, poignees) {
    let s = `<svg class="fb-rond" viewBox="0 0 380 368" role="img" aria-label="Le rond central, partagé en secteurs"><rect width="380" height="368" fill="#58c268"/><rect x="95" width="95" height="368" fill="#4bb35a"/><rect x="285" width="95" height="368" fill="#4bb35a"/><path d="M190 0V368" stroke="#fff" stroke-width="5"/><circle cx="${CX}" cy="${CY}" r="${R + 11}" fill="#fff" stroke="${O}" stroke-width="3"/>`, a = 0;
    A.forEach((d, i) => { if (d > 0) s += arc(CX, CY, R, a, a + d, `fill="${COUL[i]}" stroke="${O}" stroke-width="3" stroke-linejoin="round"`); a += d; });
    for (let t = 0; t < 360; t += 10) {
      const fort = t % 30 === 0, [x, y] = pol(CX, CY, R + 11, t), [x2, y2] = pol(CX, CY, R + (fort ? 1 : 5), t);
      s += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${O}" stroke-width="${fort ? 3 : 1.5}"/>`;
    }
    a = 0;
    A.forEach((d, i) => { if (d >= 24) { const [x, y] = pol(CX, CY, R * (d < 50 ? .74 : .6), a + d / 2); s += `<text class="fb-ang" x="${x.toFixed(1)}" y="${(y + 6).toFixed(1)}" text-anchor="middle">${fr(d)}°</text>`; } a += d; });
    if (poignees) { a = 0; A.slice(0, -1).forEach((d, i) => { a += d; const [x, y] = pol(CX, CY, R + 6, a); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="16" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="${COUL[i]}" stroke="${O}" stroke-width="2.5"/>`; }); }
    return s + '</svg>';
  }

  function mount(root, { scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'fb-stage', titre: 'Le rond central', bouton: '🎨 À vos rouleaux !', unite: ['diagramme juste', 'diagrammes justes'], titreFin: 'Quel beau rond central !',
      consigne: 'Règle les secteurs avec les poignées blanches, ou avec les boutons + et −.',
      regles: ['Pour la photo du club, on peint un <strong>diagramme circulaire</strong> dans le rond central. Calcule l’angle de chaque secteur, puis règle-les tous.', 'Le disque entier mesure 360°, et le dernier secteur prend la place qui reste. Tu as deux essais.'],
      tour(api) {
        const E = epreuve(num++), n = E.A.length, pas = E.pas;
        const val = Array(n - 1).fill(0).map(() => Math.round(360 / n / pas) * pas); let essais = 0, fini = false, prise = -1;
        if (val.every((x, i) => x === E.A[i])) val[0] -= 2 * pas;
        const reste = () => 360 - somme(val), tous = () => [...val, reste()];
        const zone = h('div', { class: 'fb-toile' }), lus = E.L.map(() => h('output', { class: 'fb-lu' }));
        const dessine = () => { zone.innerHTML = rond(tous(), !fini); tous().forEach((d, i) => { lus[i].textContent = `${fr(d)}°`; }); };
        const regler = (i, x) => { if (fini || api.fini()) return; const libre = val[i] + reste(); val[i] = Math.max(0, Math.min(Math.floor(libre / pas + 1e-9) * pas, Math.round(x / pas) * pas)); dessine(); };
        const lire = e => { const r = zone.firstElementChild.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 380 - CX, y = CY - (e.clientY - r.top) / r.height * 368; return { a: (Math.atan2(y, x) * 180 / Math.PI + 360) % 360, x, y }; };
        zone.addEventListener('pointerdown', e => {
          if (fini) return;
          const p = lire(e); let a = 0, d0 = 34; prise = -1;
          val.forEach((d, i) => { a += d; const [hx, hy] = pol(0, 0, R + 6, a), d1 = Math.hypot(p.x - hx, p.y + hy); if (d1 < d0) { d0 = d1; prise = i; } });
          if (prise < 0) return;
          e.preventDefault(); zone.setPointerCapture(e.pointerId);
        });
        zone.addEventListener('pointermove', e => {
          if (prise < 0 || !zone.hasPointerCapture(e.pointerId)) return;
          const avant = somme(val.slice(0, prise)); let a = lire(e).a, cible = a - avant;
          if (Math.abs(cible - val[prise]) > 180) cible += cible < val[prise] ? 360 : -360;   // passage par 0°
          regler(prise, cible);
        });
        zone.addEventListener('pointerup', () => { prise = -1; });
        const bt = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || api.fini()) return;
          const V = tous(), faux = V.map((x, i) => i).filter(i => Math.abs(V[i] - E.A[i]) > 1e-6);
          if (faux.length && !essais++) return api.essai(`À revoir : ${faux.map(i => E.L[i]).join(', ')}. ${E.aide}`);
          fini = true; E.A.slice(0, -1).forEach((x, i) => { val[i] = x; }); dessine();
          rangs.classList.add('fb-fige'); bt.remove();
          if (faux.length) api.faux(`${E.why} Voici le bon diagramme.`); else api.bon(E.why);
          api.continuer();
        } }, 'Valider');
        const rangs = h('div', { class: 'fb-rangs' }, E.L.map((nom, i) => h('div', { class: 'fb-rg' }, h('i', { style: `background:${COUL[i]}` }), h('span', {}, nom),
          i < n - 1 ? h('button', { class: 'fb-pas', type: 'button', 'aria-label': `Diminuer : ${nom}`, onclick: () => regler(i, val[i] - pas) }, '−') : h('em', {}, 'le reste'), lus[i],
          i < n - 1 ? h('button', { class: 'fb-pas', type: 'button', 'aria-label': `Augmenter : ${nom}`, onclick: () => regler(i, val[i] + pas) }, '+') : null)));
        api.stage.replaceChildren(h('div', { html: E.donnees, class: 'fb-donnees' }), h('div', { class: 'fb-duo' }, zone, h('div', { class: 'fb-cote' }, rangs, bt, MJ.Foot.echo(api))));
        dessine();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['fb-rond'] = mount;
  MJ.GAMES['fb-rond'].epreuve = epreuve;   // pour les vérifications
})(window.MJ);
