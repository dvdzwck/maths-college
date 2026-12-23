/* Mini-jeu « Le monte-charge des unités » (6e · chapitre 16, partie II) : convertir des aires.
   Quatre branches : m², dm², cm², mm². Descendre d'une branche, c'est multiplier par 100 ; monter, c'est diviser par 100.
   L'élève choisit l'opération et tape le résultat ; le monte-charge part et le tableau de conversion s'affiche. Série de 8 sans chrono, deux essais. */
(function (MJ) {
  const { h, rand, pick } = MJ.U;
  const Y = [58, 134, 210, 286];

  function mount(root, { art, scoreId, backHref }) {
    const { fmt, arr, nb } = MJ.Aire, { UN, convertir, tableau, saisie } = MJ.Cab;
    /* [valeur, rang de départ, rang d'arrivée], du plus simple au plus difficile */
    const GENS = [
      () => { const i = pick([0, 1, 2]); return [rand(2, 9), i, i + 1]; },
      () => { const i = pick([1, 2, 3]); return [rand(2, 9) * 100, i, i - 1]; },
      () => { const i = pick([0, 1, 2]); return [pick([12, 15, 20, 30]), i, i + 1]; },
      () => { const i = pick([0, 1, 2]); return [pick([1.5, 2.5, 3.2, 0.5]), i, i + 1]; },
      () => { const i = pick([1, 2, 3]); return [pick([1200, 2000, 5000, 1500]), i, i - 1]; },
      () => { const i = pick([1, 2, 3]); return [pick([250, 450, 320, 180]), i, i - 1]; },
      () => { const i = pick([0, 1]); return [rand(2, 6), i, i + 2]; },
      () => { const i = pick([1, 2]); return [pick([80, 50, 45, 25]), i, i - 1]; }
    ];
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'cb-stage', serie: 8, titre: 'Le monte-charge des unités', bouton: '🛗 En route !', titreFin: 'Toutes les livraisons sont faites !', unite: ['livraison réussie', 'livraisons réussies'],
      regles: ['Le monte-charge voyage entre les branches <strong>m²</strong>, <strong>dm²</strong>, <strong>cm²</strong> et <strong>mm²</strong>.', 'Quand il change de branche, l’aire ne change pas, mais le nombre change ! Choisis l’opération, puis tape le résultat. Rappel : <strong>1 dm² = 100 cm²</strong>.'],
      tour(api) {
        const [x, i, j] = GENS[num++ % 8](), y = convertir(x, i, j), bas = j > i, f = Math.abs(j - i) > 1 ? 10000 : 100;
        const bon = `${bas ? '×' : '÷'} ${fmt(f)}`, grand = UN[Math.min(i, j)], petit = UN[Math.max(i, j)];
        let choisi = null, fige = false;
        const cabine = (u, n, k) => `<g class="cb-cabine" style="transform:translate(0px,${Y[k] - 44}px)"><path d="M0 -60 V0" stroke="#3b2a1a" stroke-width="3"/><rect x="-48" y="0" width="96" height="46" rx="8" fill="#ffd84a" stroke="#3b2a1a" stroke-width="4"/><text class="cb-lab" y="${31}" text-anchor="middle" font-size="${n.length > 6 ? 19 : 23}">${n}</text></g>`;
        const arbre = h('div', { class: 'cb-arbre', html: `<svg viewBox="0 0 300 322" role="img" aria-label="Monte-charge sur la branche ${UN[i]}, à envoyer sur la branche ${UN[j]}">
          <path d="M46 0 L34 322 H94 L82 0 Z" fill="#8a5a36" stroke="#3b2a1a" stroke-width="4"/>
          ${UN.map((u, k) => `<path d="M70 ${Y[k] + 8} H286" stroke="#3b2a1a" stroke-width="15" stroke-linecap="round"/><path d="M70 ${Y[k] + 8} H286" stroke="${k === j ? '#58b368' : '#a86f3c'}" stroke-width="8" stroke-linecap="round"/><rect x="92" y="${Y[k] - 31}" width="66" height="32" rx="8" fill="${k === i ? '#ffd84a' : k === j ? '#bff0cf' : '#fff8e6'}" stroke="#3b2a1a" stroke-width="3"/><text x="125" y="${Y[k] - 8}" text-anchor="middle" class="cb-lab" font-size="20">${u}</text>`).join('')}
          <g transform="translate(224 0)">${cabine(UN[i], fmt(x), i)}</g></svg>` });
        const ops = ['× 10', '× 100', '÷ 10', '÷ 100', ...(f > 100 ? ['× 10 000', '÷ 10 000'] : [])].map(t => t.replace(' 000', '\u00a0000'));
        const bts = ops.map(t => h('button', { type: 'button', class: 'fo-rep cb-op', 'aria-pressed': 'false', onclick: () => { if (fige) return; choisi = t; bts.forEach(b => { b.setAttribute('aria-pressed', b.textContent === t); b.classList.remove('fo-mauvais'); }); } }, t));
        const conv = h('div', { class: 'cb-tableau' });
        const rep = saisie(api, {
          html: `${fmt(x)} ${UN[i]} = {0} ${UN[j]}`, bouton: 'Envoyer !', indice: `1 ${grand} = ${fmt(f)} ${petit}.`,
          trous: [nb(y, { [arr(bas ? x * 10 : x / 10)]: 'Pour les aires, c’est 100 d’une branche à l’autre, pas 10.', [arr(bas ? x / f : x * f)]: `Il y a ${bas ? 'plus' : 'moins'} de ${UN[j]} que de ${UN[i]}.`, [arr(bas ? x * 100 : x / 100)]: 'Le monte-charge passe deux branches : compte 100 pour chacune.' })],
          verif() {
            if (!choisi) return { attente: 'Choisis d’abord l’opération.' };
            const ok = choisi === bon;
            if (!ok) bts.find(b => b.textContent === choisi).classList.add('fo-mauvais');
            return { ok, msg: ok ? '' : `On va vers une unité plus ${bas ? 'petite : il en faut plus' : 'grande : il en faut moins'}. 1 ${grand} = ${fmt(f)} ${petit}.` };
          },
          pourquoi: `1 ${grand} = ${fmt(f)} ${petit}, donc ${fmt(x)} ${bon} = ${fmt(y)}.`,
          fin() {
            fige = true;
            bts.forEach(b => { b.disabled = true; b.classList.toggle('fo-bon', b.textContent === bon); });
            const c = arbre.querySelector('.cb-cabine');
            c.style.transform = `translate(0px,${Y[j] - 44}px)`;
            const t = c.querySelector('text'); t.textContent = fmt(y); t.setAttribute('font-size', fmt(y).length > 6 ? 19 : 23);
            conv.innerHTML = tableau(x, i, j);
          }
        });
        api.stage.dataset.rep = fmt(y); api.stage.dataset.op = bon;
        api.stage.replaceChildren(
          h('div', { class: 'cb-ordre', html: `Livraison : <strong>${fmt(x)} ${UN[i]}</strong> à convertir en <strong>${UN[j]}</strong>.` }),
          h('div', { class: 'cb-deux' }, arbre, h('div', { class: 'cb-panneau' }, h('div', { class: 'cb-ops', role: 'group', 'aria-label': 'Opération' }, bts), rep, conv)));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['cb-lift'] = mount;
})(window.MJ);
