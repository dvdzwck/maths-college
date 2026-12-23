/* Mini-jeu « Le bon cadrage » (5e · statistiques, partie I : effectif et fréquence).
   Les animaux défilent ; l'élève fait glisser le viseur de l'appareil photo pour que la photo contienne la fréquence demandée
   (« 60 % de zèbres »), puis il déclenche. Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, frac, reduce, sound } = MJ.U;
  const { fr, pc } = MJ.Stat, { pl, nbA, mini } = MJ.Safari;

  /* Une épreuve : grille de « lig » lignes et « col » colonnes ; le viseur couvre « larg » colonnes, soit n animaux.
     G[c][l] = animal ; k = effectif demandé de l'animal a */
  const FORMES = [{ lig: 1, col: 9, larg: 4 }, { lig: 1, col: 10, larg: 5 }, { lig: 2, col: 9, larg: 5 }];
  function epreuve(num = 0) {
    const F = num < 2 ? FORMES[1] : num < 4 ? pick(FORMES.slice(0, 2)) : pick(FORMES.slice(1)), n = F.larg * F.lig;
    for (;;) {
      const A = shuffle(['zebre', 'girafe', 'lion', 'autruche', 'phacochere']).slice(0, 3), a = A[0];
      const G = Array.from({ length: F.col }, () => Array.from({ length: F.lig }, () => pick([a, a, A[1], A[1], A[2]])));
      const eff = Array.from({ length: F.col - F.larg + 1 }, (_, p) => G.slice(p, p + F.larg).flat().filter(x => x === a).length);
      const ks = [...new Set(eff)].filter(k => k > 0 && k < n && eff.filter(e => e === k).length <= 2);
      if (!ks.length) continue;
      const k = pick(ks), departs = eff.map((e, p) => p).filter(p => eff[p] !== k);
      if (!departs.length) continue;
      const [x, y] = reduce(k, n), ecr = pick(num < 2 ? ['pct'] : ['pct', 'dec', 'frac']);
      return { ...F, n, G, a, k, eff, depart: pick(departs), cible: ecr === 'pct' ? pc(100 * k / n) : ecr === 'dec' ? fr(k / n) : frac(x, y) };
    }
  }

  function mount(root, { scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'sf-stage', titre: 'Le bon cadrage', bouton: '📷 Prendre l’appareil', unite: ['photo réussie', 'photos réussies'], titreFin: 'La pellicule est pleine !',
      consigne: 'Fais glisser le viseur, puis déclenche quand la photo a la bonne fréquence.',
      regles: ['Le journal commande des photos à Suri : « une photo avec <strong>60 % de zèbres</strong> ». Fais glisser le <strong>viseur rouge</strong> au bon endroit, puis déclenche.',
        'Fréquence = effectif ÷ nombre d’animaux sur la photo. Tu as deux essais.'],
      tour(api) {
        const E = epreuve(num++ % 8); let pos = E.depart, essais = 0, fini = false;
        const piste = h('div', { class: `sf-piste sf-lig${E.lig}`, style: `grid-template-columns:repeat(${E.col},minmax(0,1fr))` });
        for (let l = 0; l < E.lig; l++) for (let c = 0; c < E.col; c++) piste.append(h('span', { class: 'sf-bete', style: `grid-area:${l + 1}/${c + 1}`, html: mini(E.G[c][l], '') }));
        const viseur = h('div', { class: 'sf-viseur', tabindex: 0, role: 'slider', 'aria-label': 'Viseur', 'aria-valuemin': 1, 'aria-valuemax': E.col - E.larg + 1, style: `width:${E.larg / E.col * 100}%` });
        piste.append(viseur);
        const place = p => { if (fini || api.fini()) return; const q = Math.max(0, Math.min(E.col - E.larg, p)); if (q !== pos) sound('flip'); pos = q; montre(); };
        const montre = () => { viseur.style.left = `${pos / E.col * 100}%`; viseur.setAttribute('aria-valuenow', pos + 1); };
        const lire = e => { const r = piste.getBoundingClientRect(); place(Math.round((e.clientX - r.left) / r.width * E.col - E.larg / 2)); };
        piste.addEventListener('pointerdown', e => { e.preventDefault(); piste.setPointerCapture(e.pointerId); lire(e); });
        piste.addEventListener('pointermove', e => { if (piste.hasPointerCapture(e.pointerId)) lire(e); });
        viseur.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); place(pos + d); } });
        const clic = h('button', { class: 'btn sf-clic', type: 'button', onclick: () => {
          if (fini || api.fini()) return;
          const e = E.eff[pos], ok = e === E.k, dit = `${nbA(e, E.a)} sur ${E.n} : ${e} ÷ ${E.n} = ${fr(e / E.n)} = ${pc(100 * e / E.n)}.`;
          viseur.classList.remove('sf-flash'); void viseur.offsetWidth; viseur.classList.add('sf-flash');
          if (!ok && !essais++) return api.essai(`Ta photo montre ${dit}`);
          fini = true; commandes.remove();
          if (ok) { viseur.classList.add('sf-ok'); api.bon(dit); }
          else { pos = E.eff.indexOf(E.k); montre(); viseur.classList.add('sf-ok'); api.faux(`Il fallait ${nbA(E.k, E.a)} sur ${E.n}, car ${E.k} ÷ ${E.n} = ${fr(E.k / E.n)} = ${pc(100 * E.k / E.n)}. Le viseur te montre une bonne photo.`); }
          api.continuer();
        } }, '📸 Déclencher');
        const commandes = h('div', { class: 'sf-pm' }, h('button', { class: 'sf-pas', type: 'button', 'aria-label': 'Viseur à gauche', onclick: () => place(pos - 1) }, '◀'), clic, h('button', { class: 'sf-pas', type: 'button', 'aria-label': 'Viseur à droite', onclick: () => place(pos + 1) }, '▶'));
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fo-panneau-q' }, h('small', {}, 'Commande du journal'), h('strong', { html: /frac/.test(E.cible) ? `fréquence des ${pl(E.a)} : ${E.cible}` : /%/.test(E.cible) ? `une photo avec ${E.cible} de ${pl(E.a)}` : `fréquence des ${pl(E.a)} : ${E.cible}` })),
          h('div', { class: 'sf-savane' }, piste), h('p', { class: 'sf-q' }, `La photo contient toujours ${E.n} animaux.`), commandes);
        montre();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sf-cadre'] = mount;
  MJ.GAMES['sf-cadre'].epreuve = epreuve;   // pour les vérifications
})(window.MJ);
