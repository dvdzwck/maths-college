/* Mini-jeu « Le chamboule-tout » (3e · statistiques, partie II : moyenne).
   Trois sortes d'épreuves :
   - le lancer décisif : combien de boîtes faut-il faire tomber au dernier lancer pour atteindre la moyenne du nounours ?
     (le « problème inverse » de la leçon : total nécessaire − points déjà obtenus) ;
   - la moyenne de tes lancers ;
   - la moyenne d'un tableau d'effectifs (moyenne pondérée).
   Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const NB = 10;   // boîtes de la pyramide (4 + 3 + 2 + 1)

  function pyramide() {
    const el = h('div', { class: 'fo-pyramide' });
    const lignes = [4, 3, 2, 1];
    lignes.forEach((n, l) => {
      const rang = h('div', { class: 'fo-rang' });
      for (let i = 0; i < n; i++) rang.append(h('span', { class: 'fo-boite fo-c' + ((l + i) % 4) }));
      el.append(rang);
    });
    return el;
  }
  /* Fait tomber k boîtes (en commençant par le haut) */
  function faireTomber(pyr, k) {
    const boites = [...pyr.querySelectorAll('.fo-boite')].reverse();
    boites.slice(0, k).forEach((b, i) => setTimeout(() => { b.classList.add('fo-tombe'); b.style.setProperty('--r', `${rand(-70, 70)}deg`); b.style.setProperty('--x', `${rand(-60, 60)}px`); }, 60 * i));
    if (k) sound('boom');
  }

  function mount(root, { art, scoreId, backHref }) {
    const { fr, moyenne, moyP, somme, tableau } = MJ.Stat;
    let n = 0;
    return MJ.Foire.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 questions sans chrono
      scoreId, backHref, classe: 'fo-chamboule', titre: 'Le chamboule-tout', bouton: '🥫 Lancer la balle',
      consigne: 'Calcule la moyenne, ou trouve le lancer qui fait gagner le nounours.', seuils: [4, 8], unite: ['lancer réussi', 'lancers réussis'],
      regles: ['Moyenne = <strong>somme des valeurs ÷ effectif total</strong>.',
        'Pour viser une moyenne : total nécessaire = moyenne visée × nombre de lancers. Le dernier lancer doit apporter ce qui manque.'],
      tour(api) {
        n++;
        const pyr = pyramide();
        const lot = h('div', { class: 'fo-lot' }, h('img', { src: art.img.nounours, alt: 'Le nounours à gagner' }));
        const panneau = h('div', { class: 'fo-panneau-q' });
        let zone;
        const fin = (bon, msg, tomber) => {
          if (api.fini()) return;
          if (tomber != null) faireTomber(pyr, tomber);
          if (bon) { lot.classList.add('fo-gagne'); api.bon(msg); api.plus(1500, () => this.tour(api)); }
          else { api.faux(msg); api.plus(2800, () => this.tour(api)); }
        };
        const type = n % 3 === 1 ? 'inverse' : pick(['inverse', 'moyenne', 'tableau']);

        if (type === 'inverse') {
          let k, s, cible, manque;
          do {
            k = pick([3, 4, 5]); s = Array.from({ length: k }, () => rand(2, 9)); cible = rand(4, 8);
            manque = (k + 1) * cible - somme(s);
          } while (manque < 0 || manque > NB);
          panneau.append(h('small', {}, `Tes ${k} lancers : ${s.join(' ; ')} boîtes`), h('strong', {}, `Nounours si ta moyenne atteint ${cible} sur ${k + 1} lancers.`), h('span', {}, 'Combien de boîtes au dernier lancer, au minimum ?'));
          zone = h('div', { class: 'fo-pave' });
          for (let x = 0; x <= NB; x++) {
            const bt = h('button', { class: 'fo-rep fo-num', type: 'button' }, String(x));
            bt.addEventListener('click', () => {
              if (zone.classList.contains('fo-fait')) return;
              zone.classList.add('fo-fait');
              const msg = `Il faut ${k + 1} × ${cible} = ${(k + 1) * cible} boîtes en tout ; tu en as ${somme(s)}. Il manque ${(k + 1) * cible} − ${somme(s)} = ${manque}.`;
              bt.classList.add(x === manque ? 'fo-bon' : 'fo-mauvais');
              if (x !== manque) zone.children[manque].classList.add('fo-bon');
              fin(x === manque, msg, x);
            });
            zone.append(bt);
          }
        } else if (type === 'moyenne') {
          let s;
          do { s = Array.from({ length: pick([4, 5]) }, () => rand(0, 10)); } while ((moyenne(s) * 4) % 1 !== 0);
          const m = moyenne(s);
          panneau.append(h('small', {}, `Tes lancers : ${s.join(' ; ')} boîtes`), h('strong', {}, 'Combien de boîtes en moyenne par lancer ?'));
          const faux = [somme(s), m + 1, m - .5, (Math.max(...s) + Math.min(...s)) / 2, s.slice().sort((a, b) => a - b)[Math.floor(s.length / 2)]].filter(x => x >= 0 && Math.abs(x - m) > 1e-9);
          zone = MJ.Foire.choix([{ html: fr(m), bon: true }, ...shuffle(faux).slice(0, 3).map(x => ({ html: fr(x), bon: false }))],
            bon => fin(bon, `(${s.join(' + ')}) ÷ ${s.length} = ${somme(s)} ÷ ${s.length} = ${fr(m)}.`, bon ? Math.round(m) : null));
        } else {
          const v = [0, 1, 2, 3, 4, 5].slice(rand(0, 1), rand(4, 6)), e = v.map(() => rand(1, 6));
          const m = moyP(v, e);
          if (!MJ.Stat.exact(m)) return this.tour(api);
          panneau.append(h('small', {}, 'Les lancers de la soirée'), h('div', { html: tableau({ titre: 'Boîtes tombées', valeurs: v, effectifs: e, nomEff: 'Nombre de lancers' }) }), h('strong', {}, 'Moyenne de boîtes par lancer ?'));
          const faux = [moyenne(v), somme(v.map((x, i) => x * e[i])) / v.length, m + .5, m - .25, somme(e) / v.length].filter(x => x >= 0 && Math.abs(x - m) > 1e-9);
          zone = MJ.Foire.choix([{ html: fr(m), bon: true }, ...shuffle([...new Set(faux.map(fr))]).slice(0, 3).map(x => ({ html: x, bon: false }))],
            bon => fin(bon, `(${v.map((x, i) => `${x} × ${e[i]}`).join(' + ')}) ÷ ${somme(e)} = ${somme(v.map((x, i) => x * e[i]))} ÷ ${somme(e)} = ${fr(m)}. Chaque valeur compte autant de fois que son effectif.`, bon ? Math.round(m) : null));
        }
        api.stage.innerHTML = '';
        api.stage.append(panneau, h('div', { class: 'fo-comptoir' }, pyr, lot), zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.chamboule = mount;
})(window.MJ);
