/* Mini-jeu « Les masques à compléter » (6e · symétrie axiale, parties I et II).
   Un masque en carreaux de couleur : une moitié est finie, il manque des carreaux de l'autre côté de l'axe. On choisit une couleur et on peint.
   Série de 6 masques sans chrono, deux essais par masque. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const COUL = { R: ['#e64980', 'rose'], J: ['#ffd43b', 'jaune'], T: ['#20b2a6', 'turquoise'], V: ['#7b3fb5', 'violet'] };
  /* Moitié gauche de chaque masque : 7 lignes de 5 carreaux, la 5e colonne touche l'axe */
  const MASQUES = {
    'le loup': 'V..../VVR../VRRRJ/R..RJ/RR.RR/.RRRV/..RV.', 'le chat': 'T..../TT.../TRTTT/TT..T/TT..T/.TTTR/..TJT', 'le roi': 'J...J/JJ.JJ/JRJJR/RRRRR/R..RR/RRRRJ/.RRJJ',
    'le papillon': 'TT.../TVT../TVVT./T..TV/.TTTV/.JT.J/J...J', 'le soleil': 'J..J./.JJJJ/JJVJJ/.J..J/JJJJV/.JRRR/J..JR', 'le dragon': 'VV.../VTV../.VVVV/.V..V/VVVVJ/.VJRR/..VVV'
  };
  const cle = (i, j) => `${i},${j}`;

  /* Renvoie { nom, horiz, L, H, but: { "col,lig": couleur }, manque: Set } */
  function tirer(nom, horiz) {
    const M = MASQUES[nom].split('/'), but = {}, cote = pick([0, 1]);
    M.forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') [i, 9 - i].forEach(x => { but[horiz ? cle(j, x) : cle(x, j)] = c; }); }));
    const moitie = Object.keys(but).filter(k => { const x = +k.split(',')[horiz ? 1 : 0]; return cote ? x > 4 : x < 5; });
    return { nom, horiz, L: horiz ? 7 : 10, H: horiz ? 10 : 7, but, manque: new Set(shuffle(moitie).slice(0, rand(6, 8))) };
  }

  function mount(root, { scoreId, backHref }) {
    const { T, ecoute } = MJ.Ciel, { VIOLET } = MJ.Sym;
    const noms = shuffle(Object.keys(MASQUES)), sens = shuffle([true, true, false, false, false]).concat(false);   // on commence par un axe vertical
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 6, classe: 'ca-stage', titre: 'Les masques à compléter', bouton: '🎨 Sortir les pinceaux', titreFin: 'Tous les masques sont prêts !', unite: ['masque réussi', 'masques réussis'],
      consigne: T('Complète le masque pour qu’il soit symétrique par rapport à $(d)$.'),
      regles: ['Il manque des carreaux d’un seul côté de l’axe <strong>(d)</strong>. Choisis une couleur, puis touche les carreaux à peindre.', 'Chaque carreau a son symétrique <strong>juste en face</strong>, à la <strong>même distance</strong> de l’axe et de la même couleur.'],
      tour(api) {
        const E = tirer(noms[num % 6], sens[sens.length - 1 - num % 6]); num++;
        const K = 40, X = 16, W = E.L * K + 2 * X, HH = E.H * K + 2 * X, peint = {}, c = 5 * K + X;
        let coul = 'R', essais = 0, fait = false;
        const zone = h('div', { class: 'ca-zone ' + (E.horiz ? 'ca-haute' : 'ca-masque') });
        let s = '';
        for (let j = 0; j < E.H; j++) for (let i = 0; i < E.L; i++) {
          const k = cle(i, j), donne = E.but[k] && !E.manque.has(k);
          s += `<rect x="${X + i * K}" y="${X + j * K}" width="${K}" height="${K}" class="ca-carreau${donne ? '' : ' ca-libre'}" fill="${donne ? COUL[E.but[k]][0] : '#fff'}"${donne ? '' : ` data-p="${k}" role="button" tabindex="0" aria-label="carreau colonne ${i + 1}, ligne ${j + 1}"`}/>`;
        }
        zone.innerHTML = `<svg viewBox="0 0 ${W} ${HH}" role="group" aria-label="Le masque « ${E.nom} » en carreaux, à compléter">${s}<path d="${E.horiz ? `M2 ${c} H${W - 2}` : `M${c} 2 V${HH - 2}`}" stroke="${VIOLET}" stroke-width="6" stroke-linecap="round" pointer-events="none"/><text x="${E.horiz ? W - 22 : c + 20}" y="${E.horiz ? c - 8 : 20}" text-anchor="middle" font-size="20" fill="${VIOLET}" class="cf-nom jk-t" pointer-events="none">(d)</text></svg>`;
        const case_ = k => zone.querySelector(`[data-p="${k}"]`);
        const pots = Object.entries(COUL).map(([k, [f, n]]) => h('button', { class: 'ca-pot', type: 'button', style: `--pot:${f}`, 'data-c': k, 'aria-label': n, title: n, onclick: () => choisir(k) }));
        const gomme = h('button', { class: 'ca-pot ca-gomme', type: 'button', 'data-c': '', title: 'gomme', 'aria-label': 'gomme', onclick: () => choisir('') }, '🧽');
        const compte = h('span', { class: 'ca-compte', 'aria-live': 'polite' }), ok = h('button', { class: 'btn', type: 'button', onclick: verifier }, 'Vérifier');
        const outils = h('div', { class: 'ca-outils' }, ...pots, gomme, compte, ok);
        function choisir(k) { coul = k; [...pots, gomme].forEach(b => b.setAttribute('aria-pressed', b.dataset.c === k)); }
        const maj = () => { const n = Object.keys(peint).length; compte.textContent = `${n} sur ${E.manque.size}`; ok.disabled = fait || n !== E.manque.size; };
        ecoute(zone, k => {
          if (fait || api.fini()) return;
          const r = case_(k); r.classList.remove('ca-faute');
          if (!coul || peint[k] === coul) { delete peint[k]; r.setAttribute('fill', '#fff'); } else { peint[k] = coul; r.setAttribute('fill', COUL[coul][0]); }
          maj();
        });
        function verifier() {
          if (fait || api.fini()) return;
          const rates = Object.keys(peint).filter(k => E.but[k] !== peint[k]);
          rates.forEach(k => case_(k).classList.add('ca-faute'));
          if (rates.length && !essais++) return api.essai(rates.length > 1 ? `${rates.length} carreaux entourés ne sont pas bien placés ou n’ont pas la bonne couleur.` : 'Un carreau entouré n’est pas bien placé ou n’a pas la bonne couleur.');
          fait = true; maj();
          rates.forEach(k => { if (!E.but[k]) case_(k).setAttribute('fill', '#fff'); });
          E.manque.forEach(k => { const r = case_(k); if (peint[k] !== E.but[k]) r.classList.add('ca-corrige'); r.setAttribute('fill', COUL[E.but[k]][0]); });
          zone.querySelectorAll('[data-p]').forEach(r => { r.classList.remove('ca-libre'); r.removeAttribute('tabindex'); });
          const why = T(`Chaque carreau est à la même distance de $(d)$ que son symétrique, juste en face.`);
          rates.length ? api.faux(why) : api.bon(`Tu as terminé « ${E.nom} ». ${why}`);
          outils.remove(); api.continuer();
        }
        choisir('R'); maj();
        api.stage.replaceChildren(zone, outils);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ca-masque'] = mount;
  Object.assign(MJ.GAMES['ca-masque'], { tirer, MASQUES });   // pour les vérifications
})(window.MJ);
