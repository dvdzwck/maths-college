/* Mini-jeu « La guirlande de lumières » (6e · chapitre 16, partie I) : quelle longueur de guirlande pour faire le tour de la terrasse ?
   Rectangles, carrés, polygones, figures en L ou en escalier dont il faut retrouver des côtés, porte à laisser libre, demi-cercles.
   Quand la longueur est juste, les ampoules s'allument l'une après l'autre. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { fmt, arr, nb } = MJ.Aire, { fig, rect, elle, escalier, piste, saisie } = MJ.Cab;
    const L = (x, msgs) => nb(x, msgs, { genre: 'L' }), m = x => `${fmt(x)} m`;
    const AIRE = 'Ça, c’est l’aire. La guirlande suit seulement le bord.';
    const GENS = [
      () => { const [a, b] = pick([[6, 4], [7, 3], [8, 5], [5, 2], [9, 6]]), p = 2 * (a + b);
        return { fig: fig(rect(a, b), { labels: ['', m(b), m(a), ''], guirlande: true, h: 160 }), trous: [L(p, { [a + b]: 'Tu as fait seulement la moitié du tour.', [a * b]: AIRE })], indice: 'Un rectangle a deux longueurs et deux largeurs.', pourquoi: `2 × (${a} + ${b}) = 2 × ${a + b} = ${p} m.` }; },
      () => { const c = pick([2.5, 5, 7, 8, 9, 4.5]);
        return { fig: fig(rect(1, 1), { labels: ['', '', m(c), ''], guirlande: true, w: 150, h: 150 }), t: 'Cette terrasse est <strong>carrée</strong>.', trous: [L(4 * c, { [c * c]: AIRE, [2 * c]: 'Un carré a 4 côtés.' })], indice: 'Un carré a 4 côtés égaux.', pourquoi: `4 × ${fmt(c)} = ${fmt(4 * c)} m.` }; },
      () => { const [t, pts] = pick([[[6, 7, 5], [[20, 0], [70, 40], [0, 44]]], [[10, 8, 6], [[0, 0], [80, 60], [0, 60]]], [[5, 3.5, 5.5, 4], [[0, 0], [50, 8], [62, 42], [6, 40]]], [[4, 3, 5, 3, 4], [[30, 0], [64, 26], [56, 56], [6, 56], [0, 26]]]]), p = arr(t.reduce((a, b) => a + b, 0));
        return { fig: fig(pts, { labels: t.map(m), guirlande: true, w: 210, h: 150 }), trous: [L(p)], indice: `Additionne les ${t.length} côtés, sans en oublier.`, pourquoi: `${t.map(fmt).join(' + ')} = ${fmt(p)} m.` }; },
      () => { const c = pick([6, 7, 8, 9, 11, 12]);
        return { fig: fig(rect(1, 1), { labels: ['', '', '?', ''], guirlande: true, w: 150, h: 150 }), q: `La guirlande de <strong>${4 * c} m</strong> fait exactement le tour de cette terrasse <strong>carrée</strong>.`, html: 'Côté de la terrasse : {0} m', trous: [L(c, { [2 * c]: 'Un carré a 4 côtés, pas 2.', [16 * c]: 'On connaît déjà le tour : il faut diviser.' })], indice: 'Le tour, c’est 4 fois le côté.', pourquoi: `${4 * c} ÷ 4 = ${c} m.` }; },
      () => { const [W, H, a, b] = pick([[6, 5, 3, 2], [8, 5, 3, 3], [7, 6, 4, 2], [9, 5, 4, 2]]), p = 2 * (W + H);
        return { fig: fig(elle(W, H, a, b), { labels: [m(W - a), '', '', m(H - b), m(W), m(H)], guirlande: true, h: 170 }), t: 'Tous les angles sont droits : <strong>deux longueurs manquent</strong>, retrouve-les.', trous: [L(p, { [W - a + H - b + W + H]: 'Tu as oublié les deux côtés dont la longueur n’est pas écrite.', [W * H - a * b]: AIRE })],
          indice: `Les côtés qui manquent : ${W} − ${W - a} = ${a} m et ${H} − ${H - b} = ${b} m.`, pourquoi: `Les côtés manquants mesurent ${a} m et ${b} m. ${W - a} + ${b} + ${a} + ${H - b} + ${W} + ${H} = ${p} m.` }; },
      () => { const [a, b] = pick([[6, 4], [8, 6], [7, 5], [10, 5]]), o = pick([1, 2]), p = 2 * (a + b);
        return { fig: fig(rect(a, b), { labels: ['', m(b), m(a), ''], guirlande: true, h: 160 }), t: `On laisse une entrée de <strong>${o} m</strong> sans guirlande.`, trous: [L(p - o, { [p]: `C’est le tour complet : enlève l’entrée de ${o} m.`, [p + o]: 'L’entrée n’a pas de guirlande : on l’enlève.', [a * b]: AIRE })], indice: 'Calcule le tour complet, puis enlève l’entrée.', pourquoi: `2 × (${a} + ${b}) = ${p} m, puis ${p} − ${o} = ${p - o} m.` }; },
      () => { const s = pick([1, 2, 3]), n = 3, pts = escalier(n, s);
        return { fig: fig(pts, { labels: [...pts.slice(0, -2).map(() => m(s)), m(n * s), m(n * s)], guirlande: true, w: 165, h: 165 }), t: 'Une terrasse en escalier : toutes les marches sont pareilles.', trous: [L(4 * n * s, { [6 * s * s]: AIRE })], indice: `Il y a 6 petits côtés de ${s} m et 2 grands de ${n * s} m.`, pourquoi: `6 × ${s} + 2 × ${n * s} = ${4 * n * s} m. C’est le même tour que le carré de côté ${n * s} m !` }; },
      () => { const [a, d] = pick([[20, 10], [30, 10], [50, 10], [5, 1], [10, 2]]), c = arr(3.14 * d), p = arr(2 * a + c);
        return { fig: piste(a, d), t: 'Deux demi-cercles font un cercle entier. On prend π ≈ 3,14.', trous: [L(p, { [arr(2 * a + 2 * d + c)]: 'Les traits en pointillés ne font pas partie du bord.', [arr(a + c)]: 'Il y a deux lignes droites.', [2 * a]: 'N’oublie pas les deux demi-cercles.' })], indice: `Le cercle entier mesure π × ${d} ≈ ${fmt(c)} m.`, pourquoi: `${a} + ${a} + 3,14 × ${d} = ${2 * a} + ${fmt(c)} = ${fmt(p)} m.` }; }
    ];
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'cb-stage cb-soir', serie: 8, titre: 'La guirlande de lumières', bouton: '💡 Accrocher la guirlande !', titreFin: 'Tout le village est illuminé !', unite: ['terrasse illuminée', 'terrasses illuminées'],
      regles: ['Ce soir, c’est la fête au village ! Chaque terrasse a besoin d’une <strong>guirlande</strong> qui suit tout son bord.', 'Calcule sa longueur : c’est le <strong>périmètre</strong> de la terrasse.'],
      tour(api) {
        const Q = GENS[num++ % GENS.length]();
        const dessin = h('div', { class: 'cb-dessin', html: Q.fig });
        const rep = saisie(api, { html: Q.html || 'Longueur de la guirlande : {0} m', trous: Q.trous, indice: Q.indice, pourquoi: Q.pourquoi, bouton: 'Accrocher !', fin: juste => { dessin.classList.add(juste ? 'cb-allume' : 'cb-allume-pale'); } });
        api.stage.dataset.rep = Q.trous.map(t => t.rep).join('|');
        api.stage.replaceChildren(
          h('div', { class: 'cb-ordre', html: Q.q || `Quelle longueur de <strong>guirlande</strong> pour faire le tour de la terrasse ?${Q.t ? `<br><small>${Q.t}</small>` : ''}` }),
          h('div', { class: 'cb-ligne' }, h('img', { src: art.img.cabane3, alt: '', class: 'cb-perso' }), dessin), rep);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['cb-guirlande'] = mount;
})(window.MJ);
