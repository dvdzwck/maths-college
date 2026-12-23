/* Mini-jeu « Le nougat sans chute » (4e · arithmétique, partie IV : plus grand diviseur commun, exercice 8 de la leçon).
   Une plaque de a cm sur b cm à découper en carrés identiques, les plus grands possibles, sans chute.
   On règle le côté du carré, puis on découpe pour de vrai : les chutes apparaissent. Jeu de réflexion : 6 plaques sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle, sound, gcd } = MJ.U;
  const NIV = [[[12, 8], [15, 10], [10, 6], [15, 9]], [[18, 12], [20, 12], [16, 12], [20, 15], [21, 14]], [[24, 18], [30, 20], [24, 16], [27, 18], [30, 18], [28, 20]]];
  const serie = () => NIV.flatMap(l => shuffle(l).slice(0, 2));

  function mount(root, { scoreId, backHref }) {
    let L = [];
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'bb-stage', titre: 'Le nougat sans chute', bouton: '🔪 À la découpe', titreFin: 'Tout le nougat est découpé !', unite: ['plaque réussie', 'plaques réussies'],
      consigne: 'Des carrés identiques, les plus grands possibles, sans chute.',
      regles: ['Découpe toute la plaque de nougat en <strong>carrés identiques</strong>, sans chute. Le côté du carré doit donc diviser la longueur <strong>et</strong> la largeur.', 'On veut les carrés <strong>les plus grands possibles</strong> : cherche le plus grand diviseur commun. Règle le côté, puis découpe.'],
      tour(api) {
        const { nougat, communs } = MJ.Bonb, { dev } = MJ.Enq;
        if (!L.length) L = serie();
        const [a, b] = L.shift(), g = gcd(a, b); let c = 1, rates = 0, fait = false;
        const zone = h('div', { class: 'bb-plaque' }), nb = h('b', {});
        const montre = () => { zone.innerHTML = nougat(a, b, { coin: c }); nb.textContent = `${c} cm`; moins.disabled = c <= 1; plus.disabled = c >= b; };
        const regle = d => { if (fait) return; c += d; sound('flip'); montre(); };
        const moins = h('button', { class: 'btn ghost', type: 'button', 'aria-label': '1 cm de moins', onclick: () => regle(-1) }, '−'), plus = h('button', { class: 'btn ghost', type: 'button', 'aria-label': '1 cm de plus', onclick: () => regle(1) }, '+');
        const why = `${a} = ${dev(a)} et ${b} = ${dev(b)}. Facteur${communs(a, b).length > 1 ? 's' : ''} commun${communs(a, b).length > 1 ? 's' : ''} : ${communs(a, b).join(' et ')}. Le côté mesure ${g} cm, et on obtient ${a / g} × ${b / g} = ${a * b / g / g} carrés.`;
        const couper = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fait || api.fini()) return;
          zone.innerHTML = nougat(a, b, { c });
          const non = [a, b].find(x => x % c);
          if (c !== g && !rates++) return api.essai(non ? `Il y a des chutes : ${c} ne divise pas ${non}.` : `Pas de chute, mais on peut faire des carrés plus grands que ${c} cm.`);
          fait = true; [moins, plus, couper].forEach(x => { x.disabled = true; });
          if (c === g) api.bon(why); else { c = g; nb.textContent = `${g} cm`; zone.innerHTML = nougat(a, b, { c: g }); api.faux(why); }
          api.continuer();
        } }, 'Découper');
        api.stage.replaceChildren(h('div', { class: 'bb-question', html: `Une plaque de <b>${a} cm</b> sur <b>${b} cm</b>` }), zone, h('div', { class: 'bb-reglage' }, h('span', {}, 'Côté du carré :'), moins, nb, plus, couper), MJ.Bonb.echo(api));
        montre();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['bb-nougat'] = mount;
  Object.assign(MJ.GAMES['bb-nougat'], { serie });   // pour les vérifications
})(window.MJ);
