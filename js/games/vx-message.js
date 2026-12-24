/* Mini-jeu « Le message de Sam » (4e · Triangles égaux, partie II, d'après l'activité du cours).
   Sam dicte sa pièce par téléphone à Zoé : on choisit trois mesures sur la figure pour qu'elle soit sûre de tailler un verre égal.
   Un cas d'égalité est parfois imposé, ou des mesures déjà dictées. Zoé taille vraiment ce qu'on lui dicte : trois angles donnent
   une pièce de la mauvaise taille. Série de 8 messages sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, rand } = MJ.U;
  /* [cas imposé ou null, nombre de mesures déjà dictées] */
  const PLAN = [['CCC', 0], ['CAC', 0], ['ACA', 0], ['CAC', 1], ['ACA', 1], [null, 1], [null, 2], [null, 2]];

  /* cas obtenu avec trois mesures ('c0', 'a2'…) : CCC, CAC, ACA, ou AAA, CCA (angle pas compris), CAA (côté pas compris) */
  function juger(L) {
    const c = L.filter(x => x[0] === 'c').map(x => +x[1]), a = L.filter(x => x[0] === 'a').map(x => +x[1]);
    if (c.length === 3) return 'CCC';
    if (a.length === 3) return 'AAA';
    if (c.length === 2) return c.includes(a[0]) ? 'CCA' : 'CAC';     // le côté i est en face du sommet i
    return a.includes(c[0]) ? 'CAA' : 'ACA';
  }
  function solutions(cas, dit) {
    const T = ['c0', 'c1', 'c2', 'a0', 'a1', 'a2'], S = [];
    for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) for (let k = j + 1; k < 6; k++) { const L = [T[i], T[j], T[k]], r = juger(L); if (dit.every(x => L.includes(x)) && (cas ? r === cas : MJ.Verre.CAS[r])) S.push(L); }
    return S;
  }
  function tirer([cas, n]) {
    const X = MJ.Verre, t = X.tirer(), i = rand(0, 2), [j, k] = shuffle(X.autres(i));
    const dit = n === 0 ? [] : n === 2 ? pick([[`c${j}`, `a${i}`], [`c${i}`, `c${j}`], [`a${i}`, `a${j}`]]) : [cas === 'CAC' ? pick([`a${i}`, `c${i}`]) : cas === 'ACA' ? pick([`c${i}`, `a${i}`]) : pick([`c${i}`, `a${i}`])];
    return { cas, t, dit, sol: solutions(cas, dit) };
  }

  function mount(root, { scoreId, backHref }) {
    const X = MJ.Verre, { ecoute } = MJ.Ciel;
    let sac = [];
    const POURQUOI = { AAA: 'Avec trois angles, Zoé a la bonne forme, mais pas la bonne <strong>taille</strong>.', CCA: 'L’angle n’est pas <strong>entre</strong> les deux côtés : Zoé peut tailler deux verres différents.', CAA: 'Le côté n’est pas <strong>entre</strong> les deux angles : ce n’est pas directement un cas d’égalité.' };
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'vx-stage', titre: 'Le message de Sam', bouton: '📞 Appeler Zoé', titreFin: 'Toutes les pièces sont taillées !', unite: ['message parfait', 'messages parfaits'],
      regles: ['Sam a besoin d’un verre <strong>égal</strong> au sien. Au téléphone, il ne peut dicter que <strong>trois mesures</strong> à Zoé.', 'Touche les côtés et les angles à dicter, pour que Zoé soit <strong>sûre</strong> d’obtenir le même triangle.'],
      tour(api) {
        if (!sac.length) sac = shuffle(PLAN);
        const E = tirer(sac.pop()), petit = innerWidth < 620, zone = h('div', { class: 'vx-zone' }), D = X.duo(E.t, petit ? { w: 400, h: 560, m: 50, debout: true, rot1: 0 } : { w: 720, h: 330, m: 52, rot1: 0 });
        let L = E.dit.slice(), rates = 0, fait = false;
        const texte = x => (x[0] === 'c' ? `${E.t.c[+x[1]]} cm` : `${E.t.a[+x[1]]}°`);
        const bulle = h('div', { class: 'vx-dit', 'aria-live': 'polite' });
        /* recu : ce que Zoé a taillé (null, 'bon', 'petit') */
        const dessin = recu => {
          const cc = {}, ca = {};
          L.forEach(x => { (x[0] === 'c' ? cc : ca)[+x[1]] = E.dit.includes(x) ? '#7048e8' : X.ROUGE; });
          const g = P => [0, 1].map(j => (P[0][j] + P[1][j] + P[2][j]) / 3), c = g(D.P2), z2 = petit ? [200, 420] : [540, 165];
          const P = recu === 'petit' ? D.P2.map(p => [c[0] + (p[0] - c[0]) * .6, c[1] + (p[1] - c[1]) * .6]) : D.P2;
          const o = [X.piece({ P: D.P1, cle: 'u', ids: fait ? '' : 'ca', cc, ca, mc: Object.fromEntries([0, 1, 2].map(i => [i, `${E.t.c[i]} cm`])), ma: Object.fromEntries([0, 1, 2].map(i => [i, `${E.t.a[i]}°`])) })];
          if (recu) o.push(X.piece({ P, cle: 'v', c: recu === 'bon' ? '#8ce99a' : '#ffa8a8' }));
          const cadre = petit ? `<rect x="6" y="284" width="388" height="270" rx="14" fill="#e7f5ff" stroke="#1c7ed6" stroke-width="3" stroke-dasharray="9 7"/><text x="20" y="312" font-size="22" fill="#1864ab" class="ob-mes">Chez Zoé</text>` : '<rect x="368" y="8" width="344" height="314" rx="14" fill="#e7f5ff" stroke="#1c7ed6" stroke-width="3" stroke-dasharray="9 7"/><text x="384" y="36" font-size="20" fill="#1864ab" class="ob-mes">Chez Zoé</text>';
          zone.innerHTML = X.fig(Object.assign(X.unir(o), { w: D.W, h: D.H, fs: petit ? 22 : 20, noms: false, clic: true, sous: cadre, plus: recu ? '' : `<text x="${z2[0]}" y="${z2[1] + 22}" text-anchor="middle" font-size="70" fill="#74c0fc" class="ob-mes">?</text>`, aria: 'Le verre de Sam, avec ses six mesures' }));
          bulle.innerHTML = `📞 ${[0, 1, 2].map(i => `<span class="vx-mot${L[i] ? (E.dit.includes(L[i]) ? ' vx-fixe' : ' vx-plein') : ''}">${L[i] ? texte(L[i]) : '…'}</span>`).join('')}`;
          envoyer.disabled = L.length < 3;
        };
        const envoyer = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fait || api.fini() || L.length < 3) return;
          const r = juger(L), ok = X.CAS[r] && (!E.cas || r === E.cas);
          if (ok) { fait = true; dessin('bon'); X.superposer(zone.querySelector('svg'), D.P1, D.P2); envoyer.remove(); api.bon(`C’est le cas « ${X.CAS[r]} » : le verre de Zoé est égal à celui de Sam.`); return api.continuer(); }
          const why = X.CAS[r] ? `Ce message marche, mais c’est le cas « ${X.CAS[r]} ».` : POURQUOI[r];
          if (!rates++) { dessin(X.CAS[r] ? 'bon' : 'petit'); L = E.dit.slice(); api.essai(why); setTimeout(() => { if (!fait && !api.fini() && zone.isConnected && L.length === E.dit.length) dessin(); }, 2600); return; }
          fait = true; L = E.sol[0].slice().sort((p, q) => E.dit.includes(q) - E.dit.includes(p)); dessin('bon'); envoyer.remove();
          api.faux(`${why} Un message qui marche : ${L.map(texte).join(', ')} (${X.CAS[juger(L)]}).`); api.continuer();
        } }, '📞 Envoyer le message');
        ecoute(zone, p => {
          if (fait || api.fini()) return;
          const x = p.slice(-2);
          if (E.dit.includes(x)) { api.info.innerHTML = 'Cette mesure est déjà dictée : garde-la.'; return; }
          if (L.includes(x)) L = L.filter(y => y !== x); else if (L.length < 3) L.push(x); else { api.info.innerHTML = 'Trois mesures, pas plus : touche une mesure choisie pour l’enlever.'; return; }
          MJ.U.sound('pop'); dessin();
        });
        const q = `${E.cas ? `Utilise le cas « <strong>${X.CAS[E.cas]}</strong> »` : 'Choisis un message sûr'}${E.dit.length ? ` et garde ${E.dit.length > 1 ? 'les mesures violettes, déjà dictées' : 'la mesure violette, déjà dictée'}` : ''}.`;
        api.info.innerHTML = 'Touche les côtés et les angles de la figure.';
        api.stage.replaceChildren(h('div', { class: 'vx-question', html: q }), zone, bulle, envoyer);
        dessin();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vx-message'] = mount;
  Object.assign(MJ.GAMES['vx-message'], { tirer, juger, solutions, PLAN });   // pour les vérifications
})(window.MJ);
