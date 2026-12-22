/* Mini-jeu « Loki bluffe-t-il ? » (3e · problèmes ouverts, étape 5 : contrôler la vraisemblance d'un résultat).
   Loki le renard annonce un résultat : est-il possible, ou est-ce une ruse ? Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const { nb, u, tri, enclos, poutre, PYTH, sac } = MJ.Vik;

  /* Chaque annonce : { fig?, img?, t (ce que dit Loki), ok (possible ?), why } */
  const A = [
    () => { const [b, H, c] = pick(PYTH), ok = Math.random() < .5, x = ok ? H : c + rand(1, 3); return { fig: tri({ b, h: H, decor: 'tour', lien: 'echelle', lab: { b: u(b), c: u(c), h: '?' } }), t: `L’échelle arrive à ${u(x)} de haut !`, ok, why: ok ? `${b}² + ${H}² = ${c}² : c’est même le bon résultat.` : `L’hypoténuse ${u(c)} est le plus long côté : ${u(x)}, c’est impossible.` }; },
    () => { const [b, H, c] = pick(PYTH), ok = Math.random() < .5, x = ok ? c : Math.max(b, H) - rand(1, 2); return { fig: tri({ b, h: H, decor: 'mat', lien: 'corde', lab: { b: u(b), h: u(H), c: '?' } }), t: `La corde mesure ${u(x)} !`, ok, why: ok ? `${b}² + ${H}² = ${c}².` : `La corde est l’hypoténuse : elle est plus longue que ${u(Math.max(b, H))}.` }; },
    () => { const [n, v, f, img] = pick([['Le sapin', 15, 150, 'sapin'], ['Un Viking', 1.8, 18, 'viking'], ['Un mouton', .8, 8, 'mouton'], ['Un bélier', .9, 9, 'belier'], ['Un coffre au trésor', .6, 6, 'coffre']]), ok = Math.random() < .5; return { img, t: `${n} mesure ${u(ok ? v : f)} de haut !`, ok, why: ok ? `${u(v)}, c’est vraisemblable.` : `${u(f)}, c’est dix fois trop. ${u(v)} serait vraisemblable.` }; },
    () => { const ok = Math.random() < .4, x = ok ? rand(12, 40) : rand(12, 40) + .5; return { img: 'drakkar', t: `Il y a ${nb(x)} rameurs sur ce drakkar !`, ok, why: ok ? 'C’est un nombre entier raisonnable.' : 'Un nombre de personnes est entier !' }; },
    () => { const ok = Math.random() < .5, x = rand(3, 9), a = rand(2, 5), P = 4 * x + 2 * a, y = ok ? x : x + pick([-1, 1, 2]); return { fig: enclos({ l: 'x', L: `x + ${a}`, centre: `périmètre ${u(P)}`, W: 220, H: 110 }), t: `x = ${y} m !`, ok, why: `Avec x = ${y}, le périmètre vaut 2 × ${y} + 2 × ${y + a} = ${4 * y + 2 * a} m${ok ? '' : `, pas ${P} m`}.` }; },
    () => { const x = rand(4, 12); return { fig: enclos({ l: 'x', L: '2x', W: 220, H: 110 }), t: `La largeur de l’enclos est x = −${x} m !`, ok: false, why: 'Une longueur n’est jamais négative.' }; },
    () => { const ok = Math.random() < .5, a = ok ? pick([30, 45, 60, 72]) : pick([95, 104, 120, 90]); return { fig: tri({ b: 4, h: 4.6, lab: { a: '?' } }), t: `L’angle en B mesure ${a}° !`, ok, why: ok ? 'Un angle aigu mesure moins de 90°.' : 'Dans un triangle rectangle, les deux autres angles sont aigus : moins de 90°.' }; },
    () => { const f = pick(['cos', 'sin']), ok = Math.random() < .5, v = ok ? pick([.25, .6, .8]) : pick([1.2, 1.5, 2]); return { fig: tri({ b: 4, h: 3.4, lab: { a: '?' } }), t: `${f} B = ${nb(v)} !`, ok, why: ok ? 'Un cosinus ou un sinus est compris entre 0 et 1.' : `Le ${f === 'cos' ? 'cosinus' : 'sinus'} d’un angle aigu ne dépasse jamais 1.` }; },
    () => { const AB = pick([8, 10, 12]), ok = Math.random() < .5, x = ok ? AB / 2 : AB + rand(1, 4); return { fig: poutre(.5, { SM: '3 m', SB: '6 m', BC: u(AB), MN: '?' }), t: `(MN) // (AB) et MN = ${u(x)} !`, ok, why: ok ? `Rapport 3 ÷ 6 = 0,5 et ${AB} × 0,5 = ${x}.` : `Le petit triangle est une réduction : MN est plus court que AB.` }; }
  ];

  function mount(root, { art, scoreId, backHref }) {
    const suivante = sac(A);
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'vk-stage vk-loki', titre: 'Loki bluffe-t-il ?', bouton: '🦊 À nous deux, Loki !', seuils: [7, 12], unite: ['ruse déjouée', 'ruses déjouées'], titreTemps: 'Loki file dans la forêt !',
      consigne: 'Ce résultat est-il possible ?',
      regles: ['Loki le renard annonce des résultats. Certains sont possibles, d’autres sont des ruses !', 'Pense à tout : unités, ordre de grandeur, hypoténuse, nombre entier, longueur positive…'],
      tour(api) {
        const E = suivante();
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'vk-figzone vk-indice', html: E.fig || `<img src="${art.img[E.img]}" alt="">` }),
          h('div', { class: 'vk-ligne' }, h('img', { class: 'vk-perso', src: art.img.renard, alt: 'Loki le renard' }), h('div', { class: 'vk-bulle' }, E.t)),
          MJ.Explo.choix([{ html: '👍 Possible', bon: E.ok }, { html: '🦊 Il bluffe !', bon: !E.ok }], ok => { api[ok ? 'bon' : 'faux'](E.why); api.suivant(ok ? 1300 : 3000); }));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vk-loki'] = mount;
  MJ.GAMES['vk-loki'].annonces = A;
})(window.MJ);
