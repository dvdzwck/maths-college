/* Mini-jeu « La course des animaux » (4e · vitesses, partie II : comparer dans la même unité).
   C'est l'activité d'accroche de la leçon : trois coureurs, trois façons de donner une vitesse (300 m en 10 s, 70 km/h, 1 km en 1 min…).
   L'élève les touche du plus rapide au plus lent : ils montent sur le podium. Jeu de réflexion : 6 courses, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;
  const { nb } = MJ.Vit;
  /* [image, nom, vitesses possibles en km/h] */
  const COUREURS = [['guepard', 'Le guépard', [90, 108]], ['autruche', 'L’autruche', [54, 60, 70, 72]], ['lievre', 'Le lièvre', [36, 45, 54, 60]], ['girafe', 'Braquet la girafe', [30, 36, 45, 50]], ['cycliste', 'Le cycliste', [18, 25, 30, 36]], ['tortue', 'La tortue', [.3, .6]]];

  /* Toutes les écritures d'une vitesse v (km/h) : [texte, conversion expliquée] ; la première est en km/h */
  function formes(v) {
    if (v < 1) return [[`${nb(v * 1000)}\u00a0m en 1\u00a0h`, `${nb(v * 1000)} m = ${nb(v)} km`], [`${nb(v * 1000 / 60)}\u00a0m en 1\u00a0min`, `${nb(v * 1000 / 60)} × 60 = ${nb(v * 1000)} m en 1 h`]];
    const L = [[`${nb(v)}\u00a0km/h`, 'déjà en km/h']];
    if (v % 18 === 0) { const m = v / 3.6; L.push([`${nb(m)}\u00a0m/s`, `${nb(m)} × 3,6 = ${v}`], [`${nb(m * 10)}\u00a0m en 10\u00a0s`, `${nb(m)} m/s, et ${nb(m)} × 3,6 = ${v}`]); }
    if (v % 30 === 0) L.push([`${nb(v / 60)}\u00a0km en 1\u00a0min`, `${nb(v / 60)} × 60 = ${v}`]);
    if (v % 2 === 0) L.push([`${v / 2}\u00a0km en 30\u00a0min`, `${v / 2} × 2 = ${v}`]);
    if (v % 4 === 0 || v === 60) L.push([`${v / 4}\u00a0km en 15\u00a0min`, `${v / 4} × 4 = ${v}`]);
    return L;
  }
  function partie() {
    const L = shuffle(COUREURS).slice(0, 3).map(([img, nom, V]) => ({ img, nom, v: pick(V) }));
    if (new Set(L.map(x => x.v)).size < 3) return partie();
    const direct = pick([0, 1, 2]);                                   // un seul coureur est donné en km/h
    L.forEach((x, i) => { const F = formes(x.v); [x.t, x.why] = i === direct || F.length === 1 ? F[0] : pick(x.v < 1 ? F : F.slice(1)); });
    return L.filter(x => /km\/h/.test(x.t)).length > 1 ? partie() : L;
  }

  function mount(root, { art, scoreId, backHref }) {
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'vl-stage', titre: 'La course des animaux', bouton: '🐆 À vos marques !', unite: ['podium juste', 'podiums justes'], titreFin: 'Tous les podiums sont faits !',
      consigne: 'Touche les coureurs du plus rapide au plus lent.',
      regles: ['Trois coureurs donnent leur vitesse, mais pas dans la même unité. Convertis tout en <strong>km/h</strong> pour comparer.', 'Touche-les du <strong>plus rapide</strong> au <strong>plus lent</strong> : ils montent sur le podium. Repère : 10 m/s = 36 km/h.'],
      tour(api) {
        const L = partie(), ordre = [...L].sort((a, b) => b.v - a.v);
        let rang = 0, rates = 0, fini = false;
        const places = ['1er', '2e', '3e'].map((t, i) => h('div', { class: `vl-place vl-m${i}` }, h('div', { class: 'vl-perche' }), h('b', {}, t)));
        const pousser = x => { const p = places[rang++]; p.firstChild.append(h('img', { src: art.img[x.img], alt: x.nom }), h('small', {}, `${nb(x.v)} km/h`)); x.el.disabled = true; x.el.classList.add('vl-parti'); x.el.querySelector('em').textContent = x.why === 'déjà en km/h' ? x.why : `${x.why}${x.v < 1 ? `, soit ${nb(x.v)} km/h` : ' km/h'}`; };
        const bilan = () => ordre.map(x => `${x.nom} : ${nb(x.v)} km/h`).join(' ; ') + '.';
        const toucher = x => {
          if (fini || api.fini() || x.el.disabled) return;
          if (x === ordre[rang]) {
            pousser(x); sound('pop');
            if (rang < 2) { api.info.textContent = 'Et ensuite, qui est le plus rapide des deux ?'; return; }
            fini = true; pousser(ordre[2]); api.bon(bilan()); return api.continuer();
          }
          x.el.classList.remove('vl-secoue'); void x.el.offsetWidth; x.el.classList.add('vl-secoue');
          if (!rates++) return api.essai(`Il y a plus rapide que ${nb(x.v)} km/h. Convertis chaque vitesse en km/h.`);
          fini = true; while (rang < 3) pousser(ordre[rang]);
          api.faux(bilan()); api.continuer();
        };
        L.forEach(x => { x.el = h('button', { type: 'button', class: 'vl-coureur', onclick: () => toucher(x) }, h('img', { src: art.img[x.img], alt: '' }), h('span', {}, x.nom), h('strong', {}, x.t), h('em', {})); });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'vl-coureurs' }, L.map(x => x.el)), h('div', { class: 'vl-podium' }, places[1], places[0], places[2]), MJ.Velo.echo(api));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vl-animaux'] = mount;
  Object.assign(mount, { partie, formes });
})(window.MJ);
