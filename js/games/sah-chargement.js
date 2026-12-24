/* Mini-jeu « Le chameau bien chargé » (4e · équations, partie II : conserver l'équilibre).
   C'est la balance mystérieuse de la leçon : deux paniers en équilibre sur le dos de Babouche, avec des jarres de x kg et un sac de sable.
   L'élève touche ce qu'il enlève : la même chose part des DEUX côtés. Quand il ne reste que des jarres face à un sac, il partage.
   Jeu de réflexion : 6 chargements, deux essais. */
(function (MJ) {
  const { h, rand, sound } = MJ.U;

  function partie(n) {
    const s = rand(2, 8);
    if (n < 2) { const a = rand(2, 4), b = rand(1, 9); return { a, b, c: 0, d: a * s + b, s }; }
    const c = rand(1, 2), a = c + rand(2, n < 4 ? 3 : 4), b = rand(1, 9), E = { a, b, c, d: (a - c) * s + b, s };
    return n % 2 ? { a: E.c, b: E.d, c: E.a, d: E.b, s } : E;              // une fois sur deux, les jarres restent à droite
  }
  const seul = E => (E.a === 0 && E.d === 0 && E.c > 0) || (E.c === 0 && E.b === 0 && E.a > 0);
  /* Prochaine bonne action, pour la correction */
  function aider(E) {
    const j = Math.min(E.a, E.c), k = Math.min(E.b, E.d);
    if (j) return [{ ...E, a: E.a - j, c: E.c - j }, `On enlève ${j} jarre${j > 1 ? 's' : ''} de chaque côté`];
    if (k) return [{ ...E, b: E.b - k, d: E.d - k }, `On enlève ${k} kg de chaque côté`];
    const n = Math.max(E.a, E.c); return [{ ...E, a: E.a / n, b: E.b / n, c: E.c / n, d: E.d / n }, `On partage en ${n}`];
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'sah-stage', titre: 'Le chameau bien chargé', bouton: '⚖️ Charger Babouche', unite: ['chargement réussi', 'chargements réussis'], titreFin: 'La caravane peut partir !',
      consigne: 'Touche ce que tu veux enlever des deux côtés.',
      regles: ['Les deux paniers sont en <strong>équilibre</strong>. Chaque jarre pèse x kg. Combien pèse une jarre ?', 'Touche une jarre ou un sac : la <strong>même chose</strong> est enlevée des deux côtés. Quand il ne reste que des jarres d’un côté et un sac de l’autre, <strong>partage</strong>.'],
      tour(api) {
        let E = partie(n++ % 6), rates = 0, fini = false;
        const lignes = h('ol', { class: 'sah-cahier', 'aria-live': 'polite' }), paniers = h('div', { class: 'sah-paniers' }), actions = h('div', { class: 'sah-actions' });
        const vue = h('div', { class: 'sah-bat' }, h('img', { src: art.img.chameau, alt: 'Babouche le chameau porte deux paniers en équilibre' }), h('div', { class: 'sah-joug' }), paniers);
        const noter = t => lignes.append(h('li', {}, h('strong', {}, MJ.Cara.texte(E)), t ? h('small', {}, t) : null));
        const erreur = (msg, cote) => {
          vue.classList.remove('sah-penche-g', 'sah-penche-d'); void vue.offsetWidth; vue.classList.add(cote ? 'sah-penche-d' : 'sah-penche-g');
          if (!rates++) return api.essai(msg);
          fini = true;
          while (E.a + E.c > 1 || !seul(E)) { let t; [E, t] = aider(E); noter(t); }
          dessiner(); api.faux(`${msg} Lis la suite des étapes : une jarre pèse ${E.s} kg.`); api.continuer();
        };
        const oter = (quoi, k, cote) => {
          if (fini || api.fini()) return;
          const [m, p] = quoi === 'x' ? ['a', 'c'] : ['b', 'd'], autre = cote ? E[m] : E[p];
          if (autre < k) return erreur(quoi === 'x' ? 'Il n’y a pas de jarre à enlever de l’autre côté : le chargement penche !' : autre ? `De l’autre côté, il n’y a que ${autre} kg : on ne peut pas en enlever ${k}. Touche plutôt l’autre sac.` : 'Il n’y a pas de sac de l’autre côté : le chargement penche !', cote);
          E = { ...E, [m]: E[m] - k, [p]: E[p] - k }; sound('pop');
          noter(quoi === 'x' ? 'On enlève 1 jarre de chaque côté' : `On enlève ${k} kg de chaque côté`);
          api.info.textContent = seul(E) ? 'Il ne reste que des jarres face à un sac : en combien de parts égales partages-tu ?' : 'L’équilibre est gardé. Et maintenant ?';
          dessiner();
        };
        const partager = k => {
          if (fini || api.fini()) return;
          const nj = Math.max(E.a, E.c), kg = Math.max(E.b, E.d);
          if (k !== nj) return erreur(`Il y a ${nj} jarres : pour en garder une seule, on divise par ${nj}.`, 0);
          fini = true; E = { ...E, a: E.a / nj, b: E.b / nj, c: E.c / nj, d: E.d / nj };
          noter(`On partage en ${nj}`); dessiner(); api.bon(`${nj}x = ${kg}, donc x = ${kg} ÷ ${nj} = ${E.s}. Une jarre pèse ${E.s} kg.`); api.continuer();
        };
        const panier = (cote, x, kg) => h('div', { class: 'sah-panier', role: 'group', 'aria-label': cote ? 'Panier de droite' : 'Panier de gauche' },
          ...Array.from({ length: x }, () => h('button', { type: 'button', class: 'sah-jarre', disabled: fini, 'aria-label': 'Enlever une jarre de x kg des deux côtés', onclick: () => oter('x', 1, cote) }, h('img', { src: art.img.cruche, alt: '' }), h('span', {}, 'x'))),
          kg ? h('button', { type: 'button', class: 'sah-sac', disabled: fini, 'aria-label': `Enlever ${kg} kg des deux côtés`, onclick: () => oter('kg', kg, cote) }, h('img', { src: art.img.sac, alt: '' }), h('span', {}, `${kg} kg`)) : null);
        function dessiner() {
          paniers.innerHTML = ''; paniers.append(panier(0, E.a, E.b), panier(1, E.c, E.d));
          actions.innerHTML = '';
          if (!fini && seul(E)) actions.append(h('span', {}, 'Diviser les deux côtés par'), ...[2, 3, 4, 5].map(k => h('button', { type: 'button', class: 'fo-rep', onclick: () => partager(k) }, `${k}`)));
        }
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'sah-duo' }, h('div', { class: 'sah-cote' }, vue, actions), lignes), MJ.Cara.echo(api));
        noter(); dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sah-chargement'] = mount;
  Object.assign(mount, { partie, seul, aider });
})(window.MJ);
