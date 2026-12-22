/* Mini-jeu « La chaîne des jouets » (3e · sujets DNB Scratch, partie I).
   Le tableau de suivi du brevet : l'élève écrit la valeur de chaque variable après chaque passage dans la boucle,
   puis ce que dit le lutin. Jeu de réflexion : 6 programmes, sans limite de temps, deux essais par programme. */
(function (MJ) {
  const { h, shuffle, pick } = MJ.U;
  const S = MJ.Scr, D = MJ.Dnb, fr = S.fr;
  const NIVEAUX = [['somme', 'affine'], ['jusqua', 'stock'], ['double', 'pairs']];

  function mount(root, { art, scoreId, backHref }) {
    let file = [], n = 0;
    const programme = () => {
      if (n % 6 === 0) file = [...NIVEAUX.map(pick), ...shuffle(NIVEAUX.flat()).slice(0, 3)];
      return D.SUIVI[file[n++ % 6]]();
    };
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'lu-stage', titre: 'La chaîne des jouets', bouton: '🎁 Lancer la chaîne', unite: ['programme suivi', 'programmes suivis'], titreFin: 'Tous les jouets sont prêts !',
      consigne: 'Complète le tableau de suivi, puis lance la chaîne.',
      regles: ['Un jouet sort de la chaîne à chaque passage dans la boucle. Écris la valeur des variables <strong>après chaque passage</strong>, puis ce que dit le lutin à la fin.', 'Tu as deux essais par programme.'],
      tour(api) {
        const P = D.SUIVI && programme(), L = D.valeurs(P), N = L.length - 1, attendus = [];
        let essais = 0, fini = false;
        const champ = (val, nom) => { const i = h('input', { class: 'lu-champ', type: 'text', inputmode: 'text', autocomplete: 'off', maxlength: '5', 'aria-label': nom }); attendus.push([i, val]); return i; };
        const nom = v => `<i class="ro-var">${v}</i>`;
        const table = h('table', { class: 'lu-suivi' },
          h('tr', {}, h('th', {}, 'Passage'), ...L.map((_, i) => h('th', {}, i ? String(i) : 'départ'))),
          ...P.noms.map(v => h('tr', {}, h('th', { html: nom(v) }), ...L.map((l, i) => h('td', {}, i ? champ(l[v], `${v} après le passage ${i}`) : fr(l[v]))))));
        const dit = champ(L[N][P.fin], 'Le lutin dit');
        const jouets = shuffle(art.jouets), tapis = h('div', { class: 'lu-tapis', 'aria-hidden': 'true' }, ...L.slice(1).map((_, i) => h('img', { src: jouets[i % jouets.length].img, alt: '' })));
        const juste = ([i, val]) => { const x = MJ.U.lireNombre(i.value.trim()); return !!x && Math.abs(x.n / x.d - val) < 1e-9; };
        const pourquoi = () => `Valeurs de ${nom(P.noms[0])} : ${L.map(l => fr(l[P.noms[0]])).join(' ; ')}. Le lutin dit <strong>${fr(L[N][P.fin])}</strong>.`;
        const valider = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || api.fini()) return;
          const vide = attendus.find(([i]) => !i.value.trim());
          if (vide) { api.info.innerHTML = 'Il reste des cases vides dans le tableau.'; vide[0].focus(); return; }
          attendus.forEach(a => { const ok = juste(a); a[0].classList.toggle('lu-ok', ok); a[0].classList.toggle('lu-ko', !ok); });
          const faux = attendus.filter(a => !juste(a));
          if (faux.length && !essais++) { api.essai(`${faux.length} case${faux.length > 1 ? 's sont fausses' : ' est fausse'} (en rouge). Corrige la première : les suivantes en dépendent.`); faux[0][0].focus(); return; }
          fini = true;
          if (faux.length) { api.faux(pourquoi()); faux.forEach(([i, val]) => { i.value = fr(val); }); } else { api.bon(pourquoi()); tapis.classList.add('lu-roule'); }
          attendus.forEach(([i]) => { i.disabled = true; });
          valider.remove(); api.continuer();
        } }, 'Lancer la chaîne');
        attendus.forEach(([i], k) => {
          i.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (k < attendus.length - 1) attendus[k + 1][0].focus(); else valider.click(); } });
          i.addEventListener('input', () => i.classList.remove('lu-ok', 'lu-ko'));
        });
        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'lu-2col' },
            h('div', { class: 'lu-carte ar-defile', html: S.script(D.script(P)) }),
            h('div', { class: 'lu-carte lu-centre' }, h('div', { class: 'ar-defile' }, table),
              h('p', { class: 'lu-dit' }, h('img', { src: art.img.pistache, alt: '' }), h('span', {}, 'Le lutin dit : ', dit)))),
          h('div', { class: 'lu-chaine' }, tapis, h('img', { class: 'lu-garde', src: art.img.casse, alt: '' })), valider);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['lu-suivi'] = mount;
})(window.MJ);
