/* Mini-jeu « Le lancer de pizza » (4e · fractions, partie IV : diviser, c'est multiplier par l'inverse).
   Une division s'affiche sur deux pizzas. On lance une pizza pour la retourner (la fraction devient son inverse) et on touche le signe
   pour changer ÷ en ×. Quand la multiplication est la bonne, on choisit le résultat.
   Jeu de réflexion : 8 pizzas sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const P = MJ.Piz; let n = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'pz-stage', titre: 'Le lancer de pizza', bouton: '🍕 Hop, en l’air !', titreFin: 'Quel tour de main !', unite: ['division réussie', 'divisions réussies'],
      consigne: 'Change la division en multiplication : touche une pizza pour la retourner, touche le signe pour le changer.',
      regles: ['Diviser par un nombre, c’est <strong>multiplier par son inverse</strong>.', 'Touche une pizza pour la lancer : elle se retourne et la fraction devient son <strong>inverse</strong>. Touche le signe pour changer ÷ en ×. Ensuite, choisis le résultat.'],
      tour(api) {
        const c = P.tirerQuo(n++ > 3), tours = [false, false]; let fois = false, fait = false, essais = 0;
        const affiche = i => { const x = [c.a, c.b][i], y = tours[i] ? P.inv(x) : x; return i && !fois ? P.par(y) : i ? P.par(y) : P.ecr(y); };
        const pizzas = [0, 1].map(i => { const b = h('button', { class: 'pz-pizza', type: 'button', 'aria-label': `Retourner la pizza ${i + 1}`, html: affiche(i) }); b.addEventListener('click', () => { if (fait || api.fini()) return; tours[i] = !tours[i]; sound('flip'); b.classList.remove('pz-saut'); void b.offsetWidth; b.classList.add('pz-saut'); setTimeout(() => { b.innerHTML = affiche(i); }, 180); }); return b; });
        const signe = h('button', { class: 'pz-signe', type: 'button', 'aria-label': 'Changer le signe' }, '÷');
        signe.addEventListener('click', () => { if (fait || api.fini()) return; fois = !fois; signe.textContent = fois ? '×' : '÷'; sound('pop'); });
        const btn = h('button', { class: 'btn', type: 'button', onclick: valider }, '🔥 Enfourner'), consigne = h('p', { class: 'pz-aide' }, 'Étape 1 : écris la multiplication qui remplace cette division.');
        const plan = h('div', { class: 'pz-plan' }, pizzas[0], signe, pizzas[1]);
        function valider() {
          if (fait || api.fini()) return;
          if (!(fois && !tours[0] && tours[1])) {
            const t = !fois ? 'Une division devient une multiplication : change le signe.' : tours[0] ? 'La première fraction ne bouge pas : retourne seulement la deuxième.' : 'Tu as changé le signe : il faut aussi prendre l’inverse du deuxième nombre.';
            plan.classList.remove('pz-tremble'); void plan.offsetWidth; plan.classList.add('pz-tremble');
            if (!essais++) api.essai(t); else { api.info.innerHTML = t; sound('bad'); }
            return;
          }
          fait = true; btn.remove(); [...pizzas, signe].forEach(b => { b.disabled = true; }); plan.classList.add('pz-cuit'); sound('pop');
          pizzas.forEach((b, i) => { b.innerHTML = affiche(i); });
          api.info.innerHTML = '<strong>Oui !</strong> Diviser, c’est multiplier par l’inverse. Calcule maintenant.';
          consigne.textContent = 'Étape 2 : choisis le résultat simplifié.';
          const R = MJ.Explo.essais(api, shuffle([{ html: P.ecr(c.r), bon: true }, ...P.fauxQuo(c).map(x => ({ html: P.ecr(x.v), indice: x.indice || 'Multiplie les numérateurs entre eux et les dénominateurs entre eux.' }))]), { classe: 'pz-quatre', pourquoi: `${P.etQuo(c.a, c.b)}.` });
          api.stage.append(R.el);
        }
        api.stage.replaceChildren(h('div', { class: 'pz-ligne' }, h('img', { class: 'pz-perso', src: art.img.chat, alt: '' }), h('div', { class: 'pz-bon', html: `<small>À calculer</small><strong>${P.calc(P.ecr(c.a), '÷', P.par(c.b))}</strong>` })), consigne, plan, btn, P.echo(api));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pz-lancer'] = mount;
})(window.MJ);
