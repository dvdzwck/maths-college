/* Mini-jeu « La mine aux deux galeries » (3e · équations, partie III : produit nul et factorisation).
   Deux galeries portent chacune un facteur : A × B = 0. Accroche dans chaque galerie la lanterne (valeur de x) qui rend
   son facteur nul. Parfois, il faut d'abord factoriser pour ouvrir la mine.
   Jeu de réflexion : 8 mines, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound, glisser } = MJ.U;
  const { nb } = MJ.Aff;
  const { bin, par } = MJ.Dist;
  const { T, signe } = MJ.Eq;

  /* { depart, F: [facteur, facteur] (textes), s: [solution, solution], formes?: [bonne, fausse, fausse], aide } */
  function epreuve(n) {
    const type = n < 2 ? 'produit' : n < 4 ? pick(['coef', 'x']) : pick(['coef', 'fact', 'fact', 'commun']);
    if (type === 'produit' || type === 'coef') { const E = T.produit({ coef: type === 'coef' }); return { depart: E.texte, F: E.F.map(f => bin(...f)), s: E.s }; }
    if (type === 'x') { const a = signe() * rand(2, 9); return { depart: `x(${bin(1, -a)}) = 0`, F: ['x', bin(1, -a)], s: [0, a] }; }
    if (type === 'fact') {
      const k = pick([1, 1, 2, 3]), a = signe() * rand(2, 6), K = k === 1 ? '' : k, sg = a < 0 ? '−' : '+', m = Math.abs(a);
      return { depart: `${K}x² ${sg} ${k * m}x = 0`, F: [`${K}x`, bin(1, a)], s: [0, -a],
        formes: [`${K}x(${bin(1, a)}) = 0`, `${K}x(${bin(1, -a)}) = 0`, k === 1 ? `${m}x(x ${sg} 1) = 0` : `${K}x(${bin(1, k * a)}) = 0`], aide: `${k === 1 ? 'x² = x × x' : `${k}x² = ${k}x × x`} et ${k * m}x = ${K}x × ${m} : le facteur commun est ${K}x.` };
    }
    let a, b, c, t; do { a = signe() * rand(1, 5); b = rand(1, 6); c = signe() * rand(1, 5); t = -(b + c) / 2; } while ((b + c) % 2 || t === -a || b === a || c === a || b + c === 0);
    const A = par(bin(1, a));
    return { depart: `${A}${par(bin(1, b))} + ${A}${par(bin(1, c))} = 0`, F: [bin(1, a), bin(2, b + c)], s: [-a, t],
      formes: [`${A}${par(bin(2, b + c))} = 0`, `${A}${par(bin(1, b + c))} = 0`, `${par(bin(2, 2 * a))}${par(bin(2, b + c))} = 0`], aide: `Le facteur commun est ${A} ; on ajoute les deux autres facteurs : ${bin(1, b)} et ${bin(1, c)}, cela fait ${bin(2, b + c)}.` };
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.West.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 mines sans chrono
      scoreId, backHref, classe: 'fw-mine', titre: 'La mine aux deux galeries', bouton: '🏮 Descendre à la mine',
      consigne: 'Accroche dans chaque galerie la valeur de x qui rend son facteur nul.', unite: ['mine explorée', 'mines explorées'],
      regles: ['Un produit est nul quand <strong>au moins un</strong> de ses facteurs est nul : A × B = 0 équivaut à A = 0 ou B = 0.',
        'Glisse (ou touche) une lanterne dans chaque galerie : la valeur de x qui rend le facteur de cette galerie égal à 0.',
        'Si l’équation n’est pas un produit, choisis d’abord sa forme <strong>factorisée</strong>.'],
      tour(api) {
        const E = epreuve(n++);
        let essais = 0, fait = false, choisie = 0;
        const mis = [null, null], zone = h('div', { class: 'fw-zone' });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fw-ligne' }, h('img', { class: 'fw-perso fw-large', src: art.img.mineur, alt: '' }), h('div', { class: 'fw-panneau' }, h('small', {}, 'Résous'), h('strong', {}, E.depart))), zone);
        const bilan = `${E.F[0]} = 0 donne x = ${nb(E.s[0])} ; ${E.F[1]} = 0 donne x = ${nb(E.s[1])}. Solutions : ${nb(E.s[0])} et ${nb(E.s[1])}.`;

        function factoriser() {
          api.info.textContent = 'Ce n’est pas un produit : factorise d’abord pour ouvrir la mine.';
          const poser = formes => { zone.innerHTML = ''; zone.append(h('p', { class: 'fw-q' }, 'Quelle est la forme factorisée ?'), MJ.West.choix(formes.map(t => ({ html: t, bon: t === E.formes[0] })), ok => {
            if (api.fini()) return;
            if (ok) { sound('good'); api.info.textContent = `Bien vu : ${E.formes[0]}. Allume maintenant les deux galeries.`; api.plus(700, galeries); return; }
            if (++essais === 1) { api.essai(E.aide); api.plus(2600, () => { api.info.textContent = `${E.aide} La mine s’ouvre : ${E.formes[0]}.`; galeries(); }); }
          })); };
          poser(E.formes);
        }

        function galeries() {
          zone.innerHTML = '';
          const cases = E.F.map((f, i) => { const c = h('button', { class: 'fw-galerie', type: 'button', 'aria-label': `Galerie ${f} = 0` }); c.addEventListener('click', () => { if (!fait) { choisie = i; dessiner(); } }); return c; });
          const dessiner = () => cases.forEach((c, i) => {
            c.innerHTML = ''; c.classList.toggle('fw-choisie', i === choisie && !fait); c.classList.toggle('fw-allumee', mis[i] != null);
            c.append(h('span', { class: 'fw-poutre' }, `${E.F[i]} = 0`), h('span', { class: 'fw-creux' }, mis[i] == null ? '?' : `x = ${nb(mis[i])}`));
          });
          const poser = (i, v) => { if (fait) return; mis[i] = v; sound('pop'); cases.forEach(c => c.classList.remove('fw-ok', 'fw-ko')); const vide = mis.indexOf(null); if (vide >= 0) choisie = vide; dessiner(); };
          const [p, q] = E.s, valeurs = [...new Set([p, q])], leurres = [...new Set([-p, -q, 2 * q, p + 1, q - 1, p + q, 1])].filter(v => v !== p && v !== q && !Object.is(v, -0));
          const banque = h('div', { class: 'fw-banque' }, shuffle([...valeurs, ...leurres.slice(0, 5 - valeurs.length)]).map(v => {
            const el = h('span', { class: 'fw-lanterne', tabindex: 0, role: 'button', 'aria-label': `Lanterne ${nb(v)}` }, h('img', { src: art.img.lanterne, alt: '', draggable: 'false' }), h('b', {}, nb(v)));
            glisser(el, { cibles: () => cases, poser: c => poser(cases.indexOf(c), v), toucher: () => poser(choisie, v) }); return el;
          }));
          const valider = h('button', { class: 'btn', type: 'button' }, '⛏️ Explorer les galeries');
          valider.addEventListener('click', () => {
            if (fait || api.fini()) return;
            if (mis.some(v => v == null)) { api.info.textContent = 'Accroche une lanterne dans chaque galerie.'; return; }
            const ok = mis.map((v, i) => v === E.s[i]);
            cases.forEach((c, i) => c.classList.add(ok[i] ? 'fw-ok' : 'fw-ko'));
            if (ok.every(Boolean)) { fait = true; fin(); api.bon(bilan); api.continuer(); return; }
            const i = ok.indexOf(false);
            if (++essais < 2) { api.essai(`Remplace x par ${nb(mis[i])} dans ${E.F[i]} : tu ne trouves pas 0.`); return; }
            fait = true; mis[0] = E.s[0]; mis[1] = E.s[1]; dessiner();
            cases.forEach(c => { c.classList.remove('fw-ko'); c.classList.add('fw-ok'); });   // la correction s'affiche en vert
            fin(); api.faux(bilan); api.continuer();
          });
          const fin = () => { banque.classList.add('off'); valider.remove(); };
          zone.append(h('div', { class: 'fw-galeries' }, cases[0], h('span', { class: 'fw-ou' }, 'ou'), cases[1]), banque, h('div', { class: 'fw-boutons' }, valider));
          dessiner();
        }
        if (E.formes) factoriser(); else galeries();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['fw-mine'] = mount;
})(window.MJ);
