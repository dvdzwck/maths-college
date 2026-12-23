/* Mini-jeu « Les paniers du Chaperon rouge » (6e · chapitre 3, partie IV) : a galettes et b petits pots de beurre à répartir dans
   le plus possible de paniers tous identiques, sans rien laisser : c'est le plus grand diviseur commun.
   L'élève règle le nombre de paniers, les remplit et voit ce qui reste. Série de 6 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick } = MJ.U;
  const { pgcd } = MJ.Arith;
  const NIV = [[[4, 6], [6, 9], [10, 15]], [[12, 8], [9, 12], [6, 15]], [[12, 18], [15, 20], [14, 21]], [[20, 30], [16, 24], [18, 12]], [[18, 24], [20, 12], [30, 18]], [[24, 30], [27, 18], [24, 32]]];

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'dg-stage', serie: 6, titre: 'Les paniers du Chaperon rouge', bouton: '🧺 Préparer les paniers', titreFin: 'Toutes les grands-mères sont gâtées !', unite: ['livraison parfaite', 'livraisons parfaites'],
      regles: ['Le Chaperon rouge prépare des paniers <strong>tous identiques</strong> pour les grands-mères du royaume, sans rien laisser de côté.',
        'Trouve <strong>le plus grand nombre</strong> de paniers possible : c’est un diviseur commun !'],
      tour(api) {
        const [a, b] = pick(NIV[num++ % 6]), g = pgcd(a, b);
        const zone = h('div', { class: 'dg-paniers' }), reste = h('div', { class: 'dg-dehors' });
        const tas = (n, f) => `<svg viewBox="0 0 ${Math.min(n, 10) * 20 + 4} ${Math.ceil(n / 10) * 21 + 4}" style="width:${Math.min(n, 10) * 20 + 4}px" aria-hidden="true">${Array.from({ length: n }, (_, i) => f(12 + (i % 10) * 20, 13 + Math.floor(i / 10) * 21)).join('')}</svg>`;
        const pl = (n, u, v) => `${n} ${n > 1 ? v : u}`;
        const GA = n => pl(n, 'galette', 'galettes'), PO = n => pl(n, 'petit pot', 'petits pots');
        function remplir(k) {
          zone.innerHTML = Array.from({ length: k }, (_, i) => `<div class="dg-panier dg-monte" style="animation-delay:${i * 60}ms">${art.panier(Math.floor(a / k), Math.floor(b / k))}</div>`).join('');
          reste.innerHTML = a % k || b % k ? `<span>Il reste ${[a % k && GA(a % k), b % k && PO(b % k)].filter(Boolean).join(' et ')} :</span>${a % k ? tas(a % k, (x, y) => art.galette(x, y)) : ''}${b % k ? tas(b % k, (x, y) => art.pot(x, y)) : ''}` : '<span>Il ne reste rien !</span>';
        }
        const cpt = MJ.Mult.compteur({ min: 1, max: 12, val: 1, nom: 'paniers' });
        const btn = h('button', { class: 'btn', onclick: verifier }, 'Remplir !');
        let essais = 0;
        function verifier() {
          if (api.fini() || btn.disabled) return;
          const k = cpt.val(), why = `Diviseurs communs à ${a} et ${b} : ${MJ.Mult.communs(a, b).join(' ; ')}. Le plus grand est ${g}.`;
          remplir(k);
          const fin = () => { btn.disabled = true; btn.remove(); cpt.mettre(g); cpt.figer(); remplir(g); api.continuer(); };
          if (k === g) { api.bon(`${a} = ${g} × ${a / g} et ${b} = ${g} × ${b / g}. ${why}`); return fin(); }
          const msg = a % k ? `${a} n’est pas divisible par ${k}.` : b % k ? `${b} n’est pas divisible par ${k}.` : `Avec ${k} panier${k > 1 ? 's' : ''}, il ne reste rien, mais on peut en faire plus.`;
          if (++essais === 1) return api.essai(msg);
          api.faux(`${msg} ${why}`); fin();
        }
        api.stage.dataset.rep = g;
        api.stage.replaceChildren(
          h('div', { class: 'dg-ordre', html: `<strong>${GA(a)}</strong> et <strong>${PO(b)} de beurre</strong> : au plus combien de paniers identiques ?` }),
          h('div', { class: 'dg-tas', html: tas(a, (x, y) => art.galette(x, y)) + tas(b, (x, y) => art.pot(x, y)) }),
          h('div', { class: 'dg-ligne' }, h('img', { src: art.img.chaperon, alt: '', class: 'dg-perso' }), h('div', { class: 'dg-reglage' }, cpt.el, h('span', { class: 'dg-unite' }, 'paniers')), btn), zone, reste);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['dg-paniers'] = mount;
})(window.MJ);
