/* Mini-jeu « Le voyage de l'aquarium » (6e · chapitre 20, partie II) : volume d'eau et litres.
   Bulle le poisson déménage : on calcule le volume d'eau (cm³, dm³ ou m³), on le convertit en litres, on compte les seaux.
   L'aquarium se remplit quand la réponse est donnée. Série de 6 sans chrono, deux essais. */
(function (MJ) {
  const { h, pick } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { boite, labs } = MJ.Dem, { vol, long, m, fmt } = MJ.Vol, mille = V => ({ [V / 100]: '1 L = 1 dm³ = 1 000 cm³.', [V / 10]: '1 L = 1 dm³ = 1 000 cm³.', [V]: '1 L = 1 dm³ = 1 000 cm³.' });
    const plein = l => () => { const d = pick(l), V = d[0] * d[1] * d[2]; return { d, u: 'cm', haut: 1, t: 'Bulle déménage ! Combien de <strong>litres</strong> d’eau pour remplir son aquarium ?', html: 'Volume : {0} cm³<br>C’est {1} L.', trous: [vol(V, 'cm³', { [d[0] * d[1]]: 'Multiplie encore par la hauteur.', [d[0] + d[1] + d[2]]: 'On multiplie les trois dimensions.' }), vol(V / 1000, 'L', mille(V))], indice: '1 L = 1 dm³ = 1 000 cm³.', why: `${d.join(' × ')} = ${m(V, 'cm³')} = ${m(V / 1000, 'L')}.` }; };
    const GENS = [
      plein([[20, 10, 10], [30, 10, 10], [20, 20, 10], [30, 20, 10]]),
      () => { const d = pick([[5, 2, 2], [3, 2, 2], [4, 3, 2], [5, 2, 3], [5, 3, 2]]), V = d[0] * d[1] * d[2]; return { d, u: 'dm', haut: 1, t: 'Cette fois, les longueurs sont en <strong>dm</strong>. Combien de litres d’eau ?', html: 'Volume : {0} dm³<br>C’est {1} L.', trous: [vol(V, 'dm³', { [d[0] * d[1]]: 'Multiplie encore par la hauteur.' }), vol(V, 'L', { [V * 1000]: '1 dm³, c’est 1 L.', [V / 1000]: '1 dm³, c’est 1 L.', [V * 10]: '1 dm³, c’est 1 L.' })], indice: '1 dm³ = 1 L.', why: `${d.join(' × ')} = ${m(V, 'dm³')}, et 1 dm³ = 1 L.` }; },
      plein([[50, 20, 20], [40, 20, 30], [50, 30, 20], [50, 20, 30], [40, 30, 20]]),
      () => { const [L, l, H, k] = pick([[50, 20, 25, 20], [40, 20, 35, 30], [30, 20, 25, 20], [50, 20, 35, 30], [50, 30, 25, 20]]), V = L * l * k; return { d: [L, l, H], u: 'cm', haut: k / H, t: `On s’arrête à <strong>${H - k} cm du bord</strong>, pour que l’eau ne déborde pas. Combien de litres ?`, html: `Hauteur d’eau : {0} cm<br>Volume d’eau : {1} cm³, soit {2} L`, trous: [long(k, 'cm', { [H]: 'L’eau ne monte pas jusqu’au bord.', [H - k]: 'Ça, c’est la partie vide.' }), vol(V, 'cm³', { [L * l * H]: 'L’aquarium n’est pas plein : utilise la hauteur d’eau.' }), vol(V / 1000, 'L', mille(V))], indice: `La hauteur d’eau, c’est ${H} − ${H - k}.`, why: `${H} − ${H - k} = ${k} cm ; ${L} × ${l} × ${k} = ${m(V, 'cm³')} = ${m(V / 1000, 'L')}.` }; },
      () => { const [d, s] = pick([[[5, 2, 2], 10], [[5, 3, 2], 10], [[4, 5, 2], 10], [[5, 2, 3], 5], [[5, 2, 2], 5]]), V = d[0] * d[1] * d[2]; return { d, u: 'dm', haut: 1, t: `Costaud porte des seaux de <strong>${s} L</strong>. Combien de seaux pour remplir l’aquarium ?`, html: 'Il contient {0} L.<br>Il faut {1} seaux.', trous: [vol(V, 'L', { [V * 1000]: '1 dm³ = 1 L.' }), vol(V / s, null, { [V * s]: 'Divise : combien de fois ' + s + ' L dans ' + V + ' L ?' })], indice: '1 dm³ = 1 L.', why: `${d.join(' × ')} = ${m(V, 'dm³')} = ${m(V, 'L')}, et ${V} ÷ ${s} = ${V / s} seaux.` }; },
      () => { const d = pick([[2, 1, 1], [3, 1, 1], [3, 2, 1], [4, 2, 1], [2, 2, 1]]), V = d[0] * d[1] * d[2]; return { d, u: 'm', haut: 1, t: 'Bulle rêve d’un <strong>immense</strong> bassin ! Combien de litres d’eau ?', html: 'Volume : {0} m³<br>C’est {1} L.', trous: [vol(V, 'm³'), vol(V * 1000, 'L', { [V * 100]: '1 m³ = 1 000 dm³ = 1 000 L.', [V * 10]: '1 m³ = 1 000 dm³ = 1 000 L.', [V]: '1 m³ = 1 000 dm³ = 1 000 L.' })], indice: '1 m³ = 1 000 L.', why: `${d.join(' × ')} = ${m(V, 'm³')}, et 1 m³ = 1 000 L : ${m(V * 1000, 'L')}.` }; }
    ];
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'dm-stage', serie: 6, titre: 'Le voyage de l’aquarium', bouton: '🐠 Remplir !', titreFin: 'Bulle est bien arrivé !', unite: ['aquarium bien rempli', 'aquariums bien remplis'],
      regles: ['Bulle le poisson voyage dans des aquariums en forme de <strong>pavé droit</strong>. Calcule le volume d’eau, puis donne-le en <strong>litres</strong>.', 'À retenir : <strong>1 dm³ = 1 L</strong> et <strong>1 L = 1 000 cm³</strong>.'],
      tour(api) {
        const q = GENS[num++ % GENS.length](), dessin = eau => boite(...q.d, { verre: true, eau, lab: labs(...q.d, q.u), px: 300, py: 190, fs: 18 });
        const vue = h('div', { html: dessin(0) }), zone = h('div', { class: 'dm-dessin dm-aqua' }, vue, h('img', { src: art.img.poisson, alt: '', class: 'dm-poisson' }));
        const s = MJ.Cab.saisie(api, {
          html: q.html, trous: q.trous, indice: q.indice, pourquoi: q.why, bouton: 'Ouvrir le robinet',
          fin() { zone.classList.add('dm-plein'); for (let i = 1; i <= 12; i++) api.plus(70 * i, () => { vue.innerHTML = dessin(q.haut * i / 12); }); }
        });
        api.stage.dataset.rep = q.trous.map(t => t.rep).join('|');
        api.stage.replaceChildren(h('div', { class: 'dm-ordre', html: q.t }), h('div', { class: 'dm-ligne' }, h('img', { src: art.img.algue, alt: '', class: 'dm-perso' }), zone), h('div', { class: 'dm-bas' }, s));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['dm-aquarium'] = mount;
})(window.MJ);
