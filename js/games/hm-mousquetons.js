/* Mini-jeu « Les deux mousquetons » (4e · cosinus, partie I : écrire le quotient).
   On accroche deux longueurs (glisser ou toucher) : le côté adjacent au mousqueton du haut, l'hypoténuse à celui du bas.
   Triangles simples, longueurs données, ou triangle partagé par sa hauteur. Série de 8 sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle, glisser } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'hm-stage', titre: 'Les deux mousquetons', bouton: '🧗 S’encorder', titreFin: 'Toute la cordée est accrochée !', unite: ['quotient accroché', 'quotients accrochés'],
      regles: ['Un cosinus est un <strong>quotient</strong> : il lui faut deux longueurs bien accrochées.', 'Glisse les bonnes étiquettes sur les mousquetons (ou touche-les) : en haut le <strong>côté adjacent</strong>, en bas l’<strong>hypoténuse</strong>.'],
      tour(api) {
        const { T } = MJ.Ciel;
        if (!sac.length) sac = [...shuffle(['hauteur', 'hauteur', 'hauteur', 'nombres', 'hauteur']), ...shuffle(['lettres', 'lettres', 'nombres'])];
        const E = MJ.Cordee.quotient(sac.pop()), mis = [null, null];
        let rates = 0, fait = false;
        const places = [0, 1].map(i => h('button', { type: 'button', class: 'hm-place', 'aria-label': i ? 'Mousqueton du bas' : 'Mousqueton du haut', onclick: () => { if (!fait && mis[i]) { mis[i] = null; montrer(); } } }));
        const montrer = () => places.forEach((p, i) => { p.className = `hm-place${mis[i] ? ' hm-pris' : ''}`; p.innerHTML = `<img src="${art.img.mousqueton}" alt=""><span>${mis[i] ? T(`$${mis[i]}$`) : '?'}</span>`; });
        const poser = (i, v) => {
          if (fait || api.fini() || i < 0) return;
          const j = mis.indexOf(v); if (j >= 0) mis[j] = null;
          mis[i] = v; MJ.U.sound('pop'); montrer();
          if (mis[0] && mis[1]) verifier();
        };
        function verifier() {
          const ok = [mis[0] === E.num, mis[1] === E.den];
          if (ok[0] && ok[1]) return finir(true);
          if (!rates++) {
            const inverse = mis[0] === E.den && mis[1] === E.num;
            api.essai(inverse ? 'C’est à l’envers : l’hypoténuse, la plus grande longueur, va en bas.' : T(E.indice));
            [0, 1].forEach(i => { if (!ok[i]) mis[i] = null; });
            montrer(); places.forEach((p, i) => { if (!ok[i]) p.classList.add('hm-lache'); });
            return;
          }
          finir(false);
        }
        function finir(juste) {
          fait = true; mis[0] = E.num; mis[1] = E.den; montrer(); chips.remove();
          places.forEach(p => { p.classList.add('hm-ok'); p.disabled = true; });
          juste ? api.bon(T(E.why)) : api.faux(T(E.why));
          api.continuer();
        }
        const chips = h('div', { class: 'hm-chips' }, E.cotes.map(v => { const el = h('span', { class: 'etiquette', role: 'button', tabindex: 0, html: T(`$${v}$`) }); glisser(el, { cibles: () => places, poser: c => poser(places.indexOf(c), v), toucher: () => poser(mis.indexOf(null), v) }); return el; }));
        api.info.innerHTML = 'En haut : le côté adjacent. En bas : l’hypoténuse.';
        montrer();
        api.stage.replaceChildren(h('div', { class: 'hm-question', html: T(E.texte) }), h('div', { class: 'hm-duo' }, h('div', { class: 'hm-zone', html: E.figure }), h('div', { class: 'hm-quotient' }, h('span', { class: 'hm-cos', html: `${E.q} =` }), h('div', { class: 'hm-frac' }, places[0], h('span', { class: 'hm-barre' }), places[1]))), chips);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['hm-mousquetons'] = mount;
})(window.MJ);
