/* Mini-jeu « La pêche au trou » (5e · nombres relatifs, partie II : droite graduée).
   La banquise est une droite graduée. Une fois sur deux, on lit l'abscisse du poisson ; sinon, on perce un trou à l'abscisse demandée.
   La graduation change à chaque fois. Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, shuffle, rand, sound } = MJ.U;
  const { ecr, nb, champ, valeur } = MJ.Rel;
  const W = 640, G = 38, H = 300, GL = 128;   // GL : dessus de la glace

  /* [debut, pas] en millièmes, 12 intervalles, les deux indices des nombres écrits */
  const GRAD = [[-6000, 1000, 6, 7], [-3000, 500, 6, 8], [-3000, 500, 4, 6], [-1200, 200, 1, 6], [-1500, 250, 2, 6], [-12000, 2000, 6, 11], [-30000, 5000, 4, 6], [-1000, 100, 0, 10], [-4200, 100, 2, 12], [-2400, 200, 2, 7]];
  function epreuve([debut, pas, a, b], lire) {
    let i; do { i = rand(0, 12); } while (i === a || i === b || debut + i * pas === 0 || (debut + i * pas > 0 && Math.random() < .5));   // plus souvent un nombre négatif
    return { debut, pas, a, b, i, lire, m: debut + i * pas };
  }

  function scene(art, E, { trou = null, poisson = null, prise = false } = {}) {
    const X = i => G + i * (W - 2 * G) / 12;
    let s = `<svg class="bq-glace" viewBox="0 0 ${W} ${H}" role="img" aria-label="Banquise graduée"><rect width="${W}" height="${GL}" fill="#d9f2ff"/><rect y="${GL}" width="${W}" height="${H - GL}" fill="#2f86c6"/><path d="M0 230Q160 214 320 232T640 228V300H0Z" fill="#256fae"/>
      <rect x="-6" y="${GL}" width="${W + 12}" height="54" fill="#f4fbff" stroke="#12304f" stroke-width="4"/><path d="M0 ${GL + 44}H${W}" stroke="#bfe0f2" stroke-width="7"/>`;
    for (let i = 0; i <= 12; i++) {
      const g = i === E.a || i === E.b;
      s += `<path d="M${X(i)} ${GL - (g ? 5 : 0)}v${g ? 20 : 13}" stroke="#12304f" stroke-width="${g ? 4 : 2.5}"/>`;
      if (g) s += `<text class="bq-num bq-gros" x="${X(i)}" y="${GL + 37}" text-anchor="middle">${ecr(E.debut + i * E.pas)}</text>`;
    }
    if (trou != null) s += `<path d="M${X(trou)} 74V${prise ? 214 : 190}" stroke="#12304f" stroke-width="2.5"/><rect x="${X(trou) - 7}" y="${GL - 2}" width="14" height="58" fill="#12304f" opacity=".75"/><image href="${art.img.plume}" x="${X(trou) - 34}" y="${GL - 92}" width="68" height="90"/>`;
    if (poisson != null) s += `<path d="M${X(poisson)} ${GL + 16}V212" stroke="#ffd84a" stroke-width="3" stroke-dasharray="6 5"/><path d="M${X(poisson)} ${GL - 5}l-9 -17h18z" fill="#c2341f"/><image href="${art.img.poisson}" x="${X(poisson) - 32}" y="210" width="64" height="58"/>`;
    return s + '</svg>';
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [], k = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'bq-stage', titre: 'La pêche au trou', bouton: '🎣 À la pêche !', unite: ['poisson pêché', 'poissons pêchés'], titreFin: 'Quelle belle pêche !',
      regles: ['La banquise est une <strong>droite graduée</strong>. Lis l’abscisse du poisson, ou perce le trou à l’abscisse demandée.', 'Cherche d’abord la <strong>valeur d’une graduation</strong> : elle change à chaque fois ! Tu as deux essais.'],
      tour(api) {
        if (!sac.length) sac = shuffle(GRAD);
        const E = epreuve(sac.pop(), k++ % 2 === 0), n = E.b - E.a, va = E.debut + E.a * E.pas, vb = E.debut + E.b * E.pas;
        const aide = n > 1 ? `De ${ecr(va)} à ${ecr(vb)}, il y a ${n} intervalles : ${ecr(vb - va)} ÷ ${n} = ${ecr(E.pas)}.` : `De ${ecr(va)} à ${ecr(vb)}, une graduation vaut ${ecr(E.pas)}.`, why = `${aide} Le poisson est en <strong>${ecr(E.m)}</strong>.`;
        let essais = 0, fini = false, trou = null;
        api.info.textContent = E.lire ? 'Lis l’abscisse du poisson, puis tape-la.' : 'Touche la glace pour percer un trou, puis valide.';
        const zone = h('div', { class: `bq-pechoir${E.lire ? '' : ' bq-viser'}` });
        const dessine = () => { zone.innerHTML = scene(art, E, fini ? { trou: E.i, poisson: E.i, prise: true } : { trou, poisson: E.lire ? E.i : null }); };
        if (!E.lire) zone.addEventListener('pointerdown', e => {
          if (fini) return; e.preventDefault();
          const r = zone.firstElementChild.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width;
          trou = Math.max(0, Math.min(12, Math.round((x - G) * 12 / (W - 2 * G)))); sound('pop'); dessine();
        });
        const rep = champ('Abscisse du poisson', () => valider(), 6);
        const pas = (t, d, l) => h('button', { class: 'bq-pas', type: 'button', 'aria-label': l, onclick: () => { if (fini) return; trou = Math.max(0, Math.min(12, (trou == null ? 6 : trou) + d)); dessine(); sound('pop'); } }, t);
        const go = h('button', { class: 'btn', type: 'button', onclick: () => valider() }, '✔ Valider');
        function valider() {
          if (fini || api.fini()) return;
          let ok, bad;
          if (E.lire) {
            const v = valeur(rep.c.value);
            if (v == null) { api.info.textContent = 'Tape un nombre, avec son signe s’il est négatif.'; return; }
            ok = nb(E.m).check(rep.c.value).ok; bad = v === -E.m ? 'De quel côté de zéro se trouve le poisson ?' : `${aide} Compte bien.`;
          } else {
            if (trou == null) { api.info.textContent = 'Perce d’abord un trou dans la glace.'; return; }
            ok = trou === E.i; bad = `Ton trou est en ${ecr(E.debut + trou * E.pas)}. ${aide}`;
          }
          if (!ok && !essais++) return api.essai(bad);
          fini = true; dessine(); go.remove(); outils.remove();
          if (ok) api.bon(why); else api.faux(why);
          api.stage.append(h('p', { class: `bq-lu ${ok ? 'bq-juste' : 'bq-rate'}` }, ecr(E.m)));
          api.continuer();
        }
        const outils = E.lire ? h('div', { class: 'bq-ligne' }, rep.el) : h('div', { class: 'bq-ligne' }, pas('←', -1, 'Une graduation à gauche'), pas('→', 1, 'Une graduation à droite'));
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fo-panneau-q' }, h('small', {}, E.lire ? 'Où est le poisson ?' : 'Perce le trou à l’abscisse'), h('strong', {}, E.lire ? '?' : ecr(E.m))), zone, outils, go);
        dessine();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['bq-peche'] = mount;
  MJ.GAMES['bq-peche'].epreuve = epreuve;   // pour les vérifications
  MJ.GAMES['bq-peche'].GRAD = GRAD;
})(window.MJ);
