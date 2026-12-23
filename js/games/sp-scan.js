/* Mini-jeu « Le scanner d'épaves » (5e · parallélogramme, partie I).
   Quatre débris passent sur le quadrillage du scanner : un seul est un parallélogramme. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick } = MJ.U;
  const W = 7, H = 5;
  const TEINTES = ['#74c0fc', '#ffd43b', '#b197fc', '#63e6be', '#ffa94d'];
  const DIT = { penche: 'c’est un parallélogramme.', losange: 'c’est un losange, donc un parallélogramme.', rectangle: 'c’est un rectangle, donc un parallélogramme.' };

  function dessin(e, c, fini) {
    const G = MJ.Sym.plan(W, H, { K: 32, M: 12, trait: '#41508a', eau: '#141b45' });
    G.poly(e.P, { c, fill: c + '55' });
    if (fini) e.P.forEach((p, i) => { const q = e.P[(i + 1) % 4]; G.seg(p, q, { c: i % 2 ? '#ff8787' : '#69db7c', w: 6 }); });
    return G.svg({ aria: 'Un débris sur le quadrillage du scanner' });
  }

  function mount(root, { scoreId, backHref }) {
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'sp-stage', titre: 'Le scanner d’épaves', bouton: '📡 Allumer le scanner', titreTemps: 'Scanner éteint !', unite: ['pièce récupérée', 'pièces récupérées'], seuils: [8, 14],
      consigne: 'Touche le parallélogramme !',
      regles: ['Des débris flottent autour de la station. Un seul peut réparer un panneau solaire : celui qui est un <strong>parallélogramme</strong>.', 'Ses <strong>côtés opposés sont parallèles</strong> deux à deux. Aide-toi du quadrillage. Un losange ou un rectangle, ça compte aussi !'],
      tour(api) {
        const E = MJ.Para.debris(W, H, 4), c = pick(TEINTES);
        const bts = E.map((e, i) => h('button', { class: 'sp-debris', type: 'button', 'aria-label': `Débris ${i + 1}`, html: dessin(e, c), onclick: () => repondre(i) }));
        function repondre(i) {
          if (api.fini() || bts[0].disabled) return;
          const k = E.findIndex(e => e.ok), ok = i === k, why = `Côtés opposés parallèles deux à deux : ${DIT[E[k].sorte]}`;
          bts.forEach((b, j) => { b.disabled = true; if (j === k) { b.classList.add('sp-oui'); b.innerHTML = dessin(E[k], c, true); } else if (j === i) b.classList.add('sp-non'); else b.classList.add('sp-pale'); });
          ok ? api.bon(why) : api.faux(`${E[i].sorte === 'trapeze' ? 'Ce débris n’a que deux côtés parallèles.' : 'Ce débris n’a pas de côtés parallèles.'} ${why}`);
          api.suivant(ok ? 1200 : 3000);
        }
        api.stage.replaceChildren(h('div', { class: 'sp-debris-grille' }, bts));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sp-scan'] = mount;
})(window.MJ);
