/* Mini-jeu « La livraison à scooter » (4e · fractions, partie II : additionner et soustraire).
   L'avenue est une droite graduée, la pizzeria est à 0. Le scooter part d'une adresse, puis avance (+) ou recule (−) :
   on place le drapeau sur l'adresse d'arrivée. Les graduations donnent le dénominateur commun.
   Jeu de réflexion : 8 livraisons sans chrono, deux essais. */
(function (MJ) {
  const { h, sound } = MJ.U;
  const O = '#4a1d12', large = () => (innerWidth < 620 ? 430 : 760);   // avenue plus courte (donc dessinée plus grand) sur téléphone

  /* a : départ, b : trajet (positif), s : sens, D : dénominateur commun, [min, max] : bouts de l'avenue */
  function tirer() {
    const P = MJ.Piz;
    for (;;) {
      const { a, b, s, r } = P.tirerSom(true);
      if (b[0] < 0) continue;
      const D = P.ppcm(a[1], b[1]), min = Math.min(-1, Math.floor(Math.min(P.val(a), P.val(r)))), max = Math.max(1, Math.ceil(Math.max(P.val(a), P.val(r))));
      if (D > 12 || max - min > 3 || (max - min) * D > 30) continue;
      return { a, b, s, r, D, min, max, i0: a[0] * D / a[1] - min * D, fin: r[0] * D / r[1] - min * D, nb: (max - min) * D };
    }
  }

  function dessin(E, pos, { fini = false, img, chemin = pos } = {}) {
    const W = large(), fs = 20, k = (W - 90) / E.nb, x = i => 45 + i * k, y = 176, HT = 250;
    let s = `<rect width="${W}" height="${HT}" fill="#ffe7bd"/><rect y="${y - 14}" width="${W}" height="28" fill="#8d8f96"/><path d="M0 ${y}H${W}" stroke="#fff" stroke-width="3" stroke-dasharray="16 12"/>`;
    for (let i = 0; i <= E.nb; i++) {
      const e = i / E.D + E.min, entier = i % E.D === 0;
      s += `<path d="M${x(i).toFixed(1)} ${y + 14}v${entier ? 24 : 13}" stroke="${O}" stroke-width="${entier ? 5 : 3}"/>`;
      if (entier) s += `<text class="pz-svg-txt" x="${x(i)}" y="${y + 40 + fs * .8}" text-anchor="middle" font-size="${fs + 4}"${e ? '' : ' fill="#c8321f"'}>${String(e).replace('-', '−')}</text>`;
    }
    const x0 = x(-E.min * E.D);
    s += `<path d="M${x0 - 24} ${y - 14}v-30l24 -20 24 20v30z" fill="#c8321f" stroke="${O}" stroke-width="4" stroke-linejoin="round" opacity=".85"/>`;
    s += `<circle cx="${x(E.i0)}" cy="${y}" r="9" fill="#fff" stroke="${O}" stroke-width="4"/><text class="pz-svg-txt" x="${Math.min(W - 70, Math.max(70, x(E.i0)))}" y="24" text-anchor="middle" font-size="${fs}">départ</text><path d="M${x(E.i0)} 32V${y - 14}" stroke="${O}" stroke-width="2.5" stroke-dasharray="5 6"/>`;
    if (fini) s += `<path d="M${x(E.i0)} ${y}H${x(E.fin)}" stroke="#2f7d3b" stroke-width="10" stroke-linecap="round"/><path d="M${x(E.fin)} ${y}V60" stroke="${O}" stroke-width="4"/><path d="M${x(E.fin)} 60l34 13-34 13z" fill="#2f7d3b" stroke="${O}" stroke-width="3"/>`;
    if (!fini) s += `<path d="M${x(pos)} ${y + 8}V72" stroke="${O}" stroke-width="5"/><path d="M${x(pos)} 72l36 14-36 14z" fill="#ffcf5c" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`;
    s += `<image class="pz-scoot" href="${img}" x="-26" y="${y - 84}" width="52" height="84" transform="translate(${x(chemin).toFixed(1)} 0)"/>`;
    return `<svg viewBox="0 0 ${W} ${HT}" role="img" aria-label="Avenue graduée de ${E.min} à ${E.max}, partagée en ${E.D} parties égales par unité">${s}</svg>`;
  }

  function mount(root, { art, scoreId, backHref }) {
    const P = MJ.Piz; let raf = 0;
    const demonte = MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'pz-stage', titre: 'La livraison à scooter', bouton: '🛵 En selle !', titreFin: 'Toutes les pizzas sont livrées !', unite: ['livraison réussie', 'livraisons réussies'],
      consigne: 'Calcule, puis place le drapeau sur l’adresse d’arrivée.',
      regles: ['La pizzeria est à l’adresse <strong>0</strong> d’une avenue graduée. Le signe <strong>+</strong> fait avancer le scooter vers la droite, le signe <strong>−</strong> le fait reculer vers la gauche.', 'Mets les deux fractions au même dénominateur, puis place le drapeau : touche l’avenue ou utilise les flèches. Tu as deux essais.'],
      tour(api) {
        const E = tirer(); let pos = -E.min * E.D, essais = 0, fait = false;
        const vue = h('div', { class: 'pz-avenue' }), op = P.calc(P.ecr(E.a), E.s > 0 ? '+' : '−', P.ecr(E.b));
        const trace = () => { vue.innerHTML = dessin(E, pos, { img: art.img.scooter, chemin: E.i0 }); };
        const aller = i => { if (fait || api.fini()) return; pos = Math.max(0, Math.min(E.nb, i)); trace(); };
        vue.addEventListener('pointerdown', e => { const b = vue.getBoundingClientRect(), W = large(); aller(Math.round(((e.clientX - b.left) / b.width * W - 45) / ((W - 90) / E.nb))); });
        const fl = (t, d, dit) => h('button', { class: 'pz-rond', type: 'button', 'aria-label': dit, onclick: () => { aller(pos + d); sound('flip'); } }, t);
        const ok = h('button', { class: 'btn', type: 'button', onclick: valider }, '🍕 Livrer ici'), boutons = h('div', { class: 'pz-boutons' }, fl('◀', -1, 'Une graduation à gauche'), ok, fl('▶', 1, 'Une graduation à droite'));
        function valider() {
          if (fait || api.fini()) return;
          if (pos === E.i0) { api.info.textContent = 'Le drapeau est encore au départ : déplace-le.'; return; }
          const juste = pos === E.fin;
          if (!juste && !essais++) return api.essai(`Une graduation, c’est ${P.ecr([1, E.D])}. Écris ${P.ecr(E.b)} avec le dénominateur ${E.D}, puis ${E.s > 0 ? 'avance' : 'recule'}.`);
          fait = true; boutons.remove();
          const t0 = performance.now(), duree = 900;
          (function roule(t) {
            if (!vue.isConnected) return;
            const q = Math.min(1, Math.max(0, (t - t0) / duree)); vue.innerHTML = dessin(E, pos, { fini: true, img: art.img.scooter, chemin: E.i0 + (E.fin - E.i0) * q });
            if (q < 1) raf = requestAnimationFrame(roule);
          })(t0);
          const why = `${P.etSom(E.a, E.b, E.s)}.`;
          juste ? api.bon(why) : api.faux(why);
          api.continuer();
        }
        trace();
        api.stage.replaceChildren(h('div', { class: 'pz-ligne' }, h('img', { class: 'pz-perso', src: art.img.chat, alt: '' }), h('div', { class: 'pz-bon', html: `<small>Le scooter est à l’adresse ${P.ecr(E.a)} et ${E.s > 0 ? 'avance' : 'recule'} de ${P.ecr(E.b)}.</small><strong>${op} = ?</strong>` })), vue, h('p', { class: 'pz-aide', html: `Chaque unité est partagée en ${E.D} graduations.` }), boutons, P.echo(api));
      }
    });
    return () => { cancelAnimationFrame(raf); demonte(); };
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pz-scooter'] = mount;
  MJ.GAMES['pz-scooter'].tirer = tirer;   // pour les vérifications
})(window.MJ);
