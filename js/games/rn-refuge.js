/* Mini-jeu « Le refuge le plus proche » (6e · arrondi, partie II : l'arrondi sur une droite graduée).
   Le sentier est une droite graduée, avec un refuge à chaque bout (4,3 et 4,4 par exemple).
   L'élève place le randonneur à l'abscisse demandée, puis l'envoie au refuge le plus proche : c'est l'arrondi.
   Au milieu, on choisit par convention la valeur par excès. Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { ecr } = MJ.Dec;
  const { A, defaut, exces, arrondi, pourquoi } = MJ.Arr;
  const W = 640, G = 62, H = 272, SOL = 178;
  const X = i => G + i * (W - 2 * G) / 10;

  /* { m : position en millièmes, p : précision } ; un petit intervalle vaut p / 10 */
  const autour = (p, dmin, dmax, i) => ({ p, m: rand(dmin, dmax) * p + i * p / 10 });
  const GENS = [
    () => autour(1000, 1, 12, pick([1, 2, 3, 4])), () => autour(1000, 1, 12, pick([6, 7, 8, 9])),
    () => autour(100, 11, 89, pick([1, 2, 3, 4])), () => autour(100, 11, 89, pick([6, 7, 8, 9])),
    () => autour(pick([1000, 100]), 12, 28, 5),                       // exactement au milieu
    () => autour(10, 101, 890, pick([2, 3, 4, 6, 7, 8])),
    () => autour(10000, 11, 89, pick([1, 2, 3, 4, 6, 7, 8, 9])),      // entiers, à la dizaine
    () => autour(100000, 11, 48, pick([2, 3, 4, 6, 7, 8]))            // entiers, à la centaine
  ];

  function scene(art, E, pos, etat) {
    const a = defaut(E.m, E.p), b = exces(E.m, E.p);
    let s = `<svg class="rn-sentier" viewBox="0 0 ${W} ${H}" role="img" aria-label="Sentier gradué du refuge ${ecr(a)} au refuge ${ecr(b)}"><rect width="${W}" height="${H}" fill="#cdebf8"/>
      ${art.mont(210, 142, 130, 104, '#b9ccd6')}${art.mont(420, 142, 150, 124, '#b9ccd6')}<path d="M0 140Q160 112 320 134T640 126V${H}H0Z" fill="#8cc968"/>${art.sapin(196, 158, .62)}${art.sapin(452, 156, .7)}
      <path d="M0 ${SOL}H${W}" stroke="#26352b" stroke-width="25"/><path d="M0 ${SOL}H${W}" stroke="#ecd29b" stroke-width="18"/>`;
    for (let i = 0; i <= 10; i++) s += `<path d="M${X(i)} ${SOL - (i % 5 ? 9 : 13)}V${SOL + (i % 5 ? 9 : 13)}" stroke="#26352b" stroke-width="${i % 5 ? 3 : 5}"/>`;
    s += art.refuge(G, SOL - 12, 1.02, ecr(a)) + art.refuge(W - G, SOL - 12, 1.02, ecr(b), '#2f7fb8');
    s += [[0, a], [10, b]].map(([i, v]) => `<text x="${X(i)}" y="${SOL + 40}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="27" fill="#26352b">${ecr(v)}</text>`).join('');
    if (pos != null) {
      const x = X(pos), but = etat ? X(etat === 'g' ? 0 : 10) : null;
      if (but != null) s += `<path d="M${x} ${SOL + 66}H${but}" stroke="#d8322a" stroke-width="5" stroke-dasharray="9 7"/><path d="M${but} ${SOL + 66}l${etat === 'g' ? 15 : -15} -9v18z" fill="#d8322a"/>`;
      s += `<path d="M${x} ${SOL + 14}l-8 13h16z" fill="#d8322a"/><g class="rn-marche" ${but != null ? `style="--dx:${(but - x) * .8}px"` : ''}><image href="${art.img.randonneur}" x="${x - 34}" y="${SOL - 96}" width="68" height="94"/></g>`;
    }
    return s + '</svg>';
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'rn-stage', titre: 'Le refuge le plus proche', bouton: '🥾 En route !', unite: ['randonneur à l’abri', 'randonneurs à l’abri'], titreFin: 'Tous à l’abri avant la nuit !',
      regles: ['Le sentier est gradué, avec un refuge à chaque bout. <strong>Place le randonneur</strong> à la bonne graduation.',
        'Envoie-le ensuite au <strong>refuge le plus proche</strong> : c’est l’arrondi. S’il est exactement au milieu, il va par convention au refuge du plus grand nombre. Tu as deux essais.'],
      tour(api) {
        if (!sac.length) sac = shuffle(GENS);
        const E = sac.pop()(), a = defaut(E.m, E.p), b = exces(E.m, E.p), pas = E.p / 10, cible = (E.m - a) / pas;
        let pos = null, etape = 1, essais = 0, fini = false;
        api.info.textContent = 'Touche le sentier pour placer le randonneur, puis valide.';
        const zone = h('div', { class: 'rn-zone rn-viser' });
        const dessine = etat => { zone.innerHTML = scene(art, E, pos, etat); };
        const mettre = i => { if (etape !== 1 || fini) return; pos = Math.max(0, Math.min(10, i)); go.disabled = false; sound('pop'); dessine(); };
        zone.addEventListener('pointerdown', e => {
          if (etape !== 1) return;
          e.preventDefault();
          const r = zone.firstElementChild.getBoundingClientRect();
          mettre(Math.round(((e.clientX - r.left) * W / r.width - G) * 10 / (W - 2 * G)));
        });
        const fleche = (t, d, l) => h('button', { class: 'rn-pas', type: 'button', 'aria-label': l, onclick: () => mettre(pos == null ? (d > 0 ? 0 : 10) : pos + d) }, t);
        const go = h('button', { class: 'btn', type: 'button', disabled: true, onclick: () => placer() }, '✔ Il est là');
        const bas = h('div', { class: 'rn-bas' }, fleche('←', -1, 'Une graduation à gauche'), go, fleche('→', 1, 'Une graduation à droite'));
        const aidePas = `Entre ${ecr(a)} et ${ecr(b)}, un petit intervalle vaut ${ecr(pas)}.`;

        function placer() {
          if (etape !== 1 || pos == null || api.fini()) return;
          const ok = pos === cible;
          if (!ok && !essais++) return api.essai(`Ici, c’est ${ecr(a + pos * pas)}. ${aidePas}`);
          if (!ok) { fini = true; pos = cible; return finir(false, `${aidePas} ${pourquoi(E.m, E.p)}`); }
          etape = 2; sound('good'); zone.classList.remove('rn-viser');
          api.info.innerHTML = `<strong>Bien placé !</strong> Vers quel refuge doit-il aller ?`;
          bas.innerHTML = '';
          [[a, 'g'], [b, 'd']].forEach(([v]) => bas.append(h('button', { class: 'fo-rep rn-vers', type: 'button', onclick: e => aller(v, e.currentTarget) }, h('small', {}, 'Refuge'), ecr(v))));
        }
        function aller(v, bt) {
          if (fini || api.fini()) return;
          const ok = v === arrondi(E.m, E.p);
          if (!ok && !essais++) { bt.disabled = true; bt.classList.add('fo-mauvais'); return api.essai(cible === 5 ? 'Il est exactement au milieu : que dit la convention ?' : `Compte les intervalles : ${cible} d’un côté, ${10 - cible} de l’autre.`); }
          fini = true;
          finir(ok, pourquoi(E.m, E.p));
        }
        function finir(ok, why) {
          etape = 3; zone.classList.remove('rn-viser');
          dessine(arrondi(E.m, E.p) === a ? 'g' : 'd');
          bas.innerHTML = '';
          bas.append(h('p', { class: `rn-lu ${ok ? 'rn-juste' : 'rn-rate'}` }, `${ecr(E.m)} ≈ ${ecr(arrondi(E.m, E.p))} ${A[E.p]}`));
          if (ok) api.bon(why); else api.faux(why);
          api.continuer();
        }
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'rn-panneau' }, h('small', {}, `Arrondir ${A[E.p]}`), h('strong', {}, `Le randonneur est à ${ecr(E.m)}`)), zone, bas);
        dessine();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['rn-refuge'] = mount;
  MJ.GAMES['rn-refuge'].GENS = GENS;   // pour les vérifications
})(window.MJ);
