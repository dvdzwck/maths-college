/* Mini-jeu « La salle des machines » (4e · relatifs, partie IV : enchaîner les opérations).
   Les opérations du calcul sont des boutons. L'élève touche celle qu'il faut faire en premier, tape son résultat,
   et le calcul raccourcit jusqu'au dernier nombre. Une opération est acceptée si les priorités le permettent.
   Jeu de réflexion : 6 calculs. La question compte comme juste s'il n'y a eu aucune erreur ; deux erreurs au même endroit donnent la réponse. */
(function (MJ) {
  const { h, rand, pick, sound } = MJ.U;
  const K = 1000;

  function partie(n) {
    const { N, val, nz } = MJ.Abys, k = (a, z) => rand(a, z) * K, m = (a, z) => -rand(a, z) * K;
    if (n === 1) return N(k(2, 9), '−', N(k(2, 5), '×', m(2, 5)));                                                    // C = 7 − 3 × (−4)
    if (n === 2) return N(N(m(2, 5), '×', N(k(1, 4), '−', k(6, 9), { par: true })), '−', k(2, 9));                       // C = −2 × (3 − 8) − 10
    if (n === 3) { const d = rand(2, 5) * K, r = rand(2, 6); return N(N(-r * d, '÷', d), '+', N(k(2, 5), '×', m(2, 5))); }    // B = (−18) ÷ 3 + 2 × (−7)
    if (n === 4) { const d = rand(2, 4), t = N(k(1, 6), '+', N(k(2, 4), '×', m(2, 5)), { par: true }), r = val(t) / K; return r % d || !r ? partie(n) : N(t, '÷', d * K); }   // le jeu télévisé
    if (n === 5) { const d = pick([-2, -3, -5]), r = rand(2, 5), t = N(m(1, 4), '−', N(k(2, 4), '×', k(2, 5))); return val(t) % (d * K) ? partie(n) : N(t, '÷', d * K, { barre: true }); }   // une seule opération au dénominateur suffit
    const den = pick([-2, -3, -4, -6]), r = nz(-4, 4), b = rand(2, 4), c = -rand(2, 5), u = rand(1, 5), a = den * r - b * c;
    return !a || Math.abs(a) > 20 ? partie(n) : N(N(a * K, '+', N(b * K, '×', c * K)), '÷', N(u * K, '−', (u - den) * K), { barre: true });   // D
  }

  function mount(root, { scoreId, backHref }) {
    let num = 0;
    const S = MJ.Som, A = MJ.Abys;
    const rouages = () => `<svg class="aby-rouages" viewBox="0 0 200 74" aria-hidden="true">${[[70, 37, 24, '#e8702a', 'aby-r1'], [122, 37, 20, '#1583a8', 'aby-r2']].map(([x, y, r, c, cl]) => `<g class="${cl}"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#06283d" stroke-width="12" stroke-dasharray="${r * .39} ${r * .3955}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#06283d" stroke-width="4"/><circle cx="${x}" cy="${y}" r="7" fill="#06283d"/><path d="M${x} ${y}v${-r + 4}" stroke="#06283d" stroke-width="4"/></g>`).join('')}</svg>`;
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'aby-stage', titre: 'La salle des machines', bouton: '⚙️ Démarrer le moteur', unite: ['calcul mené', 'calculs menés'], titreFin: 'Le moteur tourne rond !',
      consigne: 'Touche l’opération à faire en premier.',
      regles: ['Pour faire tourner le moteur, il faut faire les opérations <strong>dans le bon ordre</strong> : parenthèses, puis × et ÷, puis + et −.', 'Touche l’<strong>opération à faire en premier</strong>, tape son résultat, et recommence jusqu’au dernier nombre.'],
      tour(api) {
        num = num % 6 + 1;
        let t = partie(num), rate = false, erreurs = 0, choisie = null, derniere = '';
        const machine = h('div', { class: 'aby-machine' }), lignes = h('div', { class: 'aby-lignes' }), expr = h('div', { class: 'aby-expr' }), sous = h('div', { class: 'aby-sous', 'aria-live': 'polite' });
        const deco = h('div', { html: rouages() });
        machine.append(lignes, expr, sous, deco);
        const erreur = msg => { rate = true; erreurs++; sound('bad'); api.info.innerHTML = msg; };
        function dessiner() {
          choisie = null; erreurs = 0;
          const ops = A.noeuds(t);
          expr.innerHTML = A.rendu(t, (n, i) => `<button class="aby-op${n.barre ? ' aby-barre' : ''}" type="button" data-i="${ops.indexOf(n)}" aria-label="Opération ${{ '+': 'plus', '−': 'moins', '×': 'fois', '÷': 'divisé par' }[n.op]}">${n.op}</button>`);
          const bts = [...expr.querySelectorAll('.aby-op')];
          bts.forEach(b => b.addEventListener('click', () => toucher(ops[+b.dataset.i], b, bts, ops)));
          sous.innerHTML = '<p>Quelle opération d’abord ?</p>';
        }
        function toucher(n, b, bts, ops) {
          if (choisie || api.fini()) return;
          const pr = A.pretes(t);
          if (!pr.includes(n)) {
            const autre = pr[0];
            erreur(`<strong>Pas encore !</strong> ${A.noeuds(t).some(x => x.par && pr.some(y => A.noeuds(x).includes(y))) ? 'Les parenthèses passent d’abord.' : n.barre ? 'Le trait de fraction joue le rôle de parenthèses : calcule d’abord en haut et en bas.' : '× et ÷ passent avant + et −.'}`);
            if (erreurs > 1) bts[ops.indexOf(autre)].classList.add('aby-brille');
            return;
          }
          choisie = n; erreurs = 0; sound('flip');
          bts.forEach(x => { x.disabled = true; x.classList.remove('aby-brille'); }); b.classList.add('aby-actif');
          const valider = () => {
            const x = S.valeur(c.value), r = A.val(n);
            if (x == null) { api.info.textContent = 'Écris un nombre, avec son signe s’il est négatif.'; return; }
            if (x !== r && erreurs < 1) { c.classList.add('ko'); return erreur(`<strong>Pas tout à fait…</strong> ${x === -r ? 'Attention au signe !' : 'Refais ce petit calcul.'}`); }
            const juste = x === r; if (!juste) erreur(`<strong>Voici le résultat.</strong> ${A.pourquoiOp(n)}`); else { sound('good'); api.info.innerHTML = `<strong>Oui !</strong> ${A.pourquoiOp(n)}`; }
            derniere = A.pourquoiOp(n);
            lignes.append(h('div', { html: A.rendu(t) })); t = A.reduire(t, n);
            deco.classList.remove('aby-tourne'); void deco.offsetWidth; deco.classList.add('aby-tourne');
            if (typeof t !== 'number') return dessiner();
            expr.innerHTML = `= ${S.ecr(t)}`; sous.remove();
            if (rate) api.faux(`Il y a eu une erreur en route. Le résultat est ${S.ecr(t)}.`); else api.bon(derniere);
            api.continuer();
          };
          const { c, el } = S.champ('Résultat de l’opération', valider, 5);
          c.addEventListener('input', () => c.classList.remove('ko'));
          sous.innerHTML = '';
          sous.append(h('span', { html: A.rendu(n.par ? { ...n, par: false } : { ...n, barre: false }) + ' =' }), el, h('button', { class: 'btn small', type: 'button', onclick: valider }, 'OK'));
          c.focus({ preventScroll: true });
        }
        api.stage.innerHTML = '';
        api.stage.append(machine); dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['aby-machines'] = mount;
  mount.partie = partie;
})(window.MJ);
