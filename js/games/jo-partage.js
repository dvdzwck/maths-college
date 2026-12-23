/* Mini-jeu « Le partage des tirelires » (6e · chapitre 10, partie IV) : une division décimale faite avec de la monnaie.
   On partage d'abord les pièces de 1 € ; celles qui restent sont échangées contre des pièces de 10 c, puis de 1 c :
   chaque échange, c'est un chiffre de plus au quotient. Série de 6 partages sans chrono, deux essais par partage. */
(function (MJ) {
  const { h, sound } = MJ.U;
  const NIV = [1, 1, 2, 2, 3, 3];
  const RG = [[1000, '1 €'], [100, '10 c'], [10, '1 c']];
  const pieces = (n, k) => `${n} pièce${n > 1 ? 's' : ''} de ${RG[k][1]}`;

  function mount(root, { art, scoreId, backHref }) {
    let num = 0, avant = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'jo-stage', serie: 6, titre: 'Le partage des tirelires', bouton: '🐷 Partager', titreFin: 'Tout est partagé, au centime près !', unite: ['partage réussi', 'partages réussis'],
      regles: ['Partage l’argent en <strong>parts égales</strong> entre les tirelires. Commence par les pièces de 1 €.',
        'S’il reste des pièces, on les <strong>échange</strong> : 1 € contre 10 pièces de 10 c, puis 10 c contre 10 pièces de 1 c. Et on continue !'],
      tour(api) {
        const { eur } = MJ.Ope, { ecr } = MJ.Dec, niv = NIV[num++ % 6];
        let P; do { P = MJ.Ope.partage(niv); } while (P.total === avant); avant = P.total;
        const { total, n, q } = P, chiffre = k => Math.floor(total / RG[k][0]) % (k ? 10 : 1e6);
        let k = 0, dispo = chiffre(0), essais = 0, fini = false;
        const recu = [0, 0, 0], tas = h('div', { class: 'jo-tas' }), question = h('p', { class: 'jo-aide', 'aria-live': 'polite' }), cochons = h('div', { class: 'jo-cochons' }), egal = h('p', { class: 'jo-egal' });
        const lot = (nb, i) => Array.from({ length: nb }, () => art.piece(RG[i][0])).join('');
        const attente = () => RG.map((_, i) => (i > k && !fini ? lot(chiffre(i), i) : '')).join('');
        const dons = () => recu[0] * 1000 + recu[1] * 100 + recu[2] * 10;
        function montrer() {
          const plusTard = attente();
          tas.innerHTML = fini ? '' : `<div class="jo-dispo">${lot(dispo, k)}</div>${plusTard ? `<div class="jo-attente"><span>pour après :</span>${plusTard}</div>` : ''}`;
          tas.hidden = fini;
          cochons.innerHTML = Array.from({ length: n }, () => `<div class="jo-cochon"><img src="${art.img.tirelire}" alt="">${`<span class="jo-prix">${eur(dons())}</span>`}<div class="jo-dans">${recu.map((r, i) => lot(r, i)).join('')}</div></div>`).join('');
          question.innerHTML = fini ? '' : `${pieces(dispo, k)} pour ${n} tirelires : combien de pièces de ${RG[k][1]} dans <strong>chacune</strong> ?`;
          egal.innerHTML = `${ecr(total)} ÷ ${n} = <strong>${fini ? ecr(q) : k ? `${ecr(dons())}${k === 1 ? ',' : ''}…` : '?'}</strong>`;
          api.stage.dataset.rep = Math.floor(dispo / n);
        }
        const touches = h('div', { class: 'jo-touches', role: 'group', 'aria-label': 'Nombre de pièces' }, Array.from({ length: 10 }, (_, d) => h('button', { class: 'jo-touche', type: 'button', onclick: () => donner(d) }, String(d))));
        function donner(d) {
          if (fini || api.fini()) return;
          const bon = Math.floor(dispo / n);
          if (d !== bon) {
            const msg = d > bon ? `${n} × ${d} = ${n * d} : il n’y a pas assez de pièces.` : `Avec ${d}, il resterait ${dispo - n * d} pièces : on peut encore en donner à tout le monde.`;
            if (++essais === 1) return api.essai(msg);
            [0, 1, 2].forEach(i => { recu[i] = Math.floor(q / RG[i][0]) % (i ? 10 : 1e6); });
            api.faux(`${ecr(total)} ÷ ${n} = ${ecr(q)}, car ${n} × ${ecr(q)} = ${ecr(total)}.`); return fin();
          }
          recu[k] = d;
          const reste = dispo - n * d, suite = total % RG[k][0];
          if (!reste && !suite) { api.bon(`${ecr(total)} ÷ ${n} = ${ecr(q)}. Vérification : ${n} × ${ecr(q)} = ${ecr(total)}.`); return fin(); }
          sound('pop');
          k++; dispo = reste * 10 + chiffre(k);
          api.info.innerHTML = reste ? `Il reste ${pieces(reste, k - 1)}. <strong>On échange</strong> : ${pieces(reste * 10, k)}${chiffre(k) ? `, plus les ${chiffre(k)} qui attendaient : ${dispo} en tout` : ''}.` : `Plus de pièces de ${RG[k - 1][1]}. On passe aux pièces de ${RG[k][1]}.`;
          montrer();
        }
        function fin() { fini = true; touches.remove(); montrer(); api.continuer(); }
        montrer();
        api.stage.replaceChildren(h('div', { class: 'jo-ordre', html: `Partage <strong>${eur(total)}</strong> entre <strong>${n} tirelires</strong>.` }), tas, question, touches, egal, cochons);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['jo-partage'] = mount;
})(window.MJ);
