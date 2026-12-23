/* Mini-jeu « Les grands bonds » (6e · demi-droite graduée, partie V : distance entre deux points).
   Rainette saute de A à B : on calcule la longueur du bond, l'arrivée, le départ, ou le milieu pour une pause.
   Série de 8 questions, réponse tapée, deux essais. */
(function (MJ) {
  const { h, rand, shuffle } = MJ.U;
  const { q, plus, moins, texte, trou, systeme, val } = MJ.Grad;
  const demi = (a, b) => q(rand(2 * a, 2 * b), 2);
  const S = systeme(q(0), q(1), 12, 2);   // les abscisses se vérifient sur l'étang

  /* { question, a, b, d, montre: 'distance'|'arrivee'|'depart'|'milieu', v (réponse), msgs, why } */
  function bond() { const a = demi(1, 6), d = demi(2, 5); return { a, d, b: plus(a, d) }; }
  const T = {
    distance() { const { a, b, d } = bond(); return { a, b, d, type: 'distance', question: `Rainette saute de A(${texte(a)}) à B(${texte(b)}).`, demande: 'Longueur du bond', v: d, msgs: [[plus(a, b), 'C’est la somme. On cherche l’écart entre les deux.']], why: `AB = ${texte(b)} − ${texte(a)} = <strong>${texte(d)}</strong>.` }; },
    arrivee() { const { a, b, d } = bond(); return { a, b, d, type: 'arrivee', question: `Rainette part de A(${texte(a)}) et fait un bond de ${texte(d)} unités vers la droite.`, demande: 'Abscisse de B', v: b, msgs: [[moins(a, d).n > 0 ? moins(a, d) : q(-1), 'Elle avance vers la droite : l’abscisse augmente.']], why: `${texte(a)} + ${texte(d)} = <strong>${texte(b)}</strong>.` }; },
    depart() { const { a, b, d } = bond(); return { a, b, d, type: 'depart', question: `Rainette vient de faire un bond de ${texte(d)} unités vers la droite. Elle est en B(${texte(b)}).`, demande: 'Abscisse de A, son point de départ', v: a, msgs: [[plus(b, d), 'Le départ est à gauche de B : son abscisse est plus petite.']], why: `${texte(b)} − ${texte(d)} = <strong>${texte(a)}</strong>.` }; },
    milieu() { const a = q(rand(1, 5)), k = rand(1, 3), d = q(2 * k), b = plus(a, d), v = plus(a, q(k)); return { a, b, d, type: 'milieu', question: `Rainette va de A(${texte(a)}) à B(${texte(b)}) et fait une pause au milieu.`, demande: 'Abscisse du milieu', v, msgs: [[d, 'C’est la distance AB. Avance de la moitié à partir de A.'], [q(k), 'C’est la moitié de AB. Pars maintenant de A.']], why: `AB = ${texte(d)}, la moitié est ${k} : ${texte(a)} + ${k} = <strong>${texte(v)}</strong>.` }; }
  };

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'et-stage', titre: 'Les grands bonds', bouton: '🐸 Prête, saute !', unite: ['bond calculé', 'bonds calculés'], titreFin: 'Rainette est championne de saut !',
      regles: ['La distance entre deux points est la <strong>différence</strong> entre la plus grande et la plus petite abscisse.', 'Calcule la longueur du bond, le départ, l’arrivée ou le milieu, puis tape ta réponse. Tu as deux essais.'],
      tour(api) {
        if (!sac.length) sac = shuffle(['distance', 'distance', 'distance', 'arrivee', 'arrivee', 'depart', 'depart', 'milieu']);
        const E = T[sac.pop()](), C = trou(E.v, E.msgs), a = val(E.a), b = val(E.b);
        let essais = 0, fini = false;
        const z = MJ.Mare.zone(art);
        const dessine = tout => {
          const cache = !tout && { arrivee: 'b', depart: 'a' }[E.type];
          z.montrer({ ...S, bonds: cache ? [] : [{ de: a, a: b, texte: tout || E.type !== 'distance' ? texte(E.d) : '?' }],
            points: [cache !== 'a' && { i: a, nom: 'A' }, cache !== 'b' && { i: b, nom: 'B' }].filter(Boolean),
            perso: tout ? { i: E.type === 'milieu' ? val(E.v) : b, de: a } : null, vises: tout && E.type === 'milieu' ? [val(E.v)] : [] });
        };
        const c = h('input', { class: 'et-saisie', inputmode: 'decimal', autocomplete: 'off', size: 5, 'aria-label': E.demande });
        c.addEventListener('input', () => c.classList.remove('ko'));
        c.addEventListener('keydown', e => { if (e.key === 'Enter' && !fini) { e.preventDefault(); valider(); } });
        const bas = h('div', { class: 'et-bas' }, h('label', { class: 'et-reponse' }, `${E.demande} : `, c), h('button', { class: 'btn', type: 'button', onclick: () => valider() }, '✔ Valider'));
        function valider() {
          if (fini || api.fini()) return;
          if (!c.value.trim()) { api.info.textContent = 'Tape d’abord un nombre.'; return; }
          const r = C.check(c.value);
          if (!r.ok && !essais++) { c.classList.add('ko'); return api.essai(r.msg || 'Refais le calcul, puis vérifie sur l’étang.'); }
          fini = true; dessine(true); bas.innerHTML = '';
          bas.append(h('p', { class: `et-lu ${r.ok ? 'et-juste' : 'et-rate'}` }, `${E.demande} : ${C.rep}`));
          if (r.ok) api.bon(E.why); else api.faux(E.why);
          api.continuer();
        }
        api.info.textContent = 'Fais le calcul de tête, puis tape ta réponse.';
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'et-panneau' }, h('strong', {}, E.question)), z.el, bas);
        dessine(false);
        c.focus({ preventScroll: true });
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['et-bonds'] = mount;
  MJ.GAMES['et-bonds'].T = T;   // pour les vérifications
})(window.MJ);
