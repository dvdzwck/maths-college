/* Les représentations : un tableau prêt se joue en direct. Cinq « tops » à donner pendant que l’orchestre joue ; chaque bonne réponse fait entrer un élément du décor
   et rapporte un bravo. Une erreur vaut une tomate, jamais un blocage : le spectacle continue. Sans chrono si l’appareil demande moins d’animations. */
(function (MJ) {
  const U = MJ.U, { h, frac: f } = U, E = MJ.Escape, attendre = ms => new Promise(ok => setTimeout(ok, ms)), SECONDES = 15;
  const V = (R, L) => L[R.ent(0, L.length - 1)], deg = n => n + '°';
  /* Questions par chapitre : [question, bonne réponse, mauvaises réponses] */
  const Q = {
    flute: R => { const a = R.ent(2, 7) * 10, b = R.ent(10, 14) * 10 + 5 * R.ent(0, 1), c = R.ent(6, 8) * 5, d = R.ent(51, 79), e = R.ent(50, 70); return [
      [`L’angle complémentaire d’un angle de ${a}° mesure…`, deg(90 - a), [deg(180 - a), deg(100 - a)]],
      [`L’angle supplémentaire d’un angle de ${b}° mesure…`, deg(180 - b), [deg(190 - b), deg(200 - b)]],
      [`Deux angles sont opposés par le sommet. L’un mesure ${c}°. Et l’autre ?`, deg(c), [deg(90 - c === c ? c + 5 : 90 - c), deg(180 - c)]],
      [`Les droites sont parallèles. Un angle mesure ${d}°. Son alterne-interne mesure…`, deg(d), [deg(180 - d), deg(90 - d)]],
      [`Deux angles correspondants mesurent ${e}° et ${e + 3}°. Les droites sont-elles parallèles ?`, 'Non', ['Oui']]]; },
    carmen: R => { const d = R.un([5, 7, 9]), a = R.ent(1, 2), b = R.ent(1, 2), e = R.un([3, 4, 5, 8]); return [
      [`${f(a, d)} + ${f(b, d)} =`, f(a + b, d), [f(a + b, 2 * d), f(a + b + 1, d)]],
      R.un([[`${f(1, 2)} + ${f(1, 4)} =`, f(3, 4), [f(2, 6), f(2, 4)]], [`${f(1, 2)} + ${f(1, 8)} =`, f(5, 8), [f(2, 10), f(2, 8)]]]),
      [`1 − ${f(1, e)} =`, f(e - 1, e), [f(1, e - 1), f(0, e)]],
      R.un([[`${f(3, 4)} − ${f(1, 2)} =`, f(1, 4), [f(2, 2), f(2, 4)]], [`${f(5, 6)} − ${f(1, 3)} =`, f(3, 6), [f(4, 3), f(4, 6)]]]),
      R.un([[`${f(1, 2)} + ${f(1, 3)} =`, f(5, 6), [f(2, 5), f(1, 6)]], [`${f(1, 3)} + ${f(1, 4)} =`, f(7, 12), [f(2, 7), f(2, 12)]]])]; },
    cygnes: R => { const p = R.ent(3, 6), n = R.ent(2, 9) * 10, m = R.ent(3, 9), e = R.un([2, 5]), q = R.un([20, 40, 80]); return [
      [`2 places coûtent ${2 * p} €. Combien coûtent 6 places ?`, `${6 * p} €`, [`${2 * p + 4} €`, `${4 * p} €`]],
      [`50 % de ${n}, c’est…`, String(n / 2), [String(n - 50 > 0 && n - 50 !== n / 2 ? n - 50 : n / 2 + 5), String(n * 2)]],
      [`Sur le plan, 1 cm représente ${e} m. ${m} cm représentent…`, `${e * m} m`, [`${e + m} m`, `${e * m * 10} m`]],
      [`25 % de ${q}, c’est…`, String(q / 4), [String(q / 2), String(q - 25 > 0 && q - 25 !== q / 4 ? q - 25 : q / 4 + 3)]],
      ['Des points alignés avec l’origine du repère : est-ce proportionnel ?', 'Oui', ['Non']]]; },
    montagne: R => { const a = R.ent(3, 9), r = R.ent(1, 4), q = R.ent(3, 8); return [
      ['Lequel est un nombre premier ?', R.un(['13', '17', '19']), ['15', R.un(['21', '9', '27'])]],
      ['Lequel est divisible par 3 ?', String(R.un([111, 123, 141, 213])), [String(R.un([113, 133, 223])), String(R.un([103, 203, 143]))]],
      [`Le reste de la division de ${5 * q + r} par 5 est…`, String(r), [String(q === r ? q + 1 : q), '5']],
      [`${7 * a} est un multiple de…`, '7', ['10', a % 2 ? '2' : String(11)]],
      ['Lequel est divisible par 9 ?', String(R.un([117, 126, 135, 207])), [String(R.un([119, 129, 139])), String(R.un([109, 149, 199]))]]]; },
    final: R => { const L = ['flute', 'carmen', 'cygnes', 'montagne'].map(l => R.un(Q[l](R).slice(0, 4))); return [...L, R.un(Q.carmen(R).slice(1, 5))]; }
  };
  const ENTREES = {
    flute: ['Les nuages se lèvent', 'Le croissant de lune monte', 'La Reine descend du ciel', 'Les étoiles s’allument', 'Les comètes filent'],
    carmen: ['La maison de Séville apparaît', 'L’éventail s’ouvre', 'Carmen entre en scène', 'Les trompettes sonnent', 'Une pluie de roses'],
    cygnes: ['La lune se lève', 'Le château s’éclaire', 'Les cygnes arrivent', 'Les danseuses entrent', 'La brume et la lumière'],
    montagne: ['Les torches s’allument', 'Les trolls accourent', 'Le roi monte sur son trône', 'Les cristaux s’illuminent', 'Une pluie d’or'],
    final: ['L’orgue s’éveille', 'Les solistes s’installent', 'Séraphine entre en scène', 'Toute la troupe la rejoint', 'Le bouquet final']
  };
  E.questionsGala = (l, R) => Q[l](R);
  E.enGala = null; let jeton = null;
  E.garder = () => { const S = E.etat(); E.marquer('sauve'); delete S.faits.sauve; };
  E.quitterGala = () => { jeton = null; E.enGala = null; };
  E.gala_ = async function (l, fin) {
    const S = E.etat(), racine = document.querySelector('#escape'), calme = matchMedia('(prefers-reduced-motion: reduce)').matches; moi = jeton = {}; E.enGala = l; E.finMusique();
    S.essais = S.essais || {}; S.essais[l] = (S.essais[l] || 0) + 1; const R = E.hasard(S.mission * 31 + S.essais[l] * 977 + l.length * 53), L = Q[l](R); let bravos = 0;
    E.dessiner(); E.ambiance(); const svg = document.querySelector('.scene svg'), scene = document.querySelector('.scene'); scene.scrollLeft = (scene.scrollWidth - scene.clientWidth) / 2;
    const la = () => jeton === moi && racine.contains(svg), P = h('div', { class: 'conduite', role: 'group', 'aria-label': 'La conduite du spectacle' });
    const finir = () => { P.remove(); if (jeton === moi) E.quitterGala(); };
    E.dire('Silence, ça commence ! Écoute bien, et donne les cinq tops au bon moment.'); E.bruitage('troiscoups'); await attendre(calme ? 300 : 2600); if (!la()) return finir();
    svg.classList.add('ouvert'); E.bruitage('rideau'); await attendre(calme ? 300 : 2900); if (!la()) return finir();
    racine.append(P);
    for (let i = 0; i < 5; i++) {
      const [q, bon, faux] = L[i], opts = bon === 'Oui' || bon === 'Non' ? ['Oui', 'Non'] : R.melange([bon, ...faux]); let fini = null;
      const barre = h('i', { class: calme ? '' : 'file' }); barre.style.animationDuration = SECONDES + 's';
      const rep = new Promise(ok => { fini = ok; }), bt = opts.map(o => h('button', { class: 'tuile', type: 'button', html: o, onclick: () => fini(o) })), message = h('div', { class: 'question', html: q, 'aria-live': 'polite' });
      P.replaceChildren(E.typo(h('div', { class: 'haut' }, h('span', {}, `Top ${i + 1} sur 5 : ${ENTREES[l][i].toLowerCase()}`), h('span', {}, `Bravos : ${bravos}`))), E.typo(message), h('div', { class: 'reponses' }, ...bt), h('div', { class: 'temps' }, barre));
      if (!calme) setTimeout(() => fini(null), SECONDES * 1000); bt[0].focus({ preventScroll: true });
      const r = await rep; if (!la()) return finir(); bt.forEach((b, j) => { b.disabled = true; b.classList.toggle('bonne', opts[j] === bon); if (opts[j] === r && r !== bon) b.classList.add('faux'); }); barre.classList.remove('file');
      const ok = r === bon; svg.classList.add((ok ? 'tops' : 'rate') + (i + 1));
      if (ok) { bravos++; E.bruitage('bravo'); E.dire(`Bravo ! ${ENTREES[l][i]}.`); }
      else { S.erreurs['show-' + l] = (S.erreurs['show-' + l] || 0) + 1; E.garder(); E.bruitage('couac'); E.dire(r === null ? 'Trop tard ! La bonne réponse est en vert. Le spectacle continue.' : 'Oups, une tomate ! La bonne réponse est en vert. Le spectacle continue.'); if (!calme) tomate(svg, i); }
      await attendre(ok ? 1900 : 3000); if (!la()) return finir();
    }
    P.remove(); E.dire(bravos === 5 ? 'Un sans-faute ! Toute la salle est debout !' : bravos > 2 ? 'Quel succès ! Écoute ces applaudissements !' : 'Le public applaudit. On a tenu jusqu’au bout !');
    E.bruitage('ovation'); await attendre(calme ? 400 : 4200); if (!la()) return finir();
    if (l !== 'final') { svg.classList.remove('ouvert'); await attendre(calme ? 100 : 2000); if (!la()) return finir(); }
    S.bravos = S.bravos || {}; S.bravos[l] = Math.max(S.bravos[l] || 0, bravos); finir(); fin(bravos);
  };
  function tomate(svg, i) {
    const g = svg.querySelector('.jets'), x = 500 + i * 150; g.insertAdjacentHTML('beforeend', E.im('tomate', x - 45, 480, 90, 98)); const e = g.lastChild; e.style.transformBox = 'fill-box'; e.style.transformOrigin = 'center';
    e.animate([{ transform: `translate(${i % 2 ? 260 : -260}px,420px) scale(1.7)` }, { transform: 'translate(0,-60px) rotate(260deg)', offset: .55 }, { transform: 'scale(1.5,.5)', offset: .68 }, { transform: 'translateY(190px) scale(1.2,.5)', opacity: 0 }], { duration: 1500, easing: 'ease-out', fill: 'forwards' }).onfinish = () => e.remove();
  }
})(window.MJ);
