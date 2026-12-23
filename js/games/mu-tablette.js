/* Mini-jeu « La tablette gravée » (6e · nombres entiers, partie I : chiffre des… ou nombre de… ?).
   Un nombre est gravé dans la pierre. « Le chiffre des centaines » : on touche le chiffre.
   « Le nombre de centaines » : on casse la tablette juste après le rang des centaines ; le morceau de gauche donne la réponse.
   Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { ecr, distincts, chiffre, nombreDe, des, GROUPES } = MJ.Ent;
  const s = (k, m) => `${ecr(k)} ${k > 1 ? m : m.replace(/s$/, '')}`;

  /* { n, r : rang, coupe : casser (nombre de…) ou toucher (chiffre des…), q : question } */
  const GENS = [
    () => { const n = distincts(4), r = rand(0, 3); return { n, r, q: `Touche le <u>chiffre</u> ${des(r)}.` }; },
    () => { const n = distincts(6), r = rand(3, 5); return { n, r, q: `Touche le <u>chiffre</u> ${des(r)}.` }; },
    () => { const n = distincts(5), r = rand(1, 3); return { n, r, q: `Touche le <u>chiffre</u> des ${GROUPES[r]}.` }; },
    () => { const n = distincts(4), r = rand(1, 2); return { n, r, coupe: true, q: `Casse la tablette pour lire le <u>nombre</u> de ${GROUPES[r]}.` }; },
    () => { const n = distincts(5), r = rand(1, 3); return { n, r, coupe: true, q: `Casse la tablette pour lire le <u>nombre</u> de ${GROUPES[r]}.` }; },
    () => { const n = distincts(6), r = rand(2, 3); return { n, r, coupe: true, q: `Casse la tablette pour lire le <u>nombre</u> de ${GROUPES[r]}.` }; },
    () => { const n = distincts(4), r = rand(1, 2); return { n, r, coupe: true, q: `${ecr(n)} pièces, en sacs de ${10 ** r}. Casse la tablette pour lire le nombre de sacs pleins.` }; },
    () => { const n = distincts(4), r = 2; return { n, r, coupe: true, q: `On échange ${ecr(n)} € contre des billets de 100 €. Casse la tablette pour lire le nombre de billets.` }; }
  ];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'mu-stage', titre: 'La tablette gravée', bouton: '⛏️ Prendre le burin', unite: ['tablette déchiffrée', 'tablettes déchiffrées'], titreFin: 'Toutes les tablettes sont déchiffrées !',
      consigne: 'Le chiffre des… : touche un chiffre. Le nombre de… : casse la tablette entre deux chiffres.',
      regles: ['Le <strong>chiffre des</strong> centaines est un seul chiffre : <strong>touche-le</strong> sur la tablette.',
        'Le <strong>nombre de</strong> centaines se lit avec tous les chiffres jusqu’aux centaines : <strong>casse la tablette</strong> au bon endroit, en touchant une fente ⋮. Tu as deux essais.'],
      tour(api) {
        if (!sac.length) sac = shuffle(GENS);
        const E = sac.pop()(), t = String(E.n), L = t.length, g = GROUPES[E.r];
        let essais = 0, fini = false;
        const pierre = h('div', { class: 'mu-pierre' });
        const res = h('p', { class: 'mu-q', 'aria-live': 'polite' });
        const why = E.coupe
          ? `${ecr(E.n)}, c’est <strong>${s(nombreDe(E.n, E.r), g)}</strong> et ${s(E.n % 10 ** E.r, 'unités')}.`
          : `Dans ${ecr(E.n)}, le chiffre ${E.r < 4 ? 'des ' + g : des(E.r)} est <strong>${chiffre(E.n, E.r)}</strong>.`;
        /* coupe : fente juste après le chiffre de rang r ; sinon chiffre de rang r */
        function essayer(coupe, r, bt) {
          if (fini || api.fini()) return;
          const ok = coupe === !!E.coupe && r === E.r;
          if (!ok && !essais++) {
            bt.classList.add('mu-ko'); bt.disabled = true;
            return api.essai(coupe !== !!E.coupe
              ? (E.coupe ? 'On cherche le <strong>nombre de</strong>, pas le chiffre : il faut casser la tablette sur une fente.' : 'On cherche le <strong>chiffre des</strong> : touche un seul chiffre.')
              : `Ici, c’est le rang ${des(r)}. Compte les rangs depuis la droite.`);
          }
          fini = true;
          if (ok) { sound(E.coupe ? 'boom' : 'flip'); api.bon(why); } else api.faux(why);
          pierre.innerHTML = '';
          pierre.classList.add('mu-fini');
          if (E.coupe) pierre.append(h('div', { class: 'mu-eclat mu-or' }, h('b', {}, ecr(nombreDe(E.n, E.r))), h('small', {}, g)), h('div', { class: 'mu-eclat mu-reste' }, h('b', {}, t.slice(L - E.r)), h('small', {}, 'reste')));
          else [...t].forEach((c, i) => pierre.append(h('span', { class: `mu-chiffre${L - 1 - i === E.r ? ' mu-ok' : ''}${(L - i) % 3 === 0 && i ? ' mu-esp' : ''}` }, c)));
          api.continuer();
        }
        [...t].forEach((c, i) => {
          const r = L - 1 - i;
          const bt = h('button', { class: 'mu-chiffre', type: 'button', 'aria-label': `Chiffre ${c}, ${i + 1}e en partant de la gauche`, onclick: () => essayer(false, r, bt) }, c);
          pierre.append(bt);
          if (r) { const f = h('button', { class: `mu-fente${r % 3 === 0 ? ' mu-large' : ''}`, type: 'button', 'aria-label': `Casser après le chiffre ${c}`, onclick: () => essayer(true, r, f) }, h('i')); pierre.append(f); }
        });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'mu-ligne' }, h('img', { class: 'mu-perso', src: art.img.taupe, alt: '' }), h('p', { class: 'mu-cartel', html: `<span>${E.q}</span>` })), pierre, res);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mu-tablette'] = mount;
  MJ.GAMES['mu-tablette'].GENS = GENS;   // pour les vérifications
})(window.MJ);
