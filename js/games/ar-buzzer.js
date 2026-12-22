/* Mini-jeu « Le buzzer logique » (3e · Instructions conditionnelles, partie I : conditions).
   La borne affiche la valeur des variables et une condition Scratch : on frappe le gros bouton VRAI ou FAUX.
   Les conditions se compliquent : comparaison, puis « non », « et », « ou », puis un calcul (somme, produit, modulo).
   Jeu de réflexes : 60 s, 3 vies. Au clavier : flèche gauche ou V pour vrai, flèche droite ou F pour faux. */
(function (MJ) {
  const { h, rand, pick } = MJ.U;

  function epreuve(n) {
    const S = MJ.Scr, K = MJ.Cond, { inf, sup, eg, et, ou, non, v } = K;
    const vars = { a: rand(1, 12), b: pick([-1, 1]) * rand(1, 9) };
    const simple = nom => { const x = vars[nom], k = x + pick([-2, -1, 0, 1, 2]); return pick([inf, sup, sup, inf, eg])(v(nom), k); };
    const m = pick([2, 3, 5]);
    const genres = [
      () => simple(pick(['a', 'b'])),
      () => non(simple(pick(['a', 'b']))),
      () => pick([et, ou])(simple('a'), simple('b')),
      () => pick([et, ou])(simple('a'), simple('b')),
      () => pick([eg({ mod: [v('a'), m] }, pick([0, vars.a % m])), pick([inf, sup])({ plus: [v('a'), v('b')] }, vars.a + vars.b + pick([-2, -1, 0, 1, 2])), inf({ fois: [v('a'), 2] }, vars.a * 2 + pick([-3, 0, 3]))])
    ];
    const c = genres[n <= 3 ? 0 : n <= 5 ? rand(0, 1) : n <= 9 ? rand(1, 3) : rand(1, 4)]();
    /* autant de vrai que de faux : on retire au sort la valeur voulue */
    return { c, vars, vrai: S.evaluer(c, vars) };
  }
  function equilibree(n) { const but = Math.random() < .5; let e; for (let i = 0; i < 40; i++) { e = epreuve(n); if (e.vrai === but) break; } return e; }

  function pourquoi({ c, vars, vrai }) {
    const S = MJ.Scr, K = MJ.Cond, l = c.et || c.ou;
    if (l) { const m = l.map(d => K.mot(S.evaluer(d, vars))); return `${K.txt(l[0])} est ${m[0]}, ${K.txt(l[1])} est ${m[1]} : avec « ${c.et ? 'et' : 'ou'} », c’est ${K.mot(vrai)}.`; }
    if (c.non) return `${K.txt(c.non)} est ${K.mot(!vrai)}, « non » donne le contraire : ${K.mot(vrai)}.`;
    const g = c.cmp[0], val = S.executer([{ op: 'dire', n: g }], { vars }).dits[0];
    return `${g.v ? '' : `${K.valTxt(g)} = ${S.fr(val)}. `}${S.fr(val)} ${{ '<': '&lt;', '>': '&gt;', '=': '=' }[c.cmp[1]]} ${S.fr(c.cmp[2])} est ${K.mot(vrai)}.`;
  }

  function mount(root, { art, scoreId, backHref }) {
    let clavier = null;
    const touches = e => { if (clavier && !e.repeat) { const k = e.key.toLowerCase(); if (k === 'arrowleft' || k === 'v') { e.preventDefault(); clavier(true); } else if (k === 'arrowright' || k === 'f') { e.preventDefault(); clavier(false); } } };
    window.addEventListener('keydown', touches);
    const fin = MJ.Arcade.jeu(root, {
      scoreId, backHref, classe: 'ar-buz', titre: 'Le buzzer logique', seuils: [8, 14],
      consigne: 'La condition est-elle vraie ou fausse ?',
      regles: ['L’écran donne la valeur des variables et une <strong>condition</strong>. Frappe <strong>VRAI</strong> ou <strong>FAUX</strong>, le plus vite possible.', 'Au clavier : flèche gauche pour vrai, flèche droite pour faux.'],
      tour(api, n) {
        const e = equilibree(n), t = JSON.stringify(e.c);
        const noms = ['a', 'b'].filter(k => t.includes(`{"v":"${k}"}`));
        const ecran = h('div', { class: 'ar-ecran', html: `<div class="ar-vars">${noms.map(k => `<span class="ar-var"><i class="ro-var">${k}</i> = ${MJ.Scr.fr(e.vars[k])}</span>`).join('')}</div><div class="ar-buz-cond">${MJ.Scr.condition(e.c)}</div>` });
        const boutons = [true, false].map(val => h('button', { class: `ar-buzzer ${val ? 'ar-b-vrai' : 'ar-b-faux'}`, type: 'button', onclick: () => repondre(val) }, val ? 'VRAI' : 'FAUX'));
        function repondre(val) {
          if (api.fini() || !clavier) return;
          clavier = null;
          boutons.forEach(b => { b.disabled = true; });
          boutons[val ? 0 : 1].classList.add('ar-appui');
          ecran.classList.add(val === e.vrai ? 'ar-ok' : 'ar-ko');
          if (val === e.vrai) { api.bon(''); api.suite(450); } else { api.faux(pourquoi(e)); api.suite(2600); }
        }
        clavier = repondre;
        api.stage.innerHTML = '';
        api.stage.append(ecran, h('div', { class: 'ar-pupitre' }, boutons[0], h('img', { src: art.img.joystick, alt: '' }), boutons[1]));
      }
    });
    return () => { window.removeEventListener('keydown', touches); fin(); };
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ar-buzzer'] = mount;
  mount.epreuve = epreuve; mount.pourquoi = pourquoi;
})(window.MJ);
