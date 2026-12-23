/* Mini-jeu « La grande toise » (6e · chapitre 13, partie I) : la fiche de l'animal donne sa taille en cm, dm, mm…, la toise est graduée en mètres.
   On règle la barre à la bonne hauteur, puis l'animal vient se placer dessous, à l'échelle. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, sound } = MJ.U;
  const NIV = [1, 1, 1, 2, 2, 2, 3, 3], W = 420, H = 360, BAS = 340, HAUT = 26, X = 92, TR = '#22382c';

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'zo-stage', serie: 8, titre: 'La grande toise', bouton: '📏 Mesurer les animaux', titreFin: 'Tout le monde est mesuré !', unite: ['animal bien mesuré', 'animaux bien mesurés'],
      regles: ['C’est la visite médicale ! Règle la <strong>barre</strong> de la toise à la taille écrite sur la fiche, puis fais entrer l’animal.', 'Attention : la toise est graduée en <strong>mètres</strong>, mais pas la fiche !'],
      tour(api) {
        const U = MJ.Uni, T = U.toise(NIV[num++ % 8]), n = T.max / T.pas, bon = T.cm / T.pas;
        let k = Math.round(n / 2), essais = 0, fini = false;
        if (k === bon) k--;
        const y = cm => BAS - (BAS - HAUT) * cm / T.max;
        let grad = '';
        for (let i = 0; i <= n; i++) { const c = i * T.pas, l = c % 100 === 0 ? 30 : c % 50 === 0 ? 22 : c % 10 === 0 ? 15 : 9; grad += `<path d="M${X - 40} ${y(c)} h${l}" stroke="${TR}" stroke-width="${l > 20 ? 3 : 1.8}"/>`; if (c % 100 === 0) grad += `<text x="${X - 50}" y="${y(c) + (c ? 7 : -5)}" text-anchor="end" class="zo-svgt">${c / 100}\u00a0m</text>`; }
        const dessin = h('div', { class: 'zo-toise', html: `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Toise graduée de 0 à ${T.max / 100} mètres"><rect x="${X - 40}" y="${HAUT - 14}" width="44" height="${BAS - HAUT + 14}" fill="#ffe9b0" stroke="${TR}" stroke-width="3"/>${grad}<path d="M4 ${BAS} H${W - 4}" stroke="${TR}" stroke-width="5" stroke-linecap="round"/><g class="zo-animal"></g><g class="zo-barre"><path d="M${X - 40} 0 H${W - 40}" stroke="#d8593a" stroke-width="7" stroke-linecap="round"/><circle cx="${W - 40}" cy="0" r="11" fill="#ffcc4d" stroke="${TR}" stroke-width="3"/></g></svg>` });
        const svg = dessin.firstChild, barre = svg.querySelector('.zo-barre'), animal = svg.querySelector('.zo-animal');
        const placer = v => { k = Math.max(0, Math.min(n, v)); curseur.value = k; montrer(); };
        const curseur = h('input', { type: 'range', min: 0, max: n, step: 1, value: k, 'aria-label': 'Hauteur de la barre', oninput: () => { if (!fini) placer(+curseur.value); } });
        const pas = (t, d, nom) => h('button', { class: 'zo-pas', type: 'button', 'aria-label': nom, onclick: () => { if (!fini) { sound('flip'); placer(k + d); } } }, t);
        const moins = pas('⬇', -1, 'Descendre d’une graduation'), plus = pas('⬆', 1, 'Monter d’une graduation');
        function montrer() {
          barre.setAttribute('transform', `translate(0 ${y(k * T.pas)})`);
          const g = Math.floor(k * T.pas / 100), reste = k - g * 100 / T.pas; curseur.setAttribute('aria-valuetext', `${g} mètre${g > 1 ? 's' : ''} et ${reste} graduation${reste > 1 ? 's' : ''}`);
        }
        svg.addEventListener('pointerdown', e => { if (fini) return; const b = svg.getBoundingClientRect(); placer(Math.round((BAS - (e.clientY - b.top) * H / b.height) / (BAS - HAUT) * n)); });
        const btn = h('button', { class: 'btn', onclick: valider }, 'Faire entrer l’animal');
        const entrer = () => { const t = BAS - y(T.cm); animal.innerHTML = `<image href="${art.img[T.img]}" x="${X + 18}" y="${y(T.cm)}" width="${W - X - 70}" height="${t}" preserveAspectRatio="xMidYMax meet" class="zo-entre"/>`; };
        function valider() {
          if (fini || api.fini()) return;
          const en = U.mes(T.cm * 10, 'm'), why = `${U.mes(T.m, T.u)} = ${en}, car ${U.egalite(T.u, 'm')}.`;
          const fin = () => { fini = true; placer(bon); curseur.disabled = moins.disabled = plus.disabled = true; btn.remove(); entrer(); api.continuer(); };
          if (k === bon) { api.bon(why); return fin(); }
          if (++essais === 1) return api.essai(`La barre est trop ${k > bon ? 'haute' : 'basse'}. Convertis ${U.mes(T.m, T.u)} en mètres : ${U.egalite(T.u, 'm')}.`);
          api.faux(why); fin();
        }
        montrer();
        api.stage.dataset.rep = bon;
        api.stage.replaceChildren(
          h('div', { class: 'zo-ordre', html: `${T.nom} mesure <strong>${U.mes(T.m, T.u)}</strong>. Règle la barre à cette hauteur.` }),
          dessin, h('p', { class: 'zo-aide' }, `Entre deux petits traits, il y a ${T.pas} cm.`),
          h('div', { class: 'zo-regle' }, moins, curseur, plus), btn);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['zo-toise'] = mount;
})(window.MJ);
