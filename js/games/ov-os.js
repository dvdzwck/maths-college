/* Mini-jeu « L'os cassé » (5e · probabilités, partie III : événement contraire).
   Un os entier mesure 1 : le morceau trouvé porte P(A), il manque le morceau P(non A). Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand, shuffle, frac } = MJ.U;
  const O = '#2b1d4a', X0 = 70, L = 560;
  const PAIRES = [['l’œuf éclot ce matin', 'l’œuf n’éclot pas ce matin'], ['il pleut demain', 'il ne pleut pas demain'], ['l’œuf est bleu', 'l’œuf n’est pas bleu'], ['le volcan fume', 'le volcan ne fume pas'], ['la roue s’arrête sur le rouge', 'la roue ne s’arrête pas sur le rouge'], ['le bébé est un stégosaure', 'le bébé n’est pas un stégosaure']];

  function tirer() {
    const { nb } = MJ.Proba, { contraire } = MJ.Oeufs, forme = pick(['decimal', 'decimal', 'pourcent', 'fraction', 'fraction']);
    let k, n;
    if (forme === 'fraction') { n = pick([3, 4, 5, 6, 7, 8, 9, 10]); k = rand(1, n - 1); if (2 * k === n) k--; } else { n = 20; k = pick([2, 4, 6, 8, 12, 14, 16, 18, 5, 15, 3, 7, 13]); }
    const t = (a, b = n) => (forme === 'fraction' ? frac(a, b) : forme === 'pourcent' ? `${nb(100 * a / b)} %` : nb(a / b));
    const bon = t(n - k), faux = new Set([t(k), forme === 'fraction' ? t(n - k - 1 || n + 1) : t(n - k > 2 ? n - k - 2 : n - k + 2), forme === 'fraction' ? t(k, n - k) : t(n + k), forme === 'fraction' ? t(n - k + 1) : t(n - k + 2)]);
    faux.delete(bon);
    /* jamais deux morceaux de même valeur (1/2 et 2/4, par exemple) */
    const val = s => { const m = s.match(/<span>(\d+)<\/span><span>(\d+)<\/span>/); return m ? m[1] / m[2] : s; };
    const vus = new Set([val(bon)]), F = shuffle([...faux]).filter(x => !vus.has(val(x)) && vus.add(val(x))).slice(0, 2), [A, nA] = pick(PAIRES);
    return { p: k / n, dit: t(k), A, nA, choix: shuffle([{ t: bon, bon: true }, ...F.map(x => ({ t: x, bon: false }))]), why: `${contraire(k, n, forme)}.` };
  }

  /* L'os, coupé en p : le morceau de droite est vide, ou posé (fini) */
  function dessin(E, fini) {
    const c = X0 + E.p * L, y = 78;
    const gauche = `M${c} ${y + 21} H${X0 + 18} a21 21 0 1 1 -24 -21 a21 21 0 1 1 24 -21 H${c} l-12 10 12 11 -12 11 z`, droite = `M${c} ${y + 21} H${X0 + L - 18} a21 21 0 1 0 24 -21 a21 21 0 1 0 -24 -21 H${c} l-12 10 12 11 -12 11 z`;
    return `<svg class="ov-os" viewBox="0 0 700 176" role="img" aria-label="Un os de longueur 1 dont il manque le morceau de droite"><path d="${droite}" fill="${fini ? '#ffd166' : '#ffffff66'}" stroke="${O}" stroke-width="4" ${fini ? 'class="ov-emboite"' : 'stroke-dasharray="9 7"'} stroke-linejoin="round"/><path d="${gauche}" fill="#fff7e6" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <g font-family="Baloo 2" font-weight="800" text-anchor="middle" fill="${O}"><text x="${(X0 + c) / 2}" y="32" font-size="23">P(A)</text><text x="${(c + X0 + L) / 2}" y="32" font-size="23">P(non A)</text>${fini ? '' : `<text x="${(c + X0 + L) / 2}" y="${y + 12}" font-size="34">?</text>`}
      <path d="M${X0} 138 H${X0 + L} M${X0} 128 V148 M${X0 + L} 128 V148" stroke="${O}" stroke-width="4"/><text x="${X0 + L / 2}" y="168" font-size="23">1 = 100 %</text></g></svg>`;
  }

  function mount(root, { scoreId, backHref }) {
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'ov-stage', titre: 'L’os cassé', bouton: '🦴 Réparer les os', titreTemps: 'Le musée ferme !', seuils: [8, 15], unite: ['os réparé', 'os réparés'],
      consigne: 'Quel morceau complète l’os ? P(A) + P(non A) = 1',
      regles: ['Chaque os entier mesure <strong>1</strong>. Le premier morceau porte P(A), la probabilité d’un événement.', 'Trouve vite le morceau de l’<strong>événement contraire</strong> : <strong>P(non A) = 1 − P(A)</strong>.'],
      tour(api) {
        const E = tirer(), zone = h('div', { class: 'ov-zone', html: dessin(E) });
        const bts = E.choix.map(c => h('button', { class: 'fo-rep', type: 'button', html: c.t, onclick: e => {
          if (api.fini() || bts[0].disabled) return;
          bts.forEach((b, i) => { b.disabled = true; if (E.choix[i].bon) b.classList.add('fo-bon'); });
          if (!c.bon) e.currentTarget.classList.add('fo-mauvais');
          zone.innerHTML = dessin(E, true);
          c.bon ? api.bon(E.why) : api.faux(E.why);
          api.suivant(c.bon ? 900 : 2800);
        } }));
        api.stage.replaceChildren(h('div', { class: 'ov-ligne' }, h('img', { class: 'ov-perso', src: 'img/oeufs/diplo-court.png', alt: '' }), h('div', { class: 'ov-question', html: `A : « ${E.A} » &nbsp; <b>P(A) = ${E.dit}</b><br><small>non A : « ${E.nA} »</small> &nbsp; <b>P(non A) = ?</b>` })), zone, h('div', { class: 'fo-choix ov-trois' }, bts));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ov-os'] = mount;
  Object.assign(MJ.GAMES['ov-os'], { tirer });   // pour les vérifications
})(window.MJ);
