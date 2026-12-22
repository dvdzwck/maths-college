/* Mini-jeu « Le sauvetage express » (3e · vitesses et débits, partie II : v = d ÷ t et d = v × t).
   Soit on règle la vitesse de Comète pour arriver pile à temps sur le toit, soit on règle la distance du filet là où elle s'arrête.
   Le vol est animé : trop lente, elle n'arrive pas ; trop rapide, elle dépasse le toit. Jeu de réflexion : 8 sauvetages, deux essais chacun. */
(function (MJ) {
  const { h, rand, shuffle, sound } = MJ.U;
  const { nb, duree } = MJ.Vit;
  /* [distance, unité de distance, durée en s, unité de vitesse, vitesse] */
  const VIT = [[30, 'km', 1800, 'km/h', 60], [20, 'km', 900, 'km/h', 80], [45, 'km', 5400, 'km/h', 30], [90, 'km', 5400, 'km/h', 60], [12, 'km', 600, 'km/h', 72], [100, 'm', 5, 'm/s', 20], [150, 'km', 7200, 'km/h', 75], [60, 'km', 2700, 'km/h', 80], [300, 'm', 10, 'm/s', 30], [10, 'km', 1200, 'km/h', 30], [100, 'km', 9000, 'km/h', 40]];
  const DIS = [[40, 'km', 1800, 'km/h', 80], [75, 'km', 4500, 'km/h', 60], [160, 'm', 8, 'm/s', 20], [20, 'km', 600, 'km/h', 120], [30, 'km', 1200, 'km/h', 90], [60, 'km', 5400, 'km/h', 40], [25, 'km', 900, 'km/h', 100], [125, 'm', 5, 'm/s', 25], [6, 'km', 360, 'km/h', 60], [175, 'km', 9000, 'km/h', 70]];

  const explique = ([d, ud, s, uv, v], mode) => {
    const t = uv === 'm/s' ? s : s / 3600, exact = Math.abs(t * 100 - Math.round(t * 100)) < 1e-9, T = duree(s);
    if (!exact) { const k = 3600 / s; return mode === 'v' ? `${T}, c’est ${k} fois moins qu’une heure : ${d} × ${k} = ${v} km/h.` : `${T}, c’est ${k} fois moins qu’une heure : ${v} ÷ ${k} = ${d} km.`; }
    const eq = uv === 'm/s' ? '' : `${T} = ${nb(t)} h. `;
    return mode === 'v' ? `${eq}${d} ÷ ${nb(t)} = ${v} ${uv}.` : `${eq}${v} × ${nb(t)} = ${d} ${ud}.`;
  };

  function mount(root, { art, scoreId, backHref }) {
    let file = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'sh-stage sh-sauvetage', titre: 'Le sauvetage express', bouton: '🦸 À la rescousse !', unite: ['chat sauvé', 'chats sauvés'], titreFin: 'Tous les chats ronronnent !',
      consigne: 'Règle le compteur, puis lance le vol.',
      regles: ['Un chat est coincé sur un toit. Règle la <strong>vitesse</strong> de Comète pour qu’elle arrive exactement à temps : trop lente, le chat saute ; trop rapide, elle dépasse le toit !', 'Parfois, la vitesse est connue : place alors l’immeuble du chat à la bonne <strong>distance</strong>. Tu as deux essais.'],
      tour(api) {
        if (!file.length) { const a = shuffle(VIT).slice(0, 4), b = shuffle(DIS).slice(0, 4); file = a.flatMap((x, i) => [[x, 'v'], [b[i], 'd']]); }
        const [E, mode] = file.shift(), [d, ud, s, uv, v] = E, vise = mode === 'v' ? v : d, u = mode === 'v' ? uv : ud, max = vise > 100 ? 300 : 150;
        let x = 0, essais = 0, vol = false, fini = false;
        const but = mode === 'v' ? 74 : rand(50, 80);      // position du toit (ou de l'arrêt du vol) dans le ciel, en %
        const heros = h('img', { class: 'sh-vole', src: art.img.comete, alt: 'Comète' }), toit = h('div', { class: 'sh-toit' }, h('img', { class: 'sh-chat', src: art.img.chat, alt: 'Un chat sur le toit' }), h('img', { src: art.img.tour, alt: '' }));
        const place = () => { if (mode === 'd') toit.style.left = `${Math.min(88, 8 + (but - 8) * x / d)}%`; };
        const ecran = h('output', { class: 'sh-ecran', 'aria-live': 'polite' });
        const maj = y => { if (vol || fini) return; x = Math.max(0, Math.min(max, y)); ecran.textContent = `${nb(x)} ${u}`; place(); };
        const pas = [50, 10, 5, 1].filter(p => p < 50 || max > 150), bt = p => h('button', { class: `sh-pas${p < 0 ? ' sh-moins' : ''}`, type: 'button', onclick: () => { sound('pop'); maj(x + p); } }, p > 0 ? `+ ${p}` : `− ${-p}`);
        const go = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (vol || fini || api.fini()) return;
          if (!x) { api.info.textContent = mode === 'v' ? 'Comète est à l’arrêt : règle sa vitesse !' : 'Place d’abord l’immeuble du chat.'; return; }
          vol = true; go.disabled = true;
          const ok = x === vise, fin = mode === 'd' ? but : Math.min(108, 8 + (but - 8) * x / v);
          heros.classList.add('sh-lance'); heros.style.left = `${ok ? but - 8 : fin - (mode === 'd' ? 8 : 0)}%`;
          api.plus(1300, () => {
            vol = false;
            if (ok) { fini = true; toit.classList.add('sh-sauve'); api.bon(explique(E, mode)); }
            else if (!essais++) {
              api.essai(mode === 'v' ? (x < v ? 'Trop lente : le temps est écoulé avant le toit.' : 'Trop rapide : elle a dépassé le toit.') : (x < d ? 'Le toit est trop près : elle vole plus loin.' : 'Le toit est trop loin : elle s’arrête avant.'));
              heros.classList.remove('sh-lance'); heros.style.left = ''; go.disabled = false; return;
            } else { fini = true; api.faux(explique(E, mode)); ecran.textContent = `Il fallait ${nb(vise)} ${u}`; }
            go.remove(); api.continuer();
          });
        } }, '🚀 Lancer le vol');
        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'sh-panneau' }, h('small', {}, mode === 'v' ? 'Le chat attend sur le toit' : 'Comète vole, puis s’arrête'),
            h('strong', {}, mode === 'v' ? `${d} ${ud} à parcourir en ${duree(s)}` : `Elle vole à ${v} ${uv} pendant ${duree(s)}`),
            h('span', {}, mode === 'v' ? 'Quelle vitesse faut-il ?' : 'À quelle distance placer l’immeuble ?')),
          h('div', { class: 'sh-ciel' }, h('div', { class: 'sh-sol', 'aria-hidden': 'true' }), toit, heros),
          h('div', { class: 'sh-tableau' }, ecran, h('div', { class: 'sh-pas-zone' }, pas.map(bt), [-1, -10].map(bt), h('button', { class: 'sh-pas sh-moins', type: 'button', onclick: () => maj(0) }, 'Zéro'))), go);
        toit.style.left = `${but}%`; maj(0); if (mode === 'd') toit.style.left = '14%';
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sh-sauvetage'] = mount;
})(window.MJ);
