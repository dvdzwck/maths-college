/* Mini-jeu « Le pliage du papillon » (5e · symétries, axe de symétrie d'une figure).
   On fait tourner la ligne de pli sur une feuille découpée, puis on plie : si les deux moitiés se superposent, c'est un axe de symétrie.
   Certaines figures n'en ont aucun. Série de 8 figures sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const RAD = Math.PI / 180;
  const PAPILLON = `<g stroke="#1f3a3d" stroke-width="3" stroke-linejoin="round"><path d="M50 46 C30 8 6 10 8 30 C9 46 30 54 50 52 Z M50 46 C70 8 94 10 92 30 C91 46 70 54 50 52 Z" fill="#ff8fab"/><path d="M50 52 C28 52 14 66 22 80 C30 92 46 76 50 58 Z M50 52 C72 52 86 66 78 80 C70 92 54 76 50 58 Z" fill="#ffc9de"/><circle cx="24" cy="30" r="6" fill="#ffd43b"/><circle cx="76" cy="30" r="6" fill="#ffd43b"/><path d="M50 36 V76" stroke-width="7" stroke-linecap="round"/><path d="M50 36 Q44 24 38 22 M50 36 Q56 24 62 22" fill="none"/></g>`;
  /* Directions des axes, en degrés (0 : horizontal, 90 : vertical) ; pivot : point commun aux axes */
  const tous = (n, a0 = 90) => Array.from({ length: n }, (_, i) => (a0 + i * 180 / n) % 180);
  const AXES = {
    'carré': tous(4), 'rectangle': tous(2), 'losange': tous(2), 'triangle équilatéral': tous(3), 'triangle isocèle': [90], 'cœur': [90], 'étoile à cinq branches': tous(5),
    'hexagone régulier': tous(6), 'fleur à cinq pétales': tous(5), 'fleur à six pétales': tous(6), 'éventail': [90], 'sens interdit': tous(2), 'flèche': [90], 'trapèze isocèle': [90]
  };
  const SANS = ['parallélogramme', 'triangle quelconque', 'hélice à deux pales', 'moulin à trois pales', 'moulin à quatre pales'];
  const PIVOTS = { 'triangle équilatéral': [50, 62], 'triangle quelconque': [43, 61] };
  const ecart = (a, b) => { const d = Math.abs(a - b) % 180; return Math.min(d, 180 - d); };
  let numero = 0;

  function mount(root, { art, scoreId, backHref }) {
    let liste = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'rj-stage', titre: 'Le pliage du papillon', bouton: '🦋 Plier le papier', titreFin: 'Tous les papiers sont pliés !', unite: ['pliage réussi', 'pliages réussis'],
      consigne: 'Tourne la ligne de pli, puis plie le papier.',
      regles: ['Fais tourner la ligne violette, puis plie : si les deux moitiés se superposent, la ligne est un <strong>axe de symétrie</strong>.', 'Attention, certaines figures n’ont <strong>aucun axe</strong> de symétrie.'],
      tour(api) {
        const S = MJ.Sym;
        if (!liste.length) liste = [{ un: 'un papillon', axes: [90], pivot: [50, 50], dessin: PAPILLON }, ...shuffle([...shuffle(SANS).slice(0, 2), ...shuffle(Object.keys(AXES)).slice(0, 5)]).map(n => ({ un: S.FIGURES[n].un, axes: AXES[n] || [], pivot: PIVOTS[n] || [50, 50], dessin: S.FIGURES[n].dessin }))];
        const f = liste.shift(), tourne = pick([-45, -30, -15, 0, 15, 30, 45, 60]), axes = f.axes.map(a => (a + tourne + 360) % 180), [px, py] = f.pivot;
        let angle, essais = 0, occupe = false;
        do angle = rand(0, 35) * 5; while (axes.some(a => ecart(a, angle) < 15));
        const id = `jkp${++numero}`, corps = `<g transform="rotate(${tourne} ${px} ${py})">${f.dessin}</g>`;
        const plan = h('div', { class: 'rj-plan jk-pli' });
        /* s : 1 = à plat, −1 = moitié rabattue de l'autre côté de la ligne */
        function dessiner(s = 1, c = S.VIOLET) {
          const moitie = bas => `<rect x="-150" y="${bas ? 0 : -150}" width="300" height="150" transform="translate(${px} ${py}) rotate(${angle})"/>`;
          plan.innerHTML = `<svg viewBox="${px - 72} ${py - 72} 144 144" role="img" aria-label="${f.un} et une ligne de pli"><defs><clipPath id="${id}a">${moitie(true)}</clipPath><clipPath id="${id}b">${moitie(false)}</clipPath></defs>
            ${s < 1 ? `<g opacity=".18">${corps}</g>` : ''}<g clip-path="url(#${id}a)">${corps}</g>
            <g transform="translate(${px} ${py}) rotate(${angle}) scale(1 ${s}) rotate(${-angle}) translate(${-px} ${-py})"${s < 1 ? ' class="jk-rabat"' : ''}><g clip-path="url(#${id}b)">${corps}</g></g>
            <line x1="-68" x2="68" y1="0" y2="0" transform="translate(${px} ${py}) rotate(${angle})" stroke="${c}" stroke-width="2.6" stroke-dasharray="6 3" stroke-linecap="round"/></svg>`;
        }
        const curseur = h('input', { type: 'range', min: 0, max: 179, step: 1, value: angle, 'aria-label': 'Direction de la ligne de pli', oninput: () => { if (!occupe) { angle = +curseur.value; dessiner(); } } });
        const viser = e => {
          if (occupe) return;
          const r = plan.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
          if (Math.hypot(x, y) < 12) return;
          angle = (Math.round(Math.atan2(y, x) / RAD) + 360) % 180; curseur.value = angle; dessiner();
        };
        plan.addEventListener('pointerdown', e => { plan.setPointerCapture(e.pointerId); viser(e); });
        plan.addEventListener('pointermove', e => { if (plan.hasPointerCapture(e.pointerId)) viser(e); });
        function animer(de, vers, apres) {
          const t0 = performance.now();
          (function pas(t) {
            if (api.fini()) return;
            const k = Math.min(1, Math.max(0, (t - t0) / 800));
            dessiner(de + (vers - de) * (1 - Math.cos(Math.PI * k)) / 2);
            k < 1 ? requestAnimationFrame(pas) : apres();
          })(t0);
        }
        const bilan = `${S.maj1(f.un)} a ${S.nbAxes(axes.length)} de symétrie.`;
        function finir(ok) { boutons.remove(); reglage.remove(); ok ? api.bon(bilan) : api.faux(bilan); api.continuer(); }
        function plier() {
          if (occupe || api.fini()) return;
          occupe = true;
          const a = axes.find(x => ecart(x, angle) <= 4);
          if (a != null) { angle = a; return animer(1, -1, () => finir(true)); }
          animer(1, -1, () => {
            if (essais++) return api.plus(900, () => { if (axes.length) { angle = axes[0]; animer(1, -1, () => finir(false)); } else { dessiner(); finir(false); } });
            api.essai('Les deux moitiés ne se superposent pas.');
            api.plus(1100, () => animer(-1, 1, () => { occupe = false; dessiner(); }));
          });
        }
        function aucun() {
          if (occupe || api.fini()) return;
          if (!axes.length) { occupe = true; return finir(true); }
          if (!essais++) return api.essai('Cette figure a au moins un axe de symétrie.');
          occupe = true; angle = axes[0]; animer(1, -1, () => finir(false));
        }
        const reglage = h('label', { class: 'rj-regle' }, 'Tourner le pli', curseur);
        const boutons = h('div', { class: 'rj-boutons' }, h('button', { class: 'btn', type: 'button', onclick: plier }, 'Plier'), h('button', { class: 'btn ghost', type: 'button', onclick: aucun }, 'Aucun axe'));
        api.stage.replaceChildren(h('div', { class: 'rj-ligne' }, plan, h('img', { class: 'rj-perso', src: art.img.kimono, alt: '' })), reglage, boutons);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['jk-pliage'] = mount;
})(window.MJ);
