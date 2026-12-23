/* Mini-jeu « Le miroir du bassin » (5e · symétries, parties I et II).
   Un animal et son image dans le bassin : symétrie par rapport à (d), par rapport à O, ou aucune des deux ?
   Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const { VIOLET, ROUGE } = MJ.Sym;
  const REPONSES = [['axe', 'symétrie<br>d’axe (d)'], ['centre', 'symétrie<br>de centre O'], ['aucune', 'aucune<br>des deux']];
  const WHY = {
    axe: 'Les deux se superposent en pliant le long de (d) : symétrie axiale.', centre: 'Un demi-tour autour de O les superpose : symétrie centrale.',
    placeAxe: 'Il est à la place du reflet, mais il n’est pas retourné : le pliage ne marche pas.', placeCentre: 'Il est de l’autre côté de O, mais il n’a pas fait de demi-tour.', quart: 'Il a tourné d’un quart de tour seulement, pas d’un demi-tour.'
  };
  const W = 560, H = 300, CX = W / 2, CY = H / 2, T = 112;

  /* L'animal de départ est centré en (x, y) et penché de rot degrés ; l'image dépend du type */
  function dessin(art, type, nom, x, y, rot) {
    const bete = `<g transform="translate(${x} ${y}) rotate(${rot})"><image href="${art.img[nom]}" x="${-T / 2}" y="${-T / 2}" width="${T}" height="${T}"/></g>`;
    const X = 2 * CX - x, Y = 2 * CY - y;
    const im = {
      axe: `<g transform="translate(${2 * CX} 0) scale(-1 1)">${bete}</g>`, centre: `<g transform="rotate(180 ${CX} ${CY})">${bete}</g>`,
      placeAxe: `<g transform="translate(${X - x} 0)">${bete}</g>`, placeCentre: `<g transform="translate(${X - x} ${Y - y})">${bete}</g>`,
      quart: `<g transform="translate(${X - x} ${Y - y}) rotate(90 ${x} ${y})">${bete}</g>`
    }[type];
    return `<svg class="jk-miroir" viewBox="0 0 ${W} ${H}" role="img" aria-label="Un animal et son image, de part et d’autre de l’axe (d) et du point O"><rect width="${W}" height="${H}" fill="#a5dfe0"/>
      <g fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"><ellipse cx="${x}" cy="${y}" rx="78" ry="58"/><ellipse cx="${X}" cy="${type === 'axe' || type === 'placeAxe' ? y : Y}" rx="78" ry="58"/></g>
      <path d="M${CX} 6 V${H - 6}" stroke="${VIOLET}" stroke-width="4" stroke-dasharray="11 7"/><text x="${CX + 22}" y="26" font-size="21" class="cf-nom jk-t" fill="${VIOLET}" text-anchor="middle">(d)</text>
      ${bete}${im}<path d="M${CX - 9} ${CY - 9} l18 18 M${CX + 9} ${CY - 9} l-18 18" stroke="${ROUGE}" stroke-width="5" stroke-linecap="round"/><text x="${CX + 22}" y="${CY + 8}" font-size="23" class="cf-nom jk-t" fill="${ROUGE}" text-anchor="middle">O</text></svg>`;
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Foire.jeu(root, {
      scoreId, backHref, classe: 'jk-stage', titre: 'Le miroir du bassin', bouton: '🎏 Regarder dans l’eau', titreTemps: 'Le soleil se couche !',
      consigne: 'Quelle symétrie superpose les deux animaux ?', unite: ['reflet reconnu', 'reflets reconnus'], seuils: [8, 15],
      regles: ['Regarde l’animal et son image dans le bassin. <strong>Pliage</strong> le long de (d) ou <strong>demi-tour</strong> autour de O ?', 'Attention aux pièges : parfois, ce n’est <strong>aucune des deux</strong> !'],
      tour(api) {
        if (!sac.length) sac = shuffle(['axe', 'axe', 'axe', 'centre', 'centre', 'centre', 'placeAxe', 'placeCentre', 'quart']);
        const type = sac.pop(), bon = type === 'axe' || type === 'centre' ? type : 'aucune';
        const gauche = Math.random() < .5, x = gauche ? 130 : W - 130, y = pick([CY - 62, CY + 62]);
        const boutons = REPONSES.map(([id, nom]) => {
          const bt = h('button', { class: 'fo-rep', type: 'button', 'data-id': id, html: nom });
          bt.addEventListener('click', () => {
            if (api.fini() || bt.disabled) return;
            boutons.forEach(b => { b.disabled = true; if (b.dataset.id === bon) b.classList.add('fo-bon'); });
            const ok = id === bon;
            if (!ok) bt.classList.add('fo-mauvais');
            if (ok) api.bon(''); else api.faux(WHY[type]);
            api.plus(ok ? 550 : 2800, () => this.tour(api));
          });
          return bt;
        });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'jk-plan', html: dessin(art, type, pick(['koi', 'koi', 'grenouille', 'poisson']), x, y, pick([0, 0, 25, -25])) }), h('div', { class: 'fo-choix jk-trois' }, boutons));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['jk-reflet'] = mount;
})(window.MJ);
