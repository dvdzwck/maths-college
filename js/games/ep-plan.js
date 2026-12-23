/* Mini-jeu « Le plan du marché » (6e · proportionnalité, partie II : l'échelle).
   Une allée du marché est dessinée au-dessus d'une règle graduée en centimètres. Trois épreuves :
   placer un étal à la bonne distance (réalité → plan), calculer une distance réelle (plan → réalité), retrouver l'échelle.
   Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;
  const ETALS = [['cannelle', 'L’étal de cannelle'], ['curry', 'L’étal de curry'], ['paprika', 'L’étal de paprika'], ['cardamome', 'L’étal de cardamome'], ['theiere', 'Le salon de thé'], ['lanterne', 'Le marchand de lanternes'], ['mortier', 'L’atelier du potier'], ['sac', 'L’entrepôt']];
  const W = 640, X = x => 40 + x * 56;

  /* { mode, e : mètres pour 1 cm, x : distance sur le plan en cm } ; les demi-centimètres seulement quand e est pair */
  const GENS = [
    () => ({ mode: 'placer', e: pick([5, 10]), x: pick([2, 3, 4, 5, 6, 7, 8]) }),
    () => ({ mode: 'placer', e: pick([20, 100]), x: pick([3, 4, 5, 6, 7, 9]) }),
    () => ({ mode: 'placer', e: pick([2, 10]), x: pick([2.5, 3.5, 4.5, 6.5]) }),
    () => ({ mode: 'placer', e: pick([50, 500]), x: pick([2, 3, 4, 6, 8]) }),
    () => ({ mode: 'calculer', e: pick([5, 10, 20]), x: pick([3, 4, 6, 7, 8]) }),
    () => ({ mode: 'calculer', e: pick([2, 10, 100]), x: pick([2.5, 3.5, 5.5, 7.5]) }),
    () => ({ mode: 'calculer', e: pick([50, 500]), x: pick([2, 4, 6, 8]) }),
    () => ({ mode: 'echelle', e: pick([2, 5, 10, 20]), x: pick([3, 4, 5, 6]) })
  ];

  function mount(root, { art, scoreId, backHref }) {
    const { nb, num } = MJ.Prop, { regle, reel } = MJ.Epi, { saisie, fige, panneau } = MJ.EpiJeu;
    let sac = [];
    /* L'allée vue de dessus, posée sur la règle ; x : place de l'étal (null : pas encore posé) */
    function allee(E, x, corrige) {
      let s = `<svg class="ep-allee" viewBox="0 0 ${W} 226" role="img" aria-label="Plan du marché : la grande porte est au 0 de la règle${x == null ? '' : `, l’étal est à ${nb(x)} cm`}"><rect width="${W}" height="226" fill="#f7dca4"/>
        <path d="M0 0H${W}V26H0Z" fill="#cfe6d2"/><path d="M0 26H${W}" stroke="#3a1730" stroke-width="3"/>${[90, 210, 330, 450, 570].map((c, i) => art.toile(c, 24, .5, ['#b8432f', '#1f7a78', '#8a4f9e'][i % 3])).join('')}
        <path d="M0 128H${W}" stroke="#3a1730" stroke-width="28"/><path d="M0 128H${W}" stroke="#eec27a" stroke-width="21"/>
        <path d="M22 142V98Q22 74 40 74T58 98V142Z" fill="#b8432f" stroke="#3a1730" stroke-width="4"/><path d="M31 142V104Q31 90 40 90T49 104V142Z" fill="#3a1730"/><text x="16" y="66" class="ep-svgt" font-size="19">porte</text>`;
      if (x != null) s += `<path d="M40 128H${X(x)}" stroke="${corrige ? '#1b8a4c' : '#b8432f'}" stroke-width="6" stroke-dasharray="11 7"/><path d="M${X(x)} 116V166" stroke="${corrige ? '#1b8a4c' : '#b8432f'}" stroke-width="4"/><circle cx="${X(x)}" cy="92" r="33" fill="#fff7e4" stroke="#3a1730" stroke-width="4"/><image href="${art.img[E.im]}" x="${X(x) - 23}" y="69" width="46" height="46"/>`;
      /* La règle de la leçon, sans son propre dessin */
      return s + `<g transform="translate(0 76)">${regle().replace(/^<svg[^>]*>/, '').replace('</svg>', '')}</g></svg>`;
    }

    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ep-stage', titre: 'Le plan du marché', bouton: '🗺️ Déplier le plan', unite: ['étal bien placé', 'étals bien placés'], titreFin: 'Plus personne ne se perd au marché !',
      regles: ['Lis l’échelle : par exemple <strong>1 cm représente 10 m</strong>. Toutes les distances partent de la grande porte, au 0 de la règle.',
        'Du plan à la réalité, on <strong>multiplie</strong>. De la réalité au plan, on <strong>divise</strong>. Tu as deux essais.'],
      tour(api) {
        if (!sac.length) sac = shuffle(GENS);
        const E = sac.pop()(), [im, nom] = pick(ETALS), vrai = Math.round(E.e * E.x * 10) / 10;
        E.im = im;
        let pos = E.mode === 'placer' ? null : E.x, essais = 0, fini = false;
        const zone = h('div', { class: 'ep-zone' }), bas = h('div', { class: 'ep-bas' });
        const dessine = c => { zone.innerHTML = allee(E, pos, c); };
        const why = E.mode === 'placer' ? `${nb(vrai)} ÷ ${E.e} = <strong>${nb(E.x)} cm</strong> sur le plan.` : E.mode === 'calculer' ? `${nb(E.x)} × ${E.e} = <strong>${reel(vrai)}</strong>.` : `${nb(vrai)} ÷ ${E.x} = ${E.e} : <strong>1 cm représente ${E.e} m</strong>.`;
        const ech = `Échelle : 1 cm représente ${E.mode === 'echelle' ? '?' : E.e} m`;
        const textes = {
          placer: ['Touche le plan pour poser l’étal, puis valide.', `${nom} est à ${nb(vrai)} m de la porte.`],
          calculer: ['Lis la règle, puis calcule la vraie distance.', `${nom} est à combien de mètres de la porte ?`],
          echelle: ['Lis la règle, puis trouve ce que représente 1 cm.', `${nom} est à ${nb(vrai)} m de la porte.`]
        }[E.mode];
        api.info.textContent = textes[0];
        const go = h('button', { class: 'btn', type: 'button', onclick: () => valider() }, '✔ Valider');
        let S, T;
        if (E.mode === 'placer') {
          go.disabled = true; zone.classList.add('ep-viser');
          const mettre = x => { if (fini) return; pos = Math.max(0, Math.min(10, x)); go.disabled = false; sound('pop'); dessine(); };
          zone.addEventListener('pointerdown', e => {
            if (fini) return;
            e.preventDefault();
            const r = zone.firstElementChild.getBoundingClientRect();
            mettre(regle.inverse((e.clientX - r.left) * W / r.width));
          });
          const pas = (t, d, l) => h('button', { class: 'ep-pas', type: 'button', 'aria-label': l, onclick: () => mettre((pos == null ? 0 : pos) + d) }, t);
          bas.append(pas('←', -.5, 'Un demi-centimètre à gauche'), go, pas('→', .5, 'Un demi-centimètre à droite'));
        } else {
          S = saisie(E.mode === 'calculer' ? { avant: 'En réalité :', apres: 'm', label: 'Distance réelle en mètres', valider: () => valider() } : { avant: '1 cm représente', apres: 'm', label: 'Longueur réelle représentée par 1 cm', valider: () => valider() });
          T = E.mode === 'calculer' ? num(vrai, { [E.x]: 'C’est la distance sur le plan. Et en réalité ?', [E.x + E.e]: 'On multiplie, on n’ajoute pas.' }) : num(E.e, { [vrai * E.x]: 'Pour 1 cm, on divise.' });
          bas.append(S.el, go);
        }
        function valider() {
          if (fini || api.fini()) return;
          let ok, msg;
          if (E.mode === 'placer') { if (pos == null) return; ok = pos === E.x; msg = `À ${nb(pos)} cm, on serait à ${nb(pos * E.e)} m de la porte.`; }
          else {
            if (!S.input.value.trim()) { api.info.textContent = 'Tape d’abord un nombre.'; return; }
            const r = T.check(S.input.value); ok = r.ok;
            msg = r.msg || (E.mode === 'calculer' ? `L’étal est à ${nb(E.x)} cm sur le plan, et chaque centimètre représente ${E.e} m.` : `${E.x} cm représentent ${nb(vrai)} m. Et 1 cm ?`);
          }
          if (!ok && !essais++) { if (S) S.input.classList.add('ko'); return api.essai(msg); }
          fini = true; pos = E.x; zone.classList.remove('ep-viser'); dessine(true);
          if (S) { fige(S.input, T.rep, ok); go.remove(); } else bas.innerHTML = '';
          bas.append(h('p', { class: `ep-lu ${ok ? 'ep-juste' : 'ep-rate'}` }, `${nb(E.x)} cm ↔ ${nb(vrai)} m`));
          if (ok) api.bon(why); else api.faux(why);
          api.continuer();
        }
        api.stage.innerHTML = '';
        api.stage.append(panneau(art.img.chameau, ech, textes[1]), zone, bas);
        dessine();
        if (S) S.input.focus({ preventScroll: true });
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ep-plan'] = mount;
  MJ.GAMES['ep-plan'].GENS = GENS;   // pour les vérifications
})(window.MJ);
