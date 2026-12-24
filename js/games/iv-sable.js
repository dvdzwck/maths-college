/* Mini-jeu « L'expérience du sable » (4e · Pyramides, cônes et volumes, partie II).
   On prévoit combien de fois il faut verser la pyramide (ou le cône) de sable pour remplir pile le réservoir de même base, puis on verse pour vérifier.
   Le réservoir n'a pas toujours la même hauteur : c'est 3 fois, mais aussi 1, 2, 4, 5 ou 6 fois. Série de 8 sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;
  /* [nombre de versements, hauteur de la pelle, hauteur du réservoir] en cm : n = 3 × H ÷ h */
  const CAS = [[3, 6, 6], [3, 9, 9], [6, 5, 10], [6, 4, 8], [1, 9, 3], [2, 9, 6], [2, 6, 4], [4, 6, 8], [5, 6, 10], [1, 12, 4], [4, 9, 12]];
  function serie() { const d3 = shuffle(CAS.filter(c => c[0] === 3)), S = shuffle(CAS.filter(c => c[0] !== 3)), vus = new Set(), L = [d3[0]]; S.forEach(c => { if (!vus.has(c[0])) { vus.add(c[0]); L.push(c); } }); L.push(d3[1], ...S.filter(c => !L.includes(c)).slice(0, 1)); return shuffle(L.slice(0, 8)); }

  function mount(root, { art, scoreId, backHref }) {
    const { pyramide, cone, boite, tube } = MJ.Ile;
    let sac = [], rond = false;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'iv-stage', titre: 'L’expérience du sable', bouton: '🏖️ Remplir la pelle', titreFin: 'Quel beau château de sable !', unite: ['réservoir rempli', 'réservoirs remplis'],
      regles: ['La pelle est une pyramide ou un cône plein de sable. Elle a la <strong>même base</strong> que le réservoir.', 'Combien de fois faut-il la verser pour remplir le réservoir <strong>pile à ras bord</strong> ? Attention aux hauteurs !'],
      tour(api) {
        if (!sac.length) sac = serie();
        const [n, hp, H] = sac.pop(), u = 150 / Math.max(hp, H), [a, b] = pick([[4, 4], [5, 3], [4, 3]]), r = pick([2, 3]);
        rond = !rond;
        const pelle = rond ? cone({ rpx: 44, hpx: hp * u, plein: true, lab: { r: `${r} cm`, h: `${hp} cm` } }) : pyramide({ a, b, px: 92, hpx: hp * u, plein: true, lab: { a: `${a} cm`, b: `${b} cm`, h: `${hp} cm` } });
        const bac = (niveau, trop) => (rond ? tube({ rpx: 44, hpx: H * u, niveau, trop, lab: { r: `${r} cm`, h: `${H} cm` } }) : boite({ a, b, px: 92, hpx: H * u, niveau, trop, lab: { a: `${a} cm`, b: `${b} cm`, h: `${H} cm` } }));
        const nom = rond ? 'le cône' : 'la pyramide', zp = h('div', { class: 'iv-pelle', html: pelle }), zb = h('div', { class: 'iv-bac', html: bac(0) }), compteur = h('p', { class: 'iv-compteur', 'aria-live': 'polite' }, 'Réservoir vide');
        let x = 1, rates = 0, occupe = false;
        const val = h('span', { class: 'iv-val', 'aria-live': 'polite' }), maj = d => { if (occupe) return; x = Math.max(1, Math.min(9, x + d)); val.textContent = `${x} fois`; };
        const moins = h('button', { class: 'btn ghost iv-pm', type: 'button', 'aria-label': 'Une fois de moins', onclick: () => maj(-1) }, '−'), plus = h('button', { class: 'btn ghost iv-pm', type: 'button', 'aria-label': 'Une fois de plus', onclick: () => maj(1) }, '+');
        const why = H === hp ? 'Même base et même hauteur : il faut verser 3 fois.' : `À hauteur égale, il faudrait 3 fois. Ici, le réservoir ${H > hp ? 'est plus haut' : 'est moins haut'} : 3 × ${H} ÷ ${hp} = ${n}.`;
        const verser = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (occupe || api.fini()) return;
          occupe = true; [moins, plus, verser].forEach(z => { z.disabled = true; });
          const pas = i => {
            if (i > x || (i > n)) return fin(i > x ? x : i);
            zp.classList.remove('iv-verse'); void zp.offsetWidth; zp.classList.add('iv-verse'); sound('pop');
            api.plus(330, () => { zb.innerHTML = bac(i / n); compteur.textContent = `${i} fois versé`; });
            api.plus(620, () => pas(i + 1));
          };
          pas(1);
        } }, '⏳ Verser le sable');
        function fin() {
          if (x > n) { zb.innerHTML = bac(1, true); compteur.textContent = 'Ça déborde !'; } else compteur.textContent = x === n ? 'Pile à ras bord !' : 'Il manque du sable…';
          const ok = x === n;
          if (!ok && !rates++) {
            api.essai(x > n ? 'Le réservoir déborde.' : 'Le réservoir n’est pas plein.');
            api.info.insertAdjacentHTML('beforeend', ' Compare les deux hauteurs.');
            return api.plus(1300, () => { zb.innerHTML = bac(0); compteur.textContent = 'Réservoir vide'; occupe = false; [moins, plus, verser].forEach(z => { z.disabled = false; }); });
          }
          if (!ok) api.plus(900, () => { zb.innerHTML = bac(1); compteur.textContent = `Il fallait verser ${n} fois.`; });
          ok ? api.bon(why) : api.faux(why);
          cmd.remove(); api.continuer();
        }
        const cmd = h('div', { class: 'iv-cmd' }, moins, val, plus, verser);
        maj(0);
        api.info.innerHTML = 'Prévois, puis verse pour vérifier.';
        api.stage.replaceChildren(h('div', { class: 'iv-question iv-avec' }, h('img', { src: art.img.tortue, alt: '' }), h('span', { html: `Combien de fois faut-il verser <strong>${nom}</strong> pour remplir le ${rond ? 'cylindre' : 'pavé'} de même base ?` })), h('div', { class: 'iv-plage' }, zp, h('span', { class: 'iv-fois', 'aria-hidden': 'true' }, '→'), zb), compteur, cmd);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['iv-sable'] = mount;
  Object.assign(MJ.GAMES['iv-sable'], { CAS, serie });   // pour les vérifications
})(window.MJ);
