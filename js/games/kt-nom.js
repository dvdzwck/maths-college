/* Mini-jeu « Le baptême des cerfs-volants » (6e · quadrilatères, partie I).
   Un cerf-volant et un nom : cite-t-on bien les sommets en tournant ? Un segment : côté ou diagonale ? Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand } = MJ.U;
  const W = 560, H = 330;
  const COULEURS = [['#e8475b', '#ffc53d', '#12a5a0', '#7a4fd0'], ['#12a5a0', '#fff', '#12a5a0', '#fff'], ['#ffc53d', '#ff8a3c', '#ffc53d', '#ff8a3c'], ['#b9a2f0', '#fff', '#ff9aa8', '#fff']];
  let dernier = '';

  function tirer() {
    const Z = MJ.Quad, L = MJ.Ciel.lettres(4).join(''), type = pick(['quelconque', 'quelconque2', 'losange', 'rectangle', 'cerfvolant', 'trapeze']);
    const [a, b] = type === 'losange' ? [128, 92] : type === 'cerfvolant' ? [112, 78] : [118, 84];
    const P = Z.forme(type, a, b, type === 'cerfvolant' ? pick([-90, 0]) : rand(-14, 14), [W / 2, H / 2]);
    const E = { L, P, c: pick(COULEURS) };
    if (Math.random() < .65) {
      E.ok = Math.random() < .5; E.sorte = 'nom'; E.nom = E.ok ? pick(Z.noms(L).filter(n => n !== L)) : Z.nomFaux(L);
      E.q = `Peut-on l’appeler $${E.nom}$ ?`; E.rep = ['✔ Oui', '✘ Non'];
      E.why = E.ok ? `$${E.nom}$ : on tourne bien autour du cerf-volant.` : `$${E.nom}$ : de $${E.nom.split('').find((x, i) => Z.enFace(L, x) === E.nom[i + 1]) || E.nom[1]}$, on saute au sommet opposé. Il faut tourner autour.`;
    } else {
      E.ok = Math.random() < .5; E.sorte = 'seg'; E.nom = pick(E.ok ? Z.cotes(L) : Z.diags(L)); if (Math.random() < .5) E.nom = E.nom[1] + E.nom[0];
      E.q = `$[${E.nom}]$ : côté ou diagonale ?`; E.rep = ['Côté', 'Diagonale'];
      E.why = E.ok ? `$${E.nom[0]}$ et $${E.nom[1]}$ se suivent : $[${E.nom}]$ est un côté.` : `$${E.nom[0]}$ et $${E.nom[1]}$ sont opposés : $[${E.nom}]$ est une diagonale.`;
    }
    return E;
  }

  function dessin(art, E, fini) {
    const pt = n => E.P[E.L.indexOf(n)], C = [W / 2, H / 2];
    const noms = [...E.L].map(n => { const p = pt(n), u = MJ.Ciel.vers(C, p), q = MJ.Ciel.sur(p, u, 27); return `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="7" fill="#fff" stroke="#17355c" stroke-width="4"/><text x="${q[0].toFixed(1)}" y="${(q[1] + 11).toFixed(1)}" text-anchor="middle" font-size="34" fill="#17355c" stroke="#fff" stroke-width="7" class="ob-nom">${n}</text>`; }).join('');
    const d = [...E.nom].map(n => pt(n).map(x => x.toFixed(1)).join(' ')).join(' L') + (E.sorte === 'nom' ? ' Z' : ''), col = E.sorte === 'seg' ? '#17355c' : E.ok ? '#2b8a3e' : '#c92a2a';
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Un cerf-volant de sommets ${[...E.L].join(', ')}"><rect width="${W}" height="${H}" fill="#cfeaff"/><g opacity="${fini ? .55 : 1}">${art.toile(E.P, { c: E.c, w: 5, baguettes: false })}</g>${fini ? `<path d="M${d}" pathLength="100" class="kt-trace" fill="none" stroke="#fff" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><path d="M${d}" pathLength="100" class="kt-trace" fill="none" stroke="${col}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>` : ''}${noms}</svg>`;
  }

  function mount(root, { art, scoreId, backHref }) {
    const { T } = MJ.Ciel;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'kt-stage', titre: 'Le baptême des cerfs-volants', bouton: '🪁 Baptiser les cerfs-volants', titreTemps: 'Fin des baptêmes !', unite: ['réponse juste', 'réponses justes'], seuils: [9, 16],
      consigne: 'Réponds vite : le vent se lève !',
      regles: ['Pour nommer un quadrilatère, on cite ses sommets <strong>dans l’ordre</strong>, en tournant autour. On part du sommet qu’on veut, dans un sens ou dans l’autre.', 'Un <strong>côté</strong> relie deux sommets qui se suivent, une <strong>diagonale</strong> relie deux sommets opposés.'],
      tour(api) {
        let E; do E = tirer(); while (E.sorte + E.ok === dernier && Math.random() < .6); dernier = E.sorte + E.ok;
        const zone = h('div', { class: 'kt-zone kt-moyen', html: dessin(art, E) });
        const bts = E.rep.map((t, i) => h('button', { class: 'fo-rep', type: 'button', onclick: () => repondre(i === 0) }, t));
        function repondre(k) {
          if (api.fini() || bts[0].disabled) return;
          const ok = k === E.ok, why = T(E.why);
          bts.forEach((b, i) => { b.disabled = true; const v = i === 0; if (v === E.ok) b.classList.add('fo-bon'); else if (v === k) b.classList.add('fo-mauvais'); });
          zone.innerHTML = dessin(art, E, true);
          ok ? api.bon(why) : api.faux(why);
          api.suivant(ok ? 1300 : 3000);
        }
        api.stage.replaceChildren(h('div', { class: 'kt-question', html: T(E.q) }), zone, h('div', { class: 'fo-choix kt-duo' }, bts));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['kt-nom'] = mount;
  Object.assign(MJ.GAMES['kt-nom'], { tirer, dessin });   // pour les vérifications
})(window.MJ);
