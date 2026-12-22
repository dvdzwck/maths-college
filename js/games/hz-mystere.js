/* Mini-jeu « Le sac mystère » (3e · probabilités, partie IV : fréquence et probabilité).
   On ne voit pas le contenu du sac (10 fruits) : pioche 1, 10, 100 ou 1 000 fois avec remise et regarde la fréquence
   se rapprocher de la probabilité, puis devine la composition. Aux manches 3 et 6 : le dé du sorcier est-il truqué ?
   Les tirages sont de vrais tirages au hasard. Jeu de réflexion : 6 manches, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound, frac } = MJ.U;
  const { sac, FRUITS, nb, compte, contenu } = MJ.Proba;
  const O = '#2c3a1e', LOTS = [1, 10, 100, 1000], MAX = 20000;
  const arr = x => nb(Math.round(x * 1000) / 1000);

  /* Courbe de la fréquence en fonction du nombre de tirages (une décade par grande graduation) */
  function courbe(points, p) {
    const X = n => 44 + Math.log10(n) / Math.log10(MAX) * 340, Y = f => 160 - f * 140;
    const d = points.map(([n, f], i) => `${i ? 'L' : 'M'}${X(n).toFixed(1)} ${Y(f).toFixed(1)}`).join(' '), fin = points[points.length - 1];
    return `<svg class="hz-courbe" viewBox="0 0 400 196" role="img" aria-label="Fréquence observée selon le nombre de tirages">
      <rect x="44" y="20" width="340" height="140" fill="#fffef6"/>
      ${[0, .2, .4, .6, .8, 1].map(f => `<path d="M44 ${Y(f)} H384" stroke="#cfd9bd" stroke-width="1.5"/><text x="38" y="${Y(f) + 5}" text-anchor="end" font-size="13" font-weight="700" fill="${O}">${nb(f)}</text>`).join('')}
      ${[1, 10, 100, 1000, 10000].map(n => `<path d="M${X(n)} 20 V160" stroke="#cfd9bd" stroke-width="1.5"/><text x="${X(n)}" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="${O}">${nb(n)}</text>`).join('')}
      <text x="214" y="193" text-anchor="middle" font-size="13" font-weight="700" fill="${O}">nombre de tirages</text><text x="44" y="13" font-size="13" font-weight="700" fill="${O}">fréquence</text>
      ${p != null ? `<path d="M44 ${Y(p)} H384" stroke="#1b8a4c" stroke-width="3" stroke-dasharray="8 5"/>` : ''}
      ${d ? `<path d="${d}" fill="none" stroke="#d1432f" stroke-width="3" stroke-linejoin="round"/><circle cx="${X(fin[0])}" cy="${Y(fin[1])}" r="5" fill="#d1432f" stroke="${O}" stroke-width="2"/>` : ''}
      <path d="M44 20 V160 H384" stroke="${O}" stroke-width="3" fill="none"/></svg>`;
  }
  /* Diagramme en barres des fréquences des six faces */
  const barres = (eff, N) => `<svg class="hz-courbe" viewBox="0 0 400 196" role="img" aria-label="Fréquence de chaque face du dé">
      <rect x="44" y="20" width="340" height="140" fill="#fffef6"/>
      ${[0, .1, .2, .3, .4, .5].map(f => `<path d="M44 ${160 - f * 280} H384" stroke="#cfd9bd" stroke-width="1.5"/><text x="38" y="${165 - f * 280}" text-anchor="end" font-size="13" font-weight="700" fill="${O}">${nb(f)}</text>`).join('')}
      ${eff.map((e, i) => { const f = N ? e / N : 0, H = Math.min(.5, f) * 280; return `<rect x="${58 + i * 54}" y="${(160 - H).toFixed(1)}" width="38" height="${H.toFixed(1)}" fill="#f2a33a" stroke="${O}" stroke-width="2.5"/>${N ? `<text x="${77 + i * 54}" y="154" text-anchor="middle" font-size="12" font-weight="800" fill="${O}">${nb(Math.round(f * 100) / 100)}</text>` : ''}<text x="${77 + i * 54}" y="178" text-anchor="middle" font-size="16" font-weight="800" fill="${O}">${i + 1}</text>`; }).join('')}
      <path d="M44 ${160 - 280 / 6} H384" stroke="#1b8a4c" stroke-width="3" stroke-dasharray="8 5"/><path d="M44 20 V160 H384" stroke="${O}" stroke-width="3" fill="none"/>
      <text x="44" y="13" font-size="13" font-weight="700" fill="${O}">fréquence</text><text x="384" y="13" text-anchor="end" font-size="13" font-weight="700" fill="#1b8a4c">pointillés : 1/6 ≈ 0,17</text></svg>`;

  const lots = (onTirer, verbe) => h('div', { class: 'hz-lots' }, h('span', {}, verbe), LOTS.map(k => h('button', { class: 'hz-lot', type: 'button', onclick: () => onTirer(k) }, `× ${nb(k)}`)));

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;

    function mancheSac(api) {
      const [f, g] = shuffle(Object.keys(FRUITS)), k = rand(1, 9), points = [];
      let N = 0, succes = 0, fait = false;
      const graphe = h('div', { class: 'hz-graphe', html: courbe([]) }), etat = h('p', { class: 'hz-q', 'aria-live': 'polite' }, 'Pioche pour commencer !'), dessin = h('div', { class: 'hz-dessin', html: sac({}, { ferme: true }) });
      const tirer = lot => {
        if (fait || api.fini()) return;
        if (N + lot > MAX) { api.info.textContent = 'Le gorille est fatigué : à toi de deviner maintenant.'; return; }
        const pas = Math.max(1, lot / 25);
        for (let i = 1; i <= lot; i++) { N++; if (Math.random() < k / 10) succes++; if (i % pas === 0 || i === lot) points.push([N, succes / N]); }
        sound('pop'); graphe.innerHTML = courbe(points);
        etat.innerHTML = `${nb(succes)} ${succes > 1 ? FRUITS[f].des : FRUITS[f].un} sur ${nb(N)} tirage${N > 1 ? 's' : ''} : fréquence ${Number.isInteger(succes / N * 1000) ? '=' : '≈'} <b>${arr(succes / N)}</b>`;
      };
      const rep = h('div', { class: 'hz-nombres' }, [1, 2, 3, 4, 5, 6, 7, 8, 9].map(x => {
        const b = h('button', { class: 'hz-pierre hz-petite', type: 'button' }, String(x));
        b.addEventListener('click', () => {
          if (fait || api.fini()) return;
          if (!N) { api.info.textContent = 'Pioche d’abord quelques fruits !'; return; }
          fait = true; b.classList.add(x === k ? 'hz-ok' : 'hz-ko'); if (x !== k) rep.children[k - 1].classList.add('hz-ok');
          dessin.innerHTML = sac({ [f]: k, [g]: 10 - k }); graphe.innerHTML = courbe(points, k / 10);
          const bilan = `Le sac contient ${contenu({ [f]: k, [g]: 10 - k })} : P(${FRUITS[f].un}) = ${frac(k, 10)} = ${nb(k / 10)}, et ta fréquence sur ${nb(N)} tirage${N > 1 ? 's' : ''} est ${arr(succes / N)}.`;
          if (x === k) api.bon(bilan); else api.faux(`${bilan} ${N < 500 ? 'Avec si peu de tirages, la fréquence peut être loin de la probabilité : pioche beaucoup plus !' : 'Cherche le nombre de dixièmes le plus proche de la fréquence.'}`);
          api.continuer();
        });
        return b;
      }));
      api.stage.append(
        h('div', { class: 'hz-ligne' }, h('img', { class: 'hz-perso', src: art.img.gorille, alt: '' }), h('div', { class: 'hz-panneau' }, h('small', {}, `10 fruits cachés : des ${FRUITS[f].des} et des ${FRUITS[g].des}`), h('strong', {}, `Combien ${/^[aeiou]/.test(FRUITS[f].des) ? 'd’' : 'de '}${FRUITS[f].des} ?`))),
        h('div', { class: 'hz-atelier' }, dessin, graphe), etat, lots(tirer, 'Piocher et remettre :'), h('p', { class: 'hz-intro' }, `Nombre ${/^[aeiou]/.test(FRUITS[f].des) ? 'd’' : 'de '}${FRUITS[f].des} dans le sac :`), rep);
    }

    function mancheDe(api) {
      const truque = Math.random() < .5, face = rand(0, 5), eff = [0, 0, 0, 0, 0, 0], q = pick([.3, .35]);
      let N = 0, fait = false;
      const graphe = h('div', { class: 'hz-graphe', html: barres(eff, 0) }), etat = h('p', { class: 'hz-q', 'aria-live': 'polite' }, 'Lance le dé pour commencer !');
      const de = () => { if (!truque) return rand(0, 5); if (Math.random() < q) return face; let x; do { x = rand(0, 5); } while (x === face); return x; };
      const tirer = lot => {
        if (fait || api.fini()) return;
        if (N + lot > MAX) { api.info.textContent = 'Le dé est usé : à toi de juger maintenant.'; return; }
        for (let i = 0; i < lot; i++) { N++; eff[de()]++; }
        sound('pop'); graphe.innerHTML = barres(eff, N); etat.textContent = `${nb(N)} lancer${N > 1 ? 's' : ''}. Les fréquences se rapprochent-elles toutes de 1/6 ?`;
      };
      const choix = MJ.Explo.choix([{ html: 'Dé équilibré', bon: !truque }, { html: 'Dé truqué', bon: truque }], bon => {
        fait = true;
        const max = eff.indexOf(Math.max(...eff));
        const bilan = `${truque ? `Le dé est truqué : le ${face + 1} a pour probabilité ${nb(q)} au lieu de 1/6 ≈ 0,17.` : 'Le dé est équilibré : chaque face a pour probabilité 1/6 ≈ 0,17.'}${N ? ` Sur ${nb(N)} lancer${N > 1 ? 's' : ''}, la fréquence du ${(truque ? face : max) + 1} est ${arr(eff[truque ? face : max] / N)}.` : ''}`;
        if (bon) api.bon(bilan); else api.faux(`${bilan} ${N < 500 ? 'Il faut beaucoup plus de lancers pour juger !' : ''}`);
        api.continuer();
      }, 'hz-verdict');
      /* Pas de verdict sans avoir lancé le dé */
      choix.addEventListener('click', e => { if (!N && !fait) { e.stopPropagation(); e.preventDefault(); api.info.textContent = 'Lance d’abord le dé !'; } }, true);
      api.stage.append(
        h('div', { class: 'hz-ligne' }, h('img', { class: 'hz-perso', src: art.img.totemRouge, alt: '' }), h('div', { class: 'hz-panneau' }, h('small', {}, 'Le dé du sorcier'), h('strong', {}, 'Équilibré ou truqué ?'))),
        h('div', { class: 'hz-atelier' }, graphe), etat, lots(tirer, 'Lancer le dé :'), choix);
    }

    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'hz-mystere', titre: 'Le sac mystère', bouton: '🎲 Tenter l’expérience', unite: ['mystère résolu', 'mystères résolus'],
      consigne: 'Fais beaucoup de tirages, observe la fréquence, puis réponds.',
      regles: ['Le sac est fermé : impossible de compter les fruits. Pioche autant de fois que tu veux (on remet le fruit à chaque fois) et regarde la <strong>fréquence</strong> se rapprocher de la <strong>probabilité</strong>.',
        'Quand tu es sûr de toi, annonce le contenu du sac. Parfois, c’est le dé du sorcier qu’il faut démasquer !'],
      tour(api) { api.stage.innerHTML = ''; (++n % 3 === 0 ? mancheDe : mancheSac)(api); }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['hz-mystere'] = mount;
})(window.MJ);
