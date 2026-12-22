/* Mini-jeu « Le séparateur » (3e · identités remarquables, partie III : factoriser).
   Une différence de deux carrés arrive dans l'appareil : choisis a et b, l'appareil la sépare en (a + b)(a − b).
   Attention, une somme de deux carrés ne se sépare pas ! Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound, glisser } = MJ.U;
  const { bin } = MJ.Dist;
  const { facteurs } = MJ.Idr;

  /* { q, a, b, res, pourquoi, pieges } ; a = null quand l'expression ne se factorise pas */
  const simple = () => { const b = rand(2, 10); return { q: `x² − ${b * b}`, a: 'x', b: String(b), res: facteurs(0, 1, b), pourquoi: `${b * b} = ${b}²`, pieges: [`${b * b}`, 'x²', `${b + 1}`, '2x'] }; };
  const coef = () => { const a = rand(2, 6), b = pick([1, 2, 3, 5, 7, 9].filter(n => n % a)); return { q: `${a * a}x² − ${b * b}`, a: `${a}x`, b: String(b), res: facteurs(0, a, b), pourquoi: `${a * a}x² = (${a}x)² et ${b * b} = ${b}²`, pieges: [`${a * a}x`, b > 1 ? `${b * b}` : '2', 'x', `${b + 3}`] }; };
  const inverse = () => { const b = rand(2, 10); return { q: `${b * b} − x²`, a: String(b), b: 'x', res: `(${b} + x)(${b} − x)`, pourquoi: `${b * b} = ${b}², et c’est ${b}² qui est en premier`, pieges: [`${b * b}`, 'x²', `${b + 1}`, '2x'] }; };
  const parenthese = () => {
    const c = rand(1, 4), b = rand(c + 1, 7);
    return { q: `(x + ${c})² − ${b * b}`, a: `x + ${c}`, b: String(b), res: `(${bin(1, c + b)})(${bin(1, c - b)})`, pourquoi: `(x + ${c} + ${b})(x + ${c} − ${b})`, pieges: ['x', `${b * b}`, `x + ${c * c + (c === 1 ? 1 : 0)}`, `${b + 1}`] };
  };
  const somme = () => { const b = rand(2, 9), a = pick([1, 1, 2, 3]); return { q: `${a === 1 ? '' : a * a}x² + ${b * b}`, a: null, pieges: [a === 1 ? 'x' : `${a}x`, String(b), `${b * b}`, 'x²', `${b + 1}`] }; };

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'lab-stage', titre: 'Le séparateur', bouton: '🔬 Démarrer l’appareil',
      consigne: 'Choisis a et b pour factoriser, ou signale que l’expression ne se sépare pas.', unite: ['séparation réussie', 'séparations réussies'],
      regles: ['L’appareil transforme une différence de deux carrés en produit : a² − b² = (a + b)(a − b).',
        'Verse le bon tube dans <strong>a</strong>, puis dans <strong>b</strong>. Une somme de deux carrés a² + b² ne se sépare pas : utilise alors le bouton rouge.'],
      tour(api) {
        if (!sac.length) sac = shuffle([simple, simple, coef, coef, inverse, parenthese, somme, somme]);
        const E = sac.pop()();
        const mis = { a: '', b: '' };
        let fait = false, actif = 'a';

        const slot = l => h('button', { class: `lab-slot lab-slot-${l}`, type: 'button', 'aria-label': `Tube ${l}` });
        const slots = { a: slot('a'), b: slot('b') };
        const sortie = h('div', { class: 'lab-sortie', 'aria-live': 'polite' });
        const dessiner = () => {
          ['a', 'b'].forEach(l => {
            slots[l].innerHTML = `<small>${l} =</small> <b>${mis[l] || '?'}</b>`;
            slots[l].classList.toggle('lab-actif', !fait && actif === l);
          });
          const A = mis.a || 'a', B = mis.b || 'b';
          sortie.innerHTML = `<span>(${A} + ${B})</span><span>(${A} − ${B})</span>`;
        };
        ['a', 'b'].forEach(l => slots[l].addEventListener('click', () => { if (!fait) { actif = l; dessiner(); } }));
        const verser = (l, t) => { if (fait) return; mis[l] = t; sound('pop'); actif = !mis.a ? 'a' : !mis.b ? 'b' : l; dessiner(); };

        const tubes = shuffle([...new Set([...(E.a ? [E.a, E.b] : []), ...E.pieges])]).slice(0, 6);
        const banque = h('div', { class: 'lab-banque' }, tubes.map(t => {
          const el = h('span', { class: 'etiquette lab-dose', tabindex: 0, role: 'button' }, t);
          glisser(el, { cibles: () => [slots.a, slots.b], poser: c => verser(c === slots.a ? 'a' : 'b', t), toucher: () => verser(actif, t) });
          return el;
        }));

        const separer = h('button', { class: 'btn', type: 'button' }, '⚗️ Séparer');
        const refuser = h('button', { class: 'btn lab-rouge', type: 'button' }, '🚫 Ne se sépare pas');
        const finir = (ok, msg) => {
          fait = true; separer.disabled = refuser.disabled = true; banque.classList.add('lab-off');
          if (E.a) { mis.a = E.a; mis.b = E.b; }
          dessiner();
          if (E.a) sortie.innerHTML = E.res.split(/(?<=\))(?=\()/).map(f => `<span>${f}</span>`).join(''); else sortie.innerHTML = '<span>🚫</span>';
          sortie.classList.add(ok ? 'lab-ok' : 'lab-ko');
          if (ok) api.bon(msg); else api.faux(msg);
          api.plus(ok ? 2200 : 4200, () => this.tour(api));
        };
        const solution = E.a ? `${E.q} = ${E.res}, car ${E.pourquoi.startsWith('(') ? `on obtient ${E.pourquoi}` : E.pourquoi}.` : `${E.q} est une somme de deux carrés : elle ne se factorise pas avec les identités remarquables.`;
        separer.addEventListener('click', () => {
          if (fait || api.fini()) return;
          if (!mis.a || !mis.b) { api.info.textContent = 'Verse un tube dans a et un tube dans b.'; return; }
          finir(!!E.a && mis.a === E.a && mis.b === E.b, solution);
        });
        refuser.addEventListener('click', () => { if (!fait && !api.fini()) finir(!E.a, solution); });

        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fo-panneau-q' }, h('small', {}, 'À factoriser'), h('strong', {}, E.q)),
          h('div', { class: 'lab-slots' }, slots.a, slots.b), sortie, banque, h('div', { class: 'row lab-centre' }, separer, refuser));
        dessiner();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.labseparateur = mount;
})(window.MJ);
