/* Mini-jeu « L'atelier des marionnettes » (4e · Thalès, partie III) : glisser-associer.
   Une marionnette au costume triangulaire et sa copie agrandie ou réduite. La hauteur des deux est connue : elle donne le rapport k.
   On accroche les mesures de la copie : largeur × k, angle inchangé, aire × k². Deux étiquettes sont des pièges. Série de 6 sans chrono. */
(function (MJ) {
  const { h, pick, shuffle, glisser } = MJ.U;
  /* hauteur, largeur (cm), k ; aire = largeur × hauteur ÷ 2 */
  const MODELES = [[4, 3, 2], [4, 5, 2], [2, 3, 3], [4, 2, 3], [2, 2, 5], [6, 4, 2], [2, 1, 10], [10, 8, .5], [8, 6, .5], [6, 8, .5], [10, 6, .5], [5, 4, 2], [3, 4, 3]];

  function tirer([H, l, k]) {
    const a = 2 * Math.round(Math.atan(l / 2 / H) * 180 / Math.PI), A = l * H / 2, f = MJ.U.dec;
    const bons = { k: `× ${f(k)}`, l: `${f(l * k)} cm`, a: `${a}°`, A: `${f(A * k * k)} cm²` };
    const pieges = shuffle([[`${f(a * k)}°`, 'a'], [`${f(A * k)} cm²`, 'A'], [`${f(H * k - H + l)} cm`, 'l'], [`× ${f(Math.abs(H * k - H))}`, 'k']].filter(([v, c]) => v !== bons[c] && !v.includes('-') && !/^0 /.test(v) && v !== '× 0'));
    /* le piège de l'aire est toujours là, avec un autre */
    const aire = pieges.find(p => p[1] === 'A'), autre = pieges.find(p => p[1] !== 'A');
    return { H, l, k, a, A, bons, chips: [...Object.values(bons), aire[0], autre[0]] };
  }

  function mount(root, { scoreId, backHref }) {
    const O = MJ.Omb, f = O.fmt;
    let sac = [];
    /* costume triangulaire, à l'échelle : r pixels par cm */
    const pantin = (H, l, r, c) => { const w = l * r / 2, b = H * r, t = Math.min(20, 5 + b * .11), W = 230, x = W / 2, y = 196; return `<svg class="om-fig" viewBox="0 0 ${W} 204" role="img" aria-label="Marionnette au costume triangulaire"><path d="M${x} ${y - b} L${x + w} ${y} H${x - w} Z" fill="${c}" stroke="${O.INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="${x}" cy="${y - b * .45}" r="${t * .2}" fill="${O.INK}"/><circle cx="${x}" cy="${y - b * .22}" r="${t * .2}" fill="${O.INK}"/><circle cx="${x}" cy="${y - b - t * .55}" r="${t}" fill="#fff3d0" stroke="${O.INK}" stroke-width="3.5"/><path d="M${x - t * .4} ${y - b - t * .7} v.1 M${x + t * .4} ${y - b - t * .7} v.1" stroke="${O.INK}" stroke-width="${t * .26}" stroke-linecap="round"/><path d="M${x - t * .4} ${y - b - t * .2} q${t * .4} ${t * .4} ${t * .8} 0" fill="none" stroke="${O.INK}" stroke-width="2.4" stroke-linecap="round"/></svg>`; };
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 6, classe: 'om-stage', titre: 'L’atelier des marionnettes', bouton: '🪡 Première commande', titreFin: 'La troupe est au complet !', unite: ['marionnette sans faute', 'marionnettes sans faute'],
      regles: ['Chaque marionnette a une copie <strong>agrandie</strong> ou <strong>réduite</strong>. Trouve d’abord le rapport grâce aux hauteurs.', 'Glisse ensuite chaque mesure à sa place, ou touche une étiquette puis sa case. Attention à l’<strong>angle</strong> et à l’<strong>aire</strong> !'],
      tour(api) {
        if (!sac.length) { const g = shuffle(MODELES.filter(m => m[2] > 1)), r = shuffle(MODELES.filter(m => m[2] < 1)); sac = shuffle([...g.slice(0, 4), ...r.slice(0, 2)]); }
        const E = tirer(sac.pop()), r = 150 / (E.H * Math.max(1, E.k)), INFO = {
          k: `Divise la hauteur de la copie par celle du modèle : ${f(E.H * E.k)} ÷ ${E.H}.`, l: `Toutes les longueurs sont multipliées par ${f(E.k)}.`, a: 'Un agrandissement ou une réduction ne change pas les angles.', A: `L’aire est multipliée par k², c’est-à-dire par ${f(E.k)} × ${f(E.k)} = ${f(E.k * E.k)}.`
        };
        let choisi = null, rates = 0, reste = 4;
        const cases = {}, kase = c => (cases[c] = h('button', { class: 'om-case', type: 'button', 'data-c': c, 'aria-label': `Case ${{ k: 'du rapport', l: 'de la largeur', a: 'de l’angle', A: 'de l’aire' }[c]}`, onclick: () => { if (choisi) poser(c, choisi); else if (reste) api.info.innerHTML = 'Choisis d’abord une étiquette.'; } }, '?'));
        const ligne = (t, v) => h('div', { class: 'om-ligne' }, h('span', {}, t), v);
        const fiche = (titre, svg, L) => h('div', { class: 'om-fiche' }, h('h3', {}, titre), h('div', { class: 'om-pantin-zone', html: svg }), L);
        const deselect = () => { choisi = null; chips.querySelectorAll('.om-choisie').forEach(x => x.classList.remove('om-choisie')); };
        function poser(c, el) {
          const box = cases[c], v = el.dataset.v;
          if (api.fini() || !el.isConnected || box.classList.contains('om-mise')) return;
          deselect();
          if (v !== E.bons[c]) {
            const u = x => (/^×/.test(x) ? 'k' : /²/.test(x) ? 'A' : /°/.test(x) ? 'a' : 'l'), msg = u(v) !== c ? { k: 'Ici, on attend le rapport : « × … ».', l: 'Une largeur se mesure en cm.', a: 'Un angle se mesure en degrés.', A: 'Une aire se mesure en cm².' }[c] : INFO[c];
            box.classList.remove('om-non'); void box.offsetWidth; box.classList.add('om-non');
            if (!rates++) return api.essai(msg);
            MJ.U.sound('bad'); api.info.innerHTML = `<strong>Pas tout à fait…</strong> ${msg}`; return;
          }
          box.textContent = v; box.classList.add('om-mise'); el.remove(); MJ.U.sound('pop');
          if (--reste) { api.info.innerHTML = '<strong>Oui !</strong> Continue.'; return; }
          chips.remove();
          const why = `Rapport ${f(E.k)} : longueurs × ${f(E.k)}, aire × ${f(E.k)}² = ${f(E.k * E.k)}, angles inchangés.`;
          rates > 2 ? api.faux(`Trop d’erreurs, mais la copie est prête. ${why}`) : api.bon(why);
          api.continuer();
        }
        const chips = h('div', { class: 'om-chips' }, shuffle(E.chips).map(v => {
          const el = h('span', { class: 'etiquette', role: 'button', tabindex: 0, 'data-v': v }, v);
          glisser(el, { cibles: () => Object.values(cases).filter(x => !x.classList.contains('om-mise')), poser: c => poser(c.dataset.c, el), toucher: () => { deselect(); choisi = el; el.classList.add('om-choisie'); api.info.innerHTML = 'Touche maintenant sa case.'; } });
          return el;
        }));
        const v = t => h('strong', {}, t);
        api.info.innerHTML = 'Commence par le rapport. Deux étiquettes ne servent à rien !';
        api.stage.replaceChildren(
          h('div', { class: 'om-atelier' },
            fiche('Modèle', pantin(E.H, E.l, r, '#f2b632'), [ligne('Hauteur', v(`${E.H} cm`)), ligne('Largeur', v(`${E.l} cm`)), ligne('Angle en haut', v(`${E.a}°`)), ligne('Aire', v(`${f(E.A)} cm²`))]),
            h('div', { class: 'om-rapport' }, h('span', { class: 'om-fleche' }, '➜'), h('small', {}, 'rapport'), kase('k')),
            fiche(E.k > 1 ? 'Copie agrandie' : 'Copie réduite', pantin(E.H * E.k, E.l * E.k, r, '#e64980'), [ligne('Hauteur', v(`${f(E.H * E.k)} cm`)), ligne('Largeur', kase('l')), ligne('Angle en haut', kase('a')), ligne('Aire', kase('A'))])),
          chips);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['om-atelier'] = mount;
  Object.assign(MJ.GAMES['om-atelier'], { tirer, MODELES });   // pour les vérifications
})(window.MJ);
