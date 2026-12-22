/* Mini-jeu « Le dosage exact » (3e · identités remarquables, partie II : développer).
   Une identité est écrite avec des doses manquantes, par exemple (x + □)² = x² + 10x + □.
   Glisse (ou touche) une dose pour la verser dans chaque trou, puis mélange.
   Pour (x + b)², le carré découpé en quatre morceaux reste affiché. Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound, glisser } = MJ.U;
  const { facteurs, developpe, detail, identite, carre } = MJ.Idr;

  /* Une épreuve : t = morceaux de texte, les nombres du tableau sont les trous */
  const FORMES = [
    () => { const b = rand(2, 10); return { k: 1, a: 1, b, t: ['(x + ', b, `)² = x² + ${2 * b}x + `, b * b] }; },
    () => { const b = rand(2, 10); return { k: 1, a: 1, b, t: [`(x + ${b})² = x² + `, 2 * b, 'x + ', b * b] }; },
    () => { const b = rand(2, 10); return { k: -1, a: 1, b, t: ['(x − ', b, ')² = x² − ', 2 * b, `x + ${b * b}`] }; },
    () => { const a = rand(2, 4), b = rand(1, 5); return { k: 1, a, b, t: [`(${a}x + ${b})² = `, a * a, 'x² + ', 2 * a * b, `x + ${b * b}`] }; },
    () => { const a = rand(2, 4), b = pick([1, 3, 5]); return { k: -1, a, b, t: ['(', a, `x − ${b})² = ${a * a}x² − `, 2 * a * b, 'x + ', b * b] }; },
    () => { const b = rand(2, 10); return { k: 0, a: 1, b, t: ['(x + ', b, ')(x − ', b, `) = x² − ${b * b}`] }; },
    () => { const a = rand(2, 5), b = rand(2, 7); return { k: 0, a, b, t: [`(${a}x + ${b})(${a}x − ${b}) = `, a * a, 'x² − ', b * b] }; }
  ];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'lab-stage', titre: 'Le dosage exact', bouton: '🧪 Commencer le dosage',
      consigne: 'Verse la bonne dose dans chaque trou, puis mélange.', unite: ['mélange réussi', 'mélanges réussis'],
      regles: ['Une identité remarquable a perdu des nombres. <strong>Glisse ou touche</strong> une dose pour la verser dans chaque trou, puis appuie sur « Mélanger ».',
        'Pense au double produit 2ab et aux carrés a² et b².'],
      tour(api) {
        if (!sac.length) sac = shuffle(FORMES);
        const E = sac.pop()(), { k, a, b } = E;
        const bons = E.t.filter(x => typeof x === 'number');
        let fait = false, actif = 0;

        const trous = [];
        const formule = h('div', { class: 'lab-formule' }, E.t.map(m => {
          if (typeof m !== 'number') return h('span', {}, m);
          const i = trous.length, el = h('button', { class: 'lab-trou', type: 'button', 'aria-label': `Dose ${i + 1}` }, '?');
          el.addEventListener('click', () => { if (!fait) viser(i); });
          trous.push(el);
          return el;
        }));
        const viser = i => { actif = i; trous.forEach((t, j) => t.classList.toggle('lab-actif', j === i)); };
        const verser = (el, n) => {
          if (fait) return;
          el.textContent = n; el.dataset.v = n; sound('pop');
          const vide = trous.findIndex(t => !t.dataset.v);
          viser(vide >= 0 ? vide : trous.indexOf(el));
          fiole.innerHTML = art.fiole('#b58be8', .2 + .5 * trous.filter(t => t.dataset.v).length / trous.length);
        };

        const pieges = shuffle([...new Set([b, 2 * b, b * b, a, a * a, a * b, 2 * a * b, b + 2, b * b + 1])]).filter(n => !bons.includes(n)).slice(0, 3);
        const doses = h('div', { class: 'lab-banque' }, [...new Set([...bons, ...pieges])].sort((x, y) => x - y).map(n => {
          const el = h('span', { class: 'etiquette lab-dose', tabindex: 0, role: 'button' }, String(n));
          glisser(el, { cibles: () => trous, poser: c => verser(c, n), toucher: () => verser(trous[actif], n) });
          return el;
        }));

        const fiole = h('div', { class: 'lab-verre', html: art.fiole('#b58be8', .2) });
        const figure = k === 1 && a === 1 ? h('div', { class: 'lab-fig', html: carre('x', '?', [['x²', '?'], ['?', '?']]) }) : null;
        const melanger = h('button', { class: 'btn', type: 'button' }, '⚗️ Mélanger');
        melanger.addEventListener('click', () => {
          if (fait || api.fini()) return;
          if (trous.some(t => !t.dataset.v)) { api.info.textContent = 'Remplis tous les trous avant de mélanger.'; return; }
          fait = true; melanger.disabled = true; doses.classList.add('lab-off');
          const justes = trous.map((t, i) => Number(t.dataset.v) === bons[i]), ok = justes.every(Boolean);
          trous.forEach((t, i) => { t.textContent = bons[i]; t.classList.remove('lab-actif'); t.classList.add(justes[i] ? 'lab-ok' : 'lab-ko'); });
          fiole.innerHTML = art.fiole(ok ? '#a4dc3c' : '#9a9a9a', .75, ok);
          if (figure) figure.innerHTML = carre('x', String(b), [['x²', `${b}x`], [`${b}x`, String(b * b)]]);
          const calcul = `${facteurs(k, a, b)} = ${detail(k, a, b)} = ${developpe(k, a, b)}.`;
          if (ok) api.bon(calcul); else api.faux(`${identite(k)}. Ici, ${calcul}`);
          api.plus(ok ? 2200 : 4200, () => this.tour(api));
        });

        api.stage.innerHTML = '';
        api.stage.append(formule, h('div', { class: 'lab-atelier' }, figure, fiole), doses, h('div', { class: 'row lab-centre' }, melanger));
        viser(0);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.labdosage = mount;
})(window.MJ);
