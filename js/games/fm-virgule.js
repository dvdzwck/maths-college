/* Mini-jeu « La coccinelle virgule » (3e · puissances, partie IV : écriture scientifique).
   Les chiffres du nombre sont posés sur des feuilles et la virgule est une coccinelle : pose-la juste après le bon chiffre,
   puis règle l'exposant de 10. Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound, glisser } = MJ.U;
  const { H, P, ent, deci, scient, expo } = MJ.Puis;

  /* Nombre m × 10^e ; k : puissance de 10 déjà écrite dans l'énoncé (47 × 10^5), sinon null */
  const M = () => pick([12, 15, 23, 34, 45, 52, 67, 72, 84, 96, 125, 384, 405]);
  const GENS = [
    () => ({ m: M(), e: rand(2, 4), k: null }), () => ({ m: M(), e: rand(3, 5), k: null }), () => ({ m: rand(2, 9), e: rand(3, 6), k: null }),
    () => ({ m: pick([12, 34, 52, 67, 84]), e: -rand(3, 5), k: null }), () => ({ m: rand(2, 9), e: -rand(2, 5), k: null }), () => ({ m: pick([123, 405, 618, 254]), e: pick([-1, -4, -5]), k: null }),
    () => ({ m: M(), e: 0, k: pick([3, 5, 7, -4, -6]) }), () => ({ m: rand(2, 9), e: -rand(1, 2), k: pick([4, 6, -2, -5]) })
  ];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'fm-stage', titre: 'La coccinelle virgule', bouton: '🐞 Appeler la coccinelle',
      consigne: 'Pose la coccinelle, puis règle l’exposant.', unite: ['écriture trouvée', 'écritures trouvées'],
      regles: ['Ici, la <strong>virgule est une coccinelle</strong>. Glisse-la (ou touche un chiffre) pour la poser juste après le <strong>premier chiffre non nul</strong>.',
        'Puis règle l’exposant de 10 pour que le nombre reste le même. Pour 7 000, la coccinelle se pose après le 7 : on écrit ' + H('7 × 10^3') + '.'],
      tour(api) {
        if (!sac.length) sac = shuffle(GENS);
        const { m, e, k } = sac.pop()(), texte = deci(m, e), chiffres = texte.replace(/[^\d]/g, ''), total = e + (k || 0);
        const bonne = chiffres.search(/[1-9]/), n = expo(m, total), solution = scient(m, total), enonce = k == null ? texte : H(`${texte} × ${P(10, k)}`);
        let pos = null, x = 0, fait = false;

        const coccinelle = h('img', { class: 'fm-cocci', src: art.img.coccinelle, alt: 'Coccinelle virgule', draggable: 'false' });
        const cases = [...chiffres].map((c, i) => {
          const el = h('button', { class: 'fm-chiffre', type: 'button', 'aria-label': `Virgule après le chiffre ${c}, position ${i + 1}` }, c);
          el.addEventListener('click', () => poser(i));
          return el;
        });
        const res = h('div', { class: 'fm-formule', 'aria-live': 'polite' }), depart = h('div', { class: 'fm-depart' }, coccinelle);
        const montrer = () => {
          let a = '…';
          if (pos != null) {
            const g = chiffres.slice(0, pos + 1).replace(/^0+(?=\d)/, ''), d = chiffres.slice(pos + 1).replace(/0+$/, '');
            a = g + (d ? ',' + d : '');
          }
          res.innerHTML = `${enonce} = ${a} × ${H(P(10, x))}`;
        };
        const poser = i => { if (fait) return; pos = i; cases[i].append(coccinelle); depart.hidden = true; sound('pop'); montrer(); };
        glisser(coccinelle, { cibles: () => cases, poser: c => poser(cases.indexOf(c)), toucher: () => {} });
        const regler = d => { if (fait || Math.abs(x + d) > 12) return; x += d; sound('flip'); montrer(); };

        const valider = h('button', { class: 'btn', type: 'button' }, '✔ Valider');
        valider.addEventListener('click', () => {
          if (fait || api.fini()) return;
          if (pos == null) { api.info.textContent = 'Pose d’abord la coccinelle sur un chiffre.'; return; }
          const okV = pos === bonne, okE = x === n, ok = okV && okE;
          poser(bonne); fait = true; valider.disabled = true;
          cases[bonne].classList.add(okV ? 'fm-ok' : 'fm-ko');
          res.innerHTML = `${enonce} = ${H(solution)}`; res.classList.add(ok ? 'fm-juste' : 'fm-rate');
          const r = Math.abs(n - (k || 0)), rang = `${r} rang${r > 1 ? 's' : ''}`;
          const pourquoi = k == null ? (n < 0 ? `La virgule s’est déplacée de ${rang} vers la droite : l’exposant est ${ent(n)}` : `La virgule s’est déplacée de ${rang} vers la gauche : l’exposant est ${n}`)
            : `${texte} = ${H(scient(m, e))} et ${H(`${P(10, expo(m, e))} × ${P(10, k)} = ${P(10, n)}`)}`;
          const msg = `${pourquoi}.`;
          if (ok) api.bon(msg); else api.faux(`${okV ? '' : 'Il faut un seul chiffre non nul avant la virgule. '}${msg}`);
          api.plus(ok ? 2300 : 4600, () => this.tour(api));
        });
        const bt = (t, d, label) => h('button', { class: 'btn ghost fm-pas', type: 'button', onclick: () => regler(d), 'aria-label': label }, t);

        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fo-panneau-q' }, h('small', {}, 'Écris en notation scientifique'), h('strong', { html: enonce })),
          depart, h('div', { class: 'fm-chiffres' }, cases), res,
          h('div', { class: 'row fm-centre' }, h('span', { class: 'fm-legende' }, 'Exposant de 10'), bt('−', -1, 'Diminuer l’exposant'), bt('+', 1, 'Augmenter l’exposant'), valider));
        montrer();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['fm-virgule'] = mount;
  MJ.GAMES['fm-virgule'].GENS = GENS;   // pour les vérifications
})(window.MJ);
