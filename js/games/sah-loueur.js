/* Mini-jeu « Les deux loueurs de chameaux » (4e · équations, partie III).
   D'après « Choisir son abonnement » de la leçon : le loueur A demande un prix par jour, le loueur B une somme de départ puis un prix par jour plus petit.
   1) Pour combien de jours paie-t-on le même prix ? 2) Pour un autre nombre de jours, quel loueur choisir ?
   Jeu de réflexion : 6 voyages, deux essais. */
(function (MJ) {
  const { h, rand, pick } = MJ.U;

  function partie(n) {
    const k = rand(1, n < 2 ? 3 : 5), c = rand(1, 5), x = rand(3, 10), a = c + k, f = k * x;
    if (f < 5) return partie(n);
    return { a, c, f, x, jours: pick([Math.max(1, x - rand(1, 3)), x + rand(1, 4)]) };
  }
  const prix = (P, j) => [P.a * j, P.f + P.c * j];

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'sah-stage', titre: 'Les deux loueurs de chameaux', bouton: '🪙 Comparer les prix', unite: ['voyage bien préparé', 'voyages bien préparés'], titreFin: 'Tu es un fin négociateur !',
      consigne: 'Pour combien de jours les deux loueurs demandent-ils le même prix ?',
      regles: ['Le loueur A demande un prix par jour. Le loueur B demande une somme de départ, puis un prix par jour plus petit.', '<strong>1.</strong> Résous l’équation pour trouver le nombre de jours où les prix sont <strong>égaux</strong>. <strong>2.</strong> Choisis le loueur le moins cher.'],
      tour(api) {
        const P = partie(n++);
        let rates = 0, fait = false;
        const EQ = `${P.a}x = ${P.f} + ${P.c === 1 ? '' : P.c}x`, etapes = `${P.a - P.c === 1 ? '' : P.a - P.c}x = ${P.f}${P.a - P.c === 1 ? '' : `, donc x = ${P.x}`}`;
        const affiche = (l, t1, t2, img) => h('div', { class: `sah-loueur sah-${l}` }, h('img', { src: art.img[img], alt: '' }), h('div', {}, h('strong', {}, `Loueur ${l}`), h('span', {}, t1), t2 ? h('span', {}, t2) : null));
        const barres = h('div', { class: 'sah-barres', 'aria-live': 'polite' }), zone = h('div', { class: 'sah-reponse' });
        const montrer = j => {
          const V = prix(P, j), M = Math.max(...V, P.a * P.x);
          barres.innerHTML = ''; barres.append(h('p', {}, `Pour ${j} jour${j > 1 ? 's' : ''} :`), ...V.map((v, i) => h('div', { class: `sah-barre-prix sah-p${i}` }, h('b', {}, 'AB'[i]), h('i', {}, h('u', { style: `width:${v / M * 100}%` })), h('span', {}, `${v} pièces`))));
        };
        const champ = h('input', { class: 'q-trou', size: 4, inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'Nombre de jours' }), go = h('button', { class: 'btn', type: 'button', onclick: () => valider() }, 'Valider');
        champ.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); valider(); } });
        champ.addEventListener('input', () => champ.classList.remove('ko'));
        const cloreUn = () => { fait = true; champ.readOnly = true; go.remove(); montrer(P.x); };
        function valider() {
          if (fait || api.fini()) return;
          if (!champ.value.trim()) { api.info.textContent = 'Tape d’abord un nombre de jours.'; return; }
          const v = MJ.Aff.valeur(champ.value.replace(/jours?/i, ''));
          if (v === P.x) { champ.classList.add('ok'); cloreUn(); api.info.innerHTML = `<strong>Exact !</strong> ${etapes} : ${P.a * P.x} pièces chacun.`; return choisir(); }
          champ.classList.add('ko');
          if (!rates++) { if (Number.isInteger(v) && v > 0 && v <= 40) montrer(v); champ.select(); return api.essai(`Les prix ne sont pas égaux. Résous l’équation ${EQ}.`); }
          champ.classList.remove('ko'); champ.classList.add('corrige'); champ.value = P.x; cloreUn();
          api.faux(`${EQ} : on obtient ${etapes}. Le prix est le même pour ${P.x} jours.`); api.continuer();
        }
        function choisir() {
          const V = prix(P, P.jours), bon = V[0] < V[1] ? 0 : 1;
          const R = [0, 1].map(i => {
            const b = h('button', { type: 'button', class: 'fo-rep', onclick: () => {
              if (api.fini() || b.disabled) return;
              R.forEach((r, k) => { r.disabled = true; if (k === bon) r.classList.add('fo-bon'); });
              montrer(P.jours);
              const why = `Pour ${P.jours} jour${P.jours > 1 ? 's' : ''} : A coûte ${V[0]} pièces et B coûte ${V[1]} pièces.`;
              if (i === bon) api.bon(why); else { b.classList.add('fo-mauvais'); api.faux(why); }
              api.continuer();
            } }, `Loueur ${'AB'[i]}`); return b;
          });
          zone.append(h('div', { class: 'sah-suite-q' }, h('p', {}, `Et pour ${P.jours} jour${P.jours > 1 ? 's' : ''}, quel loueur est le moins cher ?`), h('div', { class: 'sah-choix' }, R)));
        }
        zone.append(h('p', { class: 'sah-ligne-q' }, `Pour x jours : ${P.a}x pièces chez A, ${P.f} + ${P.c === 1 ? '' : P.c}x pièces chez B.`), h('div', { class: 'sah-saisie' }, h('span', {}, 'Même prix pour x ='), champ, h('span', {}, 'jours'), go));
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'sah-loueurs' }, affiche('A', `${P.a} pièces par jour`, '', 'chameau'), affiche('B', `${P.f} pièces au départ`, `puis ${P.c} pièce${P.c > 1 ? 's' : ''} par jour`, 'babouche')), zone, barres, MJ.Cara.echo(api));
        champ.focus({ preventScroll: true });
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sah-loueur'] = mount;
  Object.assign(mount, { partie, prix });
})(window.MJ);
