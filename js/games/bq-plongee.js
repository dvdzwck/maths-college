/* Mini-jeu « La plongée de Flocon » (5e · nombres relatifs, partie I : signe, distance à zéro, opposé).
   Le niveau de la mer est l'altitude 0. Un message donne un indice (situation, opposé, distance à zéro, devinette) :
   l'élève place Flocon à la bonne altitude sur une échelle verticale. Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { ecr } = MJ.Rel;
  const N = 6, PX = 33, HAUT = 26, W = 420, H = 2 * HAUT + 2 * N * PX;      // échelle de −6 à 6, un cran tous les 0,5
  const Y = m => HAUT + (N - m / 1000) * PX;

  /* { t : l'indice, m : altitude attendue (millièmes), why, ami: [image, altitude] (animal de repère) } */
  const demi = () => rand(1, 5) * 1000 + pick([0, 500]);
  const GENS = [
    () => { const m = demi(); return { t: `Flocon plonge à ${ecr(m)} m <strong>sous</strong> le niveau de la mer.`, m: -m, why: `Sous la mer, l’altitude est négative : ${ecr(-m)}.` }; },
    () => { const m = demi(); return { t: `Flocon grimpe sur un bloc de glace, à ${ecr(m)} m <strong>au-dessus</strong> de la mer.`, m, why: `Au-dessus de la mer, l’altitude est positive : ${ecr(m)}.` }; },
    () => { const m = -demi(); return { t: 'L’altitude de Flocon est l’<strong>opposé</strong> de celle du phoque.', m: -m, ami: ['phoque', m], why: `Le phoque est à ${ecr(m)}. L’opposé de ${ecr(m)} est ${ecr(-m)}.` }; },
    () => { const m = demi(); return { t: `L’altitude de Flocon est l’<strong>opposé</strong> de ${ecr(m)}.`, m: -m, why: `Même distance à zéro, signe contraire : ${ecr(-m)}.` }; },
    () => { const m = demi(), n = Math.random() < .7; return { t: `Distance à zéro : <strong>${ecr(m)}</strong>. Signe : <strong>${n ? '−' : '+'}</strong>.`, m: n ? -m : m, why: `Le signe puis la distance à zéro : ${ecr(n ? -m : m)}.` }; },
    () => { const a = rand(2, 6); return { t: `Ma distance à zéro est ${a} et je suis <strong>inférieur à 1</strong>.`, m: -a * 1000, why: `${a} et −${a} sont à la distance ${a} de zéro ; seul −${a} est inférieur à 1.` }; },
    () => { const a = rand(1, 5); return { t: `Je suis un <strong>entier</strong> compris entre −${a},8 et −${a - 1},9.`, m: -a * 1000, why: `−${a},8 &lt; −${a} &lt; −${a - 1},9.` }; },
    () => { const a = rand(1, 5); return { t: `Je suis le <strong>plus grand entier</strong> inférieur à −${a},3.`, m: -(a + 1) * 1000, why: `−${a} est plus grand que −${a},3. Il faut descendre jusqu’à −${a + 1}.` }; },
    () => { const m = demi() > 3000 ? 3500 : 2500; return { t: `Flocon et l’orque ont la <strong>même distance à zéro</strong>, mais pas la même altitude.`, m, ami: ['orque', -m], why: `L’orque est à ${ecr(-m)}. L’autre nombre à la même distance de zéro est ${ecr(m)}.` }; },
    () => ({ t: 'Je n’ai <strong>pas de signe</strong> et je suis mon propre opposé.', m: 0, why: 'C’est 0 : le niveau de la mer.' })
  ];

  function scene(art, m, ami, bon) {
    const pos = (n, x, a, t) => `<image href="${art.img[n]}" x="${x - t / 2}" y="${Y(a) - t / 2}" width="${t}" height="${t}"/>`;
    let s = `<svg class="bq-mer" viewBox="0 0 ${W} ${H}" role="img" aria-label="Échelle des altitudes, de −6 à 6 mètres. Flocon est à ${ecr(m)}"><rect width="${W}" height="${H}" fill="#d9f2ff"/><rect y="${Y(0)}" width="${W}" height="${H - Y(0)}" fill="#3a93cf"/><rect y="${Y(-3000)}" width="${W}" height="${H - Y(-3000)}" fill="#256fae"/>
      <path d="M150 ${Y(0)}V${Y(4600)}L184 ${Y(5700)}L236 ${Y(3600)}L290 ${Y(4200)}L330 ${Y(0)}Z" fill="#fff" opacity=".75"/><path d="M130 ${Y(0)}H350L300 ${Y(-3600)}L240 ${Y(-5300)}L170 ${Y(-3000)}Z" fill="#bfe6fb" opacity=".35"/>
      <path d="M0 ${Y(0)}H${W}" stroke="#fff" stroke-width="4" stroke-dasharray="14 7"/><rect x="0" y="0" width="82" height="${H}" fill="#fff"/><path d="M76 ${HAUT - 14}V${H - HAUT + 14}" stroke="#12304f" stroke-width="4"/>`;
    for (let i = -2 * N; i <= 2 * N; i++) s += `<path d="M76 ${Y(i * 500)}h${i % 2 ? -8 : -16}" stroke="#12304f" stroke-width="${i % 2 ? 2 : 3}"/>`;
    for (let i = -N; i <= N; i++) s += `<text class="bq-num" x="54" y="${Y(i * 1000) + 6}" text-anchor="end">${ecr(i * 1000)}</text>`;
    if (ami) s += `<path d="M78 ${Y(ami[1])}H340" stroke="#12304f" stroke-width="2" stroke-dasharray="4 5"/>${pos(ami[0], 354, ami[1], 74)}`;
    s += `<path d="M78 ${Y(m)}H190" stroke="${bon ? '#1b7a42' : '#ff8a2b'}" stroke-width="4" stroke-dasharray="8 5"/><path d="M80 ${Y(m)}l13 -8v16z" fill="${bon ? '#1b7a42' : '#ff8a2b'}"/>${pos('flocon', 214, m, 62)}`;
    return s + '</svg>';
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'bq-stage', titre: 'La plongée de Flocon', bouton: '🐧 Plouf !', unite: ['altitude trouvée', 'altitudes trouvées'], titreFin: 'Flocon est un vrai plongeur !',
      consigne: 'Touche l’échelle ou utilise les flèches pour placer Flocon.',
      regles: ['Le niveau de la mer est l’altitude <strong>0</strong>. Au-dessus, les altitudes sont <strong>positives</strong> ; au-dessous, elles sont <strong>négatives</strong>.', 'Lis l’indice et place Flocon à la bonne altitude. Un petit cran vaut 0,5. Tu as deux essais.'],
      tour(api) {
        if (!sac.length) sac = shuffle(GENS);
        const E = sac.pop()();
        let m = E.m === 0 ? 2000 : 0, essais = 0, fini = false, tient = false, bouge = false;
        const zone = h('div', { class: 'bq-echelle' }), lu = h('output', { class: 'bq-lu', 'aria-live': 'polite' });
        const dessine = () => { zone.innerHTML = scene(art, m, E.ami, fini); };
        const va = v => { if (fini) return; m = Math.max(-N * 1000, Math.min(N * 1000, v)) + 0; bouge = true; dessine(); };
        const clic = e => { const r = zone.firstElementChild.getBoundingClientRect(); va(Math.round((N - ((e.clientY - r.top) * H / r.height - HAUT) / PX) * 2) * 500); };
        zone.addEventListener('pointerdown', e => { if (fini) return; e.preventDefault(); tient = true; zone.setPointerCapture(e.pointerId); clic(e); sound('pop'); });
        zone.addEventListener('pointermove', e => { if (tient) clic(e); });
        ['pointerup', 'pointercancel'].forEach(t => zone.addEventListener(t, () => { tient = false; }));
        const pas = (t, d, l) => h('button', { class: 'bq-pas', type: 'button', 'aria-label': l, onclick: () => { va(m + d); sound('pop'); } }, t);
        const go = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || api.fini()) return;
          if (!bouge) { api.info.textContent = 'Place d’abord Flocon sur l’échelle.'; return; }
          const ok = m === E.m;
          if (!ok && !essais++) return api.essai(m === -E.m ? `Flocon est à ${ecr(m)} : la distance à zéro est bonne, mais pas le signe.` : `Flocon est à ${ecr(m)}. Relis bien l’indice.`);
          fini = true; m = E.m; dessine(); go.remove(); fleches.remove(); lu.textContent = `${ecr(E.m)} m`; lu.classList.add(ok ? 'bq-juste' : 'bq-rate');
          if (ok) api.bon(E.why); else api.faux(E.why);
          api.continuer();
        } }, '✔ Valider');
        const fleches = h('div', { class: 'bq-ligne' }, pas('↓', -500, 'Descendre d’un cran'), pas('↑', 500, 'Monter d’un cran'));
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'bq-duo' }, zone, h('div', { class: 'bq-cote' }, h('div', { class: 'fo-panneau-q' }, h('small', {}, 'Où est Flocon ?'), h('span', { class: 'bq-indice', html: E.t })), fleches, lu, go)));
        dessine();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['bq-plongee'] = mount;
  MJ.GAMES['bq-plongee'].GENS = GENS;   // pour les vérifications
})(window.MJ);
