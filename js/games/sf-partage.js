/* Mini-jeu « Le partage des pastèques » (5e · statistiques, partie III : moyenne).
   Les éléphants ont des tas de pastèques inégaux. L'élève place la ligne rouge à la hauteur où tous les tas seraient égaux
   (la moyenne), ou bien la ligne est fixée et il règle le dernier tas (valeur manquante). Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, rand } = MJ.U;
  const { fr, somme } = MJ.Stat, { O, serieDe, calcul } = MJ.Safari;
  const MAX = 10, U = 24, CW = 88, X0 = 44, Y0 = 268;

  /* { s: tas, m: moyenne, mode: 'ligne' | 'tas' } ; en mode « tas », le dernier tas est à trouver */
  function epreuve(num = 0) {
    const mode = [2, 4, 6].includes(num % 8) ? 'tas' : 'ligne', n = num < 2 ? 3 : pick([3, 4]);
    if (mode === 'ligne' && [3, 7].includes(num % 8)) {   // moyenne avec une demi-pastèque : 2 ou 4 tas
      const k = pick([2, 4]), m = rand(3, 7) + .5;
      return { s: serieDe(k, m, 1, MAX), m, mode };
    }
    const m = rand(3, 7);
    let s; do { s = serieDe(n, m, 1, MAX); } while (mode === 'tas' && s[n - 1] === m);
    return { s, m, mode };
  }

  function dessin(tas, o) {
    const n = tas.length, W = X0 + n * CW + 20, Y = v => Y0 - v * U;
    let s = `<svg class="sf-fig sf-pasteques sf-regler" viewBox="0 0 ${W} 352" role="img" aria-label="Les tas de pastèques des éléphants">`;
    for (let v = 1; v <= MAX; v++) s += `<path class="sf-lig" d="M${X0} ${Y(v)}H${W - 8}"/><text class="sf-num" x="${X0 - 8}" y="${Y(v) + 6}" text-anchor="end">${v}</text>`;
    if (o.regle != null) s += `<rect x="${X0 + CW * o.regle + 5}" y="${Y(MAX)}" width="${CW - 10}" height="${MAX * U}" rx="8" fill="#ffe9a8" opacity=".8"/>`;
    s += `<path class="sf-axe" d="M${X0} ${Y0}H${W - 6}"/>`;
    tas.forEach((v, i) => {
      const x = X0 + CW * (i + .5);
      for (let k = 0; k < Math.floor(v); k++) s += MJ.ART.savane.pasteque(x, Y(k) - U / 2, 14);
      if (v % 1) s += MJ.ART.savane.pasteque(x, Y(Math.floor(v)) - U / 2 - 1, 13, true);
      s += `<image href="img/savane/elephant.png" x="${x - 27}" y="${Y0 + 5}" width="54" height="50"/><text class="sf-lab" x="${x}" y="${Y0 + 76}" text-anchor="middle">${o.nb && o.nb[i] != null ? o.nb[i] : fr(v)}</text>`;
    });
    if (o.ligne != null) s += `<path d="M${X0 - 4} ${Y(o.ligne)}H${W - 6}" stroke="#c2371f" stroke-width="5" stroke-dasharray="12 7"/>${o.poignee ? `<circle cx="${W - 14}" cy="${Y(o.ligne)}" r="12" fill="#c2371f" stroke="${O}" stroke-width="3"/>` : ''}`;
    return s + '</svg>';
  }

  function mount(root, { scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'sf-stage', titre: 'Le partage des pastèques', bouton: '🍉 À table !', unite: ['partage réussi', 'partages réussis'], titreFin: 'Tous les éléphants sont servis !',
      consigne: 'Règle la ligne rouge ou le dernier tas avec le doigt, ou avec les boutons + et −.',
      regles: ['Les éléphants mettent leurs pastèques en commun pour en avoir <strong>tous autant</strong>. Place la <strong>ligne rouge</strong> à la bonne hauteur : c’est la <strong>moyenne</strong> !',
        'Parfois la moyenne est donnée et c’est le dernier tas qu’il faut trouver. Tu as deux essais.'],
      tour(api) {
        const E = epreuve(num++), n = E.s.length, ligne = E.mode === 'ligne', cran = ligne ? .5 : 1, bon = ligne ? E.m : E.s[n - 1];
        let val = 0, essais = 0, fini = false;
        const zone = h('div', { class: 'sf-toile' }), lu = h('output', { class: 'sf-lu' });
        const dessine = () => {
          lu.textContent = fr(val);
          if (fini) zone.innerHTML = dessin(ligne ? E.s.map(() => E.m) : E.s, { ligne: E.m });   // ligne : les tas sont égalisés
          else if (ligne) zone.innerHTML = dessin(E.s, { ligne: val, poignee: true });
          else zone.innerHTML = dessin([...E.s.slice(0, -1), val], { ligne: E.m, regle: n - 1, nb: { [n - 1]: '?' } });
        };
        const regler = x => { if (fini || api.fini()) return; val = Math.max(0, Math.min(MAX, Math.round(x / cran) * cran)); dessine(); };
        const lire = e => { const svg = zone.firstElementChild, r = svg.getBoundingClientRect(); regler((Y0 - (e.clientY - r.top) / r.height * 352) / U + (ligne ? 0 : .3)); };
        zone.addEventListener('pointerdown', e => { if (fini) return; e.preventDefault(); zone.setPointerCapture(e.pointerId); lire(e); });
        zone.addEventListener('pointermove', e => { if (zone.hasPointerCapture(e.pointerId)) lire(e); });
        const bas = h('div', { class: 'sf-zone' }, h('div', { class: 'sf-pm' }, h('button', { class: 'sf-pas', type: 'button', 'aria-label': 'Moins', onclick: () => regler(val - cran) }, '−'), lu, h('button', { class: 'sf-pas', type: 'button', 'aria-label': 'Plus', onclick: () => regler(val + cran) }, '+')),
          h('button', { class: 'btn', type: 'button', onclick: () => {
            if (fini || api.fini()) return;
            const ok = val === bon, S = somme(E.s), why = ligne ? `${calcul(E.s)}.` : `Il faut ${n} × ${E.m} = ${S} pastèques en tout. ${S} − ${E.s.slice(0, -1).join(' − ')} = ${bon}.`;
            if (!ok && !essais++) return api.essai(ligne ? `Compte toutes les pastèques (${S}), puis partage-les entre les ${n} éléphants.` : `Pour une moyenne de ${E.m} avec ${n} éléphants, combien faut-il de pastèques en tout ?`);
            fini = true; dessine(); bas.remove();
            if (ok) api.bon(why); else api.faux(why);
            api.continuer();
          } }, 'Valider'));
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'sf-atelier' }, zone, h('div', { class: 'sf-cote' }, h('div', { class: 'fo-panneau-q' }, h('small', {}, ligne ? 'Tas des éléphants' : `La moyenne doit être ${E.m}`), h('strong', {}, ligne ? E.s.join(' ; ') : `${E.s.slice(0, -1).join(' ; ')} ; ?`), h('span', {}, ligne ? 'Quelle est la moyenne ?' : 'Combien pour le dernier éléphant ?')), bas)));
        dessine();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sf-partage'] = mount;
  MJ.GAMES['sf-partage'].epreuve = epreuve;   // pour les vérifications
})(window.MJ);
