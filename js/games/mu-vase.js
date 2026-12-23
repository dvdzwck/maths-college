/* Mini-jeu « Le vase brisé » (6e · nombres entiers, partie III : décomposer un nombre).
   Le nombre du vase est la somme de ses morceaux (6 × 10 000, 4 × 10…). L'élève choisit les bons morceaux parmi six et recolle le vase.
   Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, rand, shuffle, sound, pick } = MJ.U;
  const { ecr, morceaux, decomp } = MJ.Ent;
  const O = '#3a2216', TONS = ['#d9713c', '#c65a2b', '#e08a50', '#b84e24'];

  const c = () => rand(1, 9);
  const GENS = [
    () => c() * 1000 + c() * 100, () => c() * 1000 + c() * 10, () => c() * 10000 + c() * 10,
    () => c() * 1000 + c() * 100 + c(), () => c() * 10000 + c() * 1000 + c() * 10, () => c() * 10000 + c() * 100 + c(),
    () => c() * 100000 + c() * 1000 + c() * 10, () => c() * 10000 + c() * 1000 + c() * 100 + c()
  ];
  /* Six morceaux : les bons, et des pièges (même chiffre à un autre rang) */
  function tirer(n) {
    const bons = morceaux(n), cle = ([a, p]) => `${a}×${p}`, vus = new Set(bons.map(cle)), pieges = [];
    shuffle(bons.flatMap(([a, p]) => [[a, p * 10], [a, p / 10], [a, p * 100], [a % 9 + 1, p]])).forEach(m => { if (m[1] >= 1 && m[1] <= 100000 && !vus.has(cle(m))) { vus.add(cle(m)); pieges.push(m); } });
    return shuffle([...bons, ...pieges.slice(0, 6 - bons.length)]);
  }
  /* Le vase en k bandes : les bandes présentes sont en terre cuite, les autres en pointillés */
  const FORME = 'M70 14H130Q138 14 136 24Q126 44 128 58Q178 84 172 132Q166 186 126 212L132 230H68L74 212Q34 186 28 132Q22 84 72 58Q74 44 64 24Q62 14 70 14Z';
  function vase(k, pris, etat) {
    const H = 222 / k; let s = '', traits = '', mots = '';
    const bord = i => { const y = 10 + i * H; return `L20 ${y}L60 ${y + (i % 2 ? 9 : -9)}L100 ${y + (i % 2 ? -8 : 8)}L140 ${y + (i % 2 ? 9 : -9)}L180 ${y}`; };
    const inv = i => { const y = 10 + i * H; return `L180 ${y}L140 ${y + (i % 2 ? 9 : -9)}L100 ${y + (i % 2 ? -8 : 8)}L60 ${y + (i % 2 ? 9 : -9)}L20 ${y}`; };
    for (let i = 0; i < k; i++) {
      const haut = i ? bord(i) : 'L20 0L180 0', bas = i < k - 1 ? inv(i + 1) : 'L180 240L20 240', on = i < pris.length;
      s += `<path d="M20 ${i ? 10 + i * H : 0}${haut}${bas}Z" fill="${on ? TONS[i % 4] : '#fff8'}" class="${on ? 'mu-bande' : ''}"/>`;
      if (i) traits += `<path d="M20 ${10 + i * H}${bord(i)}" fill="none" stroke="${O}" stroke-width="${etat === 'colle' ? 1.5 : 4}"/>`;
      if (on) mots += `<text x="100" y="${10 + (i + .5) * H + 7}" text-anchor="middle" class="mu-vtxt">${pris[i][0]} × ${ecr(pris[i][1])}</text>`;
    }
    return `<svg viewBox="0 0 200 246" role="img" aria-label="Vase : ${pris.length} morceau${pris.length > 1 ? 'x' : ''} sur ${k}"><defs><clipPath id="mu-clip"><path d="${FORME}"/></clipPath></defs>
      <path d="M66 62C10 40 6 100 36 112M134 62C190 40 194 100 164 112" fill="none" stroke="${O}" stroke-width="15"/><path d="M66 62C10 40 6 100 36 112M134 62C190 40 194 100 164 112" fill="none" stroke="#c65a2b" stroke-width="8"/>
      <g clip-path="url(#mu-clip)">${s}${traits}</g><path d="${FORME}" fill="none" stroke="${O}" stroke-width="5"${etat === 'colle' ? '' : ' stroke-dasharray="9 6"'}/>${mots}</svg>`;
  }

  function mount(root, { scoreId, backHref }) {
    let i = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'mu-stage', titre: 'Le vase brisé', bouton: '🏺 Prendre la colle', unite: ['vase recollé', 'vases recollés'], titreFin: 'Tous les vases sont réparés !',
      consigne: 'Choisis les morceaux dont la somme est le nombre du vase.',
      regles: ['Chaque vase porte un nombre, mais il est cassé ! Touche ou glisse les <strong>bons morceaux</strong> : leur somme doit être le nombre du vase.',
        'Attention aux morceaux qui se ressemblent : 4 × 10 n’est pas 4 × 100. Tu as deux essais.'],
      tour(api) {
        const n = GENS[i++ % GENS.length](), k = morceaux(n).length, P = tirer(n);
        let essais = 0, fini = false, pris = [];
        const zone = h('div', { class: 'mu-vase' }), go = h('button', { class: 'btn', type: 'button', onclick: () => coller() }, '🧴 Recoller');
        const bts = P.map(m => {
          const b = h('button', { class: 'mu-morceau', type: 'button', 'aria-pressed': 'false' }, `${m[0]} × ${ecr(m[1])}`);
          MJ.U.glisser(b, { cibles: () => [zone], poser: () => { if (!pris.includes(m)) basculer(m); }, toucher: () => basculer(m) });
          return b;
        });
        function basculer(m) {
          if (fini) return;
          if (pris.includes(m)) pris = pris.filter(x => x !== m);
          else if (pris.length >= k) { api.info.innerHTML = `Ce vase a ${k} morceaux. Touche un morceau choisi pour l’enlever.`; return; }
          else pris.push(m);
          sound('pop'); voir();
        }
        function voir(etat) {
          pris.sort((a, b) => b[1] - a[1]);
          zone.innerHTML = vase(k, pris, etat);
          bts.forEach((b, j) => { const on = pris.includes(P[j]); b.classList.toggle('mu-pris', on); b.setAttribute('aria-pressed', on); });
          go.disabled = pris.length < k;
        }
        function coller() {
          if (fini || api.fini() || pris.length < k) return;
          const t = pris.reduce((a, [x, p]) => a + x * p, 0), ok = t === n, why = `${ecr(n)} = <strong>${decomp(n)}</strong>.`;
          if (!ok && !essais++) { zone.classList.remove('shake'); void zone.offsetWidth; zone.classList.add('shake'); return api.essai(`Tes morceaux font ${ecr(t)}. Il faut ${ecr(n)}.`); }
          fini = true; pris = P.filter(([x, p]) => Math.floor(n / p) % 10 === x); voir('colle'); go.remove();
          bts.forEach(b => { b.disabled = true; });
          if (ok) api.bon(why); else api.faux(why);
          api.continuer();
        }
        api.stage.innerHTML = '';
        api.stage.append(h('p', { class: 'mu-cartel' }, h('small', {}, `Vase en ${k} morceaux`), h('strong', { class: 'mu-gros' }, ecr(n))), h('div', { class: 'mu-atelier' }, zone, h('div', { class: 'mu-morceaux' }, bts)), go);
        voir();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mu-vase'] = mount;
  Object.assign(MJ.GAMES['mu-vase'], { GENS, tirer });   // pour les vérifications
})(window.MJ);
