/* Mini-jeu « Le tour du maître » (4e · calcul littéral, partie IV : démontrer).
   Deux sortes d'épreuves alternent :
   - un tour de magie : on note x le nombre pensé et on choisit l'expression après chaque consigne, jusqu'au secret du tour ;
   - un duel de programmes : on teste des nombres, puis on décide si les deux programmes donnent toujours le même résultat.
   Jeu de réflexion : 6 épreuves sans chrono. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    let n = 0, tours = [], duels = [];
    const puiser = (sac, source) => { if (!sac.length) sac.push(...shuffle(source)); return sac.pop()(); };
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'nj-stage', titre: 'Le tour du maître', bouton: '📜 Dérouler le parchemin', titreFin: 'Le maître s’incline !', unite: ['épreuve réussie', 'épreuves réussies'],
      regles: ['<strong>Le tour de magie</strong> : note x le nombre pensé et choisis l’expression obtenue après chaque consigne, pour percer le secret.', '<strong>Le duel des programmes</strong> : teste des nombres, puis décide si les deux programmes donnent <strong>toujours</strong> le même résultat. Un seul contre-exemple suffit pour dire non !'],
      tour(api) { (n++ % 2 ? duel : magie)(api); }
    });

    function magie(api) {
      const T = puiser(tours, MJ.Dojo.TOURS), lignes = h('div', { class: 'nj-lignes' }), bas = h('div', { class: 'nj-bas' });
      let rates = 0;
      const ligne = (consigne, e) => { const l = h('p', {}, h('span', {}, consigne), h('b', {}, h('span', {}, e || '?'))); lignes.append(l); return l; };
      api.info.innerHTML = `<strong>${T.nom}.</strong> Que devient x après chaque consigne ?`;
      ligne('Pense à un nombre', 'x');
      function etape(i) {
        const [consigne, bon, faux] = T.etapes[i], l = ligne(consigne), derniere = i === T.etapes.length - 1;
        l.classList.add('nj-encours');
        const ecrire = () => { l.classList.remove('nj-encours'); l.lastChild.replaceChildren(h('span', {}, bon)); };
        const reps = shuffle([{ html: bon, bon: true }, ...faux.map(([t, indice]) => ({ html: t, indice }))]);
        if (derniere) {
          const R = MJ.Explo.essais(api, reps, { classe: 'nj-trois', pourquoi: `${T.fin} : c’est démontré !`, fin: ecrire });
          bas.replaceChildren(R.el);
          return;
        }
        let fait = false;
        const bts = reps.map(r => {
          const b = h('button', { class: 'fo-rep', type: 'button', html: r.html });
          b.addEventListener('click', () => {
            if (fait || api.fini()) return;
            if (!r.bon) { b.disabled = true; b.classList.add('fo-mauvais'); if (!rates++) api.essai(r.indice); else { sound('bad'); api.info.innerHTML = r.indice; } return; }
            fait = true; sound('pop'); ecrire(); api.info.innerHTML = '<strong>Oui !</strong> On continue avec cette expression.'; etape(i + 1);
          });
          return b;
        });
        bas.replaceChildren(h('div', { class: 'fo-choix nj-trois' }, bts));
      }
      api.stage.replaceChildren(h('div', { class: 'nj-ligne nj-haut' }, h('img', { class: 'nj-perso', src: art.img.hibou, alt: '' }), h('div', { class: 'nj-rouleau' }, lignes)), bas);
      etape(0);
    }

    function duel(api) {
      const D = puiser(duels, MJ.Dojo.DUELS), nb = MJ.Aff.nb; let teste = 0, fait = false;
      api.info.innerHTML = '<strong>Le duel des programmes.</strong> Teste des nombres, puis décide.';
      const prog = (nom, L) => h('div', { class: 'nj-prog' }, h('h3', {}, `Programme ${nom}`), h('ol', {}, h('li', {}, 'Choisis un nombre'), L.map(t => h('li', {}, t))));
      const corps = h('tbody'), secret = h('p', { class: 'nj-aide' }, 'Touche un nombre pour le tester :');
      const tests = [0, 1, 2, 3, 10].map(v => {
        const b = h('button', { class: 'nj-rond', type: 'button', 'aria-label': `Tester ${v}` }, String(v));
        b.addEventListener('click', () => {
          if (fait || api.fini()) return;
          b.disabled = true; teste++; sound('pop');
          const a = D.fa(v), c = D.fb(v);
          corps.append(h('tr', { class: a === c ? 'nj-pareil' : 'nj-different' }, h('th', {}, nb(v)), h('td', {}, nb(a)), h('td', {}, nb(c))));
        });
        return b;
      });
      const rep = [['Toujours le même résultat', true], ['Pas toujours', false]].map(([t, v]) => {
        const b = h('button', { class: 'fo-rep', type: 'button' }, t);
        b.addEventListener('click', () => {
          if (fait || api.fini()) return;
          if (!teste) { api.info.innerHTML = 'Teste au moins un nombre avant de décider.'; return; }
          fait = true; [...rep, ...tests].forEach(x => { x.disabled = true; });
          b.classList.add(v === D.ok ? 'fo-bon' : 'fo-mauvais');
          secret.replaceChildren(h('span', {}, `Avec x : A donne ${D.ea} et B donne ${D.eb}.`));
          v === D.ok ? api.bon(D.why) : api.faux(D.why);
          api.continuer();
        });
        return b;
      });
      api.stage.replaceChildren(h('div', { class: 'nj-duel' }, prog('A', D.A), prog('B', D.B)), secret, h('div', { class: 'nj-boutons' }, tests),
        h('table', { class: 'nj-tableau' }, h('thead', {}, h('tr', {}, h('th', {}, 'Nombre'), h('th', {}, 'A'), h('th', {}, 'B'))), corps), h('div', { class: 'fo-choix nj-deux' }, rep));
    }
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['nj-sensei'] = mount;
})(window.MJ);
