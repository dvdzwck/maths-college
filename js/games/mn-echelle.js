/* Mini-jeu « L'échelle des tailles » (4e · puissances, parties II et III : ordres de grandeur et préfixes).
   Quatre objets, de l'atome au Soleil, avec leur taille : on glisse (ou on touche) chaque carte sur le barreau qui porte
   la bonne puissance de 10 en mètres. Jeu d'association : 6 échelles sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle, sound, glisser } = MJ.U;
  const { H, P } = MJ.Puis;
  const NB = 4;

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    /* Quatre objets de tailles différentes ; tous les objets passent avant de revenir */
    const tirage = () => { const L = []; while (L.length < NB) { if (!sac.length) sac = shuffle(MJ.Monst.TAILLES.filter(t => !L.includes(t))); L.push(sac.pop()); } return L; };
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'mn-stage', titre: 'L’échelle des tailles', bouton: '🔬 Je grimpe !', titreFin: 'De l’atome au Soleil !', unite: ['échelle parfaite', 'échelles parfaites'],
      consigne: 'Glisse chaque carte sur le barreau qui porte sa taille en mètres.',
      regles: ['Chaque barreau de l’échelle porte une <strong>puissance de 10</strong>, en mètres. Glisse chaque carte sur son barreau (ou touche la carte, puis le barreau).', `Traduis les préfixes : kilo = ${H('10^3')}, milli = ${H('10^−3')}, micro (µ) = ${H('10^−6')}, nano (n) = ${H('10^−9')}.`],
      tour(api) {
        const L = tirage(), rangs = [...L].sort((a, b) => b.x - a.x); let choisie = null, rates = 0, fini = false;
        const reserve = h('div', { class: 'mn-reserve' });
        const barreaux = rangs.map(o => {
          const b = h('div', { class: 'mn-barreau', role: 'button', tabindex: 0, 'aria-label': `Barreau ${P(10, o.x)} mètres` }, h('span', { class: 'mn-val', html: `${H(P(10, o.x))} m` }), h('div', { class: 'mn-place' }));
          b._o = o; b.addEventListener('click', e => { if (choisie && !e.target.closest('.mn-carte')) poser(choisie, b); });
          b.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && choisie && e.target === b) { e.preventDefault(); poser(choisie, b); } });
          return b;
        });
        const cartes = shuffle(L).map(o => {
          const c = h('div', { class: 'mn-carte', role: 'button', tabindex: 0 }, art.img[o.img] ? h('img', { src: art.img[o.img], alt: '' }) : h('i', { 'aria-hidden': 'true' }, o.img), h('span', {}, o.nom), h('strong', {}, o.mesure));
          c._o = o;
          glisser(c, { cibles: () => (fini ? [] : [...barreaux, reserve]), poser: x => poser(c, x), toucher: () => { if (!fini && !c.classList.contains('mn-juste')) choisir(c === choisie ? null : c); } });
          return c;
        });
        const choisir = c => { choisie = c; cartes.forEach(x => x.classList.toggle('mn-choisie', x === c)); };
        function poser(c, cible) {
          if (fini || api.fini() || c.classList.contains('mn-juste')) return;
          choisir(null); c.classList.remove('mn-rate');
          if (cible === reserve) reserve.append(c);
          else {
            const place = cible.querySelector('.mn-place'), la = place.firstElementChild;
            if (la && la !== c) { if (la.classList.contains('mn-juste')) return; (c.parentElement.classList.contains('mn-place') ? c.parentElement : reserve).append(la); }
            place.append(c);
          }
          sound('pop'); ok.disabled = !!reserve.children.length;
        }
        const ok = h('button', { class: 'btn', type: 'button', disabled: true, onclick: valider }, '✔ Vérifier l’échelle');
        const detail = o => `${o.nom} : ${o.mesure}, ${o.why}`;
        function valider() {
          if (fini || api.fini()) return;
          const faux = cartes.filter(c => c.closest('.mn-barreau')._o !== c._o);
          cartes.forEach(c => c.classList.toggle('mn-juste', !faux.includes(c)));
          if (faux.length && !rates++) {
            faux.forEach(c => { reserve.append(c); c.classList.add('mn-rate'); }); ok.disabled = true;
            return api.essai(H(`${faux.length} cartes sont mal placées. ${detail(faux[0]._o)}.`));
          }
          fini = true; ok.remove();
          if (faux.length) {
            faux.forEach(c => { barreaux.find(b => b._o === c._o).querySelector('.mn-place').append(c); c.classList.add('mn-rate'); });
            api.faux(H(`Regarde la bonne échelle. ${faux.map(c => detail(c._o)).join(' ; ')}.`));
          } else api.bon(H(`${detail(rangs[0])} ; ${detail(rangs[NB - 1])}.`));
          reserve.remove(); api.continuer();
        }
        reserve.append(...cartes);
        api.stage.replaceChildren(h('div', { class: 'mn-echelle' }, barreaux), reserve, ok);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mn-echelle'] = mount;
})(window.MJ);
