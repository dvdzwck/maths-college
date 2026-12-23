/* Mini-jeu « La virgule baladeuse » (6e · chapitre 10, partie III) : le produit des entiers est connu (23 × 14 = 322),
   il faut poser la virgule au bon endroit dans 2,3 × 1,4. On compte les chiffres après la virgule des deux facteurs,
   puis on contrôle avec un ordre de grandeur. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, sound } = MJ.U;
  const NIV = [1, 1, 1, 2, 2, 2, 3, 3];

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'jo-stage', serie: 8, titre: 'La virgule baladeuse', bouton: '🔴 Attraper la virgule', titreFin: 'La virgule ne bouge plus !', unite: ['virgule bien placée', 'virgules bien placées'],
      regles: ['La multiplication est déjà faite, mais la <strong>virgule</strong> a roulé sous le comptoir ! Touche l’endroit où elle doit aller.',
        'Compte les <strong>chiffres après la virgule</strong> dans les deux nombres : le résultat en a autant.'],
      tour(api) {
        const { ecr, ent } = MJ.Dec, p = MJ.Ope.produit(NIV[num++ % 8]), L = p.chiffres.length;
        let pos = null, essais = 0, fini = false;   // pos : nombre de chiffres à droite de la virgule
        const lu = h('p', { class: 'jo-egal', 'aria-live': 'polite' }), ligne = h('div', { class: 'jo-nombre' });
        const valeur = k => p.n * 1000 / 10 ** k;
        const lire = k => { const s = String(p.n).padStart(k + 1, '0'), e = s.slice(0, s.length - k), f = s.slice(s.length - k).replace(/0+$/, ''); return ent(e) + (k && f ? `,${f}` : ''); };
        const creux = [], blocs = p.chiffres.map(c => h('span', { class: 'jo-cube' }, c));
        blocs.forEach((b, i) => {
          ligne.append(b);
          const k = L - 1 - i, c = h('button', { class: 'jo-creux', type: 'button', 'aria-label': k ? `Virgule avant les ${k} dernier${k > 1 ? 's' : ''} chiffre${k > 1 ? 's' : ''}` : 'Pas de chiffre après la virgule', onclick: () => { if (fini || api.fini()) return; pos = k; sound('pop'); montrer(); } });
          creux[k] = c; ligne.append(c);
        });
        function montrer() {
          creux.forEach((c, k) => c.classList.toggle('jo-pose-ici', k === pos));
          /* les zéros inutiles à gauche pâlissent */
          let utile = false;
          blocs.forEach((b, i) => { if (p.chiffres[i] !== '0' || (pos != null && L - 1 - i <= pos)) utile = true; b.classList.toggle('jo-pale', !utile); });
          lu.innerHTML = `${ecr(p.A)} × ${ecr(p.B)} = <strong>${pos == null ? '?' : lire(pos)}</strong>`;
        }
        const btn = h('button', { class: 'btn', onclick: valider }, 'Coller la virgule');
        function valider() {
          if (fini || api.fini()) return;
          if (pos == null) { api.info.textContent = 'Touche d’abord l’endroit où va la virgule.'; return; }
          const { proche, fois, pourquoiProduit } = MJ.Ope, a = proche(p.A), b = proche(p.B), env = a * b % 1000 || (a === p.A && b === p.B) ? '' : ` Ordre de grandeur : ${ecr(a)} × ${ecr(b)} = ${ecr(fois(a, b))}.`;
          const fin = () => { fini = true; pos = p.dec; montrer(); creux.forEach(c => { c.disabled = true; }); btn.remove(); api.continuer(); };
          if (pos === p.dec) { api.bon(pourquoiProduit(p) + env); return fin(); }
          if (++essais === 1) return api.essai(`${ecr(p.A)} × ${ecr(p.B)} ne peut pas faire ${lire(pos)}.${env || ' Compte les chiffres après la virgule.'}`);
          api.faux(pourquoiProduit(p)); fin();
        }
        montrer();
        api.stage.dataset.rep = p.dec;
        api.stage.replaceChildren(
          h('div', { class: 'jo-ordre', html: `On sait que <strong>${p.a} × ${p.b} = ${ent(p.n)}</strong>.<br>Où va la virgule dans <strong>${ecr(p.A)} × ${ecr(p.B)}</strong> ?` }),
          ligne, lu, btn);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['jo-virgule'] = mount;
})(window.MJ);
