/* Mini-jeu « La caserne des trois villages » (6e · médiatrice, partie IV : cercle circonscrit).
   Trois villages, quatre terrains possibles : on trace des médiatrices en touchant les côtés, puis on choisit le terrain
   à égale distance des trois villages. Série de 6 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  let W = 640, R = [135, 160];
  const H = 420, COTES = [[0, 1], [1, 2], [2, 0]], COUL = ['#d6336c', '#1c7ed6', '#2b8a3e'];

  /* rect : le triangle est rectangle, la caserne est alors au milieu du grand côté */
  function tirer(rect) {
    const { dist, milieu, sur, vers } = MJ.Ciel;
    for (;;) {
      const r = rand(...R), O = [W / 2 + rand(-20, 20), H / 2 + rand(0, 10)], a = rand(0, 359), e = rect ? 180 : rand(95, 165), f = rect ? rand(60, 120) : rand(85, 150);
      if (!rect && (360 - e - f < 60 || 360 - e - f > 165)) continue;
      const P = [a, a + e, a + e + f].map(t => [O[0] + r * Math.cos(t * Math.PI / 180), O[1] + r * Math.sin(t * Math.PI / 180)]);
      if (P.some(p => p[0] < 44 || p[0] > W - 44 || p[1] < 62 || p[1] > H - 38)) continue;
      const G = [0, 1].map(k => (P[0][k] + P[1][k] + P[2][k]) / 3), libre = (p, L) => L.every(q => dist(p, q) > 46) && P.every(q => dist(p, q) > 58);
      /* leurres : milieu d'un côté, autre point d'une médiatrice, point « au centre » à vue d'œil */
      const L = [O];
      for (const g of shuffle([() => milieu(...pick(COTES).map(i => P[i])), () => { const [i, j] = pick(COTES), m = milieu(P[i], P[j]), u = vers(P[i], P[j]); return sur(O, [-u[1], u[0]], pick([-1, 1]) * rand(55, 95)); }, () => sur(O, vers(O, G), rand(50, 80)), () => sur(O, [Math.cos(a), Math.sin(a)], rand(55, 95))])) {
        for (let t = 0; t < 30; t++) { const p = g(); if (libre(p, L) && dist(p, O) < r * .85) { L.push(p); break; } }
      }
      if (L.length < 4) continue;
      const sites = shuffle(L.slice(0, 4)).map((p, i) => ({ p, n: i + 1, ok: p === O }));
      return { P, O, r, rect, sites };
    }
  }

  function mount(root, { art, scoreId, backHref }) {
    if (innerWidth < 620) [W, R] = [430, [125, 145]];   // téléphone : cadre moins large
    const { T, ecoute, dist } = MJ.Ciel, { plan, trait, mediatrice, image, pastille } = MJ.Med;
    let n = 0;
    const maison = p => `<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})" stroke="#1f2a44" stroke-width="2.6" stroke-linejoin="round"><rect x="-17" y="-26" width="34" height="26" fill="#fff3bf"/><path d="M-22 -25 L0 -45 L22 -25 Z" fill="#e8590c"/><rect x="-5" y="-15" width="10" height="15" fill="#7a4b2b"/></g>`;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 6, classe: 'pom-stage', titre: 'La caserne des trois villages', bouton: '🏗️ Choisir le terrain', titreFin: 'Toutes les casernes sont construites !', unite: ['caserne bien placée', 'casernes bien placées'],
      consigne: 'Touche un côté pour tracer sa médiatrice, puis choisis le terrain.',
      regles: ['La caserne doit être à <strong>égale distance</strong> des trois villages A, B et C.', 'Touche un <strong>côté du triangle</strong> pour tracer sa médiatrice. Deux suffisent ! Touche ensuite le bon <strong>terrain numéroté</strong>.'],
      tour(api) {
        const E = tirer(n++ % 3 === 2), zone = h('div', { class: 'pom-zone' }), meds = new Set();
        let essais = 0, fait = false;
        function dessiner(rate) {
          let s = `<polygon points="${E.P.map(p => p.map(Math.round).join()).join(' ')}" fill="#ffd43b33"/>`;
          if (fait) s += `<circle cx="${E.O[0]}" cy="${E.O[1]}" r="${E.r}" fill="none" stroke="#1c7ed6" stroke-width="4"/>`;
          COTES.forEach(([i, j], k) => { if (meds.has(k)) s += mediatrice(E.P[i], E.P[j], W, H, { c: COUL[k] }); });
          COTES.forEach(([i, j], k) => { s += trait(E.P[i], E.P[j], '#1f2a44', 5) + (fait || meds.has(k) ? '' : `<g class="pom-cote" data-p="c${k}" role="button" tabindex="0" aria-label="Tracer la médiatrice de [${'ABC'[i]}${'ABC'[j]}]">${trait(E.P[i], E.P[j], 'transparent', 30)}</g>`); });
          const vu = fait ? E.O : rate;
          if (vu) E.P.forEach(p => { s += trait(vu, p, fait ? '#2b8a3e' : '#c92a2a', 3.5, 'stroke-dasharray="3 9"'); });
          E.P.forEach((p, i) => { s += maison(p) + pastille(p, 'ABC'[i], '#1f2a44', 18); });
          E.sites.forEach(t => {
            if (fait && t.ok) { s += image(art.img.caserne, [t.p[0], t.p[1] + 24], 76, .85); return; }
            s += `<g class="pom-site${rate === t.p ? ' pom-rate' : ''}"${fait ? ' opacity=".45"' : ` data-p="s${t.n}" role="button" tabindex="0" aria-label="Terrain ${t.n}"`}><circle cx="${t.p[0].toFixed(1)}" cy="${t.p[1].toFixed(1)}" r="18"/><text x="${t.p[0].toFixed(1)}" y="${(t.p[1] + 7.5).toFixed(1)}" text-anchor="middle" font-size="22">${t.n}</text></g>`;
          });
          zone.innerHTML = plan(W, H, s, { role: 'group', aria: 'Trois villages A, B et C et quatre terrains numérotés' });
        }
        ecoute(zone, x => {
          if (fait || api.fini()) return;
          if (x[0] === 'c') {
            const k = +x[1], [i, j] = COTES[k];
            meds.add(k); MJ.U.sound('pop'); dessiner();
            api.info.innerHTML = T(meds.size === 1 ? `Voici la médiatrice de $[${'ABC'[i]}${'ABC'[j]}]$ : ses points sont à égale distance de $${'ABC'[i]}$ et de $${'ABC'[j]}$. Il en faut une deuxième !` : 'Les médiatrices se coupent en un point : quel terrain est à cet endroit ?');
            return;
          }
          const t = E.sites[x[1] - 1];
          if (!t.ok && !essais++) { dessiner(t.p); return api.essai(meds.size < 2 ? 'Les trois distances ne sont pas égales. Touche deux côtés pour tracer leurs médiatrices.' : 'Les trois distances ne sont pas égales. Cherche où les médiatrices se coupent.'); }
          fait = true; [0, 1].forEach(k => meds.add(k)); dessiner();
          const why = T(`$OA$ = $OB$ = $OC$ : la caserne $O$ est à l’intersection des médiatrices, centre du cercle circonscrit.${E.rect ? ' Ici, elle est au milieu d’un côté : le triangle est rectangle.' : ''}`);
          t.ok ? api.bon(why) : api.faux(why);
          api.continuer();
        });
        api.stage.replaceChildren(h('div', { class: 'pom-question', html: T('Quel terrain est à égale distance de $A$, $B$ et $C$ ?') }), zone);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pom-villages'] = mount;
  MJ.GAMES['pom-villages'].tirer = tirer;   // pour les vérifications
})(window.MJ);
