/* Mini-jeu « Le pont de sapin » (3e · problèmes ouverts : Thalès, trigonométrie et Pythagore pour mesurer une hauteur).
   La cime du sapin est dans la brume. On calcule sa hauteur avec une ombre, un miroir, un angle ou une corde,
   puis on plante le drapeau là où la cime va tomber. Le sapin tombe : sa hauteur devient une distance au sol.
   Jeu de réflexion : 8 sapins, deux essais chacun. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;
  const { nb, u, tri, miroir, ombre, OMBRES, MIROIRS, sac } = MJ.Vik;
  const K = 21, MAX = 17;      // pixels par mètre, longueur du terrain

  const NUAGE = [[60, 40, 52], [22, 62, 34], [100, 58, 36], [42, 92, 30], [76, 94, 30], [112, 88, 24], [12, 90, 22]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');   // brume qui cache la cime
  const TAN = [[31, .6, 10], [31, .6, 20], [35, .7, 10], [37, .75, 12], [37, .75, 8], [37, .75, 16], [45, 1, 9], [22, .4, 20], [45, 1, 13]];
  const CORDE = [[6, 8, 10], [12, 9, 15], [8, 6, 10], [5, 12, 13], [8, 15, 17]];
  /* Chaque mesure : { H, fig, t, why } */
  const M = {
    ombre: () => { const [p, q, G, H] = pick(OMBRES); return { H, outil: 'Thalès', fig: ombre({ dP: q, hP: p, dG: Math.min(G, q * 4.5), labels: { hP: u(p), dP: u(q), dG: u(G), hG: '?' } }), t: 'Au soleil, le bâton et le sapin sont verticaux.', aide: `Combien de fois l’ombre du sapin est-elle plus longue que celle du bâton ?`, why: `Thalès : ${nb(G)} ÷ ${nb(q)} = ${nb(G / q)}, et ${nb(p)} × ${nb(G / q)} = ${H} m.` }; },
    miroir: () => { const [q, y, G, H] = pick(MIROIRS); return { H, outil: 'triangles semblables', fig: miroir({ p: y / q, lab: { hP: u(y), dP: u(q), dG: u(G), hG: '?' } }), t: 'Sven voit la cime dans le miroir M : les deux triangles sont semblables.', aide: 'Les longueurs des deux triangles sont proportionnelles : SC ÷ PO = MS ÷ MP.', why: `SC = ${nb(y)} × ${nb(G)} ÷ ${nb(q)} = ${H} m.` }; },
    angle: () => { const [a, t, b] = pick(TAN), H = Math.round(b * t * 100) / 100; return { H, outil: 'trigonométrie', fig: tri({ b, h: H, decor: 'sapin', lien: 'vue', lab: { b: u(b), a: `${a}°`, h: '?' } }), t: `Sven vise la cime depuis le sol. tan ${a}° ${a === 45 ? '=' : '≈'} ${nb(t)}`, aide: `tan ${a}° = hauteur ÷ ${b}.`, why: `Hauteur = ${b} × tan ${a}° ${a === 45 ? '=' : '≈'} ${b} × ${nb(t)} = ${nb(H)} m.` }; },
    corde: () => { const [b, H, c] = pick(CORDE); return { H, outil: 'Pythagore', fig: tri({ b, h: H, decor: 'sapin', lien: 'corde', lab: { b: u(b), c: u(c), h: '?' } }), t: 'Une corde tendue relie la cime au sol.', aide: `Le triangle est rectangle au pied du sapin : hauteur² = ${c}² − ${b}².`, why: `Pythagore : ${c * c} − ${b * b} = ${H * H} = ${H}².` }; }
  };

  function mount(root, { art, scoreId, backHref }) {
    let file = [], dernier = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'vk-stage vk-foret', titre: 'Le pont de sapin', bouton: '🪓 Au travail !', unite: ['pont réussi', 'ponts réussis'], titreFin: 'La rivière est franchie !',
      consigne: 'Calcule la hauteur du sapin, puis plante le drapeau là où la cime va tomber.',
      regles: ['La cime du sapin est cachée dans la brume : calcule sa hauteur avec la figure (ombre, miroir, angle ou corde).', 'Ensuite, plante le <strong>drapeau</strong> à la bonne distance et abats le sapin : la cime doit tomber pile dessus ! Tu as deux essais.'],
      tour(api) {
        if (!file.length) file = [...shuffle(Object.keys(M)), ...shuffle(Object.keys(M))];
        const type = file.shift(); let E; do { E = M[type](); } while (E.H === dernier); dernier = E.H;
        let x = 0, essais = 0, vol = false, fini = false;
        const X = m => 60 + m * K, H = E.H * K, W = X(MAX) + 26;
        const graduations = Array.from({ length: MAX + 1 }, (_, m) => `<path d="M${X(m)} 232 v${m % 5 ? 7 : 12}" stroke="#2b2018" stroke-width="${m % 5 ? 1.8 : 3}"/>${m % 5 ? '' : `<text x="${X(m)}" y="262" text-anchor="middle" class="vk-t" font-size="17" fill="#2b2018">${m} m</text>`}`).join('');
        const scene = h('div', { class: 'vk-clairiere', html: `<svg viewBox="0 0 ${W} 272" role="img" aria-label="Un sapin au bord d’une rivière, sur un sol gradué en mètres"><rect width="${W}" height="272" fill="#d5edf5"/><path d="M0 200 L90 120 L170 196 L270 104 L380 200 Z" fill="#a9c4d2"/><path d="M0 190 H${W} V272 H0 Z" fill="#8fc26b"/><path d="M${X(1.6)} 190 h${3 * K} l10 40 h${-3 * K - 20} Z" fill="#3f93b5"/><path d="M${X(1.8)} 206 q10 -7 20 0 t20 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>
          <g class="vk-drapeau"><path d="M0 230 V176" stroke="#7a4a24" stroke-width="5" stroke-linecap="round"/><path d="M2 177 h26 l-7 9 7 9 h-26 Z" fill="#c8362e" stroke="#2b2018" stroke-width="2.4" stroke-linejoin="round"/></g>
          <g class="vk-arbre" style="transform-origin:${X(0)}px 226px"><image href="${art.img.sapin}" x="${X(0) - 34}" y="${226 - H}" width="68" height="${H}" preserveAspectRatio="none"/></g>
          <g class="vk-brume"><g fill="#f3fafc" stroke="#9cc3d1" stroke-width="5">${NUAGE}</g><g fill="#f3fafc">${NUAGE}</g><text x="62" y="62" text-anchor="middle" class="vk-t" font-size="40" fill="#b3202c">?</text></g>
          <path d="M0 232 H${W}" stroke="#2b2018" stroke-width="3"/>${graduations}<image href="${art.img.guerrier}" x="2" y="186" width="42" height="46" class="vk-bucheron"/></svg>` });
        const arbre = scene.querySelector('.vk-arbre'), brume = scene.querySelector('.vk-brume'), drapeau = scene.querySelector('.vk-drapeau');
        const ecran = h('output', { class: 'vk-ecran', 'aria-live': 'polite' });
        const maj = y => { if (vol || fini) return; x = Math.max(0, Math.min(MAX, y)); drapeau.style.transform = `translateX(${X(x)}px)`; ecran.textContent = `Drapeau à ${u(x)}`; };
        scene.addEventListener('click', e => { const r = scene.firstChild.getBoundingClientRect(), m = Math.round(((e.clientX - r.left) / r.width * W - 60) / K); if (m >= 0) { maj(m); sound('pop'); } });
        const bt = p => h('button', { class: `vk-pas${p < 0 ? ' vk-moins' : ''}`, type: 'button', onclick: () => { sound('pop'); maj(x + p); } }, p > 0 ? `+ ${p}` : `− ${-p}`);
        const go = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (vol || fini || api.fini()) return;
          if (!x) { api.info.textContent = 'Plante d’abord le drapeau : utilise les boutons ou touche le sol gradué.'; return; }
          vol = true; go.disabled = true; sound('boom');
          brume.classList.add('vk-part'); arbre.classList.add('vk-tombe');
          api.plus(1500, () => {
            vol = false;
            if (x === E.H) { fini = true; drapeau.classList.add('vk-touche'); api.bon(E.why); }
            else if (!essais++) {
              api.essai(`${x > E.H ? 'Le sapin est trop court pour atteindre le drapeau.' : 'Le sapin dépasse le drapeau.'} ${E.aide}`);
              api.plus(1200, () => { arbre.classList.remove('vk-tombe'); brume.classList.remove('vk-part'); go.disabled = false; });
              return;
            } else { fini = true; drapeau.style.transform = `translateX(${X(E.H)}px)`; ecran.textContent = `Il fallait ${u(E.H)}`; api.faux(E.why); }
            go.remove(); api.continuer();
          });
        } }, '🪓 Abattre le sapin');
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'vk-duo-jeu' }, h('div', { class: 'vk-figzone', html: E.fig }), h('div', { class: 'vk-parchemin' }, h('p', {}, E.t), h('p', { class: 'vk-question' }, 'Quelle est la hauteur du sapin ?'))), scene,
          h('div', { class: 'vk-reglage' }, ecran, h('div', { class: 'vk-pas-zone' }, [-5, -1, 1, 5].map(bt)), go));
        maj(0);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vk-sapin'] = mount;
  MJ.GAMES['vk-sapin'].mesures = M;
})(window.MJ);
