/* Mini-jeu « Le goûter de Glouton » (4e · puissances, partie I : priorités).
   Glouton mange un calcul bouchée par bouchée : on touche l'opération à faire maintenant (parenthèses, puis puissances, puis × et ÷,
   puis + et −), on donne son résultat, et le calcul raccourcit. Jeu de réflexion : 6 calculs sans chrono. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  const { H, ent, deci } = MJ.Puis;
  let sac = [];

  function mount(root, { art, scoreId, backHref }) {
    const M = MJ.Monst, nb = v => (v < 0 ? ent(v) : deci(v));
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'mn-stage', titre: 'Le goûter de Glouton', bouton: '🍽️ À table !', titreFin: 'Glouton n’a plus faim !', unite: ['calcul parfait', 'calculs parfaits'],
      consigne: 'Touche le signe ou l’exposant de l’opération à faire maintenant.',
      regles: ['Glouton dévore les calculs <strong>dans le bon ordre</strong> : les parenthèses, puis les <strong>puissances</strong>, puis × et ÷, et enfin + et −.', 'Touche le signe ou l’exposant de la bonne opération, puis donne son résultat.'],
      tour(api) {
        if (!sac.length) sac = shuffle(M.REPAS);
        const depart = sac.pop(); let J = M.expr(depart), rates = 0;
        const glouton = h('img', { class: 'mn-perso mn-glouton', src: art.img.gloutonFerme, alt: '' }), lignes = h('div', { class: 'mn-lignes' }), bas = h('div', { class: 'mn-bas' });
        const erreur = t => { t = H(t); if (!rates++) api.essai(t); else { sound('bad'); api.info.innerHTML = `<strong>Pas encore.</strong> ${t}`; } };

        function pourquoiPas(i) {
          const ok = M.aFaire(J)[0], a = J.findIndex(j => j.t === '('), b = J.findIndex(j => j.t === ')');
          if (a >= 0 && (i < a || i > b)) return 'Commence par le calcul entre parenthèses.';
          if (J[ok].t === '^') return 'La puissance passe avant les autres opérations.';
          return J[i].t === 'op' && J[i].o === J[ok].o ? 'Calcule de gauche à droite.' : `${J[ok].o === '×' ? 'La multiplication' : 'La division'} passe avant l’addition et la soustraction.`;
        }
        function etape() {
          const possibles = M.aFaire(J), seule = J.filter(M.estOp).length === 1;
          const ligne = h('div', { class: 'mn-calcul' });
          if (lignes.children.length) ligne.append(h('span', { class: 'mn-egal' }, '='));
          J.forEach((j, i) => {
            if (j.t === 'n') return ligne.append(h('span', { class: 'mn-n' }, M.nombre(J, i).replace(/\d+/, d => deci(Number(d)))));
            if (!M.estOp(j)) return ligne.append(h('span', {}, j.t));
            const b = h('button', { class: j.t === '^' ? 'mn-op mn-expo' : 'mn-op', type: 'button', 'aria-label': j.t === '^' ? `Exposant ${j.e}` : `Opération ${j.o}` }, j.t === '^' ? String(j.e) : j.o);
            b.addEventListener('click', () => {
              if (api.fini() || ligne.classList.contains('mn-fige')) return;
              if (!possibles.includes(i)) { b.classList.add('mn-non'); setTimeout(() => b.classList.remove('mn-non'), 450); return erreur(pourquoiPas(i)); }
              choisir(i, b, ligne);
            });
            ligne.append(b);
          });
          lignes.append(ligne);
          bas.replaceChildren(h('p', { class: 'mn-aide' }, seule ? 'Dernière bouchée !' : 'Quelle opération Glouton mange-t-il maintenant ?'));
          if (seule) choisir(possibles[0], ligne.querySelector('.mn-op'), ligne);
        }
        function choisir(i, bouton, ligne) {
          const r = M.resultat(J, i), derniere = J.filter(M.estOp).length === 1;
          sound('pop'); ligne.classList.add('mn-fige'); bouton.classList.add('mn-oui'); glouton.src = art.img.glouton;
          const L = shuffle([{ v: r, bon: true }, ...M.erreurs(J, i).map(([v, indice]) => ({ v, indice }))]);
          const bts = L.map(x => {
            const b = h('button', { class: 'fo-rep', type: 'button' }, nb(x.v));
            b.addEventListener('click', () => {
              if (api.fini() || b.disabled) return;
              if (!x.bon) { b.disabled = true; b.classList.add('fo-mauvais'); return erreur(x.indice); }
              bts.forEach(y => { y.disabled = true; }); glouton.src = art.img.gloutonFerme;
              J = M.faire(J, i);
              if (!derniere) { api.info.innerHTML = H(`<strong>Miam !</strong> ${'Le calcul raccourcit, continue.'}`); return etape(); }
              b.classList.add('fo-bon');
              lignes.append(h('div', { class: 'mn-calcul mn-fige' }, h('span', { class: 'mn-egal' }, '='), h('span', { class: 'mn-n mn-final' }, nb(r))));
              api.bon(H(`${depart} = ${nb(r)}.`)); api.continuer();
            });
            return b;
          });
          bas.replaceChildren(h('p', { class: 'mn-aide', html: H(`${M.texteOp(J, i)} = ?`) }), h('div', { class: 'fo-choix mn-quatre' }, bts));
        }
        api.stage.replaceChildren(h('div', { class: 'mn-ligne' }, glouton, lignes), bas);
        etape();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mn-repas'] = mount;
})(window.MJ);
