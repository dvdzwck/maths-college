/* Mini-jeu « La presse à fractions » (4e · arithmétique, partie IV : fraction irréductible).
   Une fraction passe sous la presse : chaque touche ÷ 2, ÷ 3, ÷ 5 ou ÷ 7 divise le numérateur ET le dénominateur.
   On s'arrête quand la fraction est irréductible. Après une erreur, les facteurs premiers s'affichent en bonbons.
   Jeu de réflexion : 8 fractions sans chrono ; une erreur est rattrapable. */
(function (MJ) {
  const { h, shuffle, sound, gcd, frac } = MJ.U;
  const NIV = [
    [[6, 9], [10, 15], [14, 21], [9, 12], [15, 25], [21, 28], [10, 14]],
    [[12, 18], [20, 30], [8, 12], [18, 27], [30, 42], [12, 30], [28, 42], [18, 24], [20, 50]],
    [[24, 36], [30, 45], [45, 60], [60, 84], [36, 60], [42, 70], [84, 140], [40, 60]],
    [[8, 15], [9, 14], [15, 28], [10, 21], [9, 20], [14, 25]]   // déjà irréductibles
  ];
  const serie = () => { const s = NIV.map(shuffle); return [s[0][0], s[0][1], s[1][0], ...shuffle([s[1][1], s[3][0], s[1][2]]), s[2][0], s[2][1]]; };

  function mount(root, { scoreId, backHref }) {
    let L = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'bb-stage', titre: 'La presse à fractions', bouton: '⚙️ Allumer la presse', titreFin: 'La presse refroidit !', unite: ['fraction simplifiée', 'fractions simplifiées'],
      consigne: 'Presse la fraction jusqu’à ce qu’elle soit irréductible.',
      regles: ['Chaque touche divise le <strong>numérateur et le dénominateur</strong> par un même nombre premier. Il faut donc que ce soit un <strong>diviseur commun</strong>.', 'Quand il n’y a plus de facteur commun, la fraction est <strong>irréductible</strong> : appuie sur le bouton vert. Attention, certaines le sont dès le départ !'],
      tour(api) {
        const { facteurs } = MJ.Arith, { rangee, indices, communs } = MJ.Bonb;
        if (!L.length) L = serie();
        const [N, D] = L.shift(), par = []; let a = N, c = D, rates = 0, fait = false;
        const chaine = h('div', { class: 'bb-chaine', 'aria-live': 'polite' }), aide = h('div', { class: 'bb-aide' });
        const montre = () => { chaine.innerHTML = [[N, D], ...par.map((p, i) => { const q = par.slice(0, i + 1).reduce((x, y) => x * y, 1); return [N / q, D / q]; })].map(([x, y], i, t) => `<span class="bb-frac${i === t.length - 1 ? ' bb-courante' : ''}">${frac(x, y)}</span>`).join('<i>=</i>'); };
        /* Les facteurs en bonbons : ceux déjà simplifiés sont barrés */
        const facs = () => { const fn = facteurs(N), fd = facteurs(D), pn = indices(fn, par), pd = indices(fd, par); aide.innerHTML = `<span><b>${N}</b> = ${rangee(fn, { parti: i => pn.has(i) })}</span><span><b>${D}</b> = ${rangee(fd, { parti: i => pd.has(i) })}</span>`; };
        const erreur = msg => {
          if (!rates++) { facs(); return api.essai(msg); }
          communs(a, c).forEach(p => { par.push(p); a /= p; c /= p; });
          finir(false, msg);
        };
        const finir = (ok, msg) => {
          fait = true; montre(); facs(); chaine.lastElementChild.classList.add('bb-ok');
          [...touches, irr].forEach(b => { b.disabled = true; });
          const why = par.length ? `${frac(N, D)} = ${frac(a, c)} : ${a} et ${c} n’ont que 1 comme diviseur commun.` : `${frac(N, D)} était déjà irréductible : aucun facteur commun.`;
          ok ? api.bon(why) : api.faux(`${msg} ${why}`); api.continuer();
        };
        const presser = p => {
          if (fait || api.fini()) return;
          if (a % p || c % p) return erreur(a % p && c % p ? `${p} ne divise ni ${a} ni ${c}.` : `${p} divise ${a % p ? c : a}, mais pas ${a % p ? a : c}.`);
          a /= p; c /= p; par.push(p); sound('pop'); montre(); if (aide.innerHTML) facs();
          chaine.lastElementChild.classList.add('bb-presse');
          api.info.innerHTML = `On a divisé en haut et en bas par ${p}. Est-ce fini ?`;
        };
        const touches = [2, 3, 5, 7].map(p => h('button', { class: 'bb-perle bb-touche', type: 'button', style: `--c:${MJ.Bonb.couleur(p)}`, 'aria-label': `Diviser par ${p}`, onclick: () => presser(p) }, `÷ ${p}`));
        const irr = h('button', { class: 'bb-action bb-vert', type: 'button', onclick: () => {
          if (fait || api.fini()) return;
          const g = gcd(a, c); if (g > 1) return erreur(`${a} et ${c} ont encore un diviseur commun${rates ? ` : ${facteurs(g)[0]}` : ''}.`);
          finir(true, '');
        } }, 'Irréductible !');
        api.stage.replaceChildren(h('div', { class: 'bb-plateau' }, h('div', { class: 'bb-piston', 'aria-hidden': 'true' }), chaine), aide, h('div', { class: 'bb-actions' }, touches, irr), MJ.Bonb.echo(api));
        montre();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['bb-presse'] = mount;
  Object.assign(MJ.GAMES['bb-presse'], { serie });   // pour les vérifications
})(window.MJ);
