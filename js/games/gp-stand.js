/* Mini-jeu « L'arrêt au stand » (5e · proportionnalité, partie II : quatrième proportionnelle).
   La consommation est proportionnelle au nombre de tours. Verse exactement le carburant nécessaire dans le réservoir, puis envoie la voiture :
   pas assez, c'est la panne ; trop, la voiture est trop lourde. Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, sound } = MJ.U;
  const MAX = 60;

  function mount(root, { art, scoreId, backHref }) {
    const { nb } = MJ.Prop, { tableau } = MJ.GP;
    /* Chaque épreuve : colonnes connues, nombre de tours à faire, litres à verser et méthode */
    const EPREUVES = [
      () => { const n = rand(2, 5), k = pick([2, 3]), v = n * pick([1, 1.5, 2, 2.5, 3]); return { c: [[n, v]], n: n * k, v: v * k, why: `${n * k} = ${n} × ${k}, donc ${nb(v)} × ${k} = ${nb(v * k)} L.` }; },
      () => { const n = pick([4, 6, 8, 10, 12]), v = rand(7, 29); return { c: [[n, v]], n: n / 2, v: v / 2, why: `${n / 2} = ${n} ÷ 2, donc ${v} ÷ 2 = ${nb(v / 2)} L.` }; },
      () => { const u = pick([2, 2.5, 3, 4, 5]), a = pick([2, 3]), b = pick([4, 5, 6]); return { c: [[a, a * u], [b, b * u]], n: a + b, v: (a + b) * u, why: `${a + b} = ${a} + ${b}, donc ${nb(a * u)} + ${nb(b * u)} = ${nb((a + b) * u)} L.` }; },
      () => { const u = pick([1.5, 2, 2.5, 3, 4]), n = pick([2, 4, 5, 10]), m = pick([3, 7, 9]); return { c: [[n, n * u]], n: m, v: m * u, why: `Pour 1 tour : ${nb(n * u)} ÷ ${n} = ${nb(u)} L. Pour ${m} tours : ${m} × ${nb(u)} = ${nb(m * u)} L.` }; },
      () => { const v = pick([10, 12, 14, 18, 20, 30]), n = pick([4, 6, 8]); return { c: [[n, v]], n: n * 1.5, v: v * 1.5, why: `${n * 1.5} = ${n} + ${n / 2}, donc ${v} + ${v / 2} = ${v * 1.5} L.` }; }
    ];

    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'gp-stage gp-stand', titre: 'L’arrêt au stand', bouton: '⛽ Au stand !', titreFin: 'Fin des ravitaillements !',
      consigne: 'Verse exactement le carburant qu’il faut, puis envoie la voiture.', unite: ['plein réussi', 'pleins réussis'],
      regles: ['Le carburant est <strong>proportionnel</strong> au nombre de tours. Calcule la valeur manquante du tableau et remplis le réservoir.',
        'Pas assez : c’est la panne. Trop : la voiture est trop lourde pour gagner !'],
      tour(api) {
        const E = pick(EPREUVES)();
        let litres = 0, fait = false;
        const compteur = h('output', { class: 'gp-compteur', 'aria-live': 'polite' }, '0 L');
        const niveau = h('div', { class: 'gp-niveau' });
        const piste = h('div', { class: 'gp-ligne' }, h('img', { class: 'gp-auto', src: art.img.voitureJaune, alt: '' }), h('img', { class: 'gp-arrivee', src: art.img.drapeau, alt: '' }));
        const maj = x => {
          if (fait) return;
          litres = Math.min(MAX, Math.max(0, x)); compteur.textContent = `${nb(litres)} L`; niveau.style.height = `${litres / MAX * 100}%`; sound('pop');
        };
        const bt = (txt, fn, cl = '') => h('button', { class: 'gp-verse ' + cl, type: 'button', onclick: fn }, txt);
        const go = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fait || api.fini()) return;
          if (!litres) { api.info.textContent = 'Le réservoir est vide : verse du carburant !'; return; }
          fait = true; go.disabled = true;
          const ok = litres === E.v;
          piste.classList.add(ok ? 'gp-gagne' : litres < E.v ? 'gp-panne' : 'gp-lourd');
          if (ok) { api.bon(E.why); api.plus(1700, () => this.tour(api)); }
          else { api.faux(`${litres < E.v ? 'Panne sèche !' : 'Trop lourd !'} ${E.why}`); compteur.textContent = `Il fallait ${nb(E.v)} L`; api.plus(3800, () => this.tour(api)); }
        } }, '🏁 En piste !');

        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'gp-panneau' }, h('small', {}, 'Consommation du bolide'),
            h('div', { html: tableau(['Tours', ...E.c.map(c => c[0]), E.n], ['Litres', ...E.c.map(c => c[1]), '<b class="gp-inconnu">?</b>']) }),
            h('strong', {}, `Fais le plein pour ${E.n} tours`)),
          h('div', { class: 'gp-pompe' },
            h('div', { class: 'gp-reservoir', 'aria-hidden': 'true' }, niveau),
            h('div', { class: 'gp-commandes' }, compteur,
              h('div', { class: 'gp-verses' }, bt('+ 10', () => maj(litres + 10)), bt('+ 5', () => maj(litres + 5)), bt('+ 1', () => maj(litres + 1)), bt('+ 0,5', () => maj(litres + .5)), bt('− 1', () => maj(litres - 1), 'gp-moins'), bt('Vider', () => maj(0), 'gp-moins')),
              go)),
          piste);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['gp-stand'] = mount;
})(window.MJ);
