/* Mini-jeu « La machine à grandir » (3e · chapitre 16, partie III). Jeu de réflexion : 8 dinosaures sans chrono.
   Un bébé devient adulte (ou une statue devient figurine) sans changer de forme. Pour chaque grandeur (griffe, empreinte, masse…),
   l'élève choisit d'abord le bon levier (× k, × k², × k³), puis tape le résultat. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { dinos, fmt, fr, K } = MJ.Sol;
    /* e : exposant de k ; u : unité ; pourquoi : à quel type de grandeur on a affaire */
    const GRANDEURS = [
      { n: 'la longueur d’une griffe', u: 'cm', e: 1 }, { n: 'la longueur de la queue', u: 'cm', e: 1 }, { n: 'le tour de cou', u: 'cm', e: 1 },
      { n: 'l’aire d’une empreinte', u: 'cm²', e: 2 }, { n: 'l’aire de la peau', u: 'dm²', e: 2 }, { n: 'la quantité de crème solaire pour toute la peau', u: 'mL', e: 2 },
      { n: 'la masse', u: 'kg', e: 3 }, { n: 'le volume de l’estomac', u: 'L', e: 3 }, { n: 'le volume de la tête', u: 'dm³', e: 3 }
    ];
    const GENRE = ['', 'C’est une longueur : on multiplie par k.', 'Cela dépend d’une aire : on multiplie par k².', 'Cela dépend du volume : on multiplie par k³.'];
    const RAPPORTS = [[2, 1], [2, 1], [3, 1], [3, 1], [5, 1], [10, 1], [1, 2], [1, 3], [1, 10]], PUI = ['', 'k', 'k²', 'k³'];
    let sac = [];
    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'dn-stage dn-machine', titre: 'La machine à grandir', bouton: '⚙️ Allumer la machine',
      consigne: 'Actionne le bon levier, puis calcule.', unite: ['réglage réussi', 'réglages réussis'], titreFin: 'Quelle croissance !',
      regles: ['Le bébé devient un géant de <strong>même forme</strong> : c’est un agrandissement de rapport k. (La machine sait aussi rétrécir !)', 'Longueur, aire ou volume ? Tire le bon levier, puis tape le résultat. La masse suit le volume.'],
      tour(api) {
        if (!sac.length) { const g = e => shuffle(GRANDEURS.filter(x => x.e === e)); sac = shuffle([...g(1).slice(0, 2), ...g(2), ...g(3)]); }
        const G = sac.pop(), [p, q] = pick(RAPPORTS), m = pick([1, 2, 3]), a = q === 1 ? m : q * m, b = p * m, k = p / q, tour = () => this.tour(api);
        const x = q === 1 ? pick([2, 3, 4, 5, 10]) : q ** G.e * pick([1, 2, 3, 5]), bon = Math.round(x * k ** G.e * 1e6) / 1e6, kE = fr(p ** G.e, q ** G.e);
        let fait = false;
        const calcul = `${K} = ${b} ÷ ${a} = ${fr(p, q)}. ${GENRE[G.e]} ${fmt(x)} × ${kE} = ${fmt(bon)} ${G.u}.`;
        const rate = () => { fait = true; api.faux(calcul); api.plus(5600, tour); };
        const leviers = [1, 2, 3].map(e => h('button', { class: 'dn-levier', type: 'button', html: `× ${PUI[e].replace('k', K)}`, onclick: () => {
          if (fait || api.fini() || !saisie.hidden) return;
          leviers.forEach(l => { l.disabled = true; });
          if (e === G.e) { leviers[e - 1].classList.add('ok'); sound('pop'); api.info.innerHTML = `Bon levier ! ${GENRE[G.e]} À toi de calculer.`; saisie.hidden = false; champ.focus({ preventScroll: true }); }
          else { leviers[e - 1].classList.add('ko'); leviers[G.e - 1].classList.add('ok'); rate(); }
        } }));
        const champ = h('input', { class: 'q-trou', size: 7, autocomplete: 'off', inputmode: 'text', 'aria-label': `Résultat en ${G.u}` });
        const ok = h('button', { class: 'btn', type: 'button', onclick: valider }, 'Valider');
        const saisie = h('div', { class: 'dn-saisie', hidden: true }, h('span', {}, `${fmt(x)} ${G.u} →`), champ, h('span', {}, G.u), ok);
        champ.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); valider(); } });
        function valider() {
          if (fait || api.fini()) return;
          if (!champ.value.trim()) { api.info.textContent = 'Tape le résultat avant de valider.'; return; }
          const n = MJ.Sol.nombre(bon).check(champ.value.trim().replace(/\s*(kg|ml|l|[cd]?m\s*(²|³|\^?[23])?)$/i, ''));
          ok.disabled = true; champ.readOnly = true; champ.classList.add(n.ok ? 'ok' : 'ko');
          if (n.ok) { fait = true; api.bon(calcul); api.plus(2400, tour); } else rate();
        }
        const img = pick([art.img.trex, art.img.trex, art.img.trexMarche]);
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'dn-cartel', html: `<strong>Avant : ${G.n} est de ${fmt(x)} ${G.u}</strong><small>Et après la machine ?</small>` }),
          h('div', { class: 'dn-etabli', html: dinos({ h: a, t: `${a} m` }, { h: b, t: `${b} m` }, img) + `<p class="dn-leg">Hauteur : ${a} m avant, ${b} m après.</p>` }),
          h('div', { class: 'dn-leviers' }, leviers), saisie);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.dncroissance = mount;
})(window.MJ);
