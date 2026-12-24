/* Mini-jeu « Les deux cibles » (4e · calcul littéral, partie II : développer).
   Le facteur vise chaque terme de la parenthèse : deux cibles, « 3 × 4x » et « 3 × (−2) ». On choisit dans le râtelier le shuriken
   qui porte le bon produit pour chaque cible, puis l'expression développée (et réduite s'il reste un terme).
   Jeu de réflexion : 8 lancers sans chrono, deux essais. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound } = MJ.U;

  /* Un lancer : { E, texte, final, autres: [[expression fausse, indice]…], pourquoi } */
  function tirer(n) {
    const { poly, bin, corps, pn } = MJ.Dist, D = MJ.Dojo;
    const E = n % 4 === 1 ? D.tirer({ x: true, maxB: 5 }) : n % 4 === 2 ? D.tirer({ neg: true, maxK: 5, maxA: 2, maxB: 5 }) : D.tirer({ maxK: 6, maxA: 4, maxB: 5 });
    const x = E.p === 'x', A = E.k * E.a, B = E.k * E.b, ex = (a, b) => (x ? poly(a, b, 0) : bin(a, b));
    const plus = !x && n > 3 && n % 4 !== 2 ? rand(2, 5) : 0;    // un terme en plus : développer puis réduire
    const texte = plus ? `${E.fact} + ${plus}x` : E.fact, final = ex(A + plus, B);
    const autres = [
      [ex(A + plus, E.b), `${E.f} multiplie aussi ${pn(E.b)} : regarde la deuxième cible.`],
      [ex(A + plus, -B), 'Regarde bien le signe du deuxième produit.'],
      plus ? [ex(A, B), `N’oublie pas ${plus}x : regroupe les x.`] : x ? [bin(A + B, 0), 'Des x² et des x ne se regroupent pas.'] : [bin(A + B, 0), 'On ne regroupe pas des x et un nombre.']
    ].filter(([t], i, L) => !MJ.Dist.egal(t, final) && L.findIndex(m => MJ.Dist.egal(m[0], t)) === i);
    const cibles = [{ calc: `${E.f} × ${corps(E.a, 'x') === E.f ? E.f : E.a < 0 ? `(${corps(E.a, 'x')})` : corps(E.a, 'x')}`, rep: E.t1 }, { calc: `${E.f} × ${pn(E.b)}`, rep: E.t2 }];
    const pieges = x ? [corps(A, 'x'), poly(Math.abs(B), 0, 0), bin(-B, 0), poly(E.k + E.a, 0, 0), poly(A + 2, 0, 0)] : [bin(-A, 0), MJ.Aff.nb(-B), bin(E.k + E.a, 0), MJ.Aff.nb(E.k + E.b), poly(A, 0, 0)];
    const vus = new Set(cibles.map(c => c.rep)), ratelier = [];
    pieges.forEach(p => { if (p !== '0' && !vus.has(p) && ratelier.length < 3) { vus.add(p); ratelier.push(p); } });
    return { E, texte, final, autres, cibles, ratelier: shuffle([...cibles.map(c => c.rep), ...ratelier]), pourquoi: `${texte} = ${ex(A, B)}${plus ? ` + ${plus}x = ${final}` : ''}.` };
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'nj-stage', titre: 'Les deux cibles', bouton: '🎯 À vos cibles !', titreFin: 'Dans le mille !', unite: ['lancer parfait', 'lancers parfaits'],
      consigne: 'Le facteur vise chaque terme : lance le bon shuriken sur la cible allumée.',
      regles: ['Développer, c’est <strong>distribuer le facteur à chaque terme</strong> : il y a donc toujours <strong>deux cibles</strong>.', 'Calcule le produit de la cible allumée et touche le shuriken qui le porte. Termine en choisissant l’expression développée et réduite.'],
      tour(api) {
        const Q = tirer(n++); let vise = 0, rates = 0;
        const cibles = Q.cibles.map(c => h('div', { class: 'nj-cible' }, h('b', {}, c.calc), h('span', { class: 'nj-touche' })));
        const aide = h('p', { class: 'nj-aide' }), bas = h('div', { class: 'nj-ratelier' });
        const allumer = () => { cibles.forEach((c, i) => c.classList.toggle('nj-allumee', i === vise)); aide.replaceChildren(h('span', {}, `Cible ${vise + 1} : quel shuriken porte ${Q.cibles[vise].calc} ?`)); };
        const bts = Q.ratelier.map(t => {
          const b = h('button', { class: 'nj-shuriken', type: 'button' }, h('span', {}, t));
          b.addEventListener('click', () => {
            if (vise > 1 || api.fini() || b.disabled) return;
            const c = Q.cibles[vise];
            if (t !== c.rep) {
              b.classList.remove('nj-tremble'); void b.offsetWidth; b.classList.add('nj-tremble');
              const msg = MJ.Dist.egal(t, Q.cibles[1 - vise].rep) ? 'Celui-là est pour l’autre cible.' : `Calcule ${c.calc} : les nombres entre eux${/x/.test(c.calc) ? ', puis les lettres' : ''}, sans oublier le signe.`;
              if (!rates++) api.essai(msg); else { sound('bad'); api.info.innerHTML = msg; }
              return;
            }
            b.disabled = true; b.classList.add('nj-lance'); sound('pop');
            cibles[vise].classList.add('nj-atteinte'); cibles[vise].lastChild.replaceChildren(h('span', {}, t));
            vise++;
            if (vise < 2) { api.info.innerHTML = '<strong>Touché !</strong> Le facteur vise aussi le deuxième terme.'; allumer(); } else finir();
          });
          return b;
        });
        function finir() {
          cibles.forEach(c => c.classList.remove('nj-allumee'));
          api.info.innerHTML = '<strong>Les deux cibles sont touchées !</strong> Écris maintenant le résultat.';
          aide.textContent = Q.texte === Q.E.fact ? 'Quelle est l’expression développée ?' : 'Quelle est l’expression développée et réduite ?';
          const R = MJ.Explo.essais(api, shuffle([{ html: Q.final, bon: true }, ...Q.autres.map(([t, indice]) => ({ html: t, indice }))]), { classe: 'nj-deux', pourquoi: Q.pourquoi });
          bas.replaceWith(R.el);
        }
        bas.append(...bts); allumer();
        api.stage.replaceChildren(h('div', { class: 'nj-ligne' }, h('img', { class: 'nj-perso', src: art.img.ninja, alt: '' }), h('div', { class: 'nj-expr' }, h('span', {}, Q.texte))), h('div', { class: 'nj-cibles' }, cibles), aide, bas);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['nj-shuriken'] = mount;
  MJ.GAMES['nj-shuriken'].tirer = tirer;   // pour les vérifications
})(window.MJ);
