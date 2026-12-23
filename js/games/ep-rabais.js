/* Mini-jeu « Le ruban des prix » (6e · pourcentages, partie III : les soldes).
   Le prix est un ruban partagé en parts égales : 2 parts de 50 %, 4 parts de 25 % ou 10 parts de 10 %.
   L'élève tape la réduction, le marchand coupe le ruban, puis il tape le prix qui reste à payer. Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;
  const OBJETS = [['lanterne', 'La lanterne'], ['theiere', 'La théière'], ['mortier', 'Le mortier'], ['sac', 'Le grand sac d’épices'], ['safran', 'La boîte de safran'], ['piment', 'La guirlande de piments']];
  /* [réduction en %, prix faciles] */
  const LOTS = [[50, [18, 24, 36, 50, 70]], [50, [14, 60, 90]], [25, [40, 60, 80, 20]], [25, [12, 100, 200]], [10, [30, 50, 60, 120]], [20, [30, 40, 50, 60]], [30, [80, 50, 20, 40]], [40, [20, 30, 50]], [75, [40, 20, 80]]];

  function mount(root, { art, scoreId, backHref }) {
    const { nb, num } = MJ.Prop, { part, calcul } = MJ.Epi, { saisie, fige, panneau } = MJ.EpiJeu;
    let sac = [];
    /* Le ruban : n parts égales, c parts coupées à droite ; valeurs : écrire le prix de chaque part */
    function ruban(P, p, { parts, coupe, valeurs }) {
      const n = p === 50 ? 2 : p % 25 === 0 ? 4 : 10, c = p * n / 100, L = 600 / n, dx = coupe ? 24 : 0, v = P / n;
      let s = '';
      for (let i = 0; i < n; i++) {
        const off = i >= n - c, x = 10 + i * L + (off ? dx : 0);
        s += `<rect x="${x}" y="${off && coupe ? 34 : 24}" width="${L}" height="62" fill="${off && (coupe || parts) ? '#ffd9c9' : '#f2b45c'}" stroke="#3a1730" stroke-width="${parts || coupe ? 3 : 0}"/>`;
        if (valeurs) s += `<text x="${x + L / 2}" y="${off && coupe ? 73 : 63}" text-anchor="middle" class="ep-svgt" font-size="${n === 10 ? 19 : 25}">${nb(v)}</text>`;
      }
      if (!parts && !coupe) s = `<rect x="10" y="24" width="600" height="62" fill="#f2b45c" stroke="#3a1730" stroke-width="4"/><text x="310" y="65" text-anchor="middle" class="ep-svgt" font-size="30">100 % : ${P} €</text>`;
      if (coupe) { const X = 10 + (n - c) * L + dx / 2; s += `<path d="M${X} 6V112" stroke="#b8432f" stroke-width="4" stroke-dasharray="8 6"/>`; }
      else if (parts) s += `<text x="310" y="112" text-anchor="middle" class="ep-svgt" font-size="21">${n} parts égales de ${100 / n} %</text>`;
      return `<svg class="ep-ruban" viewBox="0 0 650 118" role="img" aria-label="Le prix de ${P} €, partagé en ${n} parts égales">${s}</svg>`;
    }

    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ep-stage', titre: 'Le ruban des prix', bouton: '✂️ Ouvrir les soldes', unite: ['bonne affaire', 'bonnes affaires'], titreFin: 'Tout est vendu !',
      regles: ['Le ruban représente le prix : <strong>100 %</strong>. Calcule d’abord la <strong>réduction</strong> en euros, et le marchand coupe le ruban.',
        'Trouve ensuite le <strong>prix à payer</strong> : c’est ce qui reste. Tu as deux essais.'],
      tour(api) {
        if (!sac.length) sac = shuffle(LOTS).slice(0, 8);
        const [p, prixs] = sac.pop(), P = pick(prixs), r = part(p, P), N = Math.round((P - r) * 100) / 100, [im, nom] = pick(OBJETS);
        let essais = 0, etape = 1;
        api.info.textContent = 'Combien d’euros en moins ?';
        const zone = h('div', { class: 'ep-zone', html: ruban(P, p, {}) }), bas = h('div', { class: 'ep-bas' });
        const why = `${calcul(p, P, '€')} Il reste ${P} − ${nb(r)} = <strong>${nb(N)} €</strong>.`;
        const S1 = saisie({ avant: `${p} % de ${P} € =`, apres: '€', label: 'Réduction en euros', valider: () => valider() });
        const S2 = saisie({ avant: 'Prix à payer :', apres: '€', label: 'Prix à payer en euros', valider: () => valider() });
        const T1 = num(r, { [p]: `−${p} % ne veut pas dire −${p} €.`, [N]: 'C’est le prix à payer. Donne d’abord la réduction.' });
        const T2 = num(N, { [r]: 'C’est la réduction : il faut l’enlever du prix.', [P + r]: 'Une réduction fait baisser le prix.' });
        const go = h('button', { class: 'btn', type: 'button', onclick: () => valider() }, '✔ Valider');
        function valider() {
          if (etape > 2 || api.fini()) return;
          const S = etape === 1 ? S1 : S2, T = etape === 1 ? T1 : T2;
          if (!S.input.value.trim()) { api.info.textContent = 'Tape d’abord un nombre.'; return; }
          const R = T.check(S.input.value);
          if (!R.ok && !essais++) {
            S.input.classList.add('ko');
            if (etape === 1) zone.innerHTML = ruban(P, p, { parts: true });
            return api.essai(R.msg || (etape === 1 ? 'Regarde le ruban partagé : combien vaut une part ?' : `Calcule ${P} − ${nb(r)}.`));
          }
          fige(S.input, T.rep, R.ok);
          zone.innerHTML = ruban(P, p, { coupe: true, valeurs: true });
          if (!R.ok) { if (etape === 1) { bas.insertBefore(S2.el, go); fige(S2.input, T2.rep, false); } return finir(false); }
          if (etape === 1) {
            etape = 2; sound('good');
            api.info.innerHTML = `<strong>Oui, ${nb(r)} € de moins !</strong> Quel est le prix à payer ?`;
            bas.insertBefore(S2.el, go); S2.input.focus({ preventScroll: true });
          } else finir(true);
        }
        function finir(ok) {
          etape = 3; go.remove();
          if (ok) api.bon(why); else api.faux(why);
          api.continuer();
        }
        api.stage.innerHTML = '';
        api.stage.append(panneau(art.img[im], `${nom} : ${P} €`, `Soldes : −${p} %`), zone, bas);
        bas.append(S1.el, go);
        S1.input.focus({ preventScroll: true });
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ep-rabais'] = mount;
  MJ.GAMES['ep-rabais'].LOTS = LOTS;   // pour les vérifications
})(window.MJ);
