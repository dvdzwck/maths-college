/* Mini-jeu « Qui va sur qui ? » (4e · Triangles égaux, partie I : éléments homologues).
   Un côté, un angle ou un sommet brille dans le premier verre : on touche son homologue dans le second, grâce aux codages ou aux noms.
   À la fin de chaque question, le premier triangle vient se poser sur le second. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, rand } = MJ.U;
  const SORTES = ['c-code', 'a-code', 's-code', 'c-nom', 'a-nom', 'c-nom', 'a-code', 's-code'];

  function tirer(sorte) {
    const X = MJ.Verre, [ty, comment] = sorte.split('-'), t = X.tirer(), [N, M] = X.deuxNoms(), i = rand(0, 2), E = { sorte, ty, code: comment === 'code', t, N, M, i };
    const nom = L => (ty === 'c' ? `$[${X.cote(L, i)}]$` : ty === 'a' ? X.ang(X.angle(L, i)) : `$${L[i]}$`), quoi = { c: 'le côté', a: 'l’angle', s: 'le sommet' }[ty], [p, q] = X.autres(i);
    E.q = E.code ? `Verres égaux. Touche ${quoi} homologue de celui qui brille en rouge.` : `Verres égaux : ${[0, 1, 2].map(k => `$${N[k]}$ ↔ $${M[k]}$`).join(', ')}. Touche ${quoi} homologue de ${nom(N)}.`;
    E.indice = E.code ? { c: 'Compte les petits traits sur les côtés.', a: 'Regarde les codages des deux côtés de l’angle.', s: 'Regarde les codages des deux côtés qui partent du sommet.' }[ty] : ty === 'c' ? `$${N[p]}$ va sur $${M[p]}$ et $${N[q]}$ va sur $${M[q]}$.` : `Le sommet $${N[i]}$ va sur $${M[i]}$.`;
    E.why = `${nom(N)} et ${nom(M)} sont homologues : ils se superposent.`;
    return E;
  }

  function mount(root, { scoreId, backHref }) {
    const { T, ecoute } = MJ.Ciel, X = MJ.Verre;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'vx-stage', titre: 'Qui va sur qui ?', bouton: '✨ Allumer les verres', titreFin: 'Tout se superpose !', unite: ['homologue trouvé', 'homologues trouvés'],
      regles: ['Ces deux verres sont <strong>égaux</strong> : si on les superpose, chaque sommet, chaque côté et chaque angle a son <strong>homologue</strong>.', 'Touche l’élément demandé dans le verre bleu. Aide-toi des codages ou des lettres, puis regarde les verres se superposer !'],
      tour(api) {
        if (!sac.length) sac = shuffle(SORTES);
        const E = tirer(sac.pop()), petit = innerWidth < 620, zone = h('div', { class: 'vx-zone' }), D = X.duo(E.t, petit ? { w: 400, h: 540, m: 48, debout: true } : { w: 700, h: 330, m: 48 });
        const ticks = E.code ? { 0: 1, 1: 2, 2: 3 } : {}, cle = { c: 'cc', a: 'ca', s: 'cs' }[E.ty];
        const dessin = (coul, ids) => X.figDuo(D, { N: E.N, ticks, [cle]: { [E.i]: X.ROUGE } }, { N: E.M, ticks, ids, [cle]: coul }, { fs: petit ? 25 : 23, clic: true, aria: 'Deux triangles égaux' });
        let rates = 0, fait = false, faux = {};
        ecoute(zone, p => {
          if (fait || api.fini()) return;
          const k = +p.slice(-1), ok = k === E.i;
          if (faux[k]) return;
          if (!ok && !rates++) { faux[k] = '#868e96'; zone.innerHTML = dessin(faux, E.ty); return api.essai(T(E.indice)); }
          fait = true;
          zone.innerHTML = dessin({ [E.i]: X.VERT });
          X.superposer(zone.querySelector('svg'), D.P1, D.P2);
          ok ? api.bon(T(E.why)) : api.faux(T(E.why));
          api.continuer();
        });
        api.info.innerHTML = 'Touche le verre bleu.';
        zone.innerHTML = dessin({}, E.ty);
        api.stage.replaceChildren(h('div', { class: 'vx-question', html: T(E.q) }), zone);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vx-homologue'] = mount;
  Object.assign(MJ.GAMES['vx-homologue'], { tirer, SORTES });   // pour les vérifications
})(window.MJ);
