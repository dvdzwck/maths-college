/* Mini-jeu « Le coffre de l'épave » (4e · relatifs, partie III : diviser, c'est chercher un facteur manquant).
   Le code du coffre est le nombre manquant d'une égalité : (−8) × ? = 40, ? ÷ (−6) = −4, (−45) ÷ ? = 9…
   L'élève règle la roue du signe et la roue du nombre, puis tourne la clé. Jeu de réflexion : 8 questions, deux essais. */
(function (MJ) {
  const { h, rand, pick, sound } = MJ.U;
  const K = 1000, MAX = 12;

  function partie(n) {
    const nz = (a, z) => rand(a, z) * pick([-1, 1]), forme = ['fd', 'fg', 'q', 'fd', 'dd', 'q', 'dv', 'dd'][n - 1];
    let a, x; do { a = nz(2, n < 5 ? 6 : 9); x = forme === 'dv' ? nz(2, 4) : nz(2, 9); if (forme === 'dv') a = nz(2, 3); } while (a > 0 && x > 0 || Math.abs(a * x) > (forme === 'dv' ? MAX : 81));
    return { forme, a, x, r: forme === 'dv' ? a * x : x };                                 // r : le code
  }
  /* Égalité avec « t » à la place du nombre manquant */
  function egalite({ forme, a, x }, t) {
    const A = MJ.Abys, e = MJ.Som.ecr, c = a * x * K; a *= K;
    return { fd: `${A.p(a)} × ${t} = ${e(c)}`, fg: `${t} × ${A.p(a)} = ${e(c)}`, q: `${A.p(c)} ÷ ${A.p(a)} = ${t}`, dd: `${A.p(c)} ÷ ${t} = ${e(a)}`, dv: `${t} ÷ ${A.p(a)} = ${e(x * K)}` }[forme];
  }
  const cle = M => { const A = MJ.Abys, e = MJ.Som.ecr, a = M.a * K, x = M.x * K, c = M.a * M.x * K; return M.forme === 'dv' ? `Le contraire de diviser, c’est multiplier : ${A.fois([x, a])} = ${e(c)}.` : A.pourquoiDiv(c, a); };

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'aby-stage', titre: 'Le coffre de l’épave', bouton: '🗝️ Entrer dans l’épave', unite: ['coffre ouvert', 'coffres ouverts'], titreFin: 'Tous les trésors sont remontés !',
      consigne: 'Trouve le nombre manquant : c’est le code du coffre.',
      regles: ['Le code de chaque coffre est le <strong>nombre manquant</strong> de l’égalité gravée au-dessus.', 'Règle la roue du <strong>signe</strong> et la roue du <strong>nombre</strong>, puis tourne la clé. Tu as deux essais.'],
      tour(api) {
        n = n % 8 + 1;
        const M = partie(n), code = MJ.Som.ecr(M.r * K);
        let s = 1, q = 1, essais = 0, fini = false;
        const calcul = h('p', { class: 'aby-calcul', html: egalite(M, '<strong>?</strong>') });
        const image = h('img', { src: art.img['coffre-ferme'], alt: 'Un coffre fermé par des chaînes' }), coffre = h('div', { class: 'aby-coffre' }, image);
        const lu = [h('output', { 'aria-live': 'polite' }), h('output', { 'aria-live': 'polite' })];
        const maj = () => { lu[0].textContent = s < 0 ? '−' : '+'; lu[1].textContent = q; };
        const roue = (i, nom, plus, moins) => h('div', { class: 'aby-roue' }, ...[['▲', plus, 'suivant'], lu[i], ['▼', moins, 'précédent']].map(b => (Array.isArray(b) ? h('button', { type: 'button', 'aria-label': `${nom} : ${b[2]}`, onclick: () => { if (!fini) { b[1](); sound('flip'); maj(); } } }, b[0]) : b)));
        const signe = () => { s = -s; }, go = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || api.fini()) return;
          const ok = s * q === M.r;
          if (!ok && !essais++) {
            coffre.classList.remove('aby-secoue'); void coffre.offsetWidth; coffre.classList.add('aby-secoue');
            return api.essai(s * q === -M.r ? 'Le nombre est bon, mais pas le signe.' : M.forme === 'dv' ? 'Le nombre manquant est divisé : pense à la multiplication.' : `Quel nombre multiplié par ${M.forme === 'dd' ? MJ.Abys.p(M.a * K) : MJ.Abys.p(M.a * K)} donne ${MJ.Som.ecr(M.a * M.x * K)} ?`);
          }
          fini = true; go.remove();
          calcul.innerHTML = egalite(M, `<strong>${M.forme === 'q' ? code : MJ.Abys.p(M.r * K)}</strong>`);
          if (ok) { image.src = art.img['coffre-ouvert']; image.alt = 'Le coffre ouvert, plein de pièces d’or'; coffre.classList.add('aby-ouvre'); api.bon(cle(M)); } else api.faux(`Le code était ${code}. ${cle(M)}`);
          api.continuer();
        } }, '🗝️ Tourner la clé');
        maj();
        api.stage.innerHTML = '';
        api.stage.append(calcul, coffre, h('div', { class: 'aby-verrou' }, roue(0, 'Signe', signe, signe), roue(1, 'Nombre', () => { q = q % MAX + 1; }, () => { q = (q + MAX - 2) % MAX + 1; }), go));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['aby-coffre'] = mount;
  Object.assign(mount, { partie, egalite });
})(window.MJ);
