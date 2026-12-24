/* Mini-jeu « Le journal de bord » (4e · relatifs, partie IV).
   D'après « Cherche l'erreur » de la leçon (la copie de Tom) : le capitaine a noté un calcul ligne par ligne.
   L'élève touche la première ligne fausse, ou « Aucune erreur ». Les erreurs sont celles de la classe : priorité oubliée,
   signe d'un produit, soustraction d'un négatif, −4² confondu avec (−4)². Jeu de réflexion : 8 pages, deux essais. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound } = MJ.U;

  const f = x => (x < 0 ? `(−${-x})` : `${x}`), e = x => (x < 0 ? `−${-x}` : `${x}`);     // entiers ordinaires
  const joint = (a, b) => `${e(a)} ${b < 0 ? '−' : '+'} ${Math.abs(b)}`;                  // « 8 − 6 »
  /* Chaque modèle renvoie { L: lignes, faute: numéro de la ligne fausse ou −1, juste: ligne corrigée, pourquoi }.
     v : 0 = sans erreur, 1, 2… = l'erreur choisie. Après l'erreur, la suite est cohérente avec elle. */
  const MODELES = [
    { nb: 3, f(v) { // a − b × (−c)
      const b = rand(2, 5), c = rand(2, 5), a = b + rand(1, 5), P = b * c, d = `${a} − ${b} × (−${c})`;
      if (v === 1) return { L: [d, `${a - b} × (−${c})`, e(-(a - b) * c)], faute: 1, juste: `${a} − (−${P})`, pourquoi: 'La multiplication passe avant la soustraction.' };
      if (v === 2) return { L: [d, `${a} − (−${P})`, `${a} − ${P}`, e(a - P)], faute: 2, juste: `${a} + ${P}`, pourquoi: `Soustraire −${P}, c’est ajouter ${P}.` };
      if (v === 3) return { L: [d, `${a} − ${P}`, e(a - P)], faute: 1, juste: `${a} − (−${P})`, pourquoi: `${b} × (−${c}) = −${P} : signes contraires, négatif.` };
      return { L: [d, `${a} − (−${P})`, `${a} + ${P}`, e(a + P)], faute: -1, pourquoi: '' };
    } },
    { nb: 1, f(v) { // −a² + b
      const a = rand(2, 9), b = rand(1, 9), c = a * a, d = `−${a}² + ${b}`;
      return v ? { L: [d, `${c} + ${b}`, e(c + b)], faute: 1, juste: `−${c} + ${b}`, pourquoi: `Dans −${a}², seul ${a} est au carré : −(${a} × ${a}) = −${c}.` } : { L: [d, `−${c} + ${b}`, e(b - c)], faute: -1, pourquoi: '' };
    } },
    { nb: 1, f(v) { // (−a)² − b
      const a = rand(2, 9), b = rand(1, 9), c = a * a, d = `(−${a})² − ${b}`;
      return v ? { L: [d, `−${c} − ${b}`, e(-c - b)], faute: 1, juste: `${c} − ${b}`, pourquoi: `(−${a})² = (−${a}) × (−${a}) = ${c}.` } : { L: [d, `${c} − ${b}`, e(c - b)], faute: -1, pourquoi: '' };
    } },
    { nb: 2, f(v) { // (−a) × b × (−c)
      const a = rand(2, 5), b = rand(2, 4), c = rand(2, 5), P = a * b, d = `(−${a}) × ${b} × (−${c})`;
      if (v === 1) return { L: [d, `(−${P}) × (−${c})`, `−${P * c}`], faute: 2, juste: `${P * c}`, pourquoi: 'Deux nombres négatifs : même signe, le produit est positif.' };
      if (v === 2) return { L: [d, `${P} × (−${c})`, `−${P * c}`], faute: 1, juste: `(−${P}) × (−${c})`, pourquoi: `(−${a}) × ${b} = −${P} : signes contraires, négatif.` };
      return { L: [d, `(−${P}) × (−${c})`, `${P * c}`], faute: -1, pourquoi: '' };
    } },
    { nb: 2, f(v) { // (−a) ÷ b + c × (−d)
      const b = rand(2, 5), q = rand(2, 6), c = rand(2, 4), g = rand(2, 5), P = c * g, d = `(−${q * b}) ÷ ${b} + ${c} × (−${g})`;
      if (v === 1) return { L: [d, `${q} + (−${P})`, e(q - P)], faute: 1, juste: `−${q} + (−${P})`, pourquoi: `(−${q * b}) ÷ ${b} = −${q} : signes contraires, négatif.` };
      if (v === 2) return { L: [d, `−${q} + (−${P})`, e(q + P)], faute: 2, juste: e(-q - P), pourquoi: 'Pour une somme de deux négatifs, on garde le signe −. « Moins et moins donne plus », c’est pour les produits !' };
      return { L: [d, `−${q} + (−${P})`, e(-q - P)], faute: -1, pourquoi: '' };
    } },
    { nb: 2, f(v) { // (a − b) × (−c)
      const a = rand(1, 5), k = rand(2, 5), b = a + k, c = rand(2, 5), d = `(${a} − ${b}) × (−${c})`;
      if (v === 1) return { L: [d, `(−${k}) × (−${c})`, `−${k * c}`], faute: 2, juste: `${k * c}`, pourquoi: 'Même signe : le produit est positif.' };
      if (v === 2) return { L: [d, `${k} × (−${c})`, `−${k * c}`], faute: 1, juste: `(−${k}) × (−${c})`, pourquoi: `${a} − ${b} = −${k}, car ${b} est plus grand que ${a}.` };
      return { L: [d, `(−${k}) × (−${c})`, `${k * c}`], faute: -1, pourquoi: '' };
    } },
    { nb: 1, f(v) { // −a + b × c
      const a = rand(2, 9); let b; do { b = rand(2, 6); } while (b === a); const c = rand(2, 5), P = b * c, d = `−${a} + ${b} × ${c}`;
      return v ? { L: [d, `${f(b - a)} × ${c}`, e((b - a) * c)], faute: 1, juste: `−${a} + ${P}`, pourquoi: 'La multiplication passe avant l’addition.' } : { L: [d, `−${a} + ${P}`, e(P - a)], faute: -1, pourquoi: '' };
    } }
  ];
  let sac = [];
  function partie(n) {
    if (n === 1 || !sac.length) sac = [...shuffle(MODELES), pick(MODELES)];
    const m = sac.shift(); return m.f(n === 3 || n === 7 ? 0 : rand(1, m.nb));
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'aby-stage', titre: 'Le journal de bord', bouton: '📖 Ouvrir le journal', unite: ['page vérifiée', 'pages vérifiées'], titreFin: 'Journal corrigé !',
      consigne: 'Touche la première ligne fausse, ou « Aucune erreur ».',
      regles: ['Le capitaine Poulpe a noté ses calculs ligne par ligne, mais il est parfois distrait.', 'Touche la <strong>première ligne fausse</strong>. S’il n’y en a pas, touche « Aucune erreur ». Tu as deux essais.'],
      tour(api) {
        n = n % 8 + 1;
        const M = partie(n);
        let essais = 0, fini = false;
        const lignes = M.L.map((t, i) => (i ? h('button', { class: 'aby-ligne', type: 'button', onclick: () => choisir(i) }, `A = ${t}`) : h('div', { class: 'aby-ligne' }, `A = ${t}`)));
        const aucune = h('button', { class: 'btn', type: 'button', onclick: () => choisir(-1) }, '✅ Aucune erreur');
        const zone = h('div', { style: 'display:contents' });
        function choisir(i) {
          if (fini || api.fini()) return;
          const ok = i === M.faute;
          if (!ok && !essais++) {
            if (i > 0) { lignes[i].disabled = true; lignes[i].classList.add('aby-non'); } else aucune.disabled = true;
            return api.essai(i < 0 ? 'Il y a bien une erreur : vérifie le signe et les priorités de chaque ligne.' : M.faute < 0 || i < M.faute ? 'Cette ligne est juste.' : 'L’erreur est arrivée plus tôt.');
          }
          fini = true; lignes.slice(1).forEach(b => { b.disabled = true; }); aucune.remove();
          if (M.faute > 0) { lignes[M.faute].classList.remove('aby-non'); lignes[M.faute].classList.add('aby-erreur'); zone.append(h('p', { class: 'aby-correct' }, `Ligne corrigée : A = ${M.juste}`)); }
          const msg = M.faute < 0 ? 'Toutes les lignes sont justes.' : M.pourquoi;
          if (ok) api.bon(msg); else api.faux(msg);
          api.continuer();
        }
        api.stage.innerHTML = '';
        api.stage.append(h('img', { class: 'aby-ruine', src: art.img.poulpe, alt: '' }), h('div', { class: 'aby-page' }, lignes), zone, aucune);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['aby-journal'] = mount;
  Object.assign(mount, { partie, MODELES });
})(window.MJ);
