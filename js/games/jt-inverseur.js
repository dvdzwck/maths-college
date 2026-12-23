/* Mini-jeu « L'inverseur » (5e · relatifs, partie II : soustraire, c'est ajouter l'opposé).
   Une soustraction s'affiche : l'élève frappe vite le bouton de l'addition égale, puis (une fois sur deux) celui du résultat.
   À chaque bonne réponse, le signe − et le second jeton se retournent. Jeu de réflexes : 60 s, 3 vies.
   Au clavier : touches 1, 2 et 3. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const K = 1000, nz = z => rand(1, z) * pick([-1, 1]);

  function epreuve(n) {
    const S = MJ.Som; let a, b; do { a = nz(n < 6 ? 6 : 9); b = nz(n < 6 ? 6 : 9); } while (Math.abs(a) === Math.abs(b));
    const A = a * K, B = b * K, calcul = n % 2 === 0;
    const bon = calcul ? S.plus(A - B) : S.add(A, -B);
    const faux = calcul ? [S.plus(A + B), S.plus(B - A), S.plus(-A - B)] : [S.add(A, B), S.add(-A, -B), S.add(-A, B)];
    return { a: A, b: B, calcul, reponses: shuffle([{ t: bon, bon: true }, ...shuffle([...new Set(faux)].filter(t => t !== bon)).slice(0, 2).map(t => ({ t }))]) };
  }

  function mount(root, { art, scoreId, backHref }) {
    let clavier = null, n = 0;
    const touches = e => { const k = '123'.indexOf(e.key); if (clavier && !e.repeat && e.key.length === 1 && k >= 0) { e.preventDefault(); clavier(k); } };
    window.addEventListener('keydown', touches);
    const S = MJ.Som;
    const fin = MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'jt-stage', titre: 'L’inverseur', bouton: '🕹️ Insérer un jeton', seuils: [8, 14], titreTemps: 'Fin du chrono !',
      regles: ['Soustraire un nombre, c’est <strong>ajouter son opposé</strong>.', 'Frappe vite le bouton qui est <strong>égal</strong> à la soustraction affichée : d’abord la bonne addition, puis le bon résultat.'],
      consigne: 'Quel bouton est égal à la soustraction ?',
      tour(api) {
        const E = epreuve(++n);
        const face = (avant, apres, cl = '') => `<span class="jt-face ${cl}"><span>${avant}</span><span>${apres}</span></span>`;
        const ecran = h('div', { class: 'jt-ecran jt-inv', html: `<span class="jt-fixe">${S.par(E.a)}</span>${face('−', '+')}${face(S.par(E.b), S.par(-E.b))}` });
        const bts = E.reponses.map((r, i) => h('button', { class: `jt-frappe jt-c${i}`, type: 'button', html: r.t, onclick: () => rep(i) }));
        function rep(i) {
          if (!clavier || api.fini()) return;
          clavier = null; bts.forEach((b, j) => { b.disabled = true; if (E.reponses[j].bon) b.classList.add('jt-ok'); });
          ecran.classList.add('jt-tourne');
          if (E.reponses[i].bon) { api.bon(''); api.suivant(650); } else { bts[i].classList.add('jt-ko'); api.faux(S.pourquoiSou(E.a, E.b)); api.suivant(3000); }
        }
        clavier = rep;
        api.stage.innerHTML = '';
        api.stage.append(h('p', { class: 'jt-etq jt-clair' }, E.calcul ? 'Quel est le résultat ?' : 'Quelle est la bonne addition ?'), ecran, h('div', { class: 'jt-boutons' }, bts), h('img', { class: 'jt-joy', src: art.img.joystick, alt: '' }));
      }
    });
    return () => { window.removeEventListener('keydown', touches); fin(); };
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['jt-inverseur'] = mount;
  mount.epreuve = epreuve;
})(window.MJ);
