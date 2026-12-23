/* Mini-jeu « Vrai reflet ou imposteur ? » (6e · symétrie axiale, partie I).
   Un objet du carnaval et son image de l'autre côté de l'axe (d) : sont-ils vraiment symétriques ? Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand } = MJ.U;
  const W = 600, H = 330, PAS = 30;
  /* largeur, hauteur, nom et inclinaison de chaque image */
  const OBJETS = { perroquet: [70, 142, 'Le perroquet'], trompette: [150, 97, 'La trompette'], maracas: [112, 112, 'Les maracas', 35], petard: [118, 118, 'Le pétard à confettis'] };
  const POURQUOI = {
    ok: 'En pliant le long de $(d)$, les deux images se superposent.', glisse: 'L’image a seulement glissé : elle n’est pas retournée.', loin: 'Les deux images ne sont pas à la même distance de $(d)$.',
    decale: 'Les deux images ne sont pas en face l’une de l’autre.', tournee: 'L’image a fait un demi-tour : ce n’est pas un reflet.'
  };
  let avant = '';

  function tirer() {
    const quoi = pick(['ok', 'ok', 'ok', 'glisse', 'glisse', 'loin', 'decale', 'tournee']), vert = Math.random() < .6;
    const nom = pick(Object.keys(OBJETS).filter(n => vert || n !== 'perroquet')), sens = pick([-1, 1]);
    return { quoi, vert, nom, sens, ecart: vert ? rand(4, 5) * PAS : rand(85, 90), long: vert ? rand(155, 175) : rand(200, 400), premier: pick([-1, 1]), ok: quoi === 'ok' };
  }

  function dessin(art, E, fini) {
    const { VIOLET } = MJ.Sym, [l, g, , a = 0] = OBJETS[E.nom], k = E.vert ? 1 : Math.min(1, 118 / g);
    const im = `<image href="${art.img[E.nom]}" x="${-l * k / 2}" y="${-g * k / 2}" width="${l * k}" height="${g * k}" transform="rotate(${a})"/>`;
    const c = E.vert ? W / 2 : H / 2, A = c + E.premier * E.ecart, B = 2 * c - A;
    const place = (u, v, tr = '') => `<g transform="translate(${E.vert ? `${u} ${v}` : `${v} ${u}`})${tr}">${im}</g>`;
    const miroir = E.vert ? ' scale(-1 1)' : ' scale(1 -1)', dep = 2 * PAS;
    const versBord = B > c ? 1 : -1;   // « loin » : on s'écarte de l'axe si la place existe, sinon on s'en approche
    const faux = { ok: [B, E.long, miroir], glisse: [B, E.long, ''], loin: [B + (E.vert ? versBord * 55 : -versBord * 34), E.long, miroir], decale: [B, E.long + E.sens * (E.vert ? 62 : 80), miroir], tournee: [B, E.long, ' rotate(180)'] }[E.quoi];
    let gr = '';
    for (let x = PAS / 2 + (W / 2 - PAS / 2) % PAS; x < W; x += PAS) gr += `M${x} 0 V${H} `;
    for (let y = (H / 2) % PAS; y < H; y += PAS) gr += `M0 ${y} H${W} `;
    const axe = E.vert ? `M${c} 6 V${H - 6}` : `M6 ${c} H${W - 6}`;
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${OBJETS[E.nom][2]} et une image de l’autre côté de l’axe (d)"><path d="${gr}" stroke="#eadff2" stroke-width="1.5"/>${place(A, E.long)}${fini && !E.ok ? `<g opacity=".25">${place(...faux)}</g><g class="ca-vrai">${place(B, E.long, miroir)}</g>` : place(...faux)}
      <path d="${axe}" stroke="${VIOLET}" stroke-width="6" stroke-linecap="round"/><text x="${E.vert ? c + 26 : W - 26}" y="${E.vert ? 26 : c - 12}" text-anchor="middle" font-size="24" fill="${VIOLET}" class="cf-nom jk-t">(d)</text></svg>`;
  }

  function mount(root, { art, scoreId, backHref }) {
    const { T } = MJ.Ciel;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'ca-stage', titre: 'Vrai reflet ou imposteur ?', bouton: '🎭 Démasquer les imposteurs', titreTemps: 'Fin de la parade !', unite: ['reflet bien jugé', 'reflets bien jugés'], seuils: [9, 16],
      consigne: T('Les deux images sont-elles symétriques par rapport à $(d)$ ?'),
      regles: ['Imagine que tu plies l’écran le long de l’axe <strong>(d)</strong>. Les deux images se superposent ? C’est un <strong>vrai reflet</strong>.', 'Attention aux imposteurs : image qui a <strong>glissé</strong> sans se retourner, trop <strong>loin</strong>, <strong>décalée</strong> ou à l’envers !'],
      tour(api) {
        let E; do E = tirer(); while (E.nom + E.quoi === avant); avant = E.nom + E.quoi;
        const zone = h('div', { class: 'ca-zone', html: dessin(art, E) }), why = T(POURQUOI[E.quoi]);
        const bts = [[true, '✔ Vrai reflet'], [false, '✘ Imposteur']].map(([k, t]) => h('button', { class: 'fo-rep', type: 'button', 'data-k': k, onclick: () => repondre(k) }, t));
        function repondre(k) {
          if (api.fini() || bts[0].disabled) return;
          const ok = k === E.ok;
          bts.forEach((b, i) => { b.disabled = true; const v = i === 0; if (v === E.ok) b.classList.add('fo-bon'); else if (v === k) b.classList.add('fo-mauvais'); });
          zone.innerHTML = dessin(art, E, true);
          ok ? api.bon(why) : api.faux(why);
          api.suivant(ok ? 1200 : 3000);
        }
        api.stage.replaceChildren(zone, h('div', { class: 'fo-choix ca-duo' }, bts));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ca-reflet'] = mount;
  Object.assign(MJ.GAMES['ca-reflet'], { tirer, dessin });   // pour les vérifications
})(window.MJ);
