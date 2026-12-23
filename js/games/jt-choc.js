/* Mini-jeu « Le choc des jetons » (5e · relatifs, partie I : additionner).
   La machine reçoit deux paquets de jetons, par exemple (−5) + (+3). Un jeton + et un jeton − s'annulent.
   L'élève prévoit ce qui reste (signe et nombre de jetons), puis lance le choc : les paires disparaissent.
   Les quatre premières questions montrent les jetons ; ensuite un rideau les cache jusqu'au choc.
   Jeu de réflexion : 8 questions, deux essais. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound } = MJ.U;
  const K = 1000;

  function partie(n) {
    const max = n <= 4 ? 7 : 12, g = pick([-1, 1]);
    if (n === 3 || n === 7) { const a = rand(2, 6), b = rand(1, 5); return { a: -a, b: -b, cache: n > 4 }; }            // même signe
    if (n === 5) { const a = rand(3, 9); return { a: g * a, b: -g * a, cache: true }; }                                  // opposés
    let a, b; do { a = rand(2, max); b = rand(1, max); } while (a === b);
    const [x, y] = shuffle([g * a, -g * b]); return { a: x, b: y, cache: n > 4 };
  }

  function mount(root, { scoreId, backHref }) {
    let n = 0;
    const S = MJ.Som;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'jt-stage', titre: 'Le choc des jetons', bouton: '🪙 Insérer les jetons', unite: ['choc prévu', 'chocs prévus'], titreFin: 'La machine est vide !',
      consigne: 'Combien de jetons restera-t-il après le choc, et de quel signe ?',
      regles: ['La machine reçoit des jetons <strong>+</strong> et des jetons <strong>−</strong>. Un jeton + et un jeton − <strong>s’annulent</strong>.', 'Prévois ce qui reste : choisis le signe et le nombre de jetons, puis lance le choc. Tu as deux essais. Après quatre calculs, un rideau cache les jetons !'],
      tour(api) {
        n = n % 8 + 1;
        const M = partie(n), r = M.a + M.b;
        let sig = 0, q = 0, essais = 0, fini = false;
        const ecran = h('div', { class: 'jt-ecran' + (M.cache ? ' jt-cache' : ''), html: S.rangees(M.a, M.b, { r: 16 }) });
        if (M.cache) ecran.append(h('div', { class: 'jt-rideau', 'aria-hidden': 'true' }, '?'));
        const lu = h('output', { class: 'jt-lu', 'aria-live': 'polite' }, '?');
        const maj = () => { bs.forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.s === sig))); lu.textContent = q === 0 ? '0' : sig ? `${sig > 0 ? '+' : '−'}${q}` : `? ${q}`; };
        const bs = [-1, 1].map(s => h('button', { class: `jt-bs ${s < 0 ? 'jt-moins' : 'jt-plus'}`, type: 'button', 'data-s': s, 'aria-pressed': 'false', 'aria-label': s < 0 ? 'Il reste des jetons moins' : 'Il reste des jetons plus', onclick: () => { if (fini) return; sig = s; sound('flip'); maj(); } }, s < 0 ? '−' : '+'));
        const pas = (d, t, l) => h('button', { class: 'jt-pas', type: 'button', 'aria-label': l, onclick: () => { if (fini) return; q = Math.max(0, Math.min(25, q + d)); sound('pop'); maj(); } }, t);
        const go = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || api.fini()) return;
          if (q && !sig) { api.info.textContent = 'Choisis d’abord le signe des jetons qui restent.'; return; }
          const x = q ? sig * q : 0, ok = x === r, [A, B] = [Math.abs(M.a), Math.abs(M.b)];
          if (!ok && !essais++) return api.essai(x === -r ? 'Le nombre de jetons est bon, mais pas le signe : quels jetons sont les plus nombreux ?' : M.a * M.b > 0 ? 'Tous les jetons ont le même signe : aucun ne s’annule.' : q === A + B ? 'Les signes sont contraires : des paires s’annulent.' : `Chaque paire (un + et un −) disparaît. Il y a ${A} jetons ${M.a < 0 ? '−' : '+'} et ${B} jetons ${M.b < 0 ? '−' : '+'}.`);
          fini = true; go.disabled = true; ecran.classList.remove('jt-cache'); ecran.querySelector('.jt-rideau')?.remove();
          const paires = [...ecran.querySelectorAll('.jt-paire')], moitie = paires.length / 2, delai = Math.min(180, 1400 / (moitie || 1));
          paires.forEach((p, i) => { p.style.animationDelay = `${300 + (i % moitie) * delai}ms`; p.classList.add('jt-boum'); });
          api.plus(moitie ? 800 + moitie * delai : 400, () => {
            const msg = S.pourquoiAdd(M.a * K, M.b * K);
            if (ok) api.bon(msg); else api.faux(msg);
            lu.textContent = S.plus(r * K); lu.classList.add(ok ? 'jt-juste' : 'jt-rate'); api.continuer();
          });
        } }, '💥 Choc !');
        api.stage.innerHTML = '';
        api.stage.append(h('p', { class: 'jt-calcul', html: S.add(M.a * K, M.b * K) }), ecran,
          h('div', { class: 'jt-pupitre' }, h('span', { class: 'jt-etq' }, 'Il reste :'), h('div', { class: 'jt-ligne' }, ...bs), h('div', { class: 'jt-ligne' }, pas(-1, '◀', 'Un jeton de moins'), lu, pas(1, '▶', 'Un jeton de plus')), go));
        maj();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['jt-choc'] = mount;
  mount.partie = partie;
})(window.MJ);
