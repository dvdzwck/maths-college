/* Mini-jeu « Le banc de poissons » (3e · distributivité, partie II : opposé et suppression de parenthèses).
   Une expression arrive avec des parenthèses ; chaque signe est un poisson. Touche les poissons qui doivent faire demi-tour,
   puis supprime les parenthèses.
   Signe − devant la parenthèse : on change TOUS les signes à l’intérieur (même le + caché du premier terme) ;
   signe + : on ne change rien. Ensuite, choisis l’expression réduite.
   Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { somme, corps, reduit } = MJ.Dist;

  /* Une épreuve : des termes avant, un signe devant la parenthèse, des termes dedans */
  function epreuve(n) {
    const signe = n % 4 === 3 ? 1 : -1;   // de temps en temps un signe + : il ne faut rien changer
    const sg = () => (Math.random() < .5 ? -1 : 1);
    const forme = pick(['nombre', 'x', 'opp', 'x2']);
    let avant = [], dedans;
    if (forme === 'nombre') { avant = [[rand(3, 12), '']]; dedans = [[rand(2, 6), 'x'], [sg() * rand(1, 9), '']]; }
    else if (forme === 'x') { avant = [[rand(3, 9), 'x']]; dedans = [[rand(1, 4), 'x'], [sg() * rand(1, 9), '']]; }
    else if (forme === 'opp') { avant = []; dedans = [[sg() * rand(1, 6), 'x'], [sg() * rand(1, 9), '']]; }
    else { avant = [[rand(2, 6), 'x']]; dedans = [[1, 'x²'], [-rand(2, 6), 'x'], [rand(1, 9), '']]; }
    if (forme === 'opp' && signe > 0) return epreuve(n + 1);
    return { avant, signe, dedans };
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Ocean.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 questions sans chrono
      scoreId, backHref, classe: 'oc-banc', titre: 'Le banc de poissons', bouton: '🐟 Nager avec le banc',
      consigne: 'Touche les signes qui doivent faire demi-tour, puis supprime les parenthèses.', unite: ['expression réussie', 'expressions réussies'],
      regles: ['Chaque signe de la parenthèse est un poisson du banc. <strong>Touche les signes</strong> qui doivent faire demi-tour, puis appuie sur « Supprimer les parenthèses ».',
        'Signe <strong>−</strong> devant la parenthèse : on change <strong>tous</strong> les signes à l’intérieur, même le + caché devant le premier terme. Signe <strong>+</strong> : on ne change rien.',
        'Ensuite, choisis l’expression réduite.'],
      tour(api) {
        const E = epreuve(n++);
        const etat = E.dedans.map(([c]) => (c < 0 ? -1 : 1));   // signe affiché de chaque terme (modifiable)
        const final = E.dedans.map(([c, p]) => [E.signe * c, p]);
        const texteFinal = somme([...E.avant, ...final]), red = reduit(texteFinal);
        const debut = E.avant.length ? somme(E.avant) + ' ' : '';
        const signePar = E.signe < 0 ? '−' : '+';

        const ligne = h('div', { class: 'oc-ligne' });
        if (debut) ligne.append(h('span', { class: 'oc-terme' }, debut));
        ligne.append(h('span', { class: 'oc-signe-par' + (E.signe < 0 ? ' oc-moins' : '') }, signePar), h('span', { class: 'oc-par' }, '('));
        const boutons = E.dedans.map(([c, p], i) => {
          const bt = h('button', { class: 'oc-signe' + (i === 0 && c > 0 ? ' oc-cache' : ''), type: 'button', 'aria-label': 'Retourner ce signe' }, c < 0 ? '−' : '+');
          bt.addEventListener('click', () => {
            if (fait) return;
            etat[i] = -etat[i]; bt.textContent = etat[i] < 0 ? '−' : '+';
            bt.classList.toggle('oc-change'); bt.classList.remove('oc-cache'); sound('flip');
          });
          ligne.append(bt, h('span', { class: 'oc-terme' }, corps(c, p)));
          return bt;
        });
        ligne.append(h('span', { class: 'oc-par' }, ')'));

        let fait = false;
        const poisson = h('img', { class: 'oc-animal', src: art.img.clown2, alt: '' });
        const lancer = h('button', { class: 'btn', type: 'button' }, '⚡ Supprimer les parenthèses');
        const zoneChoix = h('div', { class: 'oc-suite' });
        lancer.addEventListener('click', () => {
          if (fait || api.fini()) return;
          fait = true; lancer.disabled = true;
          const bon = etat.every((s, i) => s === Math.sign(final[i][0]));
          const correction = `${debut}${signePar}(${somme(E.dedans)}) = ${texteFinal}`;
          boutons.forEach((b, i) => { b.textContent = final[i][0] < 0 ? '−' : '+'; b.classList.toggle('oc-ok', etat[i] === Math.sign(final[i][0])); b.classList.toggle('oc-ko', etat[i] !== Math.sign(final[i][0])); });
          if (!bon) {
            api.faux(`${E.signe < 0 ? 'Signe − devant la parenthèse : on change tous les signes.' : 'Signe + devant la parenthèse : on ne change aucun signe.'} ${correction}.`);
            api.plus(3400, () => this.tour(api));
            return;
          }
          sound('good'); poisson.classList.add('oc-saute');
          api.info.innerHTML = `<strong>Parenthèses supprimées :</strong> ${texteFinal}. Choisis maintenant l’expression réduite.`;
          // pièges : réduire sans changer les signes, ou en ne changeant que le premier
          const sansChanger = reduit(somme([...E.avant, ...E.dedans.map(([c, p]) => [E.signe < 0 ? c : -c, p])]));
          const premier = reduit(somme([...E.avant, ...E.dedans.map(([c, p], i) => [i === 0 ? E.signe * c : c, p])]));
          const autre = reduit(somme([...E.avant, ...final.map(([c, p], i) => [i === final.length - 1 ? -c : c, p])]));
          const rep = [{ html: red, bon: true }, ...[sansChanger, premier, autre].filter(t => t && t !== red).map(t => ({ html: t, bon: false }))].slice(0, 3);
          zoneChoix.append(MJ.Ocean.choix(rep, ok => {
            if (api.fini()) return;
            if (ok) { api.bon(`${correction} = ${red}.`); api.plus(1500, () => this.tour(api)); }
            else { api.faux(`On regroupe les termes de même famille : ${texteFinal} = ${red}.`); api.plus(3000, () => this.tour(api)); }
          }));
        });

        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'oc-panneau-q' }, h('small', {}, E.avant.length ? 'Supprime les parenthèses' : 'Écris l’opposé'), h('strong', {}, 'Quels signes font demi-tour ?')),
          h('div', { class: 'oc-atelier' }, poisson, ligne), h('div', { class: 'row', style: 'justify-content:center' }, lancer), zoneChoix);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.banc = mount;
})(window.MJ);
