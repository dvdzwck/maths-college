/* Mini-jeu « La file d'attente » (5e · nombres décimaux, partie II : comparer, ranger, intercaler).
   Les patients attendent, rangés selon leur masse. Un nouveau patient arrive : l'élève touche l'endroit où il doit s'intercaler.
   Deux files de 4 arrivées, l'une dans l'ordre croissant, l'autre dans l'ordre décroissant. Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { ecr } = MJ.Dec;
  const NOMS = ['Moka', 'Plume', 'Caramel', 'Noisette', 'Réglisse', 'Pistache', 'Praline', 'Vanille', 'Cannelle', 'Olive'];
  const RACES = ['chat', 'lapin', 'tortue', 'chiot'];

  /* Sept masses qui se ressemblent (en millièmes) : 3,4 ; 3,04 ; 3,404 ; 3,39… */
  function masses() {
    const e = rand(1, 4) * 1000, k = rand(2, 8), autre = pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => Math.abs(x - k) > 1));
    const L = shuffle([k * 100, k * 10, k * 101, k * 11, k * 100 - 10 + rand(1, 9), k * 100 + rand(1, 9) * 10, autre * 100, autre * 10, 1000 + k * 10]);
    return [...new Set(L)].slice(0, 7).map(x => e + x);
  }

  function mount(root, { art, scoreId, backHref }) {
    let file = [], attente = [], croissant = true, manche = 0;
    function nouvelle() {
      const M = masses(), noms = shuffle(NOMS), P = M.map((m, i) => ({ m, nom: noms[i], img: RACES[i % 4] }));
      croissant = manche++ % 2 === 0;
      file = P.slice(0, 3).sort((a, b) => (croissant ? a.m - b.m : b.m - a.m)); attente = P.slice(3);
    }
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'vet-stage', titre: 'La file d’attente', bouton: '🚪 Ouvrir la clinique', unite: ['patient bien placé', 'patients bien placés'], titreFin: 'La salle d’attente est bien rangée !',
      consigne: 'Touche le « + » à l’endroit où le nouveau patient doit se placer.',
      regles: ['Dans la salle d’attente, les patients sont rangés <strong>selon leur masse</strong>. Un nouveau patient arrive : touche le <strong>+</strong> où il doit s’intercaler.',
        'Attention au sens : la première file est dans l’ordre <strong>croissant</strong>, la deuxième dans l’ordre <strong>décroissant</strong>. Tu as deux essais.'],
      tour(api) {
        if (!attente.length) nouvelle();
        const N = attente.shift(), sg = croissant ? '<' : '>', avant = (a, b) => (croissant ? a.m < b.m : a.m > b.m);
        const place = file.filter(p => avant(p, N)).length;
        let essais = 0, fini = false;
        const carte = (p, neuf) => h('div', { class: `vet-patient${neuf ? ' vet-neuf' : ''}` }, h('img', { src: art.img[p.img], alt: '' }), h('span', {}, p.nom), h('b', {}, `${ecr(p.m)} kg`));
        const ligne = h('div', { class: 'vet-file' });
        const dessine = neuf => {
          ligne.innerHTML = '';
          if (fini) return file.forEach((p, i) => ligne.append(i ? h('i', { class: 'vet-signe' }, sg) : '', carte(p, p === neuf)));
          for (let i = 0; i <= file.length; i++) {
            const t = h('button', { class: 'vet-trou', type: 'button', 'aria-label': i === 0 ? `Avant ${file[0].nom}` : i === file.length ? `Après ${file[i - 1].nom}` : `Entre ${file[i - 1].nom} et ${file[i].nom}` }, '+');
            t.addEventListener('click', () => essayer(i, t));
            ligne.append(t); if (file[i]) ligne.append(carte(file[i]));
          }
        };
        function essayer(i, bt) {
          if (fini || api.fini()) return;
          const ok = i === place, g = file[place - 1], d = file[place];
          if (!ok && !essais++) {
            const v = i < place ? file[i] : file[i - 1];   // le voisin qui pose problème
            bt.classList.add('vet-ko'); bt.disabled = true;
            return api.essai(`Compare avec ${v.nom} : ${ecr(N.m, 3)} et ${ecr(v.m, 3)}.`);
          }
          fini = true; file.splice(place, 0, N); dessine(N); arrivant.classList.add('vet-parti');
          const why = `${[g, N, d].filter(Boolean).map(p => ecr(p.m, 3)).join(` ${croissant ? '&lt;' : '&gt;'} `)}.`;
          if (ok) { sound('flip'); api.bon(why); } else api.faux(why);
          api.continuer();
        }
        const arrivant = h('div', { class: 'vet-arrivant' }, h('p', { class: 'vet-q' }, 'Nouveau patient :'), carte(N, true));
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fo-panneau-q' }, h('small', {}, 'File d’attente'), h('strong', {}, croissant ? 'Ordre croissant : du plus léger au plus lourd' : 'Ordre décroissant : du plus lourd au plus léger')), arrivant, ligne);
        dessine();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vet-file'] = mount;
  MJ.GAMES['vet-file'].masses = masses;   // pour les vérifications
})(window.MJ);
