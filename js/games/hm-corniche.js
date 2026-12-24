/* Mini-jeu « Les deux versants » (4e · cosinus : comment varie le cosinus ?).
   Deux versants, deux angles : on touche vite celui qui a le plus grand (ou le plus petit) cosinus, le plus raide d'après son cosinus,
   ou le seul nombre qui peut être un cosinus. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  function pente(a, txt) {
    const { ROUGE, INK, secteur } = MJ.Cordee, W = 260, H = 190, y = 164, r = a * Math.PI / 180, e = Math.min(186 / Math.cos(r), 132 / Math.sin(r)), l = e * Math.cos(r), x = (W - l) / 2 + 4, S = [x, y], B = [x + l, y], P = [x + l, y - e * Math.sin(r)], f = z => z.toFixed(1);
    return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><rect width="${W}" height="${H}" rx="10" fill="#d5ecfb"/><path d="M${S.map(f).join(' ')} L${B.map(f).join(' ')} L${P.map(f).join(' ')} Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>${secteur(S, B, P, Math.min(40, l * .6))}<path d="M0 ${y} H${W}" stroke="${INK}" stroke-width="4"/><text x="${a > 55 ? f(x - 30) : f(x + 66)}" y="${a > 55 ? y - 14 : f(y - (a > 24 ? 14 : 34))}" text-anchor="middle" font-size="26" fill="${ROUGE}" stroke="#fff" stroke-width="6" class="ob-mes">${txt}</text></svg>`;
  }

  function tirer(sorte) {
    const X = MJ.Cordee, { fmt } = MJ.Trigo;
    if (sorte === 'possible') {
      const bon = pick([.2, .35, .6, .75, .9, .99]), faux = pick([1.2, 1.5, 2, 3.4, 45, 60]);
      return { q: 'Lequel peut être le cosinus d’un angle aigu ?', reps: shuffle([{ html: `<b class="hm-gros">${fmt(bon)}</b>`, bon: true }, { html: `<b class="hm-gros">${fmt(faux)}</b>`, bon: false }]), why: `Le cosinus d’un angle aigu est compris entre 0 et 1 : ${fmt(bon)}.` };
    }
    if (sorte === 'raide') {
      const [u, v] = pick([[.9, .3], [.8, .5], [.7, .2], [.6, .1], [.5, .3], [.9, .6]]);
      return { q: 'Quel versant est le plus raide ?', reps: shuffle([{ html: `<b class="hm-gros">cos = ${fmt(u)}</b>`, bon: false }, { html: `<b class="hm-gros">cos = ${fmt(v)}</b>`, bon: true }]), why: `Plus le cosinus est petit, plus l’angle est grand : ${fmt(v)} correspond à ${X.angleDe(v)}°, ${fmt(u)} à ${X.angleDe(u)}°.` };
    }
    const [a, b] = pick([[15, 60], [20, 70], [25, 50], [30, 65], [35, 75], [40, 70], [20, 45], [30, 55]]), grand = sorte === 'grand', c = x => ({ html: `${pente(x, `${x}°`)}<span>cos(${x}°)</span>`, bon: grand === (x === a) });
    return { q: `Touche le versant qui a le plus ${grand ? 'grand' : 'petit'} cosinus !`, reps: shuffle([c(a), c(b)]), dessin: true, why: `Quand l’angle augmente, le cosinus diminue : cos(${a}°) &gt; cos(${b}°).` };
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'hm-stage', titre: 'Les deux versants', bouton: '⛰️ Choisir le versant', titreTemps: 'La nuit tombe sur la montagne !', unite: ['bon choix', 'bons choix'], seuils: [10, 18],
      consigne: 'Plus c’est raide, plus le cosinus est petit.',
      regles: ['La panthère des neiges te propose deux chemins : <strong>touche le bon</strong>, le plus vite possible.', 'Souviens-toi : quand l’angle augmente, son cosinus <strong>diminue</strong>, et il reste toujours entre 0 et 1.'],
      tour(api) {
        if (!sac.length) sac = shuffle(['grand', 'grand', 'petit', 'petit', 'raide', 'possible']);
        const E = tirer(sac.pop());
        let fait = false;
        const bts = E.reps.map((r, i) => h('button', { type: 'button', class: 'fo-rep', html: r.html, onclick: () => {
          if (fait || api.fini()) return;
          fait = true;
          bts.forEach((b, k) => { b.disabled = true; if (E.reps[k].bon) b.classList.add('fo-bon'); });
          if (!r.bon) bts[i].classList.add('fo-mauvais');
          r.bon ? api.bon(E.why) : api.faux(E.why);
          api.suivant(r.bon ? 900 : 3000);
        } }));
        api.stage.replaceChildren(h('div', { class: 'hm-ligne' }, h('img', { class: 'hm-panthere', src: art.img.panthere, alt: '' }), h('div', { class: 'hm-question' }, E.q)), h('div', { class: `fo-choix hm-versants${E.dessin ? '' : ' hm-nombres'}` }, bts));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['hm-corniche'] = mount;
  MJ.GAMES['hm-corniche'].tirer = tirer;   // pour les vérifications
})(window.MJ);
