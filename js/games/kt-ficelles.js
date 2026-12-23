/* Mini-jeu « Les ficelles emmêlées » (6e · quadrilatères, partie I).
   On touche sur le cerf-volant le côté, le sommet ou la diagonale demandés (parfois deux). Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, rand } = MJ.U;
  const W = 600, H = 380;

  /* sorte → { q: consigne, bons: ['AB', …], indice, why } */
  function tirer(sorte) {
    const Z = MJ.Quad, L = MJ.Ciel.lettres(4).join(''), s = pick(Z.cotes(L)), p = pick([...L]), i = L.indexOf(p), suiv = L[(i + 1) % 4], prec = L[(i + 3) % 4], g = x => `$[${x}]$`;
    const E = {
      oppose: { q: `Touche le côté <strong>opposé</strong> à ${g(s)}.`, bons: [Z.oppose(L, s)], indice: `Le côté opposé n’a aucun sommet commun avec ${g(s)}.`, why: `${g(Z.oppose(L, s))} n’a ni $${s[0]}$ ni $${s[1]}$ : il est opposé à ${g(s)}.` },
      consecutifs: { q: `Touche les deux côtés <strong>consécutifs</strong> à ${g(s)}.`, bons: Z.consecutifs(L, s), indice: `Un côté consécutif à ${g(s)} part de $${s[0]}$ ou de $${s[1]}$.`, why: `${Z.consecutifs(L, s).map(g).join(' et ')} ont chacun un sommet commun avec ${g(s)}.` },
      sommet: { q: `Touche le sommet <strong>opposé</strong> à $${p}$.`, bons: [Z.enFace(L, p)], indice: `Cherche le sommet relié à $${p}$ par une diagonale.`, why: `${g(p + Z.enFace(L, p))} est une diagonale : $${Z.enFace(L, p)}$ est opposé à $${p}$.` },
      voisins: { q: `Touche les deux sommets <strong>consécutifs</strong> à $${p}$.`, bons: [prec, suiv], indice: `Suis les côtés qui partent de $${p}$.`, why: `${g(p + suiv)} et ${g(p + prec)} sont des côtés : $${suiv}$ et $${prec}$ suivent $${p}$.` },
      diagonales: { q: 'Touche les deux <strong>diagonales</strong>.', bons: Z.diags(L), indice: 'Une diagonale relie deux sommets opposés, en passant à l’intérieur.', why: `${Z.diags(L).map(g).join(' et ')} relient des sommets opposés.` },
      diagonale: { q: `Touche la <strong>diagonale</strong> qui part de $${p}$.`, bons: [Z.diags(L).find(d => d.includes(p))], indice: `Elle relie $${p}$ au sommet opposé.`, why: `${g(p + Z.enFace(L, p))} relie $${p}$ au sommet opposé $${Z.enFace(L, p)}$.` },
      partent: { q: `Touche les deux <strong>côtés</strong> qui ont pour sommet commun $${p}$.`, bons: [Z.cotes(L)[i], Z.cotes(L)[(i + 3) % 4]], indice: `Ces deux côtés se rejoignent en $${p}$. La diagonale n’est pas un côté.`, why: `${g(p + suiv)} et ${g(p + prec)} se rejoignent en $${p}$ : ils sont consécutifs.` }
    }[sorte];
    return Object.assign(E, { sorte, L, donne: /^(oppose|consecutifs)$/.test(sorte) ? s : /^(sommet|voisins|diagonale|partent)$/.test(sorte) ? p : null, P: Z.forme(pick(['quelconque', 'quelconque2', 'trapeze']), 190, 118, rand(-8, 8), [W / 2, H / 2]) });
  }

  function mount(root, { art, scoreId, backHref }) {
    const { T, ecoute, vers, sur } = MJ.Ciel;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'kt-stage', titre: 'Les ficelles emmêlées', bouton: '🧵 Démêler les ficelles', titreFin: 'Les ficelles sont démêlées !', unite: ['consigne réussie', 'consignes réussies'],
      regles: ['Lis la consigne, puis touche sur le cerf-volant le <strong>côté</strong>, le <strong>sommet</strong> ou la <strong>diagonale</strong> demandés.', 'Les diagonales sont les baguettes en pointillé. Attention : il faut parfois toucher <strong>deux</strong> éléments !'],
      tour(api) {
        if (!sac.length) sac = shuffle(['oppose', 'consecutifs', 'sommet', 'voisins', 'diagonales', 'diagonale', 'partent', 'oppose']);
        const E = tirer(sac.pop()), zone = h('div', { class: 'kt-zone' }), C = [W / 2, H / 2];
        const segs = [...MJ.Quad.diags(E.L), ...MJ.Quad.cotes(E.L)], pt = n => E.P[E.L.indexOf(n)];
        let trouves = [], rate = null, essais = 0, fait = false;
        api.info.innerHTML = T(E.q);
        function dessiner() {
          const etat = k => (fait && E.bons.includes(k) ? '#2b8a3e' : trouves.includes(k) ? '#2b8a3e' : rate === k ? '#e03131' : E.donne === k ? '#f08c00' : null);
          const L = segs.map((k, i) => { const [a, b] = [pt(k[0]), pt(k[1])], c = etat(k), pos = `x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"`; return `<g class="kt-fil${c ? ' kt-pris' : ''}" data-p="${k}" role="button" tabindex="0" aria-label="segment ${k[0]} ${k[1]}"><line ${pos} stroke="transparent" stroke-width="34"/><line ${pos} class="kt-brin" stroke="${c || (i < 2 ? '#6b7a90' : '#17355c')}" stroke-width="${c ? 11 : 6}" stroke-linecap="round"${i < 2 && !c ? ' stroke-dasharray="3 13"' : ''}/></g>`; });
          const S = [...E.L].map(n => { const p = pt(n), q = sur(p, vers(C, p), 35), c = etat(n); return `<g class="kt-som${c ? ' kt-pris' : ''}" data-p="${n}" role="button" tabindex="0" aria-label="sommet ${n}"><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="27" fill="transparent"/><circle class="kt-rond" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${c ? 15 : 11}" fill="${c || '#fff'}" stroke="#17355c" stroke-width="4"/><text x="${q[0].toFixed(1)}" y="${(q[1] + 12).toFixed(1)}" text-anchor="middle" font-size="36" fill="#17355c" stroke="#fff" stroke-width="7" class="ob-nom">${n}</text></g>`; });
          zone.classList.toggle('kt-fini', fait);
          zone.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Un cerf-volant de sommets ${[...E.L].join(', ')}"><rect width="${W}" height="${H}" fill="#cfeaff"/><g opacity=".32">${art.toile(E.P, { w: 1, baguettes: false })}</g>${L.join('')}${S.join('')}</svg>`;
        }
        ecoute(zone, k => {
          if (fait || api.fini() || trouves.includes(k)) return;
          rate = null;
          if (E.bons.includes(k)) {
            trouves.push(k);
            if (trouves.length === E.bons.length) { fait = true; api.bon(T(E.why)); dessiner(); return api.continuer(); }
            api.info.innerHTML = `<strong>Oui !</strong> Encore un. ${T(E.q)}`; MJ.U.sound('pop');
            return dessiner();
          }
          rate = k;
          if (!essais++) { api.essai(T(k === E.donne ? `C’est l’élément orange de la consigne. ${E.indice}` : E.indice)); return dessiner(); }
          fait = true; api.faux(T(E.why)); dessiner(); api.continuer();
        });
        api.stage.replaceChildren(h('div', { class: 'kt-question', html: T(E.q) }), zone);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['kt-ficelles'] = mount;
  MJ.GAMES['kt-ficelles'].tirer = tirer;   // pour les vérifications
})(window.MJ);
